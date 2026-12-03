/**
 * PlaceMate AI - Theme Manager (Light / Dark Mode)
 */
(function (global) {
  'use strict';

  function getTheme() {
    const state = global.PlaceMateStorage.loadState();
    return state.theme === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (toggleBtn) {
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.className = normalized === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }
      toggleBtn.setAttribute('title', normalized === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      toggleBtn.setAttribute('aria-label', normalized === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    }
    global.dispatchEvent(new CustomEvent('placemate:theme-changed', { detail: { theme: normalized } }));
  }

  function toggleTheme() {
    const current = getTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    const state = global.PlaceMateStorage.loadState();
    state.theme = next;
    global.PlaceMateStorage.saveState(state);
    applyTheme(next);
    if (typeof global.showToast === 'function') {
      global.showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
    }
  }

  function initTheme() {
    applyTheme(getTheme());
  }

  global.PlaceMateTheme = {
    getTheme,
    applyTheme,
    toggleTheme,
    initTheme
  };
})(window);
