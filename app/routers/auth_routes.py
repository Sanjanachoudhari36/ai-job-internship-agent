import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.schemas import (
    UserRegister,
    UserLogin,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    Token,
    UserOut,
)
from app.auth import (
    get_password_hash,
    verify_password,
    create_access_token,
    verify_password_reset_token,
    get_current_user,
)

router = APIRouter(prefix="/auth", tags=["Authentication"])

ALLOWED_USER_TYPES = {"Student", "Fresher", "Job Seeker"}


def _normalize_user_type(raw_type: str | None) -> str:
    if not raw_type:
        return "Student"
    cleaned = raw_type.strip()
    for allowed in ALLOWED_USER_TYPES:
        if cleaned.lower() == allowed.lower():
            return allowed
    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="User type must be Student, Fresher, or Job Seeker."
    )


def _serialize_auth_user(user: User) -> dict:
    return {
        "user_id": user.user_id,
        "name": user.name,
        "email": user.email,
        "user_type": getattr(user, "user_type", None) or "Student",
        "education": user.education,
        "skills": user.get_skills_list(),
    }


@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register_user(payload: UserRegister, db: Session = Depends(get_db)):
    clean_name = payload.name.strip()
    if len(clean_name) < 2:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please enter your full name (at least 2 characters)."
        )
    if len(payload.password.encode("utf-8")) > 72:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Password must be 72 bytes or fewer."
        )

    normalized_email = payload.email.strip().lower()
    existing = db.query(User).filter(User.email == normalized_email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email already exists. Please log in instead."
        )

    user_type = _normalize_user_type(payload.user_type)

    default_roles = (
        '["Software Engineer Intern", "AI/ML Intern", "Full Stack Intern"]'
        if user_type == "Student"
        else '["Software Engineer", "Full Stack Developer", "AI Engineer"]'
    )

    user = User(
        name=clean_name,
        email=normalized_email,
        password_hash=get_password_hash(payload.password),
        user_type=user_type,
        education="Bachelor's in Computer Science",
        skills='["Python", "JavaScript", "SQL", "Git"]',
        preferred_roles=default_roles,
        preferred_locations='["Remote"]'
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(
        {"sub": user.email, "user_id": user.user_id},
        expires_delta=datetime.timedelta(hours=12)
    )
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": _serialize_auth_user(user)
    }


@router.post("/login", response_model=Token)
def login_user(payload: UserLogin, db: Session = Depends(get_db)):
    normalized_email = payload.email.strip().lower()
    user = db.query(User).filter(User.email == normalized_email).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email address or password. Please verify your credentials and try again."
        )

    expires_delta = (
        datetime.timedelta(days=30)
        if payload.remember_me
        else datetime.timedelta(hours=12)
    )
    token = create_access_token(
        {"sub": user.email, "user_id": user.user_id},
        expires_delta=expires_delta
    )
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": _serialize_auth_user(user)
    }


@router.post("/forgot-password")
def forgot_password(payload: ForgotPasswordRequest):
    raise HTTPException(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        detail="Password reset email delivery is not configured. Please contact your platform administrator."
    )


@router.post("/reset-password")
def reset_password(payload: ResetPasswordRequest, db: Session = Depends(get_db)):
    if len(payload.new_password.encode("utf-8")) > 72:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Password must be 72 bytes or fewer."
        )
    normalized_email = payload.email.strip().lower()
    verified_email = verify_password_reset_token(payload.reset_token.strip())
    if not verified_email or verified_email.lower() != normalized_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired password reset token."
        )

    user = db.query(User).filter(User.email == normalized_email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Account not found."
        )

    user.password_hash = get_password_hash(payload.new_password)
    db.commit()
    db.refresh(user)

    return {
        "message": "Your password has been updated successfully. Please log in with your new password."
    }


@router.get("/me", response_model=UserOut)
def get_current_user_profile(user: User = Depends(get_current_user)):
    return {
        "user_id": user.user_id,
        "name": user.name,
        "email": user.email,
        "user_type": getattr(user, "user_type", None) or "Student",
        "education": user.education,
        "graduation_year": user.graduation_year,
        "skills": user.get_skills_list(),
        "experience": user.experience,
        "projects": user.projects,
        "preferred_locations": user.get_preferred_locations_list(),
        "preferred_roles": user.get_preferred_roles_list(),
        "resume_filename": user.resume_filename,
        "resume_text": user.resume_text,
        "profile_summary": user.profile_summary,
        "created_at": user.created_at
    }
