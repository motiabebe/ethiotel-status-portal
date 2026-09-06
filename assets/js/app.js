const NocApp = {
  autoRefreshTimer: null,
  refreshSecondsRemaining: 60,

  init: function() {
    this.startCountdown();
  },

  startCountdown: function() {
    const timerDisplay = document.getElementById('refresh-counter');
    if (this.autoRefreshTimer) clearInterval(this.autoRefreshTimer);
    
    this.refreshSecondsRemaining = 60;
    this.autoRefreshTimer = setInterval(() => {
      this.refreshSecondsRemaining--;
      const el = document.getElementById('refresh-counter');
      if (el) el.innerText = `${this.refreshSecondsRemaining}s`;

      if (this.refreshSecondsRemaining <= 0) {
        this.refreshSecondsRemaining = 60;
        this.simulateLivePulse();
      }
    }, 1000);
  },

  simulateLivePulse: function() {
    const badge = document.querySelector('.live-badge');
    if (badge) {
      badge.classList.add('opacity-50');
      setTimeout(() => badge.classList.remove('opacity-50'), 400);
    }
  },

  toggleAllAccordions: function() {
    const accordions = document.querySelectorAll('.zone-accordion-collapse');
    const isAnyClosed = Array.from(accordions).some(acc => !acc.classList.contains('show'));
    
    accordions.forEach(acc => {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(acc, { toggle: false });
      if (isAnyClosed) {
        bsCollapse.show();
      } else {
        bsCollapse.hide();
      }
    });

    const btn = document.getElementById('btn-toggle-all-zones');
    if (btn) {
      btn.innerHTML = isAnyClosed 
        ? '<i class="bi bi-arrows-collapse me-1"></i> Collapse All'
        : '<i class="bi bi-arrows-expand me-1"></i> Expand All';
    }
  },

  setZoneView: function(view) {
    const gridContainer = document.getElementById('zones-grid-container');
    const mapContainer = document.getElementById('zones-map-container');
    const gridBtn = document.getElementById('btn-view-grid');
    const mapBtn = document.getElementById('btn-view-map');
    const expandAllBtn = document.getElementById('btn-toggle-all-zones');
    if (!gridContainer || !mapContainer) return;

    const showGrid = view === 'grid';
    gridContainer.classList.toggle('d-none', !showGrid);
    mapContainer.classList.toggle('d-none', showGrid);
    if (expandAllBtn) expandAllBtn.classList.toggle('d-none', !showGrid);

    [gridBtn, mapBtn].forEach(btn => {
      if (!btn) return;
      btn.classList.remove('btn-et-green', 'text-white', 'btn-outline-secondary');
      btn.classList.add(btn === (showGrid ? gridBtn : mapBtn) ? 'btn-et-green' : 'btn-outline-secondary');
      if (btn === (showGrid ? gridBtn : mapBtn)) btn.classList.add('text-white');
    });
  },

  populateSubscribeZones: function() {
    const select = document.getElementById('subscribe-zone-select');
    if (!select) return;
    STATUS_DATA.zones.forEach(zone => {
      const opt = document.createElement('option');
      opt.value = zone.id;
      opt.textContent = `${zone.code} - ${zone.name}`;
      select.appendChild(opt);
    });
  },

  handleSubscribeSubmit: function(e) {
    e.preventDefault();
    const modalEl = document.getElementById('subscribeModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    alert("Subscription recorded. You will receive SMS / Telegram network alerts.");
  }
};


document.addEventListener('htmx:afterOnLoad', function(evt) {
  const containerId = evt.detail.target.id;
  
  if (containerId === 'header-container') {
    NocRender.renderHeader();
  } else if (containerId === 'zones-grid-container') {
    NocRender.renderZones();
  } else if (containerId === 'zones-map-container') {
    NocRender.renderMap();
  } else if (containerId === 'digital-platforms-container') {
    NocRender.renderDigitalPlatforms();
  } else if (containerId === 'incident-feed-container') {
    NocRender.renderIncidents();
  } else if (containerId === 'metrics-uptime-container') {
    NocRender.renderUptimeMetrics();
  } else if (containerId === 'search-filter-container') {
    NocSearch.init();
  } else if (containerId === 'subscribe-modal-container') {
    NocApp.populateSubscribeZones();
  }
});


document.addEventListener('DOMContentLoaded', () => {
  NocApp.init();
});
