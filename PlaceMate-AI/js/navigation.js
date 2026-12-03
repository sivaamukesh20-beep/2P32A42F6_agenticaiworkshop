/**
 * PlaceMate AI - Shared Navigation, Search, Notifications, Settings Modal & Toasts
 */
(function (global) {
  'use strict';

  const SEARCH_INDEX = [
    { label: 'Dashboard Overview', category: 'Home', href: 'index.html' },
    { label: 'Day 1 – Resume Builder & ATS Analyzer', category: 'Day 1', href: 'day1.html' },
    { label: 'ATS Score Simulator & Resume Preview', category: 'Day 1', href: 'day1.html#ats' },
    { label: 'Day 2 – Aptitude & Logical Reasoning', category: 'Day 2', href: 'day2.html' },
    { label: '15-Minute Aptitude Timed Quiz', category: 'Day 2', href: 'day2.html#timed-quiz' },
    { label: 'Day 3 – AI Mock Interview Simulator', category: 'Day 3', href: 'day3.html' },
    { label: 'HR & Technical Interview Questions (STAR)', category: 'Day 3', href: 'day3.html#categories' },
    { label: 'Day 4 – Coding Practice (20 Challenges)', category: 'Day 4', href: 'day4.html' },
    { label: 'Python / Java / C++ / C Practice Editor', category: 'Day 4', href: 'day4.html#editor' },
    { label: 'Day 5 – Placement Analytics & Study Roadmap', category: 'Day 5', href: 'day5.html' },
    { label: '7-Day Study Planner & Daily Tasks', category: 'Day 5', href: 'day5.html#planner' },
    { label: 'Day 6 – Smart AI Workflows & Routing', category: 'Day 6', href: 'day6.html' },
    { label: 'Interactive Workflow Graph Simulator', category: 'Day 6', href: 'day6.html#simulator' },
    { label: 'Day 7 – Smart Placement Assistant Capstone', category: 'Day 7', href: 'day7.html' },
    { label: 'Checkpoints & Human-in-the-Loop Approval', category: 'Day 7', href: 'day7.html#capstone' },
    { label: 'Completion Certificate', category: 'Day 7', href: 'day7.html#certificate' }
  ];

  function getCurrentPageKey() {
    const path = (global.location.pathname || '').split('/').pop().toLowerCase();
    if (!path || path === 'index.html') return 'dashboard';
    const match = path.match(/day([1-7])\.html/);
    return match ? 'day' + match[1] : 'dashboard';
  }

  function showToast(message, type = 'info', duration = 3400) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const icons = {
      success: 'fa-solid fa-circle-check',
      warning: 'fa-solid fa-triangle-exclamation',
      error: 'fa-solid fa-circle-xmark',
      info: 'fa-solid fa-circle-info'
    };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i class="toast-icon ${icons[type] || icons.info}"></i>
      <div style="flex:1">${escapeHtml(message)}</div>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(16px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, duration);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(name) {
    const parts = String(name || 'PM').trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return (parts[0] || 'PM').slice(0, 2).toUpperCase();
  }

  function renderAppShell() {
    const activeKey = getCurrentPageKey();
    const state = global.PlaceMateStorage.loadState();
    const metrics = global.PlaceMateProgress.getDashboardMetrics(state);
    const pcts = metrics.modulePercentages;

    const sidebarEl = document.getElementById('appSidebar');
    if (sidebarEl) {
      const navItems = [
        { key: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-house', href: 'index.html', dot: null },
        ...global.PlaceMateProgress.MODULES_META.map((m) => ({
          key: m.key,
          label: `Day ${m.day} – ${m.shortTitle}`,
          icon: m.icon,
          href: m.href,
          dot: pcts[m.key] >= 100 ? 'done' : pcts[m.key] > 0 ? 'in-progress' : 'none'
        }))
      ];

      sidebarEl.innerHTML = `
        <div class="sidebar-header">
          <a href="index.html" class="brand-link">
            <img src="assets/icons/logo.svg" alt="PlaceMate AI Logo" class="brand-logo">
            <div class="brand-text">
              <span class="brand-name">PlaceMate AI</span>
              <span class="brand-tag">Placement Prep SaaS</span>
            </div>
          </a>
          <button type="button" class="sidebar-close-btn" id="sidebarCloseBtn" aria-label="Close navigation menu">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <nav class="sidebar-nav" aria-label="Main navigation">
          <div class="nav-section-label">Learning Workspace</div>
          ${navItems
            .map(
              (item) => `
            <a href="${item.href}" class="nav-item ${activeKey === item.key ? 'active' : ''}">
              <i class="${item.icon}"></i>
              <span class="nav-text">${escapeHtml(item.label)}</span>
              ${
                item.dot
                  ? `<span class="nav-status-dot ${item.dot}" title="${
                      item.dot === 'done' ? 'Completed' : item.dot === 'in-progress' ? 'In Progress' : 'Not Started'
                    }"></span>`
                  : ''
              }
            </a>`
            )
            .join('')}

          <div class="nav-section-label">Account & Data</div>
          <button type="button" class="nav-item" id="openSettingsNavBtn">
            <i class="fa-solid fa-gear"></i>
            <span class="nav-text">Settings & Profile</span>
          </button>
        </nav>

        <div class="sidebar-footer">
          <div class="sidebar-progress-box">
            <div class="sidebar-progress-top">
              <span>Overall Progress</span>
              <span id="sidebarOverallPct">${metrics.overallProgress}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" id="sidebarOverallBar" style="width:${metrics.overallProgress}%"></div>
            </div>
            <div class="text-xs text-muted mt-1" id="sidebarCompletedText">${metrics.completedModules}/7 modules completed</div>
          </div>
        </div>
      `;
    }

    const topbarEl = document.getElementById('appTopbar');
    if (topbarEl) {
      const profileName = state.profile.name || 'CSE AI/ML Student';
      const profileRole = state.profile.branch || 'B.Tech CSE (AI & ML)';
      const activities = (state.activityLog || []).slice(0, 5);

      topbarEl.innerHTML = `
        <div class="topbar-left">
          <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open navigation menu">
            <i class="fa-solid fa-bars"></i>
          </button>
          <div class="search-box">
            <i class="fa-solid fa-magnifying-glass search-icon"></i>
            <input type="search" id="globalSearchInput" class="search-input" placeholder="Search modules, quizzes, coding problems..." aria-label="Quick search">
            <div class="search-results-dropdown" id="searchResultsDropdown"></div>
          </div>
        </div>

        <div class="topbar-right">
          <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle Light/Dark Mode" title="Toggle Theme">
            <i class="fa-solid fa-moon"></i>
          </button>

          <div class="notif-wrapper">
            <button type="button" class="icon-btn" id="notifBellBtn" aria-label="Notifications">
              <i class="fa-regular fa-bell"></i>
              ${activities.length > 0 ? '<span class="notif-badge"></span>' : ''}
            </button>
            <div class="notif-dropdown" id="notifDropdown">
              <div class="notif-dropdown-header">
                <span>Recent Updates</span>
                <span class="badge badge-primary">${activities.length}</span>
              </div>
              <div class="notif-list">
                ${
                  activities.length
                    ? activities
                        .map(
                          (a) => `
                  <div class="notif-item">
                    <span class="activity-dot"></span>
                    <div>
                      <div class="font-semibold">${escapeHtml(a.module)}</div>
                      <div class="text-muted text-xs">${escapeHtml(a.message)}</div>
                    </div>
                  </div>`
                        )
                        .join('')
                    : '<div class="notif-item text-muted">No recent activity yet. Start Day 1 to begin!</div>'
                }
              </div>
            </div>
          </div>

          <button type="button" class="profile-chip" id="openProfileModalBtn" title="Edit Student Profile & Settings">
            <div class="profile-avatar" id="topbarAvatar">${escapeHtml(getInitials(profileName))}</div>
            <div class="profile-meta">
              <span class="profile-name" id="topbarProfileName">${escapeHtml(profileName)}</span>
              <span class="profile-role">${escapeHtml(profileRole)}</span>
            </div>
          </button>
        </div>
      `;
    }

    ensureSettingsModal();
    bindShellEvents();
    global.PlaceMateTheme.initTheme();
  }

  function ensureSettingsModal() {
    if (document.getElementById('settingsModalBackdrop')) return;
    const modal = document.createElement('div');
    modal.id = 'settingsModalBackdrop';
    modal.className = 'modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'settingsModalTitle');
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <h3 id="settingsModalTitle"><i class="fa-solid fa-sliders"></i> Student Profile & Settings</h3>
          <button type="button" class="icon-btn" id="closeSettingsModalBtn" aria-label="Close modal">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <form id="settingsProfileForm">
          <div class="modal-body">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label" for="settingName">Student Name <span class="req">*</span></label>
                <input type="text" id="settingName" class="form-control" required placeholder="e.g., Ananya Sharma">
              </div>
              <div class="form-group">
                <label class="form-label" for="settingEmail">Email</label>
                <input type="email" id="settingEmail" class="form-control" placeholder="student@college.edu">
              </div>
              <div class="form-group">
                <label class="form-label" for="settingBranch">Specialization</label>
                <input type="text" id="settingBranch" class="form-control" placeholder="B.Tech CSE (AI & ML)">
              </div>
              <div class="form-group">
                <label class="form-label" for="settingRole">Target Role</label>
                <input type="text" id="settingRole" class="form-control" placeholder="Software / AI Engineer">
              </div>
              <div class="form-group full">
                <label class="form-label" for="settingCompany">Target Company (Optional)</label>
                <input type="text" id="settingCompany" class="form-control" placeholder="e.g., Google, Microsoft, TCS Digital">
              </div>
            </div>

            <hr style="border:none;border-top:1px solid var(--border-color);margin:18px 0;">
            <div class="flex-between flex-wrap gap-2">
              <div>
                <div class="font-semibold text-sm">LocalStorage Data Management</div>
                <div class="text-xs text-muted">Export, import a JSON backup, or reset all saved data.</div>
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="button" class="btn btn-secondary btn-sm" id="exportDataBtn">
                  <i class="fa-solid fa-download"></i> Export
                </button>
                <label class="btn btn-secondary btn-sm" style="cursor:pointer" for="importDataInput">
                  <i class="fa-solid fa-upload"></i> Import
                  <input type="file" id="importDataInput" accept="application/json,.json" class="sr-only">
                </label>
                <button type="button" class="btn btn-danger btn-sm" id="resetAllDataBtn">
                  <i class="fa-solid fa-trash"></i> Reset All
                </button>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="cancelSettingsBtn">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Settings</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);
  }

  function openSettingsModal() {
    const state = global.PlaceMateStorage.loadState();
    document.getElementById('settingName').value = state.profile.name || '';
    document.getElementById('settingEmail').value = state.profile.email || '';
    document.getElementById('settingBranch').value = state.profile.branch || '';
    document.getElementById('settingRole').value = state.profile.targetRole || '';
    document.getElementById('settingCompany').value = state.profile.targetCompany || '';
    document.getElementById('settingsModalBackdrop').classList.add('open');
  }

  function closeSettingsModal() {
    const modal = document.getElementById('settingsModalBackdrop');
    if (modal) modal.classList.remove('open');
  }

  function bindShellEvents() {
    const sidebar = document.getElementById('appSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('sidebarCloseBtn');

    function closeSidebar() {
      if (sidebar) sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('show');
    }

    if (mobileBtn && sidebar) {
      mobileBtn.addEventListener('click', () => {
        sidebar.classList.add('open');
        if (overlay) overlay.classList.add('show');
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
    if (overlay) overlay.addEventListener('click', closeSidebar);

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => global.PlaceMateTheme.toggleTheme());
    }

    // Notifications Dropdown
    const notifBtn = document.getElementById('notifBellBtn');
    const notifDropdown = document.getElementById('notifDropdown');
    if (notifBtn && notifDropdown) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDropdown.classList.toggle('open');
      });
    }

    // Quick Search
    const searchInput = document.getElementById('globalSearchInput');
    const searchDropdown = document.getElementById('searchResultsDropdown');
    if (searchInput && searchDropdown) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) {
          searchDropdown.classList.remove('open');
          searchDropdown.innerHTML = '';
          return;
        }
        const matches = SEARCH_INDEX.filter(
          (item) => item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
        ).slice(0, 7);

        if (!matches.length) {
          searchDropdown.innerHTML = '<div class="search-result-item text-muted">No matching modules or topics found.</div>';
        } else {
          searchDropdown.innerHTML = matches
            .map(
              (m) => `
            <a href="${m.href}" class="search-result-item">
              <span class="search-result-badge">${escapeHtml(m.category)}</span>
              <span class="text-sm font-semibold">${escapeHtml(m.label)}</span>
            </a>`
            )
            .join('');
        }
        searchDropdown.classList.add('open');
      });
    }

    if (!document.body.dataset.globalPopoversBound) {
      document.body.dataset.globalPopoversBound = '1';
      document.addEventListener('click', (e) => {
        const nDrop = document.getElementById('notifDropdown');
        const nBtn = document.getElementById('notifBellBtn');
        if (nDrop && nBtn && !nDrop.contains(e.target) && !nBtn.contains(e.target)) {
          nDrop.classList.remove('open');
        }
        const sDrop = document.getElementById('searchResultsDropdown');
        const sInp = document.getElementById('globalSearchInput');
        if (sDrop && sInp && !sDrop.contains(e.target) && e.target !== sInp) {
          sDrop.classList.remove('open');
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSettingsModal();
      });
    }

    // Settings Modal triggers
    const openNavBtn = document.getElementById('openSettingsNavBtn');
    const openProfileBtn = document.getElementById('openProfileModalBtn');
    const closeModalBtn = document.getElementById('closeSettingsModalBtn');
    const cancelBtn = document.getElementById('cancelSettingsBtn');
    const form = document.getElementById('settingsProfileForm');
    const exportBtn = document.getElementById('exportDataBtn');
    const importInput = document.getElementById('importDataInput');
    const resetBtn = document.getElementById('resetAllDataBtn');

    if (openNavBtn) openNavBtn.addEventListener('click', openSettingsModal);
    if (openProfileBtn) openProfileBtn.addEventListener('click', openSettingsModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeSettingsModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeSettingsModal);

    if (form && !form.dataset.bound) {
      form.dataset.bound = '1';
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('settingName').value.trim();
        if (!name) {
          showToast('Student Name cannot be empty.', 'error');
          return;
        }
        global.PlaceMateStorage.updateSection('profile', (prev) => ({
          ...prev,
          name,
          email: document.getElementById('settingEmail').value.trim(),
          branch: document.getElementById('settingBranch').value.trim() || 'B.Tech CSE (AI & ML)',
          targetRole: document.getElementById('settingRole').value.trim() || 'Software & AI/ML Engineer',
          targetCompany: document.getElementById('settingCompany').value.trim()
        }));
        global.PlaceMateStorage.addActivity('Profile', `Updated student profile for ${name}`);
        closeSettingsModal();
        renderAppShell();
        showToast('Student profile saved successfully!', 'success');
      });
    }

    if (exportBtn && !exportBtn.dataset.bound) {
      exportBtn.dataset.bound = '1';
      exportBtn.addEventListener('click', () => {
        const dataStr = global.PlaceMateStorage.exportData();
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'placemate-ai-backup.json';
        a.click();
        URL.revokeObjectURL(url);
        showToast('Progress backup downloaded as JSON.', 'success');
      });
    }

    if (importInput && !importInput.dataset.bound) {
      importInput.dataset.bound = '1';
      importInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            global.PlaceMateStorage.importData(String(reader.result || ''));
            closeSettingsModal();
            showToast('Backup imported successfully! Reloading...', 'success');
            setTimeout(() => global.location.reload(), 500);
          } catch (err) {
            showToast('Invalid JSON backup file.', 'error');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });
    }

    if (resetBtn && !resetBtn.dataset.bound) {
      resetBtn.dataset.bound = '1';
      resetBtn.addEventListener('click', () => {
        if (global.confirm('Reset all PlaceMate AI progress, resume, scores, and tasks? This cannot be undone.')) {
          global.PlaceMateStorage.resetAllData();
          closeSettingsModal();
          showToast('All LocalStorage data has been reset.', 'warning');
          setTimeout(() => global.location.reload(), 500);
        }
      });
    }
  }

  function refreshSidebarProgress() {
    const metrics = global.PlaceMateProgress.getDashboardMetrics();
    const pcts = metrics.modulePercentages;
    const pctEl = document.getElementById('sidebarOverallPct');
    const barEl = document.getElementById('sidebarOverallBar');
    const compEl = document.getElementById('sidebarCompletedText');
    if (pctEl) pctEl.textContent = metrics.overallProgress + '%';
    if (barEl) barEl.style.width = metrics.overallProgress + '%';
    if (compEl) compEl.textContent = `${metrics.completedModules}/7 modules completed`;

    global.PlaceMateProgress.MODULES_META.forEach((m) => {
      const link = document.querySelector(`#appSidebar a.nav-item[href="${m.href}"] .nav-status-dot`);
      if (link) {
        const p = pcts[m.key];
        link.className = `nav-status-dot ${p >= 100 ? 'done' : p > 0 ? 'in-progress' : 'none'}`;
        link.title = p >= 100 ? 'Completed' : p > 0 ? 'In Progress' : 'Not Started';
      }
    });
  }

  function activateTabByHash() {
    const hash = (global.location.hash || '').replace(/^#/, '').toLowerCase();
    if (!hash) return;
    const hashMap = {
      ats: 'tab-ats',
      'timed-quiz': 'tab-timed',
      categories: 'tab-simulator',
      planner: 'tab-planner',
      simulator: 'tab-wf-sim',
      capstone: 'tab-capstone',
      certificate: 'tab-certificate'
    };
    const targetTab = hashMap[hash] || hash;
    const btn = document.querySelector(`.tab-btn[data-tab="${targetTab}"]`);
    if (btn) btn.click();
  }

  function initTabs(containerSelector = document) {
    const bars = containerSelector.querySelectorAll('.tabs-bar');
    bars.forEach((bar) => {
      const buttons = bar.querySelectorAll('.tab-btn[data-tab]');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-tab');
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const parent = bar.parentElement;
          parent.querySelectorAll(':scope > .tab-panel').forEach((panel) => {
            panel.classList.toggle('active', panel.id === targetId);
          });
        });
      });
    });
    activateTabByHash();
  }

  global.showToast = showToast;
  global.PlaceMateUI = {
    escapeHtml,
    renderAppShell,
    refreshSidebarProgress,
    openSettingsModal,
    initTabs,
    showToast
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderAppShell();
    initTabs();
  });

  global.addEventListener('hashchange', activateTabByHash);
  global.addEventListener('placemate:state-updated', refreshSidebarProgress);
})(window);
