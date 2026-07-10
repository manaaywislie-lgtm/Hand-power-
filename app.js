/**
 * MLBB Hero Hub - Main Application Module
 * Core functionality shared across all pages
 */

const App = {
  heroesData: [],
  currentPage: '',

  async init() {
    this.currentPage = document.body.dataset.page || '';
    await this.loadHeroesData();
    this.setupNavigation();
    this.setupMobileMenu();
    this.setupScrollEffects();
    this.renderFooter();
    this.initPageSpecific();
  },

  async loadHeroesData() {
    try {
      const response = await fetch('data/heroes.json');
      const data = await response.json();
      this.heroesData = data.heroes || [];
    } catch (e) {
      console.error('Failed to load heroes:', e);
    }
  },

  setupNavigation() {
    // Highlight current page in nav
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, .mobile-nav-link, .bottom-nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 10);
      });
    }
  },

  setupMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        mobileNav.classList.toggle('open');
        document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
      });

      // Close menu on link click
      mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          menuBtn.classList.remove('active');
          mobileNav.classList.remove('open');
          document.body.style.overflow = '';
        });
      });
    }
  },

  setupScrollEffects() {
    // Reveal on scroll
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
  },

  renderFooter() {
    const footer = document.querySelector('.footer');
    if (!footer) return;

    const year = new Date().getFullYear();
    footer.innerHTML = `
      <div class="footer-logo">
        <div class="logo-icon" style="width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, var(--primary-blue), #1D4ED8); display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">⚔️</div>
        <span>MLBB Hero Hub</span>
      </div>
      <p class="footer-text">
        MLBB Hero Hub is an unofficial fan-made resource for Mobile Legends: Bang Bang players. 
        All hero names, images, and game content are property of Moonton.
      </p>
      <div class="footer-links">
        <a href="about.html" class="footer-link">About</a>
        <a href="news.html" class="footer-link">News</a>
        <a href="ranking.html" class="footer-link">Rankings</a>
        <a href="skins.html" class="footer-link">Skins</a>
      </div>
      <p class="footer-copy">© ${year} MLBB Hero Hub. All rights reserved. Not affiliated with Moonton.</p>
    `;
  },

  initPageSpecific() {
    switch (this.currentPage) {
      case 'index':
        this.initHomePage();
        break;
      case 'hero':
        this.initHeroPage();
        break;
      case 'ranking':
        this.initRankingPage();
        break;
      case 'dashboard':
        this.initDashboardPage();
        break;
      case 'skins':
        this.initSkinsPage();
        break;
      case 'news':
        this.initNewsPage();
        break;
      case 'history':
        this.initHistoryPage();
        break;
      case 'counter':
        this.initCounterPage();
        break;
      case 'builds':
        this.initBuildsPage();
        break;
      case 'profile':
        this.initProfilePage();
        break;
      case 'login':
        this.initLoginPage();
        break;
      case 'about':
        this.initAboutPage();
        break;
    }
  },

  // Home Page
  initHomePage() {
    this.renderFeaturedHeroes();
    this.renderTopRanked();
    this.renderRecentNews();
    this.renderUpcomingSkins();
  },

  renderFeaturedHeroes() {
    const container = document.getElementById('featured-heroes');
    if (!container) return;

    const featured = this.heroesData.slice(0, 6);
    container.innerHTML = featured.map((hero, i) => this.createHeroCard(hero, i)).join('');
  },

  renderTopRanked() {
    const container = document.getElementById('top-ranked');
    if (!container) return;

    const topHeroes = this.heroesData.filter(h => ['S+', 'S'].includes(h.tier)).slice(0, 5);
    container.innerHTML = topHeroes.map((hero, i) => `
      <a href="hero.html?id=${hero.id}" class="news-card" style="animation: fadeInUp 0.4s ease forwards; animation-delay: ${i * 0.1}s; opacity: 0;">
        <div style="width: 60px; height: 60px; border-radius: 12px; background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card)); display: flex; align-items: center; justify-content: center; font-size: 1.8rem; flex-shrink: 0;">
          ${this.getRoleIcon(hero.role)}
        </div>
        <div class="news-card-content">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
            <span class="rank-badge rank-${hero.tier.toLowerCase().replace('+', '-plus')}" style="font-size: 0.65rem;">${hero.tier}</span>
            <span style="font-size: 0.75rem; color: var(--text-muted); text-transform: capitalize;">${hero.role}</span>
          </div>
          <div class="news-card-title">${hero.name}</div>
          <div style="font-size: 0.8rem; color: var(--text-gray);">${hero.lane} lane · ${hero.difficulty}</div>
        </div>
      </a>
    `).join('');
  },

  async renderRecentNews() {
    const container = document.getElementById('recent-news');
    if (!container) return;

    try {
      const response = await fetch('data/news.json');
      const data = await response.json();
      const news = (data.news || []).slice(0, 4);

      container.innerHTML = news.map((item, i) => `
        <a href="news.html#${item.id}" class="news-card" style="animation: fadeInUp 0.4s ease forwards; animation-delay: ${i * 0.1}s; opacity: 0;">
          <div style="width: 80px; height: 60px; border-radius: 8px; background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card)); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; flex-shrink: 0;">
            📰
          </div>
          <div class="news-card-content">
            <span class="news-card-tag ${item.tag}">${item.tag}</span>
            <div class="news-card-title">${item.title}</div>
            <div class="news-card-date">${this.formatDate(item.date)}</div>
          </div>
        </a>
      `).join('');
    } catch (e) {
      console.error('Failed to load news:', e);
    }
  },

  async renderUpcomingSkins() {
    const container = document.getElementById('upcoming-skins');
    if (!container) return;

    try {
      const response = await fetch('data/skins.json');
      const data = await response.json();
      const skins = (data.skins || []).slice(0, 4);

      container.innerHTML = skins.map((skin, i) => `
        <div class="skin-card" style="animation: fadeInUp 0.4s ease forwards; animation-delay: ${i * 0.1}s; opacity: 0;">
          <div class="skin-card-img" style="background: linear-gradient(135deg, ${this.getSkinGradient(skin.category)}); display: flex; align-items: center; justify-content: center; font-size: 3rem;">
            ✨
          </div>
          <span class="skin-card-badge ${skin.category}">${skin.category}</span>
          <div class="skin-card-info">
            <div class="skin-card-hero">${skin.heroName}</div>
            <div class="skin-card-name">${skin.skinName}</div>
            <div class="skin-card-date">
              <span>📅</span>
              <span>${this.formatDate(skin.expectedRelease)}</span>
            </div>
          </div>
        </div>
      `).join('');
    } catch (e) {
      console.error('Failed to load skins:', e);
    }
  },

  // Hero Page
  initHeroPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const heroId = urlParams.get('id');
    const searchQuery = urlParams.get('search');

    if (heroId) {
      this.loadHeroDetail(heroId);
    } else if (searchQuery) {
      this.renderSearchResults(searchQuery);
    } else {
      this.renderHeroDatabase();
    }
  },

  renderHeroDatabase() {
    const container = document.getElementById('hero-database');
    if (!container) return;

    this.renderHeroGrid(this.heroesData, container);
    this.setupRoleFilter();
  },

  renderHeroGrid(heroes, container) {
    if (heroes.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 16px;">🔍</div>
          <p>No heroes found matching your criteria.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = heroes.map((hero, i) => this.createHeroCard(hero, i)).join('');
  },

  createHeroCard(hero, index = 0) {
    const isFav = Storage.isFavorite(hero.id);
    return `
      <div class="hero-card hero-card-enter" style="animation-delay: ${index * 0.03}s;" data-hero-id="${hero.id}">
        <a href="hero.html?id=${hero.id}" style="text-decoration: none; color: inherit;" onclick="Storage.addRecentlyViewed('${hero.id}')">
          <div class="hero-card-img" style="background: linear-gradient(135deg, ${this.getRoleGradient(hero.role)}); display: flex; align-items: center; justify-content: center; font-size: 2.5rem;">
            ${this.getRoleIcon(hero.role)}
          </div>
        </a>
        <button class="hero-card-overlay ${isFav ? 'favorited' : ''}" onclick="event.preventDefault(); App.toggleFavorite('${hero.id}', this)" aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}">
          ${isFav ? '❤️' : '🤍'}
        </button>
        <div class="hero-card-info">
          <div class="hero-card-name">${hero.name}</div>
          <span class="hero-card-role ${hero.role}">${hero.role}</span>
        </div>
      </div>
    `;
  },

  toggleFavorite(heroId, btn) {
    const isNowFav = Storage.toggleFavorite(heroId);
    btn.classList.toggle('favorited', isNowFav);
    btn.innerHTML = isNowFav ? '❤️' : '🤍';
    btn.setAttribute('aria-label', isNowFav ? 'Remove from favorites' : 'Add to favorites');

    App.showToast(isNowFav ? 'Added to favorites!' : 'Removed from favorites', isNowFav ? 'success' : 'info');
  },

  setupRoleFilter() {
    const filterContainer = document.getElementById('role-filters');
    if (!filterContainer) return;

    const roles = ['all', 'tank', 'fighter', 'assassin', 'mage', 'marksman', 'support'];

    filterContainer.innerHTML = roles.map(role => `
      <button class="role-tab ${role === 'all' ? 'active' : ''}" data-role="${role}" onclick="App.filterByRole('${role}')">
        ${role === 'all' ? 'All Roles' : this.capitalize(role)}
      </button>
    `).join('');
  },

  filterByRole(role) {
    const container = document.getElementById('hero-database');
    if (!container) return;

    document.querySelectorAll('#role-filters .role-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.role === role);
    });

    const filtered = role === 'all' 
      ? this.heroesData 
      : this.heroesData.filter(h => h.role === role);

    this.renderHeroGrid(filtered, container);
  },

  async loadHeroDetail(heroId) {
    const hero = this.heroesData.find(h => h.id === heroId);
    if (!hero) {
      document.getElementById('hero-detail-content').innerHTML = `
        <div style="text-align: center; padding: 80px 20px;">
          <div style="font-size: 4rem; margin-bottom: 20px;">😕</div>
          <h2 style="margin-bottom: 12px;">Hero Not Found</h2>
          <p style="color: var(--text-muted);">The hero you're looking for doesn't exist in our database.</p>
          <a href="hero.html" class="btn btn-primary" style="margin-top: 24px;">Browse All Heroes</a>
        </div>
      `;
      return;
    }

    Storage.addRecentlyViewed(heroId);

    // Load counter and build data
    let counterData = null;
    let buildData = null;

    try {
      const [countersRes, buildsRes] = await Promise.all([
        fetch('data/counters.json'),
        fetch('data/builds.json')
      ]);
      const countersJson = await countersRes.json();
      const buildsJson = await buildsRes.json();
      counterData = countersJson.counters?.[heroId];
      buildData = buildsJson.builds?.[heroId];
    } catch (e) {
      console.error('Failed to load hero details:', e);
    }

    const isFav = Storage.isFavorite(heroId);

    document.getElementById('hero-detail-content').innerHTML = `
      <div class="hero-detail-header">
        <div class="hero-detail-bg"></div>
        <div class="hero-detail-content">
          <div class="hero-detail-img hero-glow" style="background: linear-gradient(135deg, ${this.getRoleGradient(hero.role)}); display: flex; align-items: center; justify-content: center; font-size: 4rem;">
            ${this.getRoleIcon(hero.role)}
          </div>
          <div>
            <h1 class="hero-detail-name">${hero.name}</h1>
            <div class="hero-detail-meta">
              <span class="hero-card-role ${hero.role}">${hero.role}</span>
              <span class="rank-badge rank-${hero.tier.toLowerCase().replace('+', '-plus')}">${hero.tier}</span>
              <span style="padding: 4px 10px; background: var(--bg-elevated); border-radius: 6px; font-size: 0.8rem; color: var(--text-gray);">${hero.lane} lane</span>
              <span style="padding: 4px 10px; background: var(--bg-elevated); border-radius: 6px; font-size: 0.8rem; color: var(--text-gray);">Difficulty: ${hero.difficulty}</span>
            </div>
            <button class="btn ${isFav ? 'btn-secondary' : 'btn-primary'}" onclick="App.toggleFavorite('${hero.id}', this)" id="hero-fav-btn" style="margin-top: 12px;">
              ${isFav ? '❤️ Favorited' : '🤍 Add to Favorites'}
            </button>
          </div>
        </div>
      </div>

      ${buildData ? `
      <div class="hero-detail-section">
        <h2 class="hero-detail-section-title">
          <span style="width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, var(--primary-blue), #1D4ED8); display: flex; align-items: center; justify-content: center; font-size: 1rem;">⚔️</span>
          Recommended Build
        </h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
          <div style="padding: 16px; background: var(--bg-elevated); border-radius: var(--radius-md);">
            <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 6px;">Emblem</div>
            <div style="font-weight: 700; font-size: 1rem;">${buildData.emblem}</div>
          </div>
          <div style="padding: 16px; background: var(--bg-elevated); border-radius: var(--radius-md);">
            <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 6px;">Battle Spell</div>
            <div style="font-weight: 700; font-size: 1rem;">${buildData.battleSpell}</div>
          </div>
        </div>
        <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px;">Recommended Items:</div>
        <div class="build-items">
          ${buildData.items.map(item => `
            <div class="build-item" title="${item}">
              <span style="font-size: 0.7rem; text-align: center; padding: 4px;">${item.substring(0, 2)}</span>
            </div>
          `).join('')}
        </div>
        ${buildData.combo ? `
        <div style="margin-top: 20px;">
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 8px;">Combo Tips:</div>
          <div class="combo-tip">${buildData.combo}</div>
          ${buildData.tips ? `<div class="combo-tip">${buildData.tips}</div>` : ''}
        </div>
        ` : ''}
      </div>
      ` : ''}

      ${counterData ? `
      <div class="hero-detail-section">
        <h2 class="hero-detail-section-title">
          <span style="width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, var(--danger), #B91C1C); display: flex; align-items: center; justify-content: center; font-size: 1rem;">🎯</span>
          Counter Guide
        </h2>

        <div style="margin-bottom: 20px;">
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px;">Strong Against:</div>
          <div class="counter-list">
            ${counterData.counters.map((counterId, i) => {
              const counterHero = this.heroesData.find(h => h.id === counterId);
              return counterHero ? `
                <a href="hero.html?id=${counterId}" class="counter-chip" style="animation-delay: ${i * 0.05}s;">
                  <span>${this.getRoleIcon(counterHero.role)}</span>
                  <span>${counterHero.name}</span>
                </a>
              ` : '';
            }).join('')}
          </div>
        </div>

        <div style="margin-bottom: 20px;">
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px;">Weak Against:</div>
          <div class="counter-list">
            ${counterData.counteredBy.map((counterId, i) => {
              const counterHero = this.heroesData.find(h => h.id === counterId);
              return counterHero ? `
                <a href="hero.html?id=${counterId}" class="counter-chip" style="animation-delay: ${i * 0.05}s;">
                  <span>${this.getRoleIcon(counterHero.role)}</span>
                  <span>${counterHero.name}</span>
                </a>
              ` : '';
            }).join('')}
          </div>
        </div>

        ${counterData.tips ? `
        <div class="combo-tip">${counterData.tips}</div>
        ` : ''}
      </div>
      ` : ''}
    `;
  },

  renderSearchResults(query) {
    const container = document.getElementById('hero-database');
    if (!container) return;

    Storage.addRecentSearch(query);

    const results = this.heroesData.filter(hero => 
      hero.name.toLowerCase().includes(query.toLowerCase()) ||
      hero.role.toLowerCase().includes(query.toLowerCase()) ||
      hero.lane.toLowerCase().includes(query.toLowerCase())
    );

    document.getElementById('page-title').textContent = `Search: "${query}"`;
    this.renderHeroGrid(results, container);
  },

  // Ranking Page
  initRankingPage() {
    if (typeof Ranking !== 'undefined') {
      Ranking.init();
    }
  },

  // Dashboard Page
  initDashboardPage() {
    const favorites = Storage.getFavorites();
    const recentlyViewed = Storage.getRecentlyViewed();
    const recentSearches = Storage.getRecentSearches();
    const profile = Storage.getUserProfile();

    // Update stats
    const favCountEl = document.getElementById('fav-count');
    const viewedCountEl = document.getElementById('viewed-count');
    const searchCountEl = document.getElementById('search-count');
    const totalHeroesEl = document.getElementById('total-heroes');

    if (favCountEl) favCountEl.textContent = favorites.length;
    if (viewedCountEl) viewedCountEl.textContent = recentlyViewed.length;
    if (searchCountEl) searchCountEl.textContent = recentSearches.length;
    if (totalHeroesEl) totalHeroesEl.textContent = this.heroesData.length;

    // Render favorite heroes
    const favContainer = document.getElementById('dashboard-favorites');
    if (favContainer) {
      if (favorites.length === 0) {
        favContainer.innerHTML = `
          <div style="text-align: center; padding: 40px; color: var(--text-muted);">
            <div style="font-size: 2rem; margin-bottom: 12px;">🤍</div>
            <p>No favorite heroes yet.</p>
            <a href="hero.html" class="btn btn-outline btn-sm" style="margin-top: 12px;">Browse Heroes</a>
          </div>
        `;
      } else {
        const favHeroes = favorites.map(id => this.heroesData.find(h => h.id === id)).filter(Boolean);
        favContainer.innerHTML = `<div class="hero-grid">${favHeroes.map((h, i) => this.createHeroCard(h, i)).join('')}</div>`;
      }
    }

    // Render recently viewed
    const viewedContainer = document.getElementById('dashboard-viewed');
    if (viewedContainer) {
      if (recentlyViewed.length === 0) {
        viewedContainer.innerHTML = `
          <div style="text-align: center; padding: 40px; color: var(--text-muted);">
            <div style="font-size: 2rem; margin-bottom: 12px;">👁️</div>
            <p>No recently viewed heroes.</p>
          </div>
        `;
      } else {
        const viewedHeroes = recentlyViewed.map(id => this.heroesData.find(h => h.id === id)).filter(Boolean);
        viewedContainer.innerHTML = `<div class="hero-grid">${viewedHeroes.slice(0, 6).map((h, i) => this.createHeroCard(h, i)).join('')}</div>`;
      }
    }
  },

  // Skins Page
  async initSkinsPage() {
    const container = document.getElementById('skins-grid');
    if (!container) return;

    try {
      const response = await fetch('data/skins.json');
      const data = await response.json();
      const skins = data.skins || [];

      container.innerHTML = skins.map((skin, i) => `
        <div class="skin-card" style="animation: fadeInUp 0.4s ease forwards; animation-delay: ${i * 0.08}s; opacity: 0;">
          <div class="skin-card-img" style="background: linear-gradient(135deg, ${this.getSkinGradient(skin.category)}); display: flex; align-items: center; justify-content: center; font-size: 3rem;">
            ✨
          </div>
          <span class="skin-card-badge ${skin.category}">${skin.category}</span>
          <div class="skin-card-info">
            <div class="skin-card-hero">${skin.heroName}</div>
            <div class="skin-card-name">${skin.skinName}</div>
            <div style="font-size: 0.8rem; color: var(--text-gray); margin-top: 8px; line-height: 1.5;">${skin.description}</div>
            <div class="skin-card-date" style="margin-top: 12px;">
              <span>📅</span>
              <span>Expected: ${this.formatDate(skin.expectedRelease)}</span>
            </div>
          </div>
        </div>
      `).join('');
    } catch (e) {
      console.error('Failed to load skins:', e);
    }
  },

  // News Page
  async initNewsPage() {
    const container = document.getElementById('news-container');
    if (!container) return;

    try {
      const response = await fetch('data/news.json');
      const data = await response.json();
      const news = data.news || [];

      container.innerHTML = news.map((item, i) => `
        <div id="${item.id}" class="news-card" style="animation: fadeInUp 0.4s ease forwards; animation-delay: ${i * 0.08}s; opacity: 0; cursor: default;">
          <div style="width: 100px; height: 80px; border-radius: var(--radius-sm); background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card)); display: flex; align-items: center; justify-content: center; font-size: 2rem; flex-shrink: 0;">
            📰
          </div>
          <div class="news-card-content">
            <span class="news-card-tag ${item.tag}">${item.tag}</span>
            <div class="news-card-title">${item.title}</div>
            <div style="font-size: 0.85rem; color: var(--text-gray); margin-bottom: 8px; line-height: 1.5;">${item.summary}</div>
            <div class="news-card-date">${this.formatDate(item.date)}</div>
          </div>
        </div>
      `).join('');
    } catch (e) {
      console.error('Failed to load news:', e);
    }
  },

  // History Page
  initHistoryPage() {
    this.renderHistoryTab('viewed');

    document.querySelectorAll('.history-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.history-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.renderHistoryTab(tab.dataset.tab);
      });
    });
  },

  renderHistoryTab(tab) {
    const container = document.getElementById('history-content');
    if (!container) return;

    let items = [];
    let emptyMessage = '';
    let emptyIcon = '';

    switch (tab) {
      case 'viewed':
        items = Storage.getRecentlyViewed().map(id => this.heroesData.find(h => h.id === id)).filter(Boolean);
        emptyMessage = 'No recently viewed heroes';
        emptyIcon = '👁️';
        break;
      case 'favorites':
        items = Storage.getFavorites().map(id => this.heroesData.find(h => h.id === id)).filter(Boolean);
        emptyMessage = 'No favorite heroes yet';
        emptyIcon = '🤍';
        break;
      case 'searches':
        const searches = Storage.getRecentSearches();
        container.innerHTML = searches.length === 0 
          ? this.createEmptyState(emptyIcon || '🔍', 'No recent searches')
          : `<div style="display: flex; flex-direction: column; gap: 8px;">
              ${searches.map((search, i) => `
                <a href="hero.html?search=${encodeURIComponent(search)}" class="news-card" style="animation: fadeInUp 0.3s ease forwards; animation-delay: ${i * 0.05}s; opacity: 0;">
                  <div style="width: 40px; height: 40px; border-radius: 10px; background: var(--bg-elevated); display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0;">🔍</div>
                  <div class="news-card-content">
                    <div class="news-card-title">${search}</div>
                  </div>
                </a>
              `).join('')}
              <button class="btn btn-secondary btn-sm" style="margin-top: 16px;" onclick="Storage.clearRecentSearches(); App.renderHistoryTab('searches')">Clear Searches</button>
            </div>`;
        return;
    }

    if (items.length === 0) {
      container.innerHTML = this.createEmptyState(emptyIcon, emptyMessage);
    } else {
      container.innerHTML = `<div class="hero-grid">${items.map((h, i) => this.createHeroCard(h, i)).join('')}</div>`;
    }
  },

  createEmptyState(icon, message) {
    return `
      <div class="history-empty">
        <div class="history-empty-icon">${icon}</div>
        <p>${message}</p>
      </div>
    `;
  },

  // Counter Page
  async initCounterPage() {
    const container = document.getElementById('counter-content');
    if (!container) return;

    try {
      const [countersRes, heroesRes] = await Promise.all([
        fetch('data/counters.json'),
        fetch('data/heroes.json')
      ]);

      const countersJson = await countersRes.json();
      const heroesJson = await heroesRes.json();
      const heroes = heroesJson.heroes || [];
      const counters = countersJson.counters || {};

      const counterEntries = Object.entries(counters).slice(0, 10);

      container.innerHTML = counterEntries.map(([heroId, data], i) => {
        const hero = heroes.find(h => h.id === heroId);
        if (!hero) return '';

        return `
          <div class="card" style="margin-bottom: 16px; animation: fadeInUp 0.4s ease forwards; animation-delay: ${i * 0.08}s; opacity: 0;">
            <div style="padding: 20px;">
              <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
                <div style="width: 56px; height: 56px; border-radius: 14px; background: linear-gradient(135deg, ${this.getRoleGradient(hero.role)}); display: flex; align-items: center; justify-content: center; font-size: 1.8rem;">
                  ${this.getRoleIcon(hero.role)}
                </div>
                <div>
                  <h3 style="font-size: 1.1rem; font-weight: 700;">${hero.name}</h3>
                  <span class="hero-card-role ${hero.role}">${hero.role}</span>
                </div>
                <a href="hero.html?id=${hero.id}" class="btn btn-outline btn-sm" style="margin-left: auto;">View Guide</a>
              </div>

              <div style="margin-bottom: 16px;">
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">Counters:</div>
                <div class="counter-list">
                  ${data.counters.slice(0, 5).map(counterId => {
                    const ch = heroes.find(h => h.id === counterId);
                    return ch ? `
                      <a href="hero.html?id=${counterId}" class="counter-chip">
                        <span>${this.getRoleIcon(ch.role)}</span>
                        <span>${ch.name}</span>
                      </a>
                    ` : '';
                  }).join('')}
                </div>
              </div>

              <div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">Countered By:</div>
                <div class="counter-list">
                  ${data.counteredBy.slice(0, 5).map(counterId => {
                    const ch = heroes.find(h => h.id === counterId);
                    return ch ? `
                      <a href="hero.html?id=${counterId}" class="counter-chip">
                        <span>${this.getRoleIcon(ch.role)}</span>
                        <span>${ch.name}</span>
                      </a>
                    ` : '';
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    } catch (e) {
      console.error('Failed to load counter data:', e);
    }
  },

  // Builds Page
  async initBuildsPage() {
    const container = document.getElementById('builds-content');
    if (!container) return;

    try {
      const [buildsRes, heroesRes] = await Promise.all([
        fetch('data/builds.json'),
        fetch('data/heroes.json')
      ]);

      const buildsJson = await buildsRes.json();
      const heroesJson = await heroesRes.json();
      const heroes = heroesJson.heroes || [];
      const builds = buildsJson.builds || {};

      const buildEntries = Object.entries(builds).slice(0, 10);

      container.innerHTML = buildEntries.map(([heroId, data], i) => {
        const hero = heroes.find(h => h.id === heroId);
        if (!hero) return '';

        return `
          <div class="card" style="margin-bottom: 16px; animation: fadeInUp 0.4s ease forwards; animation-delay: ${i * 0.08}s; opacity: 0;">
            <div style="padding: 20px;">
              <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
                <div style="width: 56px; height: 56px; border-radius: 14px; background: linear-gradient(135deg, ${this.getRoleGradient(hero.role)}); display: flex; align-items: center; justify-content: center; font-size: 1.8rem;">
                  ${this.getRoleIcon(hero.role)}
                </div>
                <div>
                  <h3 style="font-size: 1.1rem; font-weight: 700;">${hero.name}</h3>
                  <span class="hero-card-role ${hero.role}">${hero.role}</span>
                </div>
                <a href="hero.html?id=${hero.id}" class="btn btn-outline btn-sm" style="margin-left: auto;">Full Guide</a>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                <div style="padding: 12px; background: var(--bg-elevated); border-radius: var(--radius-sm);">
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Emblem</div>
                  <div style="font-weight: 600; font-size: 0.9rem; margin-top: 4px;">${data.emblem}</div>
                </div>
                <div style="padding: 12px; background: var(--bg-elevated); border-radius: var(--radius-sm);">
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Battle Spell</div>
                  <div style="font-weight: 600; font-size: 0.9rem; margin-top: 4px;">${data.battleSpell}</div>
                </div>
              </div>

              <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">Items:</div>
              <div class="build-items">
                ${data.items.map(item => `
                  <div class="build-item" title="${item}">
                    <span style="font-size: 0.65rem; text-align: center;">${item.substring(0, 2)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }).join('');
    } catch (e) {
      console.error('Failed to load builds data:', e);
    }
  },

  // Profile Page
  initProfilePage() {
    const profile = Storage.getUserProfile();

    if (profile) {
      document.getElementById('profile-name').textContent = profile.playerName || 'Player';
      document.getElementById('profile-id').textContent = `ID: ${profile.playerId} · Server: ${profile.serverId}`;
      document.getElementById('profile-avatar').textContent = (profile.playerName || 'P').charAt(0).toUpperCase();
    } else {
      document.getElementById('profile-content').innerHTML = `
        <div style="text-align: center; padding: 60px 20px;">
          <div style="font-size: 3rem; margin-bottom: 16px;">👤</div>
          <h2 style="margin-bottom: 12px;">No Profile Found</h2>
          <p style="color: var(--text-muted); margin-bottom: 24px;">Please log in to view your profile information.</p>
          <a href="login.html" class="btn btn-primary">Log In</a>
        </div>
      `;
    }
  },

  // Login Page
  initLoginPage() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const playerId = document.getElementById('player-id').value.trim();
      const serverId = document.getElementById('server-id').value.trim();
      const playerName = document.getElementById('player-name').value.trim() || 'Player';

      if (!playerId || !serverId) {
        this.showToast('Please fill in all required fields', 'error');
        return;
      }

      Storage.setUserProfile({
        playerId,
        serverId,
        playerName,
        loginDate: new Date().toISOString()
      });

      this.showToast('Profile saved successfully!', 'success');

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    });
  },

  // About Page
  initAboutPage() {
    // About page is mostly static, no special initialization needed
  },

  // Utility Functions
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

  getRoleGradient(role) {
    const gradients = {
      tank: '#166534, #14532d',
      fighter: '#92400e, #78350f',
      assassin: '#991b1b, #7f1d1d',
      mage: '#6b21a8, #581c87',
      marksman: '#1e40af, #1e3a8a',
      support: '#0f766e, #115e59'
    };
    return gradients[role] || '#374151, #1f2937';
  },

  getSkinGradient(category) {
    const gradients = {
      legendary: '#92400e, #78350f',
      epic: '#6b21a8, #581c87',
      elite: '#1e40af, #1e3a8a',
      special: '#be185d, #9d174d'
    };
    return gradients[category] || '#374151, #1f2937';
  },

  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  },

  showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
      success: '✅',
      error: '❌',
      info: 'ℹ️'
    };

    toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

window.App = App;
