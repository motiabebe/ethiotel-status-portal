# Ethio Telecom Status Portal (Concept)

A concept status page UI, inspired by Ethio Telecom's national network
footprint. This is an unofficial demo, not affiliated with,
endorsed by, or connected to Ethio Telecom in any way. All zone statuses,
incidents, and metrics shown are fabricated demo data.

Built as a lightweight, no-build-step, no-backend example of a modern status
page: national zone/regional breakdowns, an incident feed (active, scheduled
maintenance, recently resolved), a digital platforms table, an uptime
summary, and a schematic regional map, all driven from a single mock data
file.

This project is shared as-is. It's not actively maintained, but it's MIT
licensed, so feel free to fork it and take it wherever you like.

## Tech stack

- Plain HTML + [HTMX](https://htmx.org/) for partial loading (no bundler, no build step)
- [Mustache.js](https://github.com/janl/mustache.js/) for templating
- [Bootstrap 5](https://getbootstrap.com/) + [Bootstrap Icons](https://icons.getbootstrap.com/) for layout/components
- Everything else is vanilla JS (`assets/js/`)

## Running locally

This project loads partials via HTMX `hx-get`, which requires files to be
served over HTTP. Opening `index.html` directly (`file://`) will not work,
since browsers block those requests for local files.

Serve the folder with any static file server, for example:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open the printed local URL in your browser.

## Project structure

```
index.html                     Shell page; loads all sections via HTMX
assets/
  css/main.css                 Brand colors, status badges, layout styles
  js/
    data.js                    All mock data (zones, incidents, platforms)
    render.js                  Mustache rendering logic
    search.js                  Search & category filtering
    app.js                     App lifecycle (auto-refresh, modals, etc.)
partials/
  header.html                  Top banner, live status ribbon
  search-filter.html           Search box + category filter pills
  zones-grid.html               Zone/region cards with service matrix
  zones-map.html                 Schematic status map, alternate view
  digital-platforms.html       telebirr & digital platform table
  incident-feed.html            Active / scheduled / resolved incident tabs
  metrics-uptime.html          30-day uptime summary bar
  subscribe-modal.html          Alert subscription modal
  footer.html                  Site footer
```

## Editing the demo data

Everything shown on the page is generated from `assets/js/data.js`. To add a
zone, incident, or platform, edit the relevant array in that file. The UI
re-renders from whatever is there, so no other file needs to change for
typical data edits.

## Known limitations (concept scope)

- The "Auto Refresh" countdown is cosmetic. It doesn't fetch new data, it
  just pulses a UI element to imply liveness.
- There's no backend. "Subscribe to Alerts" just shows a confirmation and
  doesn't send anything anywhere.
- Uptime history is pre-generated static data, not calculated from real events.

## License

This project is licensed under the MIT License, see the [LICENSE](LICENSE) file for details.
