// ── PEEKO DAILY COMPANION – APP ENGINE ──
const App = {
  currentScreen: 'home',
  screenHistory: [],
  sheetOpen: false,
  selectedProduct: null,
  selectedInsight: null,

  greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning 🌤️';
    if (h < 17) return 'Good afternoon ☀️';
    return 'Good evening 🌙';
  },

  init() {
    this.render();
    this.showScreen('home');
    setTimeout(() => this.showNotification(), 1800);
  },

  // ── NAVIGATION ──
  showScreen(id, data = {}, isBack = false) {
    const prev = document.querySelector('.screen.active');
    if (prev && prev.id !== 'screen-' + id) {
      prev.classList.remove('active');
      prev.classList.add('exit');
      setTimeout(() => prev.classList.remove('exit'), 280);
    }
    if (!isBack) {
      if (id === 'home') {
        this.screenHistory = [];
      } else {
        this.screenHistory.push({
          id: this.currentScreen, 
          data: { product: this.selectedProduct, insight: this.selectedInsight }
        });
      }
    }
    this.currentScreen = id;
    if (data.product !== undefined) this.selectedProduct = data.product;
    if (data.insight !== undefined) this.selectedInsight = data.insight;
    
    const next = document.getElementById('screen-' + id);
    if (next) {
      if (id === 'dashboard')      this.refreshDashboard();
      if (id === 'product')        this.refreshProduct();
      if (id === 'insight-detail') this.refreshInsightDetail();
      next.classList.add('active');
    }
  },

  goBack() {
    const prev = this.screenHistory.pop();
    if (prev) {
      this.showScreen(prev.id, prev.data, true);
    } else {
      this.showScreen('home', {}, true);
    }
  },

  exportMedicalReport() {
    const last7 = AppData.history.slice(-7);
    const modal = document.getElementById('report-modal');
    
    modal.innerHTML = `
      <div class="report-overlay" id="report-overlay" onclick="if(event.target===this)App.closeReportModal()">
        <div class="report-modal">
          <div class="report-header">
            <span class="report-brand">Peeko Clinical</span>
            <div style="text-align:right">
              <div style="font-size:12px;font-weight:900;color:var(--text)">Behavioral Summary</div>
              <div style="font-size:10px;color:var(--text-light)">Generated: ${new Date().toLocaleDateString('en-IN')}</div>
            </div>
          </div>
          
          <div class="report-body">
            <div class="report-section">
              <div class="report-label">Subject Profile</div>
              <div style="display:flex;align-items:center;gap:12px">
                <div style="width:40px;height:40px;background:#E8F6FA;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px">👶</div>
                <div>
                  <div style="font-size:15px;font-weight:900;color:var(--text)">${AppData.baby.name}</div>
                  <div style="font-size:12px;color:var(--text-mid)">Age: ${AppData.baby.age} • Gender: Male</div>
                </div>
              </div>
            </div>

            <div class="report-section">
              <div class="report-label">7-Day Behavior Trend <span>(Last 7 Days)</span></div>
              <div class="behavior-grid">
                ${last7.map((h, i) => `
                  <div class="grid-col">
                    <div class="grid-dot ${h.sleep}"></div>
                    <div class="grid-dot ${h.feeding}"></div>
                    <div class="grid-day-label">D${i+1}</div>
                  </div>
                `).join('')}
              </div>
              <div style="margin-top:16px;display:flex;gap:12px;font-size:10px;font-weight:700;color:var(--text-light)">
                <span style="display:flex;align-items:center;gap:4px"><i style="width:8px;height:8px;border-radius:50%;background:#3DB87A;display:inline-block"></i> Good</span>
                <span style="display:flex;align-items:center;gap:4px"><i style="width:8px;height:8px;border-radius:50%;background:#F5A623;display:inline-block"></i> Uneven</span>
                <span style="display:flex;align-items:center;gap:4px"><i style="width:8px;height:8px;border-radius:50%;background:#E8394A;display:inline-block"></i> Disturbed</span>
              </div>
            </div>

            <div class="report-section">
              <div class="report-label">Engine Analysis</div>
              <div style="font-size:13px;color:var(--text-mid);line-height:1.6">
                <strong>Observation:</strong> Persistent sleep disruption detected (4/7 days). Feeding pattern remains within normal variance.<br><br>
                <strong>Recommendation:</strong> Rule out silent reflux or discomfort. Maintain consistent sleep hygiene.
              </div>
            </div>

            <div class="report-section">
              <div class="report-label">Parent's Notes</div>
              <textarea class="report-note-box" placeholder="e.g., Aarav has been pulling his ears more than usual today..."></textarea>
            </div>
          </div>

          <div class="report-footer">
            <button class="close-report-btn" onclick="App.closeReportModal()">✕</button>
            <button class="share-btn" onclick="App.simulatedShare()">Share with Pediatrician</button>
          </div>
        </div>
      </div>
    `;

    setTimeout(() => {
      document.getElementById('report-overlay').classList.add('open');
    }, 10);
  },

  closeReportModal() {
    const overlay = document.getElementById('report-overlay');
    if (overlay) {
      overlay.classList.remove('open');
      setTimeout(() => overlay.parentElement.innerHTML = '', 400);
    }
  },

  simulatedShare() {
     const btn = document.querySelector('.share-btn');
     const originalText = btn.innerHTML;
     btn.innerHTML = '✨ Preparing Report...';
     btn.style.opacity = '0.7';
     btn.disabled = true;

     setTimeout(() => {
       btn.innerHTML = '✅ Sent to Doctor!';
       btn.style.background = '#3DB87A';
       setTimeout(() => this.closeReportModal(), 1500);
     }, 1800);
  },

  // ── RENDER ALL SCREENS ──
  render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      ${this.htmlHome()}
      ${this.htmlDashboard()}
      ${this.htmlInsightDetail()}
      ${this.htmlProduct()}
    `;

    // Sheet overlay
    const overlay = document.createElement('div');
    overlay.className = 'sheet-overlay';
    overlay.id = 'sheet-overlay';
    overlay.onclick = () => this.closeSheet();
    document.body.appendChild(overlay);

    const sheet = document.createElement('div');
    sheet.className = 'bottom-sheet';
    sheet.id = 'check-in-sheet';
    sheet.innerHTML = this.htmlCheckInSheet();
    document.body.appendChild(sheet);

    const success = document.createElement('div');
    success.className = 'success-overlay';
    success.id = 'success-overlay';
    success.innerHTML = `<div class="success-circle">✓</div><div class="success-text">Dashboard Updated!</div><div class="success-sub">Insight ready for Aarav 💙</div>`;
    document.body.appendChild(success);
  },

  // ── HOME SCREEN ──
  htmlHome() {
    return `
    <div class="screen" id="screen-home">
      <div class="peeko-header">
        <div class="header-top">
          <div>
            <div class="header-greeting">${this.greeting()}</div>
            <div class="header-title">Home <span style="font-size:13px;opacity:0.75">▾</span> &nbsp;Gsva, Bbsbz</div>
          </div>
          <div class="header-avatar">👤</div>
        </div>
        <div class="search-row">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input type="text" placeholder='Search "Toys"'/>
          </div>
          <button class="try-btn">Try at home<br/><span style="font-weight:700;font-size:10px">Fast refund</span></button>
        </div>
        <div class="cat-tabs">
          <div class="cat-tab active"><span class="cat-tab-icon">🏪</span>All</div>
          <div class="cat-tab"><span class="cat-tab-icon">👗</span>Girl Fashion</div>
          <div class="cat-tab"><span class="cat-tab-icon">👕</span>Boy Fashion</div>
          <div class="cat-tab"><span class="cat-tab-icon">🧩</span>Toys</div>
          <div class="cat-tab"><span class="cat-tab-icon">🛁</span>Daily Care</div>
        </div>
      </div>

      <div class="screen-body">
        <!-- Main Banner -->
        <div class="banner-container">
          <div class="main-banner">
            <span class="banner-emoji">⛱️</span>
            <div class="banner-label">Beat the heat this</div>
            <div class="banner-title">SUMMER</div>
            <div class="banner-dots">
              <div class="banner-dot active"></div>
              <div class="banner-dot"></div>
              <div class="banner-dot"></div>
            </div>
          </div>
        </div>

        <!-- Quick Cats -->
        <div class="quick-cats">
          ${[['🧴','Summer Ready','#E3F4F7'],['👒','Summer Wear','#FFF3E0'],['📚','Toys & Activity','#F0ECFF'],['🌙','Sleep & Calm','#E8F5E9']].map(([e,l,bg]) =>
            `<div class="quick-cat" style="background:${bg}"><div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:14px;background:${bg}"><div style="font-size:28px">${e}</div><div style="font-size:10px;font-weight:900;color:#333;letter-spacing:0.2px">${l}</div></div></div>`
          ).join('')}
        </div>

        <!-- DAILY COMPANION CARD -->
        <div class="companion-card fade-in" onclick="App.showScreen('dashboard')" id="companion-home-card">
          <div class="companion-card-top">
            <span class="companion-label">✨ Daily Companion</span>
            <span class="companion-emoji">🧸</span>
          </div>
          <div class="companion-heading">Aarav's Daily Snapshot</div>
          <div class="companion-sub">Track sleep &amp; feeding to get a personalised insight.</div>
          <div class="companion-status-row" id="home-status-row">
            <div class="status-chip"><div class="status-dot green"></div>Sleep ✓</div>
            <div class="status-chip"><div class="status-dot amber"></div>Feeding</div>
          </div>
          <button class="checkin-btn" onclick="event.stopPropagation(); App.openCheckIn()">
            🌙 Quick Check-In
          </button>
        </div>

        <!-- Trending -->
        <div class="section-header">
          <div class="section-title">Trending Categories</div>
          <div class="section-link">See all →</div>
        </div>
        <div class="trend-cards">
          <div class="trend-card" style="background:#FFF3E8">
            <div class="trend-card-emoji">🍼</div>
            <div class="trend-card-title">Daily Essentials</div>
            <div class="trend-card-sub">Feeding, diapers &amp; more</div>
          </div>
          <div class="trend-card" style="background:#EEE9FF">
            <div class="trend-card-emoji">👗</div>
            <div class="trend-card-title">Girl Fashion</div>
            <div class="trend-card-sub">Trending styles</div>
          </div>
        </div>

        <!-- Offer bar -->
        <div class="offer-bar">
          <div class="offer-bar-icon">%</div>
          <div class="offer-bar-text">Unlock ₹200 OFF on orders above ₹799</div>
        </div>
      </div>

      <!-- Bottom Nav -->
      <div class="bottom-nav">
        <div class="nav-item active">
          <span class="nav-icon">🏠</span>Home
        </div>
        <div class="nav-item">
          <span class="nav-icon">⊞</span>All Categories
        </div>
        <div class="nav-item">
          <span class="nav-icon">💬</span>Support
        </div>
      </div>
    </div>`;
  },

  // ── DASHBOARD SCREEN ──
  htmlDashboard() {
    const dateStr = new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'short' });
    return `
    <div class="screen" id="screen-dashboard">
      <div class="dash-header-bg">
        <div class="dash-header-top">
          <button class="back-btn" onclick="App.goBack()">←</button>
          <div class="dash-date-label">${dateStr}</div>
        </div>
        <div class="dash-baby-row">
          <div class="dash-baby-avatar">👶</div>
          <div>
            <div class="dash-baby-name">Aarav, 3 months</div>
            <div class="dash-baby-age">Daily Companion Dashboard</div>
          </div>
        </div>
      </div>

      <div class="screen-body">
        <!-- 1. Summary Card -->
        <div class="summary-card" id="summary-card"></div>

        <!-- 2. Insight Card -->
        <div id="insight-card-wrap"></div>

        <!-- 3. Product Recommendations -->
        <div class="section-header">
          <div class="section-title">Recommended for Aarav</div>
          <div class="section-link">See all →</div>
        </div>
        <div class="products-scroll" id="products-scroll"></div>

        <button class="explore-btn" onclick="App.showScreen('home')">
          🛍️ Explore All Baby Products
        </button>
      </div>

      <div class="bottom-nav">
        <div class="nav-item" onclick="App.showScreen('home')"><span class="nav-icon">🏠</span>Home</div>
        <div class="nav-item active"><span class="nav-icon">🧸</span>Companion</div>
        <div class="nav-item"><span class="nav-icon">💬</span>Support</div>
      </div>
    </div>`;
  },

  refreshDashboard() {
    const s = AppData.checkin.sleep;
    const f = AppData.checkin.feeding;
    const insight = AppData.getInsight();
    const products = AppData.getProducts();

    // Summary card
    const sleepBadge = s === 'good' ? ['good','✓ Good'] : s === 'bad' ? ['bad','⚠ Poor'] : ['empty','Not logged'];
    const feedBadge  = f === 'good' ? ['good','✓ Good'] : f === 'warn' ? ['warn','⚠ Uneven'] : f === 'bad' ? ['bad','⚠ Poor'] : ['empty','Not logged'];
    const moodBadge  = (s === 'good' && (f === 'good' || !f)) ? ['good','Happy 😊'] : (s || f) ? ['warn','Unsettled'] : ['empty','–'];

    const sc = document.getElementById('summary-card');
    sc.className = 'summary-card fade-in';
    sc.innerHTML = `
      <div class="summary-title">Today's Overview ${AppData.history.length >= 3 ? '<span class="trend-label">📈 Tracking Trends</span>' : ''}</div>
      <div class="summary-metrics">
        <div class="metric-item">
          <div class="metric-icon-wrap sleep">🌙</div>
          <div class="metric-label">Sleep</div>
          <div class="metric-badge ${sleepBadge[0]}">${sleepBadge[1]}</div>
        </div>
        <div class="metric-divider"></div>
        <div class="metric-item">
          <div class="metric-icon-wrap feed">🍼</div>
          <div class="metric-label">Feeding</div>
          <div class="metric-badge ${feedBadge[0]}">${feedBadge[1]}</div>
        </div>
        <div class="metric-divider"></div>
        <div class="metric-item">
          <div class="metric-icon-wrap mood">😊</div>
          <div class="metric-label">Mood</div>
          <div class="metric-badge ${moodBadge[0]}">${moodBadge[1]}</div>
        </div>
      </div>
      ${!s && !f ? `<button class="log-btn" onclick="App.openCheckIn()">🌙 Log Today's Check-In</button>` : ''}
    `;
    // force re-animation
    void sc.offsetWidth;
    sc.classList.add('fade-in');

    // Insight card
    const iw = document.getElementById('insight-card-wrap');
    if (insight) {
      const cardClass = insight.type === 'sleep-bad' ? 'sleep-bad' : insight.type === 'feed-warn' ? 'feed-warn' : 'all-good';
      iw.innerHTML = `
        <div class="insight-card ${cardClass} fade-in stagger-1" onclick="App.showScreen('insight-detail',{insight:'${insight.type}'})">
          <div class="insight-card-header">
            <span class="insight-tag ${insight.tagClass}">${insight.tag}</span>
            <span class="insight-emoji">${insight.emoji}</span>
          </div>
          <div class="insight-title">${insight.title}</div>
          <div class="insight-desc">${insight.shortDesc}</div>
          <span class="insight-link">What this means &nbsp;<span class="insight-arrow">→</span></span>
        </div>`;
    } else {
      iw.innerHTML = `
        <div class="insight-card all-good fade-in stagger-1" onclick="App.openCheckIn()">
          <div class="insight-card-header"><span class="insight-tag green">🧸 Ready to Track</span><span class="insight-emoji">📋</span></div>
          <div class="insight-title">Log your first check-in</div>
          <div class="insight-desc">Answer 2 quick questions about Aarav's sleep &amp; feeding to unlock a personalised insight.</div>
          <span class="insight-link">Start Check-In &nbsp;<span class="insight-arrow">→</span></span>
        </div>`;
    }

    // Products with stagger
    document.getElementById('products-scroll').innerHTML = products.map((p, i) => `
      <div class="product-card fade-in stagger-${Math.min(i+1,3)}" onclick="App.showScreen('product',{product:'${p.id}'})">
        <div class="product-img-wrap">
          <img class="product-img" src="${p.img}" alt="${p.name}" onerror="this.parentElement.innerHTML='<span style=\'font-size:36px\'>${p.id.startsWith('p1')||p.id==='p3'||p.id==='p7'||p.id==='p9'?'🛌':'🍼'}</span>'"/>
        </div>
        <div class="product-info">
          <div class="product-name">${p.name}</div>
          <div class="product-brand">${p.brand}</div>
          <div class="product-price-row">
            <span class="product-price">₹${p.price}</span>
            <span class="product-original">₹${p.mrp}</span>
            <span class="product-badge">${p.discount}% off</span>
          </div>
        </div>
      </div>`).join('');
  },

  // ── INSIGHT DETAIL ──
  htmlInsightDetail() {
    return `
    <div class="screen" id="screen-insight-detail">
      <div id="insight-detail-hero" class="insight-detail-hero">
        <span id="insight-hero-emoji" class="insight-hero-emoji">🌙</span>
        <div id="insight-hero-title" class="insight-hero-title">Sleep Insight</div>
        <div id="insight-hero-sub" class="insight-hero-sub">Understanding Aarav's patterns</div>
      </div>
      <button class="back-btn" style="position:absolute;top:48px;left:16px;z-index:10" onclick="App.goBack()">←</button>
      <div class="insight-content fade-in" id="insight-detail-content">
      </div>
    </div>`;
  },

  refreshInsightDetail() {
    const key = this.selectedInsight || 'sleep-bad';
    const ins = AppData.insights[key];
    if (!ins) return;

    document.getElementById('insight-detail-hero').className = `insight-detail-hero ${ins.heroClass || ''}`;
    document.getElementById('insight-hero-emoji').textContent = ins.emoji;
    document.getElementById('insight-hero-title').textContent = ins.title;
    document.getElementById('insight-hero-sub').textContent = ins.shortDesc;

    const products = AppData.products[ins.products];
    document.getElementById('insight-detail-content').innerHTML = `
      <div class="insight-section-title">What's happening?</div>
      <div class="insight-body-text">${ins.longDesc.replace(/\n\n/g,'</div><div class="insight-body-text" style="margin-top:-12px">')}</div>

      <div class="insight-section-title">Patterns to watch</div>
      ${ins.patterns.map(p => `
        <div class="pattern-chip">
          <span class="pattern-chip-icon">${p.icon}</span>
          <div>
            <div class="pattern-chip-text">${p.text}</div>
            <div class="pattern-chip-sub">${p.sub}</div>
          </div>
        </div>`).join('')}

      <div class="tip-card" style="margin-top:16px">
        <div class="tip-card-title">${ins.tip.title}</div>
        <div class="tip-card-text">${ins.tip.text}</div>
      </div>

      ${ins.urgent ? `
        <div class="section-divider" style="margin:22px 0 16px"></div>
        <button class="checkin-btn" style="background:#F2F0FF;color:var(--purple);box-shadow:none;border:1.5px dashed var(--purple)" onclick="App.exportMedicalReport()">
           🩺 Export clinical report for Doctor
        </button>
        <p style="font-size:11px;color:var(--text-light);text-align:center;margin-top:8px;font-weight:600">Generated based on Aarav's 7-day trends</p>
      ` : ''}

      <div class="section-header" style="padding:22px 0 10px">
        <div class="section-title">Shop Recommendations</div>
      </div>
      <div class="products-scroll" style="padding:0;overflow:visible;display:flex;gap:12px;overflow-x:auto;">
        ${products.map(p => `
          <div class="product-card" style="flex-shrink:0;width:150px" onclick="App.showScreen('product',{product:'${p.id}'})">
            <div class="product-img-wrap"><img class="product-img" src="${p.img}" alt="${p.name}" onerror="this.parentElement.innerHTML='<span style=\\'font-size:40px\\'>${ins.products==='sleep'?'🛌':'🍼'}</span>'"/></div>
            <div class="product-info">
              <div class="product-name">${p.name}</div>
              <div class="product-brand">${p.brand}</div>
              <div class="product-price-row">
                <span class="product-price">₹${p.price}</span>
                <span class="product-badge">${p.discount}% off</span>
              </div>
            </div>
          </div>`).join('')}
      </div>
    `;
  },

  // ── PRODUCT DETAIL ──
  htmlProduct() {
    return `
    <div class="screen" id="screen-product" style="overflow:hidden">
      <div id="product-img-wrap" class="product-detail-img-wrap" style="flex-shrink:0">
        <img id="product-detail-img" class="product-detail-img" src="" alt=""/>
      </div>
      <button class="back-btn" style="position:absolute;top:48px;left:16px;z-index:10;background:rgba(255,255,255,0.9);color:var(--text)" onclick="App.goBack()">←</button>
      <div class="product-detail-body" id="product-detail-body"></div>
      <div class="add-cart-bar">
        <button class="wishlist-btn">🤍</button>
        <button class="add-cart-btn">Add to Cart</button>
      </div>
    </div>`;
  },

  refreshProduct() {
    const pid = this.selectedProduct;
    const allP = [...AppData.products.sleep, ...AppData.products.feeding, ...AppData.products.general];
    const p = allP.find(x => x.id === pid);
    if (!p) return;
    const img = document.getElementById('product-detail-img');
    img.src = p.img;
    img.alt = p.name;
    img.onerror = function(){ this.style.display='none'; this.parentElement.innerHTML='<span style="font-size:80px">🛒</span>'; };
    document.getElementById('product-detail-body').innerHTML = `
      <div class="product-detail-brand">${p.brand}</div>
      <div class="product-detail-name">${p.name}</div>
      <div class="product-detail-price-row">
        <span class="product-detail-price">₹${p.price}</span>
        <span class="product-detail-mrp">₹${p.mrp}</span>
        <span class="product-detail-discount">${p.discount}% OFF</span>
      </div>
      <div class="highlights-row">
        ${p.tags.map(t => `<div class="highlight-chip">✓ ${t}</div>`).join('')}
      </div>
      <div class="insight-section-title" style="margin-bottom:8px">About this product</div>
      <div class="product-desc">${p.desc}</div>
      <div class="pdp-info-chip delivery">
        <span class="pdp-info-chip-icon">🚚</span>
        <div>
          <div class="pdp-info-chip-title">Free delivery</div>
          <div class="pdp-info-chip-sub">Arrives in 2–4 business days</div>
        </div>
      </div>
      <div class="pdp-info-chip returns">
        <span class="pdp-info-chip-icon">🔄</span>
        <div>
          <div class="pdp-info-chip-title">Easy 7-day returns</div>
          <div class="pdp-info-chip-sub">Try at home — fast refund</div>
        </div>
      </div>
    `;
  },

  // ── CHECK-IN SHEET ──
  htmlCheckInSheet() {
    return `
      <div class="sheet-handle"></div>
      <div class="sheet-title">Daily Check-In 🌙</div>
      <div class="sheet-subtitle">2 quick questions about Aarav today</div>

      <div class="checkin-row">
        <div class="checkin-question">How was Aarav's sleep? 🌙</div>
        <div class="checkin-options">
          <button class="checkin-opt" id="sleep-good" onclick="App.selectOpt('sleep','good')">
            <span class="opt-emoji">👍</span>Good
          </button>
          <button class="checkin-opt" id="sleep-bad" onclick="App.selectOpt('sleep','bad')">
            <span class="opt-emoji">👎</span>Not great
          </button>
        </div>
      </div>

      <div class="checkin-row">
        <div class="checkin-question">How was feeding? 🍼</div>
        <div class="checkin-options">
          <button class="checkin-opt" id="feed-good" onclick="App.selectOpt('feeding','good')">
            <span class="opt-emoji">👍</span>Good
          </button>
          <button class="checkin-opt" id="feed-warn" onclick="App.selectOpt('feeding','warn')">
            <span class="opt-emoji">⚠️</span>Uneven
          </button>
          <button class="checkin-opt" id="feed-bad" onclick="App.selectOpt('feeding','bad')">
            <span class="opt-emoji">👎</span>Poor
          </button>
        </div>
      </div>

      <button class="save-btn" onclick="App.saveCheckIn()">Save & See Insights →</button>
    `;
  },

  selectOpt(type, val) {
    if (type === 'sleep') {
      AppData.checkin.sleep = val;
      document.getElementById('sleep-good').className = 'checkin-opt' + (val === 'good' ? ' selected' : '');
      document.getElementById('sleep-bad').className = 'checkin-opt' + (val === 'bad' ? ' selected-bad' : '');
    } else {
      AppData.checkin.feeding = val;
      document.getElementById('feed-good').className = 'checkin-opt' + (val === 'good' ? ' selected' : '');
      document.getElementById('feed-warn').className = 'checkin-opt' + (val === 'warn' ? ' selected-warn' : '');
      document.getElementById('feed-bad').className = 'checkin-opt' + (val === 'bad' ? ' selected-bad' : '');
    }
  },

  openCheckIn() {
    document.getElementById('sheet-overlay').classList.add('open');
    document.getElementById('check-in-sheet').classList.add('open');
    this.sheetOpen = true;
  },

  closeSheet() {
    document.getElementById('sheet-overlay').classList.remove('open');
    document.getElementById('check-in-sheet').classList.remove('open');
    this.sheetOpen = false;
  },

  saveCheckIn() {
    const s = AppData.checkin.sleep;
    const f = AppData.checkin.feeding;
    if (!s && !f) {
      const btn = document.querySelector('.save-btn');
      btn.classList.remove('shake');
      void btn.offsetWidth; // reflow to restart animation
      btn.classList.add('shake');
      return;
    }
    
    // PERSIST TO HISTORY
    AppData.history.push({
      date: new Date(),
      sleep: s,
      feeding: f,
      mood: (s === 'good' && (f === 'good' || !f)) ? 'happy' : 'unsettled'
    });

    this.closeSheet();
    // Show success
    const overlay = document.getElementById('success-overlay');
    overlay.classList.add('show');
    setTimeout(() => {
      overlay.classList.remove('show');
      // Update home card status
      this.updateHomeCard();
      if (this.currentScreen !== 'dashboard') {
        this.showScreen('dashboard');
      } else {
        this.refreshDashboard();
      }
    }, 1800);
  },

  updateHomeCard() {
    const s = AppData.checkin.sleep;
    const f = AppData.checkin.feeding;
    const row = document.getElementById('home-status-row');
    if (!row) return;
    const sClass = s === 'good' ? 'green' : s === 'bad' ? 'red' : 'amber';
    const fClass = f === 'good' ? 'green' : (f === 'warn' || f === 'bad') ? 'red' : 'amber';
    const sLabel = s === 'good' ? 'Sleep ✓' : s === 'bad' ? 'Sleep ⚠' : 'Sleep';
    const fLabel = f === 'good' ? 'Feeding ✓' : f ? 'Feeding ⚠' : 'Feeding';
    row.innerHTML = `
      <div class="status-chip"><div class="status-dot ${sClass}"></div>${sLabel}</div>
      <div class="status-chip"><div class="status-dot ${fClass}"></div>${fLabel}</div>
    `;
  },

  showNotification() {
    const nb = document.getElementById('notification-banner');
    if (!nb) return;
    nb.classList.remove('hidden');
    setTimeout(() => nb.classList.add('hidden'), 5000);
  }
};

// Boot
document.addEventListener('DOMContentLoaded', () => App.init());
