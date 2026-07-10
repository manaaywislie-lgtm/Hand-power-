/**
 * MLBB Hero Hub - Search Module
 * Handles hero search functionality
 */

const Search = {
  heroesData: [],
  searchInput: null,
  searchResults: null,
  debounceTimer: null,

  async init() {
    this.searchInput = document.getElementById('hero-search');
    this.searchResults = document.getElementById('search-results');

    if (!this.searchInput) return;

    // Load heroes data
    try {
      const response = await fetch('data/heroes.json');
      const data = await response.json();
      this.heroesData = data.heroes || [];
    } catch (e) {
      console.error('Failed to load heroes data:', e);
    }

    this.setupEventListeners();
  },

  setupEventListeners() {
    this.searchInput.addEventListener('input', (e) => {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = setTimeout(() => {
        this.handleSearch(e.target.value);
      }, 300);
    });

    this.searchInput.addEventListener('focus', () => {
      if (this.searchInput.value.length >= 2) {
        this.showResults(this.searchInput.value);
      }
    });

    // Close search results on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-container')) {
        this.hideResults();
      }
    });

    // Handle search form submission
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = this.searchInput.value.trim();
        if (query.length >= 2) {
          Storage.addRecentSearch(query);
          window.location.href = `hero.html?search=${encodeURIComponent(query)}`;
        }
      });
    }
  },

  handleSearch(query) {
    if (query.length < 2) {
      this.hideResults();
      return;
    }
    this.showResults(query);
  },

  showResults(query) {
    const results = this.searchHeroes(query);

    if (!this.searchResults) return;

    if (results.length === 0) {
      this.searchResults.innerHTML = `
        <div class="search-no-results" style="padding: 16px; color: var(--text-muted); text-align: center;">
          No heroes found for "${query}"
        </div>
      `;
      this.searchResults.style.display = 'block';
      return;
    }

    const html = results.slice(0, 8).map(hero => `
      <a href="hero.html?id=${hero.id}" class="search-result-item" style="
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 16px;
        color: var(--text-white);
        text-decoration: none;
        transition: background 0.15s;
        border-bottom: 1px solid var(--border-color);
      " onmouseover="this.style.background='var(--bg-elevated)'" onmouseout="this.style.background='transparent'">
        <div style="width: 36px; height: 36px; border-radius: 8px; background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card)); display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
          ${this.getRoleIcon(hero.role)}
        </div>
        <div style="flex: 1; min-width: 0;">
          <div style="font-weight: 600; font-size: 0.9rem;">${hero.name}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: capitalize;">${hero.role} · ${hero.lane}</div>
        </div>
        <span class="rank-badge rank-${hero.tier.toLowerCase().replace('+', '-plus')}" style="font-size: 0.65rem;">${hero.tier}</span>
      </a>
    `).join('');

    this.searchResults.innerHTML = html;
    this.searchResults.style.display = 'block';
  },

  hideResults() {
    if (this.searchResults) {
      this.searchResults.style.display = 'none';
    }
  },

  searchHeroes(query) {
    const lowerQuery = query.toLowerCase();
    return this.heroesData.filter(hero => 
      hero.name.toLowerCase().includes(lowerQuery) ||
      hero.role.toLowerCase().includes(lowerQuery) ||
      hero.lane.toLowerCase().includes(lowerQuery) ||
      hero.id.toLowerCase().includes(lowerQuery)
    );
  },

  getRoleIcon(role) {
    const icons = {
      tank: '🛡️',
      fighter: '⚔️',
      assassin: '🗡️',
      mage: '🔮',
      marksman: '🏹',
      support: '💚'
    };
    return icons[role] || '⭐';
  },

  // Global search function for hero page
  async search(query) {
    if (!this.heroesData.length) {
      try {
        const response = await fetch('data/heroes.json');
        const data = await response.json();
        this.heroesData = data.heroes || [];
      } catch (e) {
        return [];
      }
    }
    return this.searchHeroes(query);
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  Search.init();
});

window.Search = Search;
