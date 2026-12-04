import { STATUS_DATA } from './data.js';
import { NocRender } from './render.js';

export const NocSearch = {
  activeCategory: 'all',
  searchQuery: '',

  init: function() {
    const searchInput = document.getElementById('status-search-input');
    const clearBtn = document.getElementById('search-clear-btn');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        if (clearBtn) clearBtn.classList.toggle('d-none', !e.target.value);
        this.applyFilters();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        this.searchQuery = '';
        clearBtn.classList.add('d-none');
        this.applyFilters();
        if (searchInput) searchInput.focus();
      });
    }
    this.populateCategoryCounts();
  },

  populateCategoryCounts: function() {
    const aaCount = STATUS_DATA.zones.filter(z => z.category === 'aa-zone').length;
    const regionalCount = STATUS_DATA.zones.filter(z => z.category === 'regional').length;
    const aaBtn = document.getElementById('filter-aa-zones');
    const regionalBtn = document.getElementById('filter-regional');
    if (aaBtn) aaBtn.textContent = `Addis Ababa Zones (${aaCount})`;
    if (regionalBtn) regionalBtn.textContent = `Regional Coverage (${regionalCount})`;
  },

  setCategory: function(category, buttonEl) {
    this.activeCategory = category;

    document.querySelectorAll('.filter-pill-btn').forEach(btn => {
      btn.classList.remove('btn-et-green', 'text-white');
      btn.classList.add('btn-light', 'text-dark');
    });
    if (buttonEl) {
      buttonEl.classList.remove('btn-light', 'text-dark');
      buttonEl.classList.add('btn-et-green', 'text-white');
    }

    this.applyFilters();
  },

  resetFilters: function() {
    const searchInput = document.getElementById('status-search-input');
    const clearBtn = document.getElementById('search-clear-btn');
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.classList.add('d-none');
    this.searchQuery = '';
    const allBtn = document.querySelector('.filter-pill-btn');
    this.setCategory('all', allBtn);
  },

  applyFilters: function() {
    let filtered = STATUS_DATA.zones.filter(zone => {
      const matchesCategory = (this.activeCategory === 'all') ||
        (this.activeCategory === 'aa-zones' && zone.category === 'aa-zone') ||
        (this.activeCategory === 'regional' && zone.category === 'regional') ||
        (this.activeCategory === 'issues' && zone.overallStatus !== 'operational');

      const matchesQuery = !this.searchQuery ||
        zone.name.toLowerCase().includes(this.searchQuery) ||
        zone.code.toLowerCase().includes(this.searchQuery) ||
        zone.coverage.toLowerCase().includes(this.searchQuery) ||
        zone.services.some(s => s.name.toLowerCase().includes(this.searchQuery) || s.type.toLowerCase().includes(this.searchQuery));

      return matchesCategory && matchesQuery;
    });

    NocRender.renderZones(filtered);
  }
};

window.NocSearch = NocSearch;
