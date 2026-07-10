/**
 * MLBB Hero Hub - Theme Module
 * Handles dark/light mode and theme preferences
 */

const Theme = {
  init() {
    const savedTheme = Storage.getTheme();
    this.apply(savedTheme);
    this.setupToggle();
  },

  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    Storage.setTheme(theme);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      toggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  },

  toggle() {
    const current = Storage.getTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    this.apply(next);

    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
  },

  setupToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => this.toggle());
    }
  },

  isDark() {
    return Storage.getTheme() === 'dark';
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  Theme.init();
});

window.Theme = Theme;
