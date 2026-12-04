import { STATUS_DATA, simulateStatusChange } from './data.js';
import { NocRender } from './render.js';
import { NocSearch } from './search.js';

const PREFS_KEY = 'ethiotel-status-prefs';

const NocApp = {
  autoRefreshTimer: null,
  refreshSecondsRemaining: 60,

  init: function() {
    this.loadPrefs();
    this.startCountdown();
    this.readHashState();
    window.addEventListener('hashchange', () => this.readHashState());
  },

  /* Auto-Refresh */

  startCountdown: function() {
    if (this.autoRefreshTimer) clearInterval(this.autoRefreshTimer);

    this.refreshSecondsRemaining = 60;
    this.autoRefreshTimer = setInterval(() => {
      this.refreshSecondsRemaining--;
      const el = document.getElementById('refresh-counter');
      if (el) el.innerText = `${this.refreshSecondsRemaining}s`;

      if (this.refreshSecondsRemaining <= 0) {
        this.refreshSecondsRemaining = 60;
        this.performRefresh();
      }
    }, 1000);
  },

  performRefresh: function() {
    simulateStatusChange();
    NocRender.renderHeader();
    NocSearch.applyFilters();
    NocRender.renderMap();
    NocRender.renderDigitalPlatforms();
    NocRender.renderIncidents();
    NocRender.renderUptimeMetrics();
    this.showToast('Status Refreshed', 'Network data has been updated.', 'success');
    this.simulateLivePulse();
  },

  simulateLivePulse: function() {
    const badge = document.querySelector('.live-badge');
    if (badge) {
      badge.classList.add('opacity-50');
      setTimeout(() => badge.classList.remove('opacity-50'), 400);
    }
  },

  /* Zone Accordion & View Toggle */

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
    this.setZoneViewSilent(view);
    this.updateHash({ view });
    this.savePrefs({ viewMode: view });
  },

  /* Map → Card Navigation */

  navigateToZone: function(zoneId) {
    this.setZoneView('grid');
    if (!document.querySelector(`[data-zone="${zoneId}"]`)) {
      NocSearch.resetFilters();
    }

    requestAnimationFrame(() => {
      const card = document.querySelector(`[data-zone="${zoneId}"]`)?.closest('.col-12');
      if (!card) return;

      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const statusCard = card.querySelector('.status-card');
      if (statusCard) {
        statusCard.classList.add('zone-highlight');
        setTimeout(() => statusCard.classList.remove('zone-highlight'), 2500);
      }

      const collapse = card.querySelector('.zone-accordion-collapse');
      if (collapse && !collapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(collapse, { toggle: false }).show();
      }
    });
  },

  /* Subscribe Modal */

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

    this.showToast('Subscription Recorded', 'You will receive SMS / Telegram network alerts.', 'success');
  },

  /* Dark Mode */

  toggleTheme: function() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    this.updateThemeIcon(next);
    this.savePrefs({ theme: next });
  },

  updateThemeIcon: function(theme) {
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
    }
  },

  /* Toast Notifications */

  showToast: function(title, message, variant) {
    const container = document.getElementById('toast-stack');
    if (!container) return;

    const colorMap = { success: 'text-bg-success', warning: 'text-bg-warning', danger: 'text-bg-danger', info: 'text-bg-info' };
    const colorClass = colorMap[variant] || '';

    const toastEl = document.createElement('div');
    toastEl.className = `toast ${colorClass}`;
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    toastEl.setAttribute('aria-atomic', 'true');
    toastEl.innerHTML = `
      <div class="toast-header">
        <strong class="me-auto">${title}</strong>
        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Dismiss notification"></button>
      </div>
      <div class="toast-body">${message}</div>
    `;
    container.appendChild(toastEl);

    const toast = new bootstrap.Toast(toastEl, { delay: 4000 });
    toast.show();
    toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
  },

  /* URL Hash State */

  readHashState: function() {
    const params = new URLSearchParams(location.hash.slice(1));
    const view = params.get('view');
    const tab = params.get('tab');

    if (view === 'map' || view === 'grid') {
      this.setZoneViewSilent(view);
    }
    if (tab) {
      const tabBtn = document.getElementById(`tab-btn-${tab}`);
      if (tabBtn) tabBtn.click();
    }
  },

  setZoneViewSilent: function(view) {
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

  updateHash: function(overrides = {}) {
    const params = new URLSearchParams(location.hash.slice(1));
    Object.entries(overrides).forEach(([k, v]) => params.set(k, v));
    history.replaceState(null, '', '#' + params.toString());
  },

  /* Local Storage Preferences */

  savePrefs: function(partial) {
    try {
      const existing = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      localStorage.setItem(PREFS_KEY, JSON.stringify({ ...existing, ...partial }));
    } catch (_) { /* storage unavailable */ }
  },

  loadPrefs: function() {
    try {
      const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (prefs.theme) {
        document.documentElement.setAttribute('data-theme', prefs.theme);
        this.updateThemeIcon(prefs.theme);
      }
      if (prefs.viewMode) {
        this.setZoneViewSilent(prefs.viewMode);
      }
    } catch (_) { /* storage unavailable */ }
  }
};

window.NocApp = NocApp;


document.addEventListener('htmx:afterOnLoad', function(evt) {
  const containerId = evt.detail.target.id;

  if (containerId === 'header-container') {
    NocRender.renderHeader();
    NocApp.updateThemeIcon(document.documentElement.getAttribute('data-theme') || 'light');
  } else if (containerId === 'zones-grid-container') {
    NocRender.renderZones();
  } else if (containerId === 'zones-map-container') {
    NocRender.renderMap();
  } else if (containerId === 'digital-platforms-container') {
    NocRender.renderDigitalPlatforms();
  } else if (containerId === 'incident-feed-container') {
    NocRender.renderIncidents();
    NocApp.readHashState();
  } else if (containerId === 'metrics-uptime-container') {
    NocRender.renderUptimeMetrics();
  } else if (containerId === 'search-filter-container') {
    NocSearch.init();
  } else if (containerId === 'subscribe-modal-container') {
    NocApp.populateSubscribeZones();
  }
});

document.addEventListener('zone-navigate', (e) => {
  NocApp.navigateToZone(e.detail.zoneId);
});

document.addEventListener('shown.bs.tab', (e) => {
  if (e.target.closest('#incident-tabs')) {
    const id = e.target.id.replace('tab-btn-', '');
    NocApp.updateHash({ tab: id });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  NocApp.init();
});
