# SAE AutoSim Hub

**Hybrid traffic-simulation platform** — an Arabic/English research dashboard
([sae.fimtosoft.com](https://sae.fimtosoft.com)) backed by a real IDM
micro-simulation engine and server-side Eclipse SUMO.

Draw a road network in the browser, simulate it locally with physics-based
car-following, or send it to the cloud SUMO engine and watch progress stream
back over WebSocket.

---

## Architecture

```
┌────────────────────────── Browser ──────────────────────────┐
│  index.html + assets/app.js      (fleet data · i18n · UI)   │
│  sim-engine/integration/*        (bridges & panels)         │
│    ├ fullIntegration.js   → in-browser IDM simulation       │
│    ├ cloudPanel.js        → REST + WebSocket → backend      │
│    └ bootModules.js       → NetworkEditor · nav · analysis  │
└──────────────┬──────────────────────────▲───────────────────┘
               │ /api (nginx proxy)       │ WS progress
┌──────────────▼──────────────────────────┴───────────────────┐
│  FastAPI backend  ·  PostgreSQL  ·  SUMO 1.20 (TraCI/batch) │
│  projects → networks → scenarios → simulations → results    │
└─────────────────────────────────────────────────────────────┘
```

## Feature map

| Area | Highlights |
|---|---|
| **Micro-simulation engine** (`sim-engine/`, 46 modules) | IDM + MOBIL, network graph & Dijkstra routing, fixed/actuated signals, OD demand, Web-Worker loop, LOS/V/C/delay/queue KPIs |
| **Multimodal** | Social-force pedestrians, bus dwell-time model, cyclists |
| **Advanced analysis** | COPERT V emissions, FHWA TNM noise, TTC/PET safety surrogates, EV energy, V2X penetration impact — all computed from live sim state |
| **Network editor** | Draw roads/junctions/signals on Google Maps (model-only fallback), import OpenDRIVE / SUMO / GeoJSON / OSM, export all four formats |
| **Network Runner** | One-click IDM micro-simulation on the edited/imported graph with k-route logit route choice, canvas rendering, live KPIs & LOS |
| **Development Plan** | R&D factory targets (خطة التطوير): monthly per-department KPIs (sales, plants, quality, logistics) with Chart.js trajectories, task board, inline edit + actuals recording (on/off-target verdicts) + capacity planner (target → daily plant output, mixer fleet, samples, revenue est.) persisted locally, CSV export + management report — 9-language support. A **PMP roadmap** (قائد الخطة) takes current state → goal → time-to-reach, distributes phases, and evaluates each phase (SPI/variance + EAC trend forecast + corrective advice + advisor brain + re-baseline + decision scenarios keep/re-pace/extend + visual phase timeline + phase review log with EVM chart + PMP risk register (schedule-slip & capacity risks, mitigated/accepted responses) + feasibility gate vs plant capacity + per-department daily task feed + **execution management**: management approval → finance approval (when the plan has a cost) → distribution to the people in charge (or the plant manager covering everyone); tasks delegated **by job title (المسمى الوظيفي)** with status, follow-up notes and employee evaluations; an HR panel that approves team-add requests; a problem scheduler (even for issues outside the plan) with severity/target-month tracking; and a printable current → target → work steps → colored follow-up table) — 9-language support |
| **Simulation Lab** | Scenario templates (bottleneck, lane closure, uphill, arterial, green wave), live IDM sliders, fleet-mix control, detectors, time–space & fundamental diagrams, share links |
| **Calibration** | CSV field-data upload, GEH/RMSE/R² grid-search over IDM params scored by the real engine, one-click apply to engine |
| **Cloud runs** | Editor network → FastAPI → netconvert → headless SUMO → trip KPIs via WebSocket |
| **Scenarios** | Save/load/fork/diff with localStorage versioning |
| **Exports** | SUMO package, PTV VISSIM `.inpx`, OpenDRIVE `.xodr`, GeoJSON, CSV, jsPDF reports, APA/IEEE/BibTeX/Harvard/Chicago citations |
| **i18n** | 9 languages (en/ar/de/fr/ru/hi/zh/ja/ko) incl. RTL |

## Quickstart (full stack)

```bash
docker compose up --build
# frontend  → http://localhost
# API docs  → http://localhost:8000/docs  (demo login: demo@sae.local / demo1234)
```

## Development

Static site — serve the repo root with any web server:

```bash
python3 -m http.server 8080
# backend only:
cd backend && uvicorn app.main:app --reload
```

## Tests

```bash
node tests/run-all.js          # engine: 73 assertions across 11 suites
cd backend && pytest tests/ -v # API smoke: health/login/OpenAPI/CRUD
```

CI runs both on every push (Node 18/20/22 matrix) plus HTML validation.

## Documentation

- [`docs/architecture.md`](docs/architecture.md) — system design
- [`docs/api-reference.md`](docs/api-reference.md) — REST/WebSocket contracts
- [`docs/getting-started.md`](docs/getting-started.md) — walkthroughs

## License

Proprietary — © 2026 SAE AutoSim Hub / Fimtosoft. All rights reserved.

## Route Planner map toolbar (R1)
- Origin/Destination/Waypoint map picking, draggable markers, OSRM auto-route (with via points), layer switch (Map/Satellite/Dark), Measure, Draw, Select.
- TODO: snap drawn polyline to roads / convert drawn line directly into engine-run corridor; richer waypoint list editing UI; reverse-geocode picked points into place names (currently coordinates are filled).
