/**
 * Authentication Views: Login, Sign Up, and Forgot Password
 * Serves as the mandatory entry point for AI Job and Internship Automation Platform.
 */
const AuthView = {
  currentPage: 'login', // 'login' | 'signup' | 'forgot-password'
  resetEmail: '',
  generatedResetToken: '',

  render(page = 'login') {
    this.currentPage = page;
    const authShell = document.getElementById('auth-shell');
    const appContainer = document.getElementById('app-container');

    if (appContainer) {
      appContainer.style.display = 'none';
    }
    if (!authShell) return;
    authShell.style.display = 'flex';

    authShell.innerHTML = `
      <div class="auth-bg-orbs" aria-hidden="true">
        <div class="auth-orb auth-orb-1"></div>
        <div class="auth-orb auth-orb-2"></div>
        <div class="auth-orb auth-orb-3"></div>
      </div>

      <div class="auth-wrapper">
        <!-- Left AI SaaS Showcase Panel -->
        <aside class="auth-showcase">
          <div class="auth-showcase-top">
            <div class="auth-brand-logo">
              <div class="auth-logo-mark">
                <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M14 2L24 7.5V20.5L14 26L4 20.5V7.5L14 2Z" stroke="white" stroke-width="2" stroke-linejoin="round"/>
                  <circle cx="14" cy="14" r="4" fill="white"/>
                  <path d="M14 2V10M24 7.5L17.5 11.5M4 7.5L10.5 11.5M14 26V18M24 20.5L17.5 16.5M4 20.5L10.5 16.5" stroke="white" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="auth-logo-text">
                <span class="auth-logo-name">AI Job and Internship Automation Platform</span>
                <span class="auth-logo-tagline">Agentic Career Intelligence</span>
              </div>
            </div>
          </div>

          <div class="auth-showcase-body">
            <div class="auth-pill-badge">
              <i class="fa-solid fa-sparkles"></i>
              <span>7-Agent Career Automation Engine</span>
            </div>
            <h2 class="auth-showcase-title">Accelerate Your Career with Autonomous AI Agents</h2>
            <p class="auth-showcase-desc">
              Discover high-fit roles, optimize your resume for ATS scoring, tailor cover letters, track applications, and master mock interviews in one unified workspace.
            </p>

            <!-- Custom AI & Career Technology SVG Illustration -->
            <div class="auth-illustration-card">
              <svg class="auth-hero-svg" viewBox="0 0 460 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI career matching and job automation illustration">
                <defs>
                  <linearGradient id="cardGrad" x1="0" y1="0" x2="460" y2="270" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#1e1b4b" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#0f172a" stop-opacity="0.95"/>
                  </linearGradient>
                  <linearGradient id="purpleGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#8b5cf6"/>
                    <stop offset="100%" stop-color="#6366f1"/>
                  </linearGradient>
                  <linearGradient id="emeraldGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#34d399"/>
                    <stop offset="100%" stop-color="#06b6d4"/>
                  </linearGradient>
                </defs>

                <!-- Base Panel -->
                <rect x="8" y="10" width="444" height="250" rx="18" fill="url(#cardGrad)" stroke="rgba(167,139,250,0.28)" stroke-width="1.5"/>

                <!-- Subtle Grid -->
                <path d="M40 50H420M40 100H420M40 150H420M40 200H420" stroke="rgba(148,163,184,0.08)" stroke-dasharray="4 4"/>
                <path d="M110 30V240M230 30V240M350 30V240" stroke="rgba(148,163,184,0.08)" stroke-dasharray="4 4"/>

                <!-- Neural Connection Lines -->
                <path d="M108 135 C 148 135, 165 82, 204 82" stroke="#8b5cf6" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="5 4"/>
                <path d="M108 135 C 150 135, 162 135, 204 135" stroke="#a855f7" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M108 135 C 148 135, 165 188, 204 188" stroke="#6366f1" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="5 4"/>

                <path d="M266 82 C 296 82, 306 96, 326 96" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M266 135 C 296 135, 306 135, 326 135" stroke="#a855f7" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M266 188 C 296 188, 306 176, 326 176" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>

                <!-- Candidate Resume Node (Left) -->
                <rect x="28" y="88" width="82" height="94" rx="12" fill="rgba(30, 41, 59, 0.95)" stroke="rgba(139, 92, 246, 0.55)" stroke-width="1.5"/>
                <circle cx="69" cy="113" r="13" fill="url(#purpleGlow)"/>
                <path d="M62 113.5C62 110 65 108 69 108C73 108 76 110 76 113.5" stroke="white" stroke-width="1.6" stroke-linecap="round"/>
                <circle cx="69" cy="105" r="3" fill="white"/>
                <rect x="42" y="135" width="54" height="6" rx="3" fill="#e2e8f0" fill-opacity="0.85"/>
                <rect x="46" y="147" width="46" height="5" rx="2.5" fill="#94a3b8" fill-opacity="0.6"/>
                <rect x="42" y="159" width="38" height="10" rx="5" fill="rgba(139, 92, 246, 0.35)"/>
                <text x="61" y="167" text-anchor="middle" fill="#ddd6fe" font-size="7" font-family="Inter, sans-serif" font-weight="600">PROFILE</text>

                <!-- Central AI Core -->
                <circle cx="235" cy="135" r="35" fill="rgba(124, 58, 237, 0.18)" stroke="rgba(167, 139, 250, 0.4)" stroke-width="1.5"/>
                <circle cx="235" cy="135" r="24" fill="url(#purpleGlow)"/>
                <path d="M235 121L238.5 131.5L249 135L238.5 138.5L235 149L231.5 138.5L221 135L231.5 131.5L235 121Z" fill="white"/>

                <!-- Agent Pills Middle -->
                <rect x="196" y="64" width="76" height="24" rx="12" fill="rgba(15, 23, 42, 0.95)" stroke="#8b5cf6" stroke-width="1.2"/>
                <text x="234" y="79" text-anchor="middle" fill="#e9d5ff" font-size="8.5" font-family="Inter, sans-serif" font-weight="600">AI Match</text>

                <rect x="196" y="180" width="76" height="24" rx="12" fill="rgba(15, 23, 42, 0.95)" stroke="#6366f1" stroke-width="1.2"/>
                <text x="234" y="195" text-anchor="middle" fill="#c7d2fe" font-size="8.5" font-family="Inter, sans-serif" font-weight="600">ATS Resume</text>

                <!-- Opportunity Output Cards (Right) -->
                <rect x="326" y="54" width="106" height="46" rx="10" fill="rgba(15, 23, 42, 0.95)" stroke="rgba(52, 211, 153, 0.55)" stroke-width="1.3"/>
                <circle cx="344" cy="77" r="10" fill="url(#emeraldGlow)"/>
                <text x="344" y="80" text-anchor="middle" fill="#06281e" font-size="8" font-family="Inter, sans-serif" font-weight="800">96%</text>
                <rect x="360" y="67" width="60" height="6" rx="3" fill="#f8fafc"/>
                <rect x="360" y="79" width="42" height="5" rx="2.5" fill="#34d399" fill-opacity="0.75"/>

                <rect x="326" y="112" width="106" height="46" rx="10" fill="rgba(15, 23, 42, 0.95)" stroke="rgba(168, 85, 247, 0.55)" stroke-width="1.3"/>
                <circle cx="344" cy="135" r="10" fill="url(#purpleGlow)"/>
                <text x="344" y="138" text-anchor="middle" fill="white" font-size="8" font-family="Inter, sans-serif" font-weight="800">AI</text>
                <rect x="360" y="125" width="58" height="6" rx="3" fill="#f8fafc"/>
                <rect x="360" y="137" width="46" height="5" rx="2.5" fill="#c084fc" fill-opacity="0.75"/>

                <rect x="326" y="170" width="106" height="46" rx="10" fill="rgba(15, 23, 42, 0.95)" stroke="rgba(56, 189, 248, 0.5)" stroke-width="1.3"/>
                <circle cx="344" cy="193" r="10" fill="#0ea5e9"/>
                <path d="M340 193L343 196L349 190" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="360" y="183" width="56" height="6" rx="3" fill="#f8fafc"/>
                <rect x="360" y="195" width="38" height="5" rx="2.5" fill="#38bdf8" fill-opacity="0.75"/>
              </svg>
            </div>

            <div class="auth-feature-highlights">
              <div class="auth-feature-item">
                <i class="fa-solid fa-bullseye"></i>
                <span>6-Factor Job Matching</span>
              </div>
              <div class="auth-feature-item">
                <i class="fa-solid fa-file-shield"></i>
                <span>ATS Resume Optimizer</span>
              </div>
              <div class="auth-feature-item">
                <i class="fa-solid fa-microphone-lines"></i>
                <span>AI Mock Interviews</span>
              </div>
            </div>
          </div>
        </aside>

        <!-- Right Auth Form Panel -->
        <section class="auth-form-panel" aria-live="polite">
          <div class="auth-mobile-brand">
            <div class="auth-logo-mark small">
              <i class="fa-solid fa-robot"></i>
            </div>
            <span>AI Job and Internship Automation Platform</span>
          </div>

          <div class="auth-card" id="auth-card">
            ${this.renderPageContent(page)}
          </div>
        </section>
      </div>
    `;

    this.bindEvents(page);
  },

  renderPageContent(page) {
    if (page === 'signup') {
      return this.renderSignupForm();
    }
    if (page === 'forgot-password') {
      return this.renderForgotPasswordForm();
    }
    return this.renderLoginForm();
  },

  renderLoginForm() {
    const rememberedEmail = localStorage.getItem('career_agent_remember_email') || '';
    const isRemembered = Boolean(rememberedEmail);

    return `
      <div class="auth-card-header">
        <div class="auth-project-chip">
          <i class="fa-solid fa-wand-magic-sparkles"></i>
          <span>AI Job and Internship Automation Platform</span>
        </div>
        <h1 class="auth-heading">Welcome Back!</h1>
        <p class="auth-subheading">Your AI-powered career journey starts here.</p>
      </div>

      <div id="auth-alert" class="auth-alert" role="alert" style="display:none;"></div>

      <form id="login-form" class="auth-form" novalidate>
        <div class="auth-field-group">
          <label class="auth-label" for="login-email">Email Address</label>
          <div class="auth-input-wrap">
            <i class="fa-solid fa-envelope auth-input-icon"></i>
            <input
              type="email"
              id="login-email"
              name="email"
              class="auth-input"
              placeholder="name@example.com"
              value="${this.escapeHtml(rememberedEmail)}"
              autocomplete="email"
              required
            >
          </div>
          <span class="auth-field-error" id="login-email-error"></span>
        </div>

        <div class="auth-field-group">
          <label class="auth-label" for="login-password">Password</label>
          <div class="auth-input-wrap">
            <i class="fa-solid fa-lock auth-input-icon"></i>
            <input
              type="password"
              id="login-password"
              name="password"
              class="auth-input has-toggle"
              placeholder="Enter your password"
              autocomplete="current-password"
              required
            >
            <button
              type="button"
              class="auth-toggle-password"
              data-target="login-password"
              aria-label="Show password"
              title="Show / Hide Password"
            >
              <i class="fa-regular fa-eye"></i>
            </button>
          </div>
          <span class="auth-field-error" id="login-password-error"></span>
        </div>

        <div class="auth-options-row">
          <label class="auth-checkbox-label" for="login-remember">
            <input type="checkbox" id="login-remember" ${isRemembered ? 'checked' : ''}>
            <span class="auth-checkbox-custom"><i class="fa-solid fa-check"></i></span>
            <span>Remember Me</span>
          </label>
          <a href="/forgot-password" id="link-forgot-password" class="auth-link">Forgot Password?</a>
        </div>

        <button type="submit" id="btn-login-submit" class="auth-submit-btn">
          <span>Login to Dashboard</span>
          <i class="fa-solid fa-arrow-right"></i>
        </button>
      </form>

      <div class="auth-demo-box">
        <span class="auth-demo-label"><i class="fa-solid fa-bolt"></i> Demo Student Account:</span>
        <button type="button" id="btn-fill-demo" class="auth-demo-btn">Use Demo Credentials</button>
      </div>

      <div class="auth-footer-switch">
        <span>Don't have an account?</span>
        <a href="/signup" id="link-go-signup" class="auth-switch-link">Sign Up</a>
      </div>
    `;
  },

  renderSignupForm() {
    return `
      <div class="auth-card-header">
        <div class="auth-project-chip">
          <i class="fa-solid fa-user-plus"></i>
          <span>AI Job and Internship Automation Platform</span>
        </div>
        <h1 class="auth-heading">Create Your Account</h1>
        <p class="auth-subheading">Join the AI-powered platform built for students, freshers & job seekers.</p>
      </div>

      <div id="auth-alert" class="auth-alert" role="alert" style="display:none;"></div>

      <form id="signup-form" class="auth-form" novalidate>
        <div class="auth-field-group">
          <label class="auth-label" for="signup-name">Full Name</label>
          <div class="auth-input-wrap">
            <i class="fa-solid fa-user auth-input-icon"></i>
            <input
              type="text"
              id="signup-name"
              name="name"
              class="auth-input"
              placeholder="e.g. Alex Morgan"
              autocomplete="name"
              required
            >
          </div>
          <span class="auth-field-error" id="signup-name-error"></span>
        </div>

        <div class="auth-field-group">
          <label class="auth-label" for="signup-email">Email Address</label>
          <div class="auth-input-wrap">
            <i class="fa-solid fa-envelope auth-input-icon"></i>
            <input
              type="email"
              id="signup-email"
              name="email"
              class="auth-input"
              placeholder="you@university.edu"
              autocomplete="email"
              required
            >
          </div>
          <span class="auth-field-error" id="signup-email-error"></span>
        </div>

        <div class="auth-field-group">
          <label class="auth-label" for="signup-user-type">User Type</label>
          <div class="auth-input-wrap">
            <i class="fa-solid fa-graduation-cap auth-input-icon"></i>
            <select id="signup-user-type" name="user_type" class="auth-input auth-select" required>
              <option value="Student">Student</option>
              <option value="Fresher">Fresher</option>
              <option value="Job Seeker">Job Seeker</option>
            </select>
            <i class="fa-solid fa-chevron-down auth-select-caret"></i>
          </div>
          <span class="auth-field-error" id="signup-usertype-error"></span>
        </div>

        <div class="auth-two-col">
          <div class="auth-field-group">
            <label class="auth-label" for="signup-password">Password</label>
            <div class="auth-input-wrap">
              <i class="fa-solid fa-lock auth-input-icon"></i>
              <input
                type="password"
                id="signup-password"
                name="password"
                class="auth-input has-toggle"
                placeholder="Min. 6 characters"
                autocomplete="new-password"
                required
              >
              <button
                type="button"
                class="auth-toggle-password"
                data-target="signup-password"
                aria-label="Show password"
              >
                <i class="fa-regular fa-eye"></i>
              </button>
            </div>
            <span class="auth-field-error" id="signup-password-error"></span>
          </div>

          <div class="auth-field-group">
            <label class="auth-label" for="signup-confirm-password">Confirm Password</label>
            <div class="auth-input-wrap">
              <i class="fa-solid fa-shield-halved auth-input-icon"></i>
              <input
                type="password"
                id="signup-confirm-password"
                name="confirm_password"
                class="auth-input has-toggle"
                placeholder="Re-enter password"
                autocomplete="new-password"
                required
              >
              <button
                type="button"
                class="auth-toggle-password"
                data-target="signup-confirm-password"
                aria-label="Show confirm password"
              >
                <i class="fa-regular fa-eye"></i>
              </button>
            </div>
            <span class="auth-field-error" id="signup-confirm-error"></span>
          </div>
        </div>

        <button type="submit" id="btn-signup-submit" class="auth-submit-btn">
          <span>Create Account</span>
          <i class="fa-solid fa-rocket"></i>
        </button>
      </form>

      <div class="auth-footer-switch">
        <span>Already have an account?</span>
        <a href="/login" id="link-go-login" class="auth-switch-link">Login</a>
      </div>
    `;
  },

  renderForgotPasswordForm() {
    const hasToken = Boolean(this.generatedResetToken);

    return `
      <div class="auth-card-header">
        <div class="auth-project-chip">
          <i class="fa-solid fa-key"></i>
          <span>Account Recovery</span>
        </div>
        <h1 class="auth-heading">Reset Password</h1>
        <p class="auth-subheading">
          ${hasToken
            ? 'Enter your verification token and set a strong new password.'
            : 'Enter your registered email address to generate a secure password reset token.'}
        </p>
      </div>

      <div id="auth-alert" class="auth-alert" role="alert" style="display:none;"></div>

      ${!hasToken ? `
        <form id="forgot-request-form" class="auth-form" novalidate>
          <div class="auth-field-group">
            <label class="auth-label" for="forgot-email">Registered Email Address</label>
            <div class="auth-input-wrap">
              <i class="fa-solid fa-envelope auth-input-icon"></i>
              <input
                type="email"
                id="forgot-email"
                class="auth-input"
                placeholder="name@example.com"
                value="${this.escapeHtml(this.resetEmail)}"
                required
              >
            </div>
            <span class="auth-field-error" id="forgot-email-error"></span>
          </div>

          <button type="submit" id="btn-forgot-submit" class="auth-submit-btn">
            <span>Request Reset Token</span>
            <i class="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      ` : `
        <div class="auth-reset-token-banner">
          <div style="font-size:0.78rem; color:#c4b5fd; font-weight:600; margin-bottom:4px;">
            <i class="fa-solid fa-shield-check"></i> Reset Token Generated (Valid 15 mins)
          </div>
          <div class="auth-token-code" id="generated-reset-token-text">${this.escapeHtml(this.generatedResetToken)}</div>
        </div>

        <form id="forgot-reset-form" class="auth-form" novalidate>
          <div class="auth-field-group">
            <label class="auth-label" for="reset-token-input">Verification Token</label>
            <div class="auth-input-wrap">
              <i class="fa-solid fa-key auth-input-icon"></i>
              <input
                type="text"
                id="reset-token-input"
                class="auth-input"
                value="${this.escapeHtml(this.generatedResetToken)}"
                required
              >
            </div>
            <span class="auth-field-error" id="reset-token-error"></span>
          </div>

          <div class="auth-field-group">
            <label class="auth-label" for="reset-new-password">New Password</label>
            <div class="auth-input-wrap">
              <i class="fa-solid fa-lock auth-input-icon"></i>
              <input
                type="password"
                id="reset-new-password"
                class="auth-input has-toggle"
                placeholder="Min. 6 characters"
                required
              >
              <button
                type="button"
                class="auth-toggle-password"
                data-target="reset-new-password"
                aria-label="Show password"
              >
                <i class="fa-regular fa-eye"></i>
              </button>
            </div>
            <span class="auth-field-error" id="reset-password-error"></span>
          </div>

          <div class="auth-field-group">
            <label class="auth-label" for="reset-confirm-password">Confirm New Password</label>
            <div class="auth-input-wrap">
              <i class="fa-solid fa-shield-halved auth-input-icon"></i>
              <input
                type="password"
                id="reset-confirm-password"
                class="auth-input has-toggle"
                placeholder="Re-enter new password"
                required
              >
              <button
                type="button"
                class="auth-toggle-password"
                data-target="reset-confirm-password"
                aria-label="Show confirm password"
              >
                <i class="fa-regular fa-eye"></i>
              </button>
            </div>
            <span class="auth-field-error" id="reset-confirm-error"></span>
          </div>

          <button type="submit" id="btn-reset-submit" class="auth-submit-btn">
            <span>Update Password</span>
            <i class="fa-solid fa-check"></i>
          </button>
        </form>
      `}

      <div class="auth-footer-switch">
        <span>Remembered your password?</span>
        <a href="/login" id="link-back-login" class="auth-switch-link">Back to Login</a>
      </div>
    `;
  },

  bindEvents(page) {
    // Password visibility toggles
    document.querySelectorAll('.auth-toggle-password').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
        btn.innerHTML = `<i class="fa-regular ${isHidden ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
      });
    });

    if (page === 'login') {
      document.getElementById('link-go-signup')?.addEventListener('click', (e) => {
        e.preventDefault();
        App.navigateToAuth('signup');
      });

      document.getElementById('link-forgot-password')?.addEventListener('click', (e) => {
        e.preventDefault();
        this.resetEmail = document.getElementById('login-email')?.value.trim() || '';
        this.generatedResetToken = '';
        App.navigateToAuth('forgot-password');
      });

      document.getElementById('btn-fill-demo')?.addEventListener('click', () => {
        const emailEl = document.getElementById('login-email');
        const passEl = document.getElementById('login-password');
        if (emailEl) emailEl.value = 'student@example.com';
        if (passEl) passEl.value = 'password123';
        this.clearFieldErrors();
        this.hideAlert();
      });

      document.getElementById('login-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleLogin();
      });
    }

    if (page === 'signup') {
      document.getElementById('link-go-login')?.addEventListener('click', (e) => {
        e.preventDefault();
        App.navigateToAuth('login');
      });

      document.getElementById('signup-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleSignup();
      });
    }

    if (page === 'forgot-password') {
      document.getElementById('link-back-login')?.addEventListener('click', (e) => {
        e.preventDefault();
        this.generatedResetToken = '';
        App.navigateToAuth('login');
      });

      document.getElementById('forgot-request-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleForgotRequest();
      });

      document.getElementById('forgot-reset-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleResetSubmit();
      });
    }
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  clearFieldErrors() {
    document.querySelectorAll('.auth-field-error').forEach(el => {
      el.textContent = '';
    });
    document.querySelectorAll('.auth-input.is-invalid').forEach(el => {
      el.classList.remove('is-invalid');
    });
  },

  setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.getElementById(errorId);
    if (input) input.classList.add('is-invalid');
    if (errEl) errEl.textContent = message;
  },

  showAlert(message, type = 'error') {
    const alertBox = document.getElementById('auth-alert');
    if (!alertBox) return;
    alertBox.className = `auth-alert ${type}`;
    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    alertBox.innerHTML = `<i class="fa-solid ${icon}"></i><span>${this.escapeHtml(message)}</span>`;
    alertBox.style.display = 'flex';
  },

  hideAlert() {
    const alertBox = document.getElementById('auth-alert');
    if (alertBox) alertBox.style.display = 'none';
  },

  setLoading(buttonId, loading, defaultHtml) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    btn.disabled = loading;
    if (loading) {
      btn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i><span>Please wait...</span>`;
    } else {
      btn.innerHTML = defaultHtml;
    }
  },

  async handleLogin() {
    this.clearFieldErrors();
    this.hideAlert();

    const email = (document.getElementById('login-email')?.value || '').trim();
    const password = document.getElementById('login-password')?.value || '';
    const rememberMe = Boolean(document.getElementById('login-remember')?.checked);

    let hasError = false;
    if (!email) {
      this.setFieldError('login-email', 'login-email-error', 'Email address is required.');
      hasError = true;
    } else if (!this.isValidEmail(email)) {
      this.setFieldError('login-email', 'login-email-error', 'Please enter a valid email address.');
      hasError = true;
    }

    if (!password) {
      this.setFieldError('login-password', 'login-password-error', 'Password is required.');
      hasError = true;
    }

    if (hasError) return;

    const btnDefault = `<span>Login to Dashboard</span><i class="fa-solid fa-arrow-right"></i>`;
    this.setLoading('btn-login-submit', true, btnDefault);

    try {
      const data = await API.login(email, password, rememberMe);
      if (rememberMe) {
        localStorage.setItem('career_agent_remember_email', email);
      } else {
        localStorage.removeItem('career_agent_remember_email');
      }
      await App.enterAuthenticatedApp(data.user, 'dashboard');
      App.showToast(`Welcome back, ${data.user?.name || 'Candidate'}!`, 'success');
    } catch (err) {
      this.showAlert(err.message || 'Invalid email or password.', 'error');
      this.setLoading('btn-login-submit', false, btnDefault);
    }
  },

  async handleSignup() {
    this.clearFieldErrors();
    this.hideAlert();

    const name = (document.getElementById('signup-name')?.value || '').trim();
    const email = (document.getElementById('signup-email')?.value || '').trim();
    const userType = document.getElementById('signup-user-type')?.value || 'Student';
    const password = document.getElementById('signup-password')?.value || '';
    const confirmPassword = document.getElementById('signup-confirm-password')?.value || '';

    let hasError = false;
    if (!name || name.length < 2) {
      this.setFieldError('signup-name', 'signup-name-error', 'Please enter your full name (at least 2 characters).');
      hasError = true;
    }

    if (!email) {
      this.setFieldError('signup-email', 'signup-email-error', 'Email address is required.');
      hasError = true;
    } else if (!this.isValidEmail(email)) {
      this.setFieldError('signup-email', 'signup-email-error', 'Please enter a valid email address.');
      hasError = true;
    }

    if (!password) {
      this.setFieldError('signup-password', 'signup-password-error', 'Password is required.');
      hasError = true;
    } else if (password.length < 6) {
      this.setFieldError('signup-password', 'signup-password-error', 'Password must be at least 6 characters.');
      hasError = true;
    }

    if (!confirmPassword) {
      this.setFieldError('signup-confirm-password', 'signup-confirm-error', 'Please confirm your password.');
      hasError = true;
    } else if (password !== confirmPassword) {
      this.setFieldError('signup-confirm-password', 'signup-confirm-error', 'Passwords do not match.');
      hasError = true;
    }

    if (hasError) return;

    const btnDefault = `<span>Create Account</span><i class="fa-solid fa-rocket"></i>`;
    this.setLoading('btn-signup-submit', true, btnDefault);

    try {
      const data = await API.register(name, email, password, userType);
      await App.enterAuthenticatedApp(data.user, 'dashboard');
      App.showToast(`Account created! Welcome to the platform, ${data.user?.name || name}.`, 'success');
    } catch (err) {
      this.showAlert(err.message || 'Unable to create account. Please try again.', 'error');
      this.setLoading('btn-signup-submit', false, btnDefault);
    }
  },

  async handleForgotRequest() {
    this.clearFieldErrors();
    this.hideAlert();

    const email = (document.getElementById('forgot-email')?.value || '').trim();
    if (!email || !this.isValidEmail(email)) {
      this.setFieldError('forgot-email', 'forgot-email-error', 'Please enter a valid registered email address.');
      return;
    }

    const btnDefault = `<span>Request Reset Token</span><i class="fa-solid fa-paper-plane"></i>`;
    this.setLoading('btn-forgot-submit', true, btnDefault);

    try {
      const res = await API.forgotPassword(email);
      this.resetEmail = res.email || email;
      this.generatedResetToken = res.reset_token || '';
      this.render('forgot-password');
      this.showAlert(res.message || 'Reset token generated. Enter your new password below.', 'success');
    } catch (err) {
      this.showAlert(err.message || 'Could not find an account with that email.', 'error');
      this.setLoading('btn-forgot-submit', false, btnDefault);
    }
  },

  async handleResetSubmit() {
    this.clearFieldErrors();
    this.hideAlert();

    const token = (document.getElementById('reset-token-input')?.value || '').trim();
    const newPassword = document.getElementById('reset-new-password')?.value || '';
    const confirmPassword = document.getElementById('reset-confirm-password')?.value || '';

    let hasError = false;
    if (!token) {
      this.setFieldError('reset-token-input', 'reset-token-error', 'Verification token is required.');
      hasError = true;
    }
    if (!newPassword || newPassword.length < 6) {
      this.setFieldError('reset-new-password', 'reset-password-error', 'New password must be at least 6 characters.');
      hasError = true;
    }
    if (newPassword !== confirmPassword) {
      this.setFieldError('reset-confirm-password', 'reset-confirm-error', 'Passwords do not match.');
      hasError = true;
    }
    if (hasError) return;

    const btnDefault = `<span>Update Password</span><i class="fa-solid fa-check"></i>`;
    this.setLoading('btn-reset-submit', true, btnDefault);

    try {
      const res = await API.resetPassword(this.resetEmail, token, newPassword);
      this.generatedResetToken = '';
      App.navigateToAuth('login');
      const emailField = document.getElementById('login-email');
      if (emailField && this.resetEmail) emailField.value = this.resetEmail;
      this.showAlert(res.message || 'Password updated! Please log in.', 'success');
    } catch (err) {
      this.showAlert(err.message || 'Failed to reset password.', 'error');
      this.setLoading('btn-reset-submit', false, btnDefault);
    }
  },

  escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
};
