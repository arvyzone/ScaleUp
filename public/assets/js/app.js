// App Logic: Auth, Progress, UI State

const App = {
  state: {
    user: JSON.parse(localStorage.getItem('scaleup_user')) || null,
    progress: JSON.parse(localStorage.getItem('scaleup_progress')) || {}
  },

  init() {
    this.renderHeader();
    this.setupEventListeners();
    this.checkPageAccess();
  },

  setupEventListeners() {
    // Login Modal Triggers
    document.querySelectorAll('.js-open-login').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('loginModal').classList.add('active');
      });
    });

    // Close Modal
    document.querySelectorAll('.js-close-modal').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.closest('.su-modal').classList.remove('active');
      });
    });

    // Login Form Submit
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('userName').value;
        const role = document.getElementById('userRole').value;
        this.login(name, role);
      });
    }

    // Logout
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('js-logout')) {
        this.logout();
      }
    });

    // Module Completion
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('js-mark-complete')) {
        const quadrantId = e.target.dataset.quadrant;
        const moduleId = e.target.dataset.module;
        this.markComplete(quadrantId, moduleId);
      }
    });
  },

  renderHeader() {
    const authContainer = document.getElementById('authContainer');
    if (!authContainer) return;

    if (this.state.user) {
      authContainer.innerHTML = `
        <span class="su-auth-user">Hi, ${this.state.user.name} (${this.state.user.role})</span>
        <button class="btn btn-secondary js-logout" style="margin-left: 1rem; padding: 0.5rem 1rem; font-size: 0.8rem;">Sign Out</button>
      `;
    } else {
      authContainer.innerHTML = `
        <button class="btn btn-primary js-open-login">Sign In / Register</button>
      `;
    }
  },

  login(name, role) {
    this.state.user = { name, role };
    localStorage.setItem('scaleup_user', JSON.stringify(this.state.user));
    document.getElementById('loginModal').classList.remove('active');
    this.renderHeader();
    this.checkPageAccess(); // Refresh page state
    window.location.reload(); // Simple reload to update UI state
  },

  logout() {
    this.state.user = null;
    localStorage.removeItem('scaleup_user');
    this.renderHeader();
    window.location.href = '/';
  },

  markComplete(quadrantId, moduleId) {
    if (!this.state.progress[quadrantId]) {
      this.state.progress[quadrantId] = {};
    }
    this.state.progress[quadrantId][moduleId] = 'completed';
    localStorage.setItem('scaleup_progress', JSON.stringify(this.state.progress));
    
    // Update UI
    const btn = document.querySelector(`.js-mark-complete[data-module="${moduleId}"]`);
    if (btn) {
      btn.textContent = 'Completed';
      btn.disabled = true;
      btn.classList.add('btn-secondary');
      btn.classList.remove('btn-primary');
    }
    
    const badge = document.querySelector(`.js-badge[data-module="${moduleId}"]`);
    if (badge) {
      badge.textContent = 'Completed';
      badge.classList.add('completed');
    }
  },

  checkPageAccess() {
    const modulesContainer = document.getElementById('modulesContainer');
    const lockedMessage = document.getElementById('lockedMessage');

    if (!modulesContainer) return;

    if (this.state.user) {
      modulesContainer.style.display = 'grid';
      if (lockedMessage) lockedMessage.style.display = 'none';
      this.renderProgress();
    } else {
      modulesContainer.style.display = 'none'; // Or show locked state
      if (lockedMessage) lockedMessage.style.display = 'block';
    }
  },

  renderProgress() {
    // Update buttons and badges based on stored progress
    for (const quadrantId in this.state.progress) {
      for (const moduleId in this.state.progress[quadrantId]) {
        if (this.state.progress[quadrantId][moduleId] === 'completed') {
          const btn = document.querySelector(`.js-mark-complete[data-module="${moduleId}"]`);
          const badge = document.querySelector(`.js-badge[data-module="${moduleId}"]`);
          
          if (btn) {
            btn.textContent = 'Completed';
            btn.disabled = true;
          }
          if (badge) {
            badge.textContent = 'Completed';
            badge.classList.add('completed');
          }
        }
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
