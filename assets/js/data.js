// Mock data for a concept UI. Nothing here reflects real Ethio Telecom status.

export const STATUS = {
  OPERATIONAL: "operational",
  DEGRADED: "degraded",
  PARTIAL: "partial",
  MAJOR: "major",
  MAINTENANCE: "maintenance"
};

export const STATUS_LABELS = {
  [STATUS.OPERATIONAL]: "Operational",
  [STATUS.DEGRADED]: "Degraded Performance",
  [STATUS.PARTIAL]: "Partial Outage",
  [STATUS.MAJOR]: "Major Outage",
  [STATUS.MAINTENANCE]: "Under Maintenance"
};

function genUptimeHistory(overrides = {}) {
  const days = [];
  for (let i = 0; i < 30; i++) {
    const daysAgo = 29 - i;
    const status = overrides[i] || "operational";
    const label = daysAgo === 0 ? "Today" : `${daysAgo} day${daysAgo === 1 ? "" : "s"} ago`;
    days.push({ status, label });
  }
  return days;
}

function baseServices({ has5G = false, hasFTTH = true, hasPSTN = false } = {}) {
  const services = [];
  if (has5G) {
    services.push({ name: "5G Ultra Mobile", type: "Mobile Data", status: STATUS.OPERATIONAL, badge: "5G", note: "Operating Normally" });
  }
  services.push(
    { name: "4G LTE Advanced", type: "Mobile Data", status: STATUS.OPERATIONAL, badge: "4G", note: "Operating Normally" },
    { name: "3G Mobile Internet", type: "Mobile Data", status: STATUS.OPERATIONAL, badge: "3G", note: "Normal" },
    { name: "VoLTE & Cellular Calls", type: "Voice/SMS", status: STATUS.OPERATIONAL, badge: "Voice", note: "Optimal" },
    { name: "USSD & SMS Value Added Services", type: "Value Added", status: STATUS.OPERATIONAL, badge: "USSD", note: "Normal" }
  );
  if (hasFTTH) {
    services.push({ name: "FTTH Fiber Broadband", type: "Fixed Internet", status: STATUS.OPERATIONAL, badge: "Fiber", note: "Active GPON links" });
  }
  if (hasPSTN) {
    services.push({ name: "Fixed PSTN Landline", type: "Fixed Voice", status: STATUS.OPERATIONAL, badge: "PSTN", note: "Stable" });
  }
  return services;
}

function withIssue(services, serviceName, status, note) {
  return services.map(s => s.name === serviceName ? { ...s, status, note } : s);
}

export const STATUS_DATA = {
  systemOverview: {
    isAllGood: false,
    statusText: "Service Disruptions Detected in 4 Zones",
    subtext: "Base station failures in Afar Region; fiber ring damage in Gambella Region; FTTH splicing in SWAAZ.",
    lastUpdated: "Today at 11:45 AM EAT"
  },

  zones: [
    {
      id: "naaz",
      code: "NAAZ",
      name: "North Addis Ababa Zone",
      category: "aa-zone",
      coverage: "Arada, Gulele, Shiro Meda, Yeka Hills",
      overallStatus: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      statusClass: STATUS.OPERATIONAL,
      uptimeRate: "99.20%",
      history: genUptimeHistory({ 15: "degraded" }),
      services: baseServices({ has5G: true, hasPSTN: true })
    },
    {
      id: "swaaz",
      code: "SWAAZ",
      name: "South West Addis Ababa Zone",
      category: "aa-zone",
      coverage: "Jemo, Bethel, Nifas Silk, Lebu, Alemgena",
      overallStatus: STATUS.DEGRADED,
      statusLabel: "Degraded FTTH",
      statusClass: STATUS.DEGRADED,
      uptimeRate: "89.30%",
      history: genUptimeHistory({ 5: "degraded", 10: "degraded", 11: "degraded", 20: "degraded", 28: "degraded", 29: "degraded" }),
      services: withIssue(
        baseServices({ has5G: true, hasPSTN: true }),
        "FTTH Fiber Broadband",
        STATUS.DEGRADED,
        "Civil works damage near Jemo 3, splicing in progress"
      )
    },
    {
      id: "caaz",
      code: "CAAZ",
      name: "Central Addis Ababa Zone",
      category: "aa-zone",
      coverage: "Stadium, Piazza, Churchill Rd, Kazanchis, Mexico",
      overallStatus: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      statusClass: STATUS.OPERATIONAL,
      uptimeRate: "99.90%",
      history: genUptimeHistory({ 7: "degraded" }),
      services: baseServices({ has5G: true, hasPSTN: true })
    },
    {
      id: "saaz",
      code: "SAAZ",
      name: "South Addis Ababa Zone",
      category: "aa-zone",
      coverage: "Bole, Saris, Kality, Akaki, Gotera",
      overallStatus: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      statusClass: STATUS.OPERATIONAL,
      uptimeRate: "99.60%",
      history: genUptimeHistory({ 17: "degraded", 18: "degraded" }),
      services: baseServices({ has5G: true, hasPSTN: true })
    },
    {
      id: "oromia",
      code: "OR",
      name: "Oromia Region",
      category: "regional",
      coverage: "Adama, Jimma, Bishoftu, Nekemte, Shashamane",
      overallStatus: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      statusClass: STATUS.OPERATIONAL,
      uptimeRate: "98.00%",
      history: genUptimeHistory({ 12: "degraded" }),
      services: baseServices({ has5G: true })
    },
    {
      id: "amhara",
      code: "AM",
      name: "Amhara Region",
      category: "regional",
      coverage: "Bahir Dar, Gondar, Debre Markos, Dessie",
      overallStatus: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      statusClass: STATUS.OPERATIONAL,
      uptimeRate: "98.50%",
      history: genUptimeHistory({ 2: "degraded", 24: "degraded" }),
      services: baseServices({ has5G: true })
    },
    {
      id: "tigray",
      code: "TG",
      name: "Tigray Region",
      category: "regional",
      coverage: "Mekelle, Adigrat, Axum, Shire",
      overallStatus: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      statusClass: STATUS.OPERATIONAL,
      uptimeRate: "96.90%",
      history: genUptimeHistory({ 9: "degraded" }),
      services: baseServices({ hasFTTH: true })
    },
    {
      id: "somali",
      code: "SO",
      name: "Somali Region",
      category: "regional",
      coverage: "Jigjiga, Degehabur, Kebri Dahar",
      overallStatus: STATUS.DEGRADED,
      statusLabel: "Cellular Congestion",
      statusClass: STATUS.DEGRADED,
      uptimeRate: "91.50%",
      history: genUptimeHistory({ 6: "degraded", 14: "degraded", 23: "degraded" }),
      services: withIssue(
        baseServices({ hasFTTH: false }),
        "4G LTE Advanced",
        STATUS.DEGRADED,
        "Peak-hour congestion in Jigjiga, capacity upgrade queued"
      )
    },
    {
      id: "afar",
      code: "AF",
      name: "Afar Region",
      category: "regional",
      coverage: "Semera, Logiya, Awash, Dubti",
      overallStatus: STATUS.MAJOR,
      statusLabel: "Major Outage",
      statusClass: STATUS.MAJOR,
      uptimeRate: "87.50%",
      history: genUptimeHistory({ 5: "degraded", 11: "degraded", 18: "partial", 26: "partial", 28: "outage", 29: "outage" }),
      services: withIssue(
        baseServices({ hasFTTH: false }),
        "4G LTE Advanced",
        STATUS.MAJOR,
        "Multiple base stations down after grid power loss and generator fuel shortage"
      )
    },
    {
      id: "south-ethiopia",
      code: "SE",
      name: "South Ethiopia Region",
      category: "regional",
      coverage: "Hawassa, Wolaita Sodo, Arba Minch, Sidama",
      overallStatus: STATUS.MAINTENANCE,
      statusLabel: "Scheduled Maintenance",
      statusClass: STATUS.MAINTENANCE,
      uptimeRate: "95.00%",
      history: genUptimeHistory({ 8: "degraded", 17: "degraded", 29: "maintenance" }),
      services: withIssue(
        baseServices({ has5G: true }),
        "4G LTE Advanced",
        STATUS.MAINTENANCE,
        "Capacity upgrade in progress in Hawassa Hub"
      )
    },
    {
      id: "gambella",
      code: "GB",
      name: "Gambella Region",
      category: "regional",
      coverage: "Gambela Town, Itang, Abobo",
      overallStatus: STATUS.MAJOR,
      statusLabel: "Major Outage",
      statusClass: STATUS.MAJOR,
      uptimeRate: "88.00%",
      history: genUptimeHistory({ 3: "degraded", 12: "degraded", 19: "partial", 25: "partial", 28: "outage", 29: "outage" }),
      services: withIssue(
        baseServices({ hasFTTH: false }),
        "4G LTE Advanced",
        STATUS.MAJOR,
        "Regional fiber ring damaged by roadworks, backup link at capacity"
      )
    },
    {
      id: "benishangul-gumuz",
      code: "BG",
      name: "Benishangul-Gumuz Region",
      category: "regional",
      coverage: "Assosa, Gilgel Beles, Kamashi",
      overallStatus: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      statusClass: STATUS.OPERATIONAL,
      uptimeRate: "98.80%",
      history: genUptimeHistory({ 7: "degraded", 22: "degraded" }),
      services: baseServices({ hasFTTH: false })
    },
    {
      id: "harari-diredawa",
      code: "HR/DD",
      name: "Harari & Dire Dawa",
      category: "regional",
      coverage: "Dire Dawa, Harar, Jigjiga Corridor, Aweday",
      overallStatus: STATUS.DEGRADED,
      statusLabel: "Cellular Congestion",
      statusClass: STATUS.DEGRADED,
      uptimeRate: "93.50%",
      history: genUptimeHistory({ 6: "degraded", 16: "degraded", 25: "degraded" }),
      services: withIssue(
        baseServices({ has5G: true }),
        "4G LTE Advanced",
        STATUS.DEGRADED,
        "Peak-hour congestion around Dire Dawa city center"
      )
    }
  ],

  digitalPlatforms: [
    {
      name: "telebirr USSD Core (*127#)",
      category: "Financial VAS",
      status: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      latency: "0.8s response",
      uptime: "100%"
    },
    {
      name: "telebirr SuperApp & Mobile App",
      category: "Fintech Platform",
      status: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      latency: "42ms API latency",
      uptime: "99.99%"
    },
    {
      name: "telebirr Merchant & Web Payment API",
      category: "Enterprise Gateway",
      status: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      latency: "99.9% success rate",
      uptime: "99.98%"
    },
    {
      name: "Customer Self-Care USSD (*994#, *804#)",
      category: "VAS Gateway",
      status: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      latency: "Normal",
      uptime: "99.97%"
    },
    {
      name: "Ethio Cloud (VPS, Data Center & DNS)",
      category: "Enterprise Cloud",
      status: STATUS.OPERATIONAL,
      statusLabel: STATUS_LABELS[STATUS.OPERATIONAL],
      latency: "Under 15ms local",
      uptime: "99.99%"
    }
  ],

  incidents: {
    active: [
      {
        id: "INC-ETH-2026-905",
        title: "Multiple Base Station Failures, Afar Region (Semera Corridor)",
        status: "Investigating",
        severity: "major",
        severityLabel: "Major Outage",
        timestamp: "Today at 06:15 AM EAT",
        affectedServices: "Semera, Logiya, Awash, Mobile Data & Voice",
        affectedEstimate: "Around 22,000 subscribers estimated affected",
        description: "An extended grid power outage has drained backup generator fuel at several sites, taking them fully offline. Fuel resupply convoys are en route to the affected towers.",
        eta: "Today at 20:00 EAT, about 8 hours remaining"
      },
      {
        id: "INC-ETH-2026-906",
        title: "Regional Fiber Ring Damage, Gambella Region",
        status: "Investigating",
        severity: "major",
        severityLabel: "Major Outage",
        timestamp: "Today at 07:05 AM EAT",
        affectedServices: "Gambela Town, Itang, Abobo, Mobile Data & FTTH",
        affectedEstimate: "Around 14,500 subscribers estimated affected",
        description: "Road construction equipment severed the regional fiber ring in two places. Traffic is failing over to a lower-capacity backup link while splicing crews repair both cuts.",
        eta: "Today at 19:00 EAT, about 12 hours remaining"
      },
      {
        id: "INC-ETH-2026-904",
        title: "FTTH GPON Fiber Sheath Degradation in SWAAZ (Jemo Area)",
        status: "In Progress",
        severity: "minor",
        severityLabel: "Minor Degradation",
        timestamp: "Today at 09:30 AM EAT",
        affectedServices: "SWAAZ FTTH Fiber Lines",
        affectedEstimate: "Around 3,200 subscribers estimated affected",
        description: "Third-party storm drainage construction caused a localized fiber optic bundle severance along Jemo 3 Ring road. A splicing crew is actively on-site rerouting secondary strands.",
        eta: "Today at 14:00 EAT, about 2 hours remaining"
      },
      {
        id: "INC-ETH-2026-903",
        title: "Peak-Hour Cellular Congestion, Somali Region (Jigjiga)",
        status: "Monitoring",
        severity: "minor",
        severityLabel: "Degraded Performance",
        timestamp: "Today at 08:20 AM EAT",
        affectedServices: "Jigjiga, Degehabur, 4G Mobile Data",
        affectedEstimate: "Around 12,500 subscribers estimated affected",
        description: "Rapid subscriber growth in Jigjiga has pushed several sectors past planned capacity during peak hours. A temporary capacity boost is queued while a permanent sector split is scheduled.",
        eta: "Today at 21:00 EAT, about 9 hours remaining"
      }
    ],

    scheduled: [
      {
        id: "MNT-ETH-2026-311",
        title: "4G LTE Base Station Capacity Upgrade in Hawassa (South Ethiopia)",
        severity: "maintenance",
        severityLabel: "Scheduled Works",
        window: "Today, 08:00 to 16:30 EAT",
        affectedServices: "Hawassa Hub 4G Radio Access Network",
        description: "Ongoing MIMO antenna alignment and frequency band aggregation optimization. Fallback to 3G data is active during the window."
      },
      {
        id: "MNT-ETH-2026-312",
        title: "Core Router Firmware Upgrade, Benishangul-Gumuz POP",
        severity: "maintenance",
        severityLabel: "Scheduled Works",
        window: "Sat, Sept 5, 02:00 to 05:00 EAT",
        affectedServices: "Benishangul-Gumuz Region, brief service blips expected",
        description: "Routine firmware upgrade on the regional core router. Two short failovers, under 2 minutes each, are expected during the maintenance window."
      },
      {
        id: "MNT-ETH-2026-313",
        title: "FTTH POP Relocation, Kazanchis (CAAZ)",
        severity: "maintenance",
        severityLabel: "Scheduled Works",
        window: "Sun, Sept 6, 01:00 to 04:00 EAT",
        affectedServices: "CAAZ, FTTH Enterprise & Home subscribers near Kazanchis",
        description: "Physical relocation of a fiber aggregation point to a new facility. Subscribers may see brief drops as circuits are migrated."
      }
    ],

    resolved: [
      {
        id: "INC-ETH-2026-899",
        title: "telebirr Merchant API Elevated Error Rates",
        severityLabel: "Degraded Performance",
        resolvedTimestamp: "Yesterday at 19:40 EAT",
        duration: "Duration: 1h 12m",
        affectedServices: "telebirr Merchant & Web Payment API",
        resolutionNote: "A backend database connection pool exhaustion caused elevated error rates for merchant transactions. Pool size was increased and traffic normalized."
      },
      {
        id: "INC-ETH-2026-893",
        title: "3G/4G Congestion During Public Gathering, CAAZ",
        severityLabel: "Minor Degradation",
        resolvedTimestamp: "3 days ago at 22:15 EAT",
        duration: "Duration: 5h 30m",
        affectedServices: "CAAZ Mobile Data & Voice near Jan Meda",
        resolutionNote: "Temporary cell-on-wheels units were deployed to absorb the surge in demand from the public gathering. Units were stood down once crowds dispersed."
      },
      {
        id: "INC-ETH-2026-887",
        title: "Fixed PSTN Outage, Dire Dawa Exchange",
        severityLabel: "Partial Outage",
        resolvedTimestamp: "6 days ago at 10:05 EAT",
        duration: "Duration: 3h 45m",
        affectedServices: "Dire Dawa Fixed PSTN Landline",
        resolutionNote: "A faulty line card at the local exchange was identified and replaced. All landline services were restored and confirmed stable."
      }
    ]
  }
};

export function simulateStatusChange() {
  const statuses = [STATUS.OPERATIONAL, STATUS.OPERATIONAL, STATUS.OPERATIONAL, STATUS.DEGRADED, STATUS.PARTIAL, STATUS.MAJOR, STATUS.MAINTENANCE];
  const zone = STATUS_DATA.zones[Math.floor(Math.random() * STATUS_DATA.zones.length)];
  const newStatus = statuses[Math.floor(Math.random() * statuses.length)];

  zone.overallStatus = newStatus;
  zone.statusLabel = STATUS_LABELS[newStatus];
  zone.statusClass = newStatus;

  if (newStatus !== STATUS.OPERATIONAL) {
    const svc = zone.services[Math.floor(Math.random() * zone.services.length)];
    svc.status = newStatus;
    svc.note = newStatus === STATUS.MAJOR ? "Intermittent failures detected" : "Monitoring performance";
  }

  const issueZones = STATUS_DATA.zones.filter(z => z.overallStatus !== STATUS.OPERATIONAL);
  if (issueZones.length === 0) {
    STATUS_DATA.systemOverview.isAllGood = true;
    STATUS_DATA.systemOverview.statusText = "All Systems Operational";
    STATUS_DATA.systemOverview.subtext = "No active incidents across all zones and platforms.";
  } else {
    STATUS_DATA.systemOverview.isAllGood = false;
    STATUS_DATA.systemOverview.statusText = `Service Disruptions Detected in ${issueZones.length} Zone${issueZones.length > 1 ? "s" : ""}`;
    STATUS_DATA.systemOverview.subtext = issueZones.map(z => `${z.name}`).join("; ");
  }

  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const h12 = hours % 12 || 12;
  STATUS_DATA.systemOverview.lastUpdated = `Today at ${h12}:${minutes} ${ampm} EAT`;
}
