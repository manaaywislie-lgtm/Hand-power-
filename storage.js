/**
 * MLBB Hero Hub - Storage Module
 * Handles LocalStorage operations for favorites, history, and user data
 */

const STORAGE_KEYS = {
  FAVORITES: 'mlbb_favorites',
  RECENTLY_VIEWED: 'mlbb_recently_viewed',
  RECENT_SEARCHES: 'mlbb_recent_searches',
  USER_PROFILE: 'mlbb_user_profile',
  THEME: 'mlbb_theme',
  LANGUAGE: 'mlbb_language'
};

const Storage = {
  // Favorites
  getFavorites() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading favorites:', e);
      return [];
    }
  },

  addFavorite(heroId) {
    const favorites = this.getFavorites();
    if (!favorites.includes(heroId)) {
      favorites.push(heroId);
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      return true;
    }
    return false;
  },

  removeFavorite(heroId) {
    const favorites = this.getFavorites();
    const index = favorites.indexOf(heroId);
    if (index > -1) {
      favorites.splice(index, 1);
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      return true;
    }
    return false;
  },

  isFavorite(heroId) {
    return this.getFavorites().includes(heroId);
  },

  toggleFavorite(heroId) {
    if (this.isFavorite(heroId)) {
      this.removeFavorite(heroId);
      return false;
    } else {
      this.addFavorite(heroId);
      return true;
    }
  },

  // Recently Viewed
  getRecentlyViewed() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RECENTLY_VIEWED);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  addRecentlyViewed(heroId) {
    let viewed = this.getRecentlyViewed();
    viewed = viewed.filter(id => id !== heroId);
    viewed.unshift(heroId);
    if (viewed.length > 20) viewed = viewed.slice(0, 20);
    localStorage.setItem(STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(viewed));
  },

  clearRecentlyViewed() {
    localStorage.removeItem(STORAGE_KEYS.RECENTLY_VIEWED);
  },

  // Recent Searches
  getRecentSearches() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RECENT_SEARCHES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  addRecentSearch(query) {
    if (!query || query.trim().length < 2) return;
    let searches = this.getRecentSearches();
    const trimmed = query.trim().toLowerCase();
    searches = searches.filter(s => s.toLowerCase() !== trimmed);
    searches.unshift(trimmed);
    if (searches.length > 10) searches = searches.slice(0, 10);
    localStorage.setItem(STORAGE_KEYS.RECENT_SEARCHES, JSON.stringify(searches));
  },

  clearRecentSearches() {
    localStorage.removeItem(STORAGE_KEYS.RECENT_SEARCHES);
  },

  // User Profile
  getUserProfile() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  },

  setUserProfile(profile) {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  },

  clearUserProfile() {
    localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
  },

  // Theme
  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  },

  setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
  },

  // Language
  getLanguage() {
    return localStorage.getItem(STORAGE_KEYS.LANGUAGE) || 'en';
  },

  setLanguage(lang) {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  },

  // Clear all data
  clearAll() {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },

  // Export data
  exportData() {
    const data = {};
    Object.values(STORAGE_KEYS).forEach(key => {
      data[key] = localStorage.getItem(key);
    });
    return JSON.stringify(data, null, 2);
  },

  // Import data
  importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null) {
          localStorage.setItem(key, value);
        }
      });
      return true;
    } catch (e) {
      console.error('Error importing data:', e);
      return false;
    }
  }
};

// Make available globally
window.Storage = Storage;
