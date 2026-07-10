/**
 * MLBB Hero Hub - Ranking Module
 * Handles ranking table and tier filtering
 */

const Ranking = {
  rankingsData: [],
  heroesData: [],
  currentFilter: 'all',

  async init() {
    await this.loadData();
    this.renderTable();
    this.setupFilters();
  },

  async loadData() {
    try {
      const [rankingsRes, heroesRes] = await Promise.all([
        fetch('data/rankings.json'),
        fetch('data/heroes.json')
      ]);

      const rankingsJson = await rankingsRes.json();
      const heroesJson = await heroesRes.json();

      this.rankingsData = rankingsJson.rankings || [];
      this.heroesData = heroesJson.heroes || [];
    } catch (e) {
      console.error('Failed to load ranking data:', e);
    }
  },

  getHeroById(id) {
    return this.heroesData.find(h => h.id === id) || {};
  },

  renderTable(filter = 'all') {
    const tbody = document.getElementById('ranking-tbody');
    if (!tbody) return;

    let filtered = this.rankingsData;
    if (filter !== 'all') {
      filtered = this.rankingsData.filter(r => r.tier === filter);
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
            No heroes found in this tier.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map((ranking, index) => {
      const hero = this.getHeroById(ranking.heroId);
      const trendIcon = ranking.trend === 'up' ? '📈' : ranking.trend === 'down' ? '📉' : '➡️';
      const trendColor = ranking.trend === 'up' ? 'var(--success)' : ranking.trend === 'down' ? 'var(--danger)' : 'var(--text-muted)';

      return `
        <tr style="animation: fadeInUp 0.3s ease forwards; animation-delay: ${index * 0.03}s; opacity: 0;">
          <td class="rank-cell rank-${ranking.rank <= 3 ? ranking.rank : ''}">${ranking.rank}</td>
          <td>
            <div class="hero-cell">
              <div style="width: 40px; height: 40px; border-radius: 10px; background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card)); display: flex; align-items: center; justify-content: center; font-size: 1.3rem;">
                ${this.getRoleIcon(hero.role)}
              </div>
              <div>
                <div class="hero-name">${hero.name || 'Unknown'}</div>
                <div class="hero-role">${hero.role || ''} · ${hero.lane || ''}</div>
              </div>
            </div>
          </td>
          <td><span class="rank-badge rank-${ranking.tier.toLowerCase().replace('+', '-plus')}">${ranking.tier}</span></td>
          <td style="color: var(--success); font-weight: 600;">${ranking.winRate}%</td>
          <td>${ranking.pickRate}%</td>
          <td style="color: var(--danger);">${ranking.banRate}%</td>
          <td style="color: ${trendColor};">${trendIcon}</td>
        </tr>
      `;
    }).join('');
  },

  setupFilters() {
    const filterContainer = document.getElementById('ranking-filters');
    if (!filterContainer) return;

    const tiers = ['all', 'S+', 'S', 'A', 'B', 'C'];

    filterContainer.innerHTML = tiers.map(tier => `
      <button class="role-tab ${tier === 'all' ? 'active' : ''}" data-tier="${tier}" onclick="Ranking.filter('${tier}')">
        ${tier === 'all' ? 'All Tiers' : tier}
      </button>
    `).join('');
  },

  filter(tier) {
    this.currentFilter = tier;

    // Update active state
    document.querySelectorAll('#ranking-filters .role-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tier === tier);
    });

    this.renderTable(tier);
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
  }
};

window.Ranking = Ranking;
