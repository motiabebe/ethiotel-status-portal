import { STATUS_DATA, STATUS_LABELS } from './data.js';

export const NocRender = {
  renderHeader: function () {
    const template = document.getElementById('tpl-header')?.innerHTML;
    const target = document.getElementById('header-content-slot');
    if (template && target) {
      target.innerHTML = Mustache.render(template, STATUS_DATA.systemOverview);
    }
  },

  renderZones: function (zoneData) {
    const dataToRender = (zoneData || STATUS_DATA.zones).map(zone => ({
      ...zone,
      services: Array.isArray(zone.services)
        ? zone.services.map(s => ({ ...s, badgeClass: (s.badge || '').toLowerCase() }))
        : []
    }));
    const template = document.getElementById('tpl-zones-grid')?.innerHTML;
    const target = document.getElementById('zones-cards-container');
    if (template && target) {
      target.innerHTML = Mustache.render(template, {
        zones: dataToRender,
        hasResults: dataToRender.length > 0
      });
      NocRender.renderUptimeBars(dataToRender);
      NocRender.animateCards(target);
    }
  },

  renderDigitalPlatforms: function () {
    const template = document.getElementById('tpl-digital-platforms')?.innerHTML;
    const target = document.getElementById('digital-platforms-slot');
    if (template && target) {
      target.innerHTML = Mustache.render(template, { platforms: STATUS_DATA.digitalPlatforms });
    }
  },

  renderIncidents: function () {
    const { active, scheduled, resolved } = STATUS_DATA.incidents;

    const activeTemplate = document.getElementById('tpl-incidents-active')?.innerHTML;
    const activeTarget = document.getElementById('incidents-active-slot');
    if (activeTemplate && activeTarget) {
      activeTarget.innerHTML = Mustache.render(activeTemplate, {
        incidents: active,
        hasIncidents: active.length > 0
      });
    }

    const scheduledTemplate = document.getElementById('tpl-incidents-scheduled')?.innerHTML;
    const scheduledTarget = document.getElementById('incidents-scheduled-slot');
    if (scheduledTemplate && scheduledTarget) {
      scheduledTarget.innerHTML = Mustache.render(scheduledTemplate, {
        incidents: scheduled,
        hasIncidents: scheduled.length > 0
      });
    }

    const resolvedTemplate = document.getElementById('tpl-incidents-resolved')?.innerHTML;
    const resolvedTarget = document.getElementById('incidents-resolved-slot');
    if (resolvedTemplate && resolvedTarget) {
      resolvedTarget.innerHTML = Mustache.render(resolvedTemplate, {
        incidents: resolved,
        hasIncidents: resolved.length > 0
      });
    }

    const setCount = (id, count) => {
      const el = document.getElementById(id);
      if (el) el.textContent = count;
    };
    setCount('count-active', active.length);
    setCount('count-scheduled', scheduled.length);
    setCount('count-resolved', resolved.length);
  },

  renderUptimeMetrics: function () {
    const aaCount = STATUS_DATA.zones.filter(z => z.category === 'aa-zone').length;
    const regionalCount = STATUS_DATA.zones.filter(z => z.category === 'regional').length;
    const uptime = (STATUS_DATA.zones.reduce((sum, z) => sum + parseFloat(z.uptimeRate), 0) / STATUS_DATA.zones.length).toFixed(2) + "%";
    const uptimeNumeric = parseFloat(uptime);

    const subtitle = document.getElementById('metrics-uptime-subtitle');
    const value = document.getElementById('metrics-uptime-value');
    const bar = document.getElementById('metrics-uptime-bar');

    if (subtitle) subtitle.textContent = `System availability average across ${aaCount} AA Zones & ${regionalCount} Regional Zones`;
    if (value) value.textContent = uptime;
    if (bar && !isNaN(uptimeNumeric)) {
      bar.style.width = `${uptimeNumeric}%`;
      bar.setAttribute('aria-valuenow', uptimeNumeric);
    }
  },

  renderMap: function () {
    const svg = document.getElementById('zones-map-svg');
    if (!svg) return;

    svg.querySelectorAll('.map-node').forEach(node => {
      const zone = STATUS_DATA.zones.find(z => z.id === node.dataset.zone);
      if (!zone) return;

      const circle = node.querySelector('circle');
      circle.style.fill = `var(--status-${zone.statusClass})`;

      node.classList.toggle('has-issue', zone.statusClass !== 'operational');

      const existing = node.querySelector('title');
      if (existing) existing.remove();
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = `${zone.name} (${zone.code}): ${zone.statusLabel}`;
      node.appendChild(title);
      node.setAttribute('aria-label', `${zone.name} (${zone.code}): ${zone.statusLabel}`);

      if (!node.dataset.bound) {
        node.dataset.bound = '1';
        node.setAttribute('tabindex', '0');
        node.setAttribute('role', 'button');
        node.addEventListener('click', () => {
          document.dispatchEvent(new CustomEvent('zone-navigate', { detail: { zoneId: zone.id } }));
        });
        node.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            document.dispatchEvent(new CustomEvent('zone-navigate', { detail: { zoneId: zone.id } }));
          }
        });
      }
    });

    const legend = document.getElementById('map-legend');
    if (legend) {
      legend.innerHTML = Object.entries(STATUS_LABELS).map(([key, label]) =>
        `<span><span class="map-legend-dot" style="background-color: var(--status-${key});"></span>${label}</span>`
      ).join('');
    }
  },

  renderUptimeBars: function (zones) {
    document.querySelectorAll('.uptime-history-spark').forEach(container => {
      const zone = zones.find(z => z.id === container.dataset.zone);
      if (!zone || !zone.history) return;

      container.innerHTML = zone.history.map(day =>
        `<span class="uptime-bar ${day.status}" title="${day.label}: ${STATUS_LABELS[day.status] || day.status}" role="img" aria-label="${day.label}: ${STATUS_LABELS[day.status] || day.status}"></span>`
      ).join('');
    });
  },

  animateCards: function (container) {
    container.querySelectorAll('.status-card').forEach((card, i) => {
      card.classList.remove('card-enter');
      card.style.animationDelay = `${i * 0.06}s`;
      card.classList.add('card-enter');
    });
  },

  renderAll: function () {
    this.renderHeader();
    this.renderZones();
    this.renderMap();
    this.renderDigitalPlatforms();
    this.renderIncidents();
    this.renderUptimeMetrics();
  }
};
