/**
 * Main Single Page Application Orchestrator & Router
 */
const App = {
  currentView: 'dashboard',
  authenticated: false,
  views: {
    dashboard: { component: DashboardView, title: 'AI Career Dashboard', subtitle: 'Overview of matches, active applications, deadlines and agent telemetry', icon: 'fa-chart-pie' },
    jobs: { component: JobsView, title: 'Opportunity Discovery & Matcher', subtitle: 'Search, filter and score compatibility across job and internship sources', icon: 'fa-briefcase' },
    'workflow-builder': { component: WorkflowBuilderView, title: 'AI Workflow Builder', subtitle: 'Design, customize, and orchestrate automated multi-agent career pipelines', icon: 'fa-wand-magic-sparkles' },
    orchestrator: { component: OrchestratorView, title: 'Multi-Agent Pipeline Visualizer', subtitle: 'Real-time telemetry and state coordination of all 7 specialized AI agents', icon: 'fa-network-wired' },
    resume: { component: ResumeView, title: 'AI Resume Studio & ATS Analyzer', subtitle: 'ATS keyword optimization, gap identification and impact-driven tailoring', icon: 'fa-file-lines' },
    'cover-letter': { component: CoverLetterView, title: 'Personalized Cover Letter Agent', subtitle: 'Synthesize profile strengths, resume background, and job requirements', icon: 'fa-envelope-open-text' },
    tracker: { component: TrackerView, title: 'Application Kanban & Deadline Tracker', subtitle: 'Pipeline stages, interview schedule tracking and deadline management', icon: 'fa-table-columns' },
    interview: { component: InterviewView, title: 'AI Mock Interview Simulator', subtitle: 'Role-specific question generation, speech practice and instant answer grading', icon: 'fa-microphone-lines' },
    profile: { component: ProfileView, title: 'Candidate Profile & Career Goals', subtitle: 'Education, skill matrix, projects, target roles and preferred locations', icon: 'fa-user-gear' }
  },

  modalCallback: null,

  async init() {
    this.setupNavigation();
    this.setupGlobalActions();
    this.setupModal();
    window.addEventListener('popstate', () => this.handleRoute());
    window.addEventListener('auth:expired', () => {
      if (this.authenticated) {
        this.authenticated = false;
        this.showAuthPage('login');
      }
    });

    if (API.getToken()) {
      try {
        const profile = await API.getProfile();
        this.showAuthenticatedApp(profile);
        return;
      } catch (error) {
        API.clearToken();
      }
    }

    this.showAuthPage(window.location.pathname === '/signup' ? 'signup' : 'login', true);
  },

  handleRoute() {
    if (this.authenticated) {
      this.showAuthenticatedApp(null);
      return;
    }
    this.showAuthPage(window.location.pathname === '/signup' ? 'signup' : 'login');
  },

  showAuthPage(mode, replaceUrl = false) {
    this.authenticated = false;
    document.getElementById('app-container').hidden = true;
    document.getElementById('auth-screen').hidden = false;
    this.renderAuthPage(mode);

    const path = mode === 'signup' ? '/signup' : '/login';
    if (window.location.pathname !== path) {
      window.history[replaceUrl ? 'replaceState' : 'pushState']({}, '', path);
    }
  },

  renderAuthPage(mode) {
    const panel = document.getElementById('auth-panel');
    const isSignup = mode === 'signup';
    panel.innerHTML = isSignup ? `
      <div class="auth-heading">
        <span class="auth-project-name">AI Job and Internship Automation Platform</span>
        <span class="auth-kicker">CREATE YOUR ACCOUNT</span>
        <h2>Start your journey.</h2>
        <p>Build your profile and let your next opportunity find you.</p>
      </div>
      <form class="auth-form" id="signup-form" novalidate>
        <label class="auth-field">
          <span>Full name</span>
          <span class="auth-input-wrap"><i class="fa-regular fa-user"></i><input id="signup-name" name="name" type="text" placeholder="Your full name" autocomplete="name" minlength="2" maxlength="150" required></span>
        </label>
        <label class="auth-field">
          <span>Email address</span>
          <span class="auth-input-wrap"><i class="fa-regular fa-envelope"></i><input id="signup-email" name="email" type="email" placeholder="you@example.com" autocomplete="email" maxlength="150" required></span>
        </label>
        <label class="auth-field">
          <span>Password</span>
          <span class="auth-input-wrap"><i class="fa-solid fa-lock"></i><input id="signup-password" name="password" type="password" placeholder="At least 6 characters" autocomplete="new-password" minlength="6" maxlength="128" required><button class="password-toggle" type="button" data-toggle-password="signup-password" aria-label="Show password"><i class="fa-regular fa-eye"></i></button></span>
        </label>
        <label class="auth-field">
          <span>Confirm password</span>
          <span class="auth-input-wrap"><i class="fa-solid fa-lock"></i><input id="signup-confirm-password" name="confirm_password" type="password" placeholder="Re-enter your password" autocomplete="new-password" minlength="6" maxlength="128" required><button class="password-toggle" type="button" data-toggle-password="signup-confirm-password" aria-label="Show password"><i class="fa-regular fa-eye"></i></button></span>
        </label>
        <label class="auth-field">
          <span>I am a</span>
          <span class="auth-input-wrap select-wrap"><i class="fa-solid fa-user-graduate"></i>
            <select id="signup-user-type" name="user_type" required>
              <option value="Student">Student</option>
              <option value="Fresher">Fresher</option>
              <option value="Job Seeker">Job Seeker</option>
            </select>
            <i class="fa-solid fa-chevron-down select-chevron"></i>
          </span>
        </label>
        <p class="auth-message" id="auth-message" role="alert"></p>
        <button class="auth-submit" type="submit"><span>Create account</span><i class="fa-solid fa-arrow-right"></i></button>
      </form>
      <p class="auth-switch">Already have an account? <a href="/login" data-auth-route="login">Log in</a></p>
    ` : `
      <div class="auth-heading">
        <span class="auth-project-name">AI Job and Internship Automation Platform</span>
        <span class="auth-kicker">YOUR CAREER, IN MOTION</span>
        <h2>Welcome Back!</h2>
        <p>Your AI-powered career journey starts here.</p>
      </div>
      <form class="auth-form" id="login-form" novalidate>
        <label class="auth-field">
          <span>Email address</span>
          <span class="auth-input-wrap"><i class="fa-regular fa-envelope"></i><input id="login-email" name="email" type="email" placeholder="you@example.com" autocomplete="email" maxlength="150" required></span>
        </label>
        <label class="auth-field">
          <span>Password</span>
          <span class="auth-input-wrap"><i class="fa-solid fa-lock"></i><input id="login-password" name="password" type="password" placeholder="Enter your password" autocomplete="current-password" required><button class="password-toggle" type="button" data-toggle-password="login-password" aria-label="Show password"><i class="fa-regular fa-eye"></i></button></span>
        </label>
        <div class="auth-options">
          <label class="remember-option"><input id="remember-me" name="remember_me" type="checkbox"><span class="custom-checkbox"><i class="fa-solid fa-check"></i></span><span>Remember me</span></label>
          <button type="button" class="forgot-link" id="forgot-password">Forgot password?</button>
        </div>
        <p class="auth-message" id="auth-message" role="alert"></p>
        <button class="auth-submit" type="submit"><span>Log in to your account</span><i class="fa-solid fa-arrow-right"></i></button>
      </form>
      <div class="auth-divider"><span>NEW TO CAREERPILOT?</span></div>
      <p class="auth-switch">Create an account to find your next opportunity. <a href="/signup" data-auth-route="signup">Sign up</a></p>
      <div class="auth-trust"><i class="fa-solid fa-lock"></i> Secure sign-in · Your data is always yours</div>
    `;

    panel.querySelectorAll('[data-toggle-password]').forEach(button => {
      button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.togglePassword);
        const showing = input.type === 'password';
        input.type = showing ? 'text' : 'password';
        button.setAttribute('aria-label', showing ? 'Hide password' : 'Show password');
        button.innerHTML = `<i class="fa-regular ${showing ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
      });
    });

    panel.querySelectorAll('[data-auth-route]').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        this.showAuthPage(link.dataset.authRoute);
      });
    });

    const forgotButton = document.getElementById('forgot-password');
    forgotButton?.addEventListener('click', () => {
      const message = document.getElementById('auth-message');
      message.textContent = 'Password reset is not configured for this installation. Please contact your platform administrator.';
      message.classList.add('auth-message-info');
    });

    const form = document.getElementById(isSignup ? 'signup-form' : 'login-form');
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const message = document.getElementById('auth-message');
      message.textContent = '';
      message.classList.remove('auth-message-info');
      if (!form.reportValidity()) return;

      const submit = form.querySelector('.auth-submit');
      submit.disabled = true;
      submit.classList.add('is-loading');
      try {
        if (isSignup) {
          const password = document.getElementById('signup-password').value;
          const confirmation = document.getElementById('signup-confirm-password').value;
          if (password !== confirmation) {
            throw new Error('Your passwords do not match.');
          }
          await API.register(
            document.getElementById('signup-name').value.trim(),
            document.getElementById('signup-email').value.trim(),
            password,
            document.getElementById('signup-user-type').value
          );
        } else {
          await API.login(
            document.getElementById('login-email').value.trim(),
            document.getElementById('login-password').value,
            document.getElementById('remember-me').checked
          );
        }
        const profile = await API.getProfile();
        this.showAuthenticatedApp(profile);
      } catch (error) {
        message.textContent = error.message || 'We could not complete your request. Please try again.';
      } finally {
        submit.disabled = false;
        submit.classList.remove('is-loading');
      }
    });
  },

  showAuthenticatedApp(profile) {
    this.authenticated = true;
    document.getElementById('auth-screen').hidden = true;
    document.getElementById('app-container').hidden = false;
    if (profile) this.updateUserBadge(profile.name, profile.email);
    if (window.location.pathname !== '/dashboard') {
      window.history.replaceState({}, '', '/dashboard');
    }
    this.navigate('dashboard');
  },

  setupNavigation() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const closeMobileMenu = () => {
      sidebar?.classList.remove('mobile-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    };

    menuToggle?.addEventListener('click', () => {
      const isOpen = sidebar?.classList.toggle('mobile-open');
      menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
      menuToggle.innerHTML = `<i class="fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}"></i>`;
    });

    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const viewId = item.dataset.view;
        if (viewId) {
          this.navigate(viewId);
          closeMobileMenu();
        }
      });
    });
  },

  setupGlobalActions() {
    // Quick sync button
    const syncBtn = document.getElementById('btn-quick-sync');
    if (syncBtn) {
      syncBtn.addEventListener('click', async () => {
        this.showToast('Recalculating 6-factor compatibility scores across all jobs...', 'info');
        this.navigate(this.currentView);
      });
    }

    // Trigger orchestrator button
    const orchBtn = document.getElementById('btn-trigger-orchestrator');
    if (orchBtn) {
      orchBtn.addEventListener('click', () => {
        this.navigate('orchestrator');
      });
    }

    // Logout / Account Switcher
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        API.clearToken();
        this.showAuthPage('login');
      });
    }
  },

  navigate(viewName) {
    if (!this.authenticated) {
      this.showAuthPage('login');
      return;
    }
    if (!this.views[viewName]) return;

    this.currentView = viewName;
    const viewConfig = this.views[viewName];

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.dataset.view === viewName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Update header
    const titleElem = document.getElementById('view-header-title');
    const subtitleElem = document.getElementById('view-header-subtitle');
    if (titleElem && subtitleElem) {
      titleElem.innerHTML = `<i class="fa-solid ${viewConfig.icon}" style="color:#818cf8;"></i> ${viewConfig.title}`;
      subtitleElem.textContent = viewConfig.subtitle;
    }

    // Render component
    const container = document.getElementById('view-container');
    if (container && viewConfig.component) {
      viewConfig.component.render(container);
    }
  },

  runPipelineForJob(jobId) {
    this.navigate('orchestrator');
    setTimeout(() => {
      const container = document.getElementById('view-container');
      if (container && OrchestratorView.runPipeline) {
        OrchestratorView.runPipeline(container, jobId);
      }
    }, 150);
  },

  updateUserBadge(name, email) {
    const nameElem = document.getElementById('sidebar-username');
    const emailElem = document.getElementById('sidebar-useremail');
    const avatarElem = document.getElementById('sidebar-avatar');

    if (nameElem) nameElem.textContent = name || 'Student User';
    if (emailElem) emailElem.textContent = email || 'student@example.com';
    if (avatarElem) {
      const initials = (name || 'AM').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
      avatarElem.textContent = initials;
    }
  },

  /* Modal Helpers */
  setupModal() {
    const backdrop = document.getElementById('app-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const cancelBtn = document.getElementById('modal-cancel-btn');
    const submitBtn = document.getElementById('modal-submit-btn');

    const closeModal = () => {
      backdrop.classList.remove('active');
      this.modalCallback = null;
    };

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    submitBtn.addEventListener('click', () => {
      if (this.modalCallback) {
        this.modalCallback();
      }
      closeModal();
    });
  },

  showModal(title, bodyHtml, onSubmit = null, submitText = 'Save Changes') {
    const backdrop = document.getElementById('app-modal');
    const titleElem = document.getElementById('modal-title');
    const bodyElem = document.getElementById('modal-body');
    const submitBtn = document.getElementById('modal-submit-btn');

    titleElem.textContent = title;
    bodyElem.innerHTML = bodyHtml;
    submitBtn.textContent = submitText;

    if (onSubmit) {
      submitBtn.style.display = 'inline-flex';
      this.modalCallback = onSubmit;
    } else {
      submitBtn.style.display = 'none';
    }

    backdrop.classList.add('active');
  },

  /* Toast Notification */
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-info';

    toast.innerHTML = `
      <i class="fa-solid ${icon}" style="color:${type === 'success' ? '#10b981' : type === 'error' ? '#f43f5e' : '#6366f1'}; font-size:1.1rem;"></i>
      <span style="font-size:0.85rem; font-weight:500;">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
};

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
