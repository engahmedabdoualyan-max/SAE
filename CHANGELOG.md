# CHANGELOG — Part A (A1–A15)

Scope: Part A only (Google Doc "OpenCode prompt: sae.fimtosoft.com (final)").  
No Part B/C changes. Source of truth for deployment: `origin/main` → Vercel (`sae.fimtosoft.com`).

Verification command (A15): `node tests/run-all.js` (also `npm test`)  
Result at this revision: **15/15 files passed, 111/111 tests passed**.

## A1 — Capacity (single headway-based model)
- **Before:** Capacity used an inconsistent linear formula `1800 + (MPR/100)*1400` in places; 1800/3200 appeared as model output anchors.
- **After:** One function `capacityFor(mpr)` (used by dashboard/metrics/exports): `C = 3600 / (tau + (len+gap)/v) * fHV`. 1800/3200 remain only as labelled assumed reference bands (`SAE_CONSTANTS.capacity.referenceBandLow/High`), not the model. Added `tests/test-capacity.js`.
- **Commit:** `34d9fcd`

## A2 — Constants table + single application
- **Before:** Key constants (weather, emissions index, night/surface, simulated-traffic, country grades, PHYS tables) were scattered in `assets/app.js`.
- **After:** Added `assets/constants.js` (`SAE_CONSTANTS`) with value/unit/source/status; app/tests read it. References tab renders a generated parameter register (`SAE_CONSTANTS.register()`). Weather is applied once (`weatherAdjustedSpeed()` is the only `* getWeatherFactor()` point). Added `tests/test-constants.js`.
- **Commit:** `a0507eb`

## A3 — Open data/repo/license wording
- **Before:** UI/locales contained “protected / pending publication / proprietary / All Rights Reserved” style wording.
- **After:** Replaced with open-data/open-code wording, added disclaimer/defaults note, footer meta (version/build date/licence/repo) generated from `SAE_CONSTANTS.meta`, added `LICENSE` (ISC, matches `package.json`), kept repo link `https://github.com/engahmedabdoualyan-max/SAE`. Test guards closed wording.
- **Commit:** `b80e5fa`

## A4 — Simulated traffic (no fake live/feed/telemetry)
- **Before:** Code/UI used `liveTraffic` / `startLiveTrafficFeed` / `updateLiveTelemetry` and “live/feed/telemetry/Google” wording in key labels.
- **After:** Renamed to `simulatedTraffic` / `startSimulatedTrafficFeed` / `updateSimulatedTraffic`; removed live/feed/telemetry/Google claims from targeted UI keys/locales/fallbacks; values labelled as illustrative/simulated. Test guards the targeted wording.
- **Commit:** `344a094`

## A5 — Corridor length from mapped geometry
- **Before:** Corridor length was hardcoded/claimed inconsistently (e.g. 32 km in text).
- **After:** `corridorLengthKm()` computes Haversine length from `RING_CENTERLINE_REAL` (mapped centerline, 169 points) and uses the same computed value for hero/case/summary (`39.98 km` for the current geometry). Test changes geometry and confirms the computed length changes.
- **Commit:** `c7050a4`

## A6 — Access gate audit
- **Before:** Needed confirmation that the public site was not gated.
- **After:** Audited: Vercel static deploy (`vercel.json`, no middleware), no site-wide password/login gate; only optional cloud-panel local login fields (feature, not a site gate). No code change required.
- **Commit:** (audit only; no A6 code commit)

## A7 — Disclaimer on every export/report/print
- **Before:** Exports/reports/print views did not consistently stamp the simulation disclaimer.
- **After:** `a7Disclaimer()` / `a7Stamp()` stamps every export path (CSV/XML/JSON/Python/PDF/print) in `assets/app.js`, `sim-engine/integration/devPlan.js`, `sim-engine/integration/exportPanel.js`, `sim-engine/integration/simBridge.js`, `sim-engine/integration/wireUp.js`. Test covers CSV/XML/JSON stamping.
- **Commit:** `4a95746`

## A8 — Engine-fed dashboard (real run, not fixed formula)
- **Before:** Dashboard/SSAM/env values were driven by fixed formulas/illustrative calculations; no run id/seed/provenance.
- **After:** `sim-engine/integration/engineRuns.js` runs the real `fullIntegration.js` IDM engine headlessly (`createInstance`) with fixed seed/warmup/measurement. Dashboard shows engine run id/seed/MPR and flow/density/speed/delay/CO₂/NOx from sampled engine state (flow reported as `q = k × v` from sampled density and speed for consistency). Cache by MPR step 0,10,…,100; fallback is explicitly labelled “illustrative formula”.
- **Commit:** `6abdbd5`

## A9 — Trajectory-based TTC/PET (no fixed floor)
- **Before:** `computeSSAMMetrics()` used fixed base TTC 0.6 s / PET 4.5 s, fixed reductions, and forced TTC floor 0.6 s.
- **After:** TTC/PET/conflicts computed from sampled engine trajectories (`sameLaneTTC`, lane-change crossing `laneChangePET`). No 0.6 s floor (test proves TTC < 0.6 is counted). Thresholds stated: TTC < 1.5 s, PET < 3.0 s (assumed; severe-TTC band reference in `sim-engine/analysis/safety.js`). UI shows min TTC/PET, threshold, measurement window, run provenance.
- **Commit:** `c81060f`

## A10 — SAE L1–L5 mix input
- **Before:** AV share was split equally across `av_l1..av_l5` (and engine spawned AV types uniformly). No user mix input.
- **After:** Added SAE mix inputs (L1–L5, normalized to 100% for weighting). Mix distributes the AV portion (MPR still controls total AV penetration) in `weightedFleetParams()` and in engine spawn selection (`setSaeMix`). Test proves 100% L1 vs 100% L5 gives different capacity and different spawned AV types.
- **Commit:** `5f6d558`

## A11 — Scenario runner + export (MPR 0–100, 10 seeds)
- **Before:** No scenario batch run/export with confidence intervals and run metadata.
- **After:** “Run scenarios and export” button runs MPR 0–100 step 10, 10 fixed seeds (chunked UI). Exports CSV + JSON with per-metric mean and 95% CI, run IDs/seeds, MPR steps, SAE mix, param-set label, thresholds, version/build date/commit, determinism note. Same-seed/inputs produce identical CSV/JSON (test).
- **Commit:** `7e886ba`

## A12 — Version/build/commit in footer and exports
- **Before:** Footer/exports had partial version/date/licence/repo info; commit ID missing.
- **After:** `a7Meta()/a7Stamp()` include version/build date/commit/licence/repo in every stamped export (CSV/XML/JSON/PDF/text) and PDF report metadata. Footer meta shows commit. Commit ID resolved at runtime via GitHub API (best effort) with honest `unknown` fallback.
- **Commit:** `f4e630d`

## A13 — Fleet parameter table + CSV (source/status)
- **Before:** Parameter table existed but did not explicitly mark every profile as assumed vs sourced; no CSV download for fleet parameters.
- **After:** Added explicit note “modelling assumptions unless a source is shown; manufacturer/catalog = vehicle-class reference, not calibrated field measurement”. Added CSV download (`sae_fleet_parameters_assumed.csv`) with per-profile parameters and `source_status=assumed (no field calibration)`.
- **Commit:** `0486c74`

## A14 — Remove dead Google Maps fallbacks
- **Before:** `assets/app.js` contained dead `google.maps` fallback code/legacy overlay paths.
- **After:** Removed dead `google.maps` usages/fallbacks; Leaflet + OpenStreetMap remains the only map runtime. Static check/test confirms no `google.maps` references in `assets/app.js` and Leaflet init remains.
- **Commit:** `17d88ca`

## A15 — One-command aggregate tests
- **Before:** `npm test` was a placeholder; aggregate run existed but not exposed as the npm test command.
- **After:** `package.json` scripts: `test` / `test:part-a` = `node tests/run-all.js`. This single command runs A1/A2/A9/A10/A11 (and the rest of the suite) and is the acceptance gate.
- **Commit:** `241c922`

## Post-A1–A15 follow-up (requested before Part B)
- Localized remaining fixed English menu/case CTA labels (`More`, menu items, mobile nav title, case-study CTA) via `data-key`/locale strings (EN/AR/other locales updated). No layout change intended.
- This `CHANGELOG.md` added.

## Post-A fixes (requested, one commit each)

### Fix 1 — References tab raw i18n keys
- **Before:** Parameter register rendered raw keys like `pref_title` / `pref_status_assumed` because inline EN translation table missed `pref_*` keys and `t()` did not fall back to `window.TRANSLATIONS`.
- **After:** Added missing `pref_*` keys to inline EN and made `t()` / `ensureLang()` fall back to `window.TRANSLATIONS`; register labels/status render translated text.
- **Commit:** `48a5783`

### Fix 2 — Pin simulation snapshot for screen/PDF
- **Before:** PDFs could mix slider MPR / stale `ssamData` and recomputed values, so capacity/conflicts could differ from the shown run after async engine updates.
- **After:** Added `getSimSnapshot()` (MPR + cached engine run + capacity + SSAM) and used it in both PDF exports; PDFs now show the same MPR, run id/seed, measured window, capacity, and SSAM numbers/source.
- **Commit:** `51f5ee4`

### Fix 3 — SSAM conflict calculation reviewed (episode-based)
- **Before:** Rear-end conflicts were counted per sampled frame while TTC stayed below threshold, inflating rates (e.g. a persistent close-following pair counted many times in an 80 s window).
- **After:** Rear-end TTC conflicts are counted as continuous conflict episodes (one count per pair per continuous below-threshold episode, min TTC retained). Lane-change PET remains event-based (one per crossing event). PDF/screen are linked to the same run snapshot (Fix 2).
- **Commit:** `8dd9732`

### Fix 4 — Old capacity numbers without source (Case Study / methods)
- **Before:** `meth_s4e` in HTML/app still claimed linear interpolation `1800 + ... 3200`; intersection capacity was shown as `1,800 veh/h` with no source label; crash model used hardcoded `segmentLength: 32 km`.
- **After:** `meth_s4e` HTML/app text aligned with headway model (1800/3200 = assumed reference bands only). Intersection capacity labelled `(assumed)` (HCM-like default). Crash model uses computed one-direction corridor length (`corridorLengthKm()/2`) with assumed AADT/cost noted.
- **Commit:** `9d081b7`

### Fix 5 — Corridor length per direction and total
- **Before:** UI showed `39.98 km` (two-way total) without clearly stating it was both directions combined.
- **After:** `corridorLengthLabel()` shows `19.99 km per direction (39.98 km total two-way)` (localized labels), and rr/case text uses the same computed value without duplicating “two-way corridor”.
- **Commit:** `79cced3`

### Fix 6 — License unified to ISC
- **Before:** JSON-LD page metadata declared MIT while footer/constants declared ISC.
- **After:** JSON-LD license changed to ISC (`https://opensource.org/licenses/ISC`), matching `LICENSE` and footer/constants.
- **Commit:** `9bffdee`

### Fix 7 — Honest "scenario/assumed parameters" wording
- **Before:** Title/hero/meta/guide text claimed "Pre-Calibrated" fleets/configurations.
- **After:** Reworded to scenario-based fleet profiles/configurations with assumed parameters (not field-validated) in index metadata/hero and EN/AR locale keys; removed "Pre-Calibrated" from key UI/meta files.
- **Commit:** `0da1012`

### Fix 8 — Version/commit in footer too
- **Before:** Version/build/commit were shown in open-data notice and exports, but the bottom footer did not show build metadata.
- **After:** Added `#footer-build-meta` and `renderOpenDataMeta()` fills both the notice and footer with version/build date/commit/licence.
- **Commit:** `2414696`

### Fix 9 — Remove old google.maps-named function
- **Before:** A leftover alias `loadGoogleMaps()` (name referenced old Google Maps) still existed after A14.
- **After:** Alias removed; only `loadRingRoadMap()`/`initRingRoadMap()` remain (Leaflet/OSM).
- **Commit:** `f381b7d`

## Part B — Route Planner (new tab/section, no Cairo Ring Road screen changed)

### B1 — Place search & routing (Estimated)
- **Before:** No route planner; no Nominatim/OSRM route search.
- **After:** New "Route Planner" tab/section (`#route-planner`) with Nominatim place search (1 req/sec client-side limit, OSM attribution shown) + OSRM routing (GeoJSON geometry). Route drawn on Leaflet/OSM map. Clear error/status messages. Mode named "Estimated"; no "Google"/"live" wording.
- **Commit:** (this commit)

### B2 — Corridor builder
- **Before:** No route-to-corridor flow.
- **After:** Corridor built from route geometry (length computed by haversine). Lanes/speed/grade shown as assumed fallback values (editable) when OSM tags not available from OSRM; assumptions shown on screen. Corridor fed to existing OSM import (`sim-engine/imports/osm.js` `parseOSM`) to build network; engine run uses SAE_Sim on that network (fallback synthetic edge if import unavailable).
- **Commit:** (this commit)

### B3 — Scenario presets
- **Before:** No route scenario presets.
- **After:** 9 editable presets (MPR 0/10/20/30/40/50/65/80/95) with SAE split, export/import JSON. Labelled "assumed scenario inputs". AV share used exactly (no rounding 65→70/95→100). SAE split normalized to 100%.
- **Commit:** (this commit)

### B4 — Calculation trace
- **Before:** No route calculation trace.
- **After:** Trace panel shows real run values (runId/seed/MPR/mix/corridor/engine settings/results) produced from the actual run object; no unused emission-factor formula printed.
- **Commit:** (this commit)

### B5 — Report & print
- **Before:** No route-specific printable report.
- **After:** Printable report includes inputs, assumptions list, results table, run id, version/commit, and A7 disclaimer. Existing export panel unchanged.
- **Commit:** (this commit)

### B6 — References panel
- **Before:** No route value-source status panel.
- **After:** References/value-status table lists each value, source, and status (computed/external/assumed/model/run-derived). No "used in" claim without code use.
- **Commit:** (this commit)

## Part C — Calibration upload (optional, new feature)

### C1 — Upload format / schema
- **Before:** No calibration upload; only built-in country/profile data.
- **After:** Added `calibration/calibration-schema.json` (documented schema) and `calibration/example-calibration.EXAMPLE_ONLY.json` (clearly fake EXAMPLE ONLY). JSON validation checks required fields/units/ranges and rejects bad files with field-named errors.
- **Commit:** (this commit)

### C2 — Use uploaded set
- **Before:** Engine/dashboard/exports used built-in assumed values only.
- **After:** Uploaded calibration (browser-only) can override SAE level params and road grade/reaction factor used by weighting/capacity; active set shown in calibration panel, open-data/footer meta, and export meta/stamp (`Built-in, assumed` or `User upload: ... user supplied, not verified`). No upload = same behaviour as before.
- **Commit:** (this commit)

### C3 — Safety
- **Before:** No upload path.
- **After:** File parsed in browser only (no server storage, no code execution), max 1 MB, JSON only. Invalid files rejected with clear field message. One-click reset restores built-in values. Automated tests added (`tests/test-calibration-upload.js`).
- **Commit:** (this commit)

### C4 — No invented calibration
- **Before:** N/A.
- **After:** Example file contains only EXAMPLE ONLY fake placeholders; UI labels uploaded values as user supplied, not verified by platform.
- **Commit:** (this commit)

## Route Planner part 1 (0, N1, R2, R3)

### 0 — BUG: _rpFetchOsmTags undefined blocked routing
- **Before:** Two map taps failed with "Routing failed: _rpFetchOsmTags is not defined" (function lost during R1 refactor).
- **After:** Restored `_rpGeocode` and `_rpFetchOsmTags` (best-effort, try/catch, never blocks route). Fallback lanes/speed remain assumed.
- **Commit:** `1283e55`

### N1 — Map top bar (search/jump, hide/show, fit, locate, fullscreen, scale)
- **Before:** No place-search jump bar or map utility buttons.
- **After:** Added search box + Search (Nominatim, rate-limited, moves map only; does not set Origin), Hide/Show map, Fit route, Locate me, Fullscreen, and Leaflet scale bar. Kept existing toolbar.
- **Commit:** `e65c1da`

### R2 — Route inputs (road type, direction, weather) with source labels
- **Before:** Route had only lanes/speed fallback inputs.
- **After:** Added editable road type, direction, weather fields; defaults derived from OSM highway tag when present else assumed. Weather recorded as user input and passed into run record/trace/export (engine remains standard Ring Road scenario; weather not modeled by engine, labeled honestly). Each field shows source label in corridor/trace/report/JSON.
- **Commit:** `1ce1a82`

### R3 — Traffic data block (Manual/Automatic) + Baseline summary
- **Before:** No traffic baseline inputs.
- **After:** Added traffic data block (density, peak hour volume, avg speed, travel time, accident rate, CO2, fuel) with Manual (user input) / Automatic (assumed derived from road type/lanes/speed; not measured) modes, source labels, baseline summary (0% AV), and wiring into run/trace/export/print.
- **Commit:** `c49753c`

### G1 — Geocode cache + Photon fallback
- **Before:** Nominatim only, no cache/fallback.
- **After:** Added in-memory cache, 1 req/s rate limit kept, Photon fallback when Nominatim fails/no result; source stored.
- **Commit:** `c49753c`

## G2 real ring geometry

### G2 — SUMO ring network asset integration
- **Before:** No real Ring Road network geometry layer; routing/corridor used only OSM/OSRM.
- **After:** Added static-asset loader for `/assets/data/ring.json` (fallback `ring.geojson`), map rendering of real corridor edges (mainline/ramps; BRT hidden by default with toggle), edge tap popup (id/direction/kind/lanes/length/speed/from-to, no elevation), and snap-to-network for Origin/Destination (250 m threshold). When both endpoints snap to ring network, corridor lanes/speed are taken from ring edge and labeled "SUMO ring network (ring.json)"; OSRM/OSM remain fallback elsewhere. No elevation/grades claimed.
- **Blocked:** Google Drive files required sign-in (HTTP 302 to accounts.google.com); bytes could not be downloaded in this environment. Added `assets/data/README.md` with file IDs/paths; code works once files are placed at `assets/data/ring.json` / `ring.geojson`.
- **Commit:** `a4b2e24`

## E1 engine MPR bug

### E1 — MPR 0 defaulted to 30% (identical outputs)
- **Before:** `createMainSim` used `(mprValue || 30)` so MPR 0 became 30, making MPR 0 and 30 identical.
- **After:** Treat numeric 0 as 0 (`(mprValue === 0 || mprValue === '0') ? 0 : (Number(mprValue) || 30)`). Added test: 0/30/70 not all identical and MPR 0 is preserved.
- **Commit:** `bb9686a`

### R3 fix — manual baseline recompute + road type default
- **Before:** Manual baseline summary relied on labels only; road type defaulted to urban.
- **After:** Baseline summary recomputes from typed fields (`_rpTrafficData()` reads inputs, `rpRenderBaselineSummary()` on change). Road type default inferred from OSM highway tag, else from OSRM avg speed (assumed), not always urban.
- **Commit:** `31fc72d`

### R4 — Presets editor
- **Before:** Preset table edited values but lacked explicit sum check/reset/quick apply controls.
- **After:** Editable presets (AV% + L1-L5) with live sum check, per-row Auto-adjust to 100%, Reset presets, Quick Apply (0/30/65). Edited presets feed run/export.
- **Commit:** `a263ef0`

### R5 — Compare scenarios (run all 9 presets)
- **Before:** No multi-preset comparison.
- **After:** Added "Run all 9 presets" + comparison table (speed, flow, vehicles, rear-end rate, min TTC, capacity, emissions index) with % difference vs baseline and baseline show/hide toggle. Engine values only (or missing); capacity/emissions labeled model-derived. Included in JSON export and printable report.
- **Commit:** `689d182`

### R6 — Route PDF report download
- **Before:** Printable report only.
- **After:** Added Download PDF (jsPDF) with header (route/coords/length/lanes/date/commit), inputs table with source labels, comparison table, speed+rear-end chart by MPR, summary cards (best/largest change computed from table), assumptions and references. Numbers come from same run/comparison objects. No p-values/CI.
- **Commit:** `b350c76`

### R7 — Help dialogs (How to Use / Code Explanation)
- **Before:** No in-app help/code explanation dialogs.
- **After:** Added header buttons opening bilingual (EN/AR) modal dialogs: How to Use (4 steps) and Code Explanation (real equations/algorithms used + reference groups). Scrollable on phones.
- **Commit:** `bb2a1a9`

### R8 — Step bar, Start New Simulation, contact
- **Before:** No step flow controls or footer contact.
- **After:** Added step bar (Route/Scenarios/Run/Report) with Back/Next, Start New Simulation (clears route/inputs/comparison), and contact details in footer.
- **Commit:** `31d31f5`

### Post-live fixes (31d31f5 review)
- **Before:** R5 table had no statistical note and could overflow page at 360px; PDF showed engine Run ID (stepped MPR) without clarifying preset MPR and baked commit lagged; Start New Simulation left old baseline summary; step highlight/current step needed confirmation; edited preset feed lacked explicit test.
- **After:** Added R5 note "Single seed, 81 s window: differences between presets are not statistically meaningful."; made compare table scroll inside container (min-width + overflow-x-auto) with scroll hint; PDF/report show preset MPR + engine run MPR (10% step) alongside Run ID; updated baked commit to `31d31f5` (latest head at fix time); Start New Simulation clears baseline summary; step bar highlights current step; added test confirming edited preset feeds engine run.
- **Commit:** `7356f7a`

### S1 — Calibration step optional (no flow block)
- **Before:** Calibration step could block flow; no skip action; no explicit warning in export.
- **After:** Added "Skip and continue" button and Optional label. Next/flow continues without file. When skipped/not calibrated, UI/PDF/print/JSON show warning: "Results are not fully valid (100%) without calibrated driver behavior from your own data. You can take the behavior parameters from Vissim, SUMO or field data." When uploaded, labeled "calibrated (user file)" with file name. Never invents behavior values.
- **Commit:** (this commit)

### S2 — AV share step selector (main)
- **Before:** Share selection was preset-only.
- **After:** Added step-based AV share selector (5% step, 10% indicators/buttons) as main selector alongside presets editor. Single run/export uses chosen share; exact value shown in trace/report/export. Preset provides editable L1-L5 mix.
- **Commit:** `d3cffc3`

### T1 — Run ID includes mix hash; cache keyed by MPR+seed+mix
- **Before:** Run ID/cache keyed by MPR+seed only; different L1-L5 mix could share same run.
- **After:** Run ID includes short hash of L1-L5 mix (and weather if provided); cache key includes MPR+seed+mix+weather. Route planner passes mix/weather to engine run. "Short window, not a rate estimate" label remains near rear-end values.
- **Commit:** `e5cab9f`

### H6 — Header redesign (product-grade)
- **Before:** Header crowded/wrapping (tabs + How to Use/Code buttons + lang + theme + nav) and could overflow on smaller widths.
- **After:** One clean row: logo+name left, main nav center, right group with highlighted Route Planner primary button, Tools dropdown (Reference, Case Study, How to Use, Code), language dropdown (flag+name), theme toggle. Nav collapses to mobile menu on <lg while language/theme remain visible. RTL/dark compatible; existing links/IDs preserved.
- **Commit:** `c067930`

### V1 — Live-check fixes (d3cffc3)
- **Before:** (a) AV slider/% could overflow at 360px; (b) calibration buttons showed raw i18n keys; (c) PDF showed selected preset name even when slider MPR differed; (d) result/JSON did not clearly show requested vs engine-step MPR.
- **After:** (a) slider is width:100% with min-width:0 and selected % on its own line; (b) added EN/AR (and fallback) strings for cal_* keys and kept button row wrapping; (c) when MPR differs from preset, run/report shows `Custom (MPR X%)`; (d) result box shows engine run MPR when stepped and JSON export includes `requestedMpr` and `engineRunMpr`.
- **Commit:** `be1a60e`

### H7 — Map overlap / stacked nav fix
- **Before:** Leaflet map (z-index up to 1000) could draw over sticky header; sim-engine sub-nav stacked as second nav.
- **After:** Raised header z-index (1200) and mobile drawer above it; isolated `#rp-map` with `isolation:isolate` (z-index 0) so Leaflet panes stay under header; adjusted sim-engine sub-nav (top 72px, z 1080, labeled "Engine sections") and hid it in route/case views to avoid stacked nav bars.
- **Commit:** `41cc41d`

### V2 — SW mismatch / handler / header overflow / i18n fixes
- **Before:** New HTML could load old cached app.js (cache-first), causing missing handlers like `rpSkipCalibration`; calibration buttons showed raw keys; header could overflow at 360/768; Tools/engine-nav labels not translated in AR.
- **After:** SW uses network-first for HTML + `/assets/app.js` + `/locales/*` (prevents HTML/JS mismatch) and cache bumped (v63); exposed `rpSkipCalibration` on window; added cal_* and tools_menu keys to app.js dictionary + locales; compacted header at narrow widths (icon-only Tools/Route label on small screens, smaller lang select, min-w-0/overflow-hidden); translated engine sub-nav labels/Tools in AR. Added test ensuring every data-call-* in HTML has a handler in app.js.
- **Commit:** `88f3e3b`

### N2 — Bottom step navigation (Route/Scenarios/Run/Report)
- **Before:** User had to scroll back to top step bar to move between stages.
- **After:** Added bottom Next/Back navigation for each stage. Next disabled until stage complete (Route: route/corridor exists or standard Ring Road scenario selected; Scenarios: AV share/preset chosen; Run: engine run finished). Shows short hint when disabled. Next scrolls to next stage and updates step bar highlight. Calibration remains optional (no gate). Added "Use standard Ring Road scenario" action in Route stage.
- **Commit:** `1df9c52`

### V3 — Header overflow (360px) + engine-sections subnav overflow (768px)
- **Before:** Header could overflow at 360px (lang select/theme pushed row wide) and engine-sections pill bar could widen page at 768px.
- **After:** Header controls compacted to 36px icon buttons (lang flag overlay select + theme toggle), logo/title made truncatable (`min-w-0 overflow-hidden`), header row keeps overflow guard; lang/theme also available in mobile drawer. Engine sections subnav clipped (`max-w-full overflow-hidden`) with horizontal-only scroller (`overflow-x-auto max-w-full`) so page does not scroll sideways.
- **Commit:** `2a8f845`

### V4 P0 — Report page (tabs/charts/KPIs) + step-nav fixes
- **Before:** Old top Back/Next row was always enabled (duplicate) and Next/Back labels were English-only; Step 4 was only trace/refs, no real report.
- **After:** Removed old top Back/Next row (kept Start New Simulation). Bottom Next/Back now localized (AR: التالي/السابق) with RTL arrow flip. Step 4 is a report page with header metadata (route length/lanes/speed/run ID/seed/MPR step/calibration state), 4 KPI cards (speed/flow/capacity per lane/min TTC: selected vs 0% baseline + delta, labeled engine value, single seed), tabs (Overview, Charts, Comparison table, Scenario details, Method and assumptions, References and value status), 6 charts + delta-vs-0% chart from 9-preset engine/model results only, PNG export per chart, and visible caveat "Single seed, 81 s window. Differences are not statistically meaningful." No overall score, no "best scenario", no invented numbers.
- **Commit:** `cf60095`

### V3b — Page sideways overflow fixes (fleet/scenarios/map)
- **Before:** Page still scrolled sideways at 360/768 (fleet selects row, post-fleet cards, rp-sec-scenarios/map search min-width).
- **After:** Fleet select row/cards made `flex-wrap + min-w-0 + w-full max-w-full` (selects and chart cards); Route Planner grids/cards/map search given `min-w-0/overflow-x-auto` and removed fixed min-width on map search; added `#page-main` wrapper with `overflow-x: clip` (not on `html`) as safety net.
- **Commit:** `d7022ae`

### N3 + V4b — No-silent Next, step views, report fixes
- **Before:** Next could fail silently in edge cases; steps were long-scroll sections; report had English-only chart labels/caveat and batch run used "9-preset-batch"/n/a seed.
- **After:** Next/Back wrapped with visible error messages + console logging; blocked Next shows exact reason; step progress bar + running indicator (animated) added; steps act as real views (active step shown, step bar clickable, Back returns). Report/charts localized (AR titles/axes/caveat), selected-MPR KPIs labeled with preset name, batch run uses real hash run ID and fixed-seed label. Added missing locale keys (rp_report_title, rp_new_sim, noss_naql, rob_naql, naql_taqeel, meth_s4_l5).
- **Commit:** `1e7689c`

### V4c — Report empty state + AR labels
- **Before:** Report showed 8 "missing" boxes before any run.
- **After:** Before run, report shows one empty-state line ("Run all 9 presets to see the report" / Arabic) and hides header/KPI/tabs until a run exists. Report labels and overview sentence translated in Arabic.
- **Commit:** `85cb875`

### V4 FINAL (P0/P1 partial) — report/export/nav fixes
- **Before:** Report last-step Next did nothing; PDF/print had no chart images; KPI labels repeated MPR text; report heading said "Simulation Replay"; Noss-Naql share jammed.
- **After:** Report step hides Next and shows Download PDF / Start new simulation; empty-report reason "Run all 9 presets first". PDF/print export includes chart images (toDataURL), run ID/seed/date/calibration state, and single-seed caveat. KPI labels simplified to "Avg speed at 30% MPR (P30)". Route Planner heading fixed; Noss-Naql share shown as badge. Arabic report labels/caveat synced further.
- **Commit:** `2257655`

### V70a — Run view blocker (nested hidden view)
- **Before:** `#rp-view-run` was nested inside `#rp-view-scenarios`, so when scenarios view was hidden the Run view stayed hidden (Run buttons/Next unusable).
- **After:** Closed scenarios view before Run view so each step view toggles independently; added regression test.
- **Commit:** `4ed197a`

### V71a / N4 — Run step visible + wizard actions
- **Before:** Run step could remain hidden (stuck hidden class/ancestor effect); blocked Next gave no in-place action; rp_title locale still said "Simulation Replay".
- **After:** `_rpApplyStepView` forces active view visible (removes `hidden` class/attr/display) and hides only sibling step views/navs. Blocked Next hint includes action buttons (Run engine now / Run all 9 presets now / Use standard Ring Road scenario). Fixed `rp_title` locale to Route Planner (EN/AR duplicate removed). Added structural test + manual Playwright offsetWidth check script.
- **Commit:** `04ff4b4`

### V72a — Raw keys / report table sticky / test
- **Before:** `rp_title` still "Simulation Replay" in app/locale dicts; reported raw keys risk; comparison table first column not sticky.
- **After:** Fixed `rp_title` to Route Planner in EN/AR app dict + locales; added missing keys to app dict; made comparison-table MPR column sticky; added test scanning visible text for raw locale-like keys (excluding intentional file-name tokens).
- **Commit:** `6689a2e`

### V76a — Fix `isAr is not defined` in batch path (rpRenderComparison) + failure label reset
- **Before:** Run all 9 presets failed with `Run all presets failed: isAr is not defined`; status/batch label stuck.
- **After:** Declared `var isAr` in `rpRenderComparison`; batch catch resets `#rp-run-status` label to error text; watchdog retained.
- **Live (headless Chromium): batch now completes — "All 9 presets done.", 9 rows, → Report opens, no page errors; PDF downloads OK.**
- **Commit:** `85dbd1e`

### V75a — Batch run hang + error handling + watchdog; PDF/V75b-V75d fixes finalized
- **Before:** "Run all 9 presets" on standard Ring Road scenario stalled at "Running all presets..." (live headless repro: no completion within 300s; TypeError from missing latlngs previously).
- **After:** Fallbacks for no-OSRM-geometry route (`rpBuildOsmXmlFromRoute` -> null -> synthetic corridor; run fallback), batch error surfacing + spinner stop, watchdog (150s) forcing status error + re-enable, V75b/V75d PDF fixes (no bare `ssam`; run ID/seed/cal/single-seed; `_rpPdfChartDescriptors` with xTitle/yTitle/unit/model).
- **Commit:** `fd0c5bc`

### V74b — AR report/calibration labels, KPI baseline from batch, calibration placement, status i18n
- **Before:** AR report still half-English (baseline/delta/engine-value labels, calibration card status strings); calibration wizard sat below report; KPI selected/baseline source semantics loose; standard Ring Road batch run still crashed on missing latlngs (V73a).
- **After:** AR report/calibration UI fully localized (Baseline/Delta/engine value/single seed/warning/optional/skip/reset/schema/Upload...). Calibration wizard moved into Scenarios step view (hidden elsewhere, incl. Report). KPI baseline/selected strictly from 9-preset batch rows (0% baseline, slider row; no last-run fallback). Calibration status messages localized (skipped/reset/too-large/loaded/rejected). Standard scenario run guards added at `rpBuildOsmXmlFromRoute` and run fallback.
- **Commit:** `a064ed1`

### V73a — Standard Ring Road batch-run crash + AR step bar
- **Before:** "Run all 9 presets" on standard Ring Road scenario could crash when route latlngs were missing (undefined.length) and leave spinner stuck; step bar labels/progress stayed English in AR.
- **After:** Guarded route geometry fallback (uses routeGeometry/default points and corridor length) so standard scenario runs without OSRM geometry; batch run keeps error reporting and stops spinner on failure. Step bar labels and "Step X/4" now localize in Arabic.
- **Commit:** (this commit)

## G1b geocoder hardening

### G1b — Not-found status, timeout, failed-cache, short retry
- **Before:** Geocoder could leave unclear status on failure; no per-service timeout; no failed-lookup cache; no short-name retry.
- **After:** Per-service timeout (6s each, bounded for <=12s total), clear status `Not found: try a shorter name or tap the map`, failed lookups cached for 60s (no repeat calls), retry once with text before first comma when full name fails. Search status is cleared/replaced on failure.
- **Commit:** (this commit)

## R1 Route Planner map picking

### R1 — Map toolbar (Origin/Destination/Waypoint/Measure/Draw/Select + layers)
- **Before:** Route Planner required typing place names only; no map-click picking, no waypoint/layer toolbar.
- **After:** Added toolbar (Origin, Destination, Waypoint, Measure, Draw, Select) and layer switch (Map/Satellite/Dark). Map tap sets origin/destination/waypoints with draggable green/red/orange markers; after origin+destination OSRM auto-routes (waypoints included). Coordinates fill Start/End fields. Clear removes markers/route/draw/measure. Place-name search remains alternative. JSON/print report include origin, destination, waypoints.
- **Commit:** (this commit)

## D1-D3 header/language design fixes

### D1 — Header unreadable in dark mode
- **Before:** Header title/buttons could become unreadable in dark mode (dark text on dark bg, missing dark overrides for `text-slate-900`/`bg-cyan-100`/header bg).
- **After:** Added theme CSS variables for header (bg/text/button/icon colors) and dark overrides for header/tabs; view-tab classes keep contrast in both themes.
- **Commit:** `d8f5fef`

### D2 — Language selector showed flag only
- **Before:** English option showed only `🇬🇧` with no name.
- **After:** Closed selector and list show flag + name for all nine languages (`🇬🇧 English`, etc.).
- **Commit:** `074f5f2`

### D3 — RTL/360px header overflow risk
- **Before:** Header controls could crowd/overlap on narrow RTL screens.
- **After:** Header row wraps on small screens (`flex-wrap`), tab strip allows horizontal overflow, and language select is width-constrained.
- **Commit:** (this commit)

## H1-H5 fixes (round 4)

### H1 — Commit showed "unknown" in footer/PDF/JSON/print
- **Before:** Commit could show `unknown` (runtime GitHub fetch) and some code paths read `_saeCommitId`/`R.getCommitId()` inconsistently.
- **After:** One `getCommitId()` returns baked `SAE_K.meta.commit` (no runtime fetch). Used by a7Meta/footer/PDF/report/print and scenario export meta.
- **Commit:** `03d473b`

### H2 — Route run showed n/a for engine numbers
- **Before:** Route run could show `n/a` for speed/flow/vehicles and trace had null steps/dt.
- **After:** Route run reads speed/flow/vehicle count/conflict rate/min TTC from SAE_EngineRuns result (same engine source as Ring Road), falls back to cached run if needed, and shows explicit missing reason instead of `n/a`.
- **Commit:** `506d8d0`, `7692911` (fix field mapping)

### H3 — Route shape limitation was not explicit
- **Before:** UI could imply the route shape entered the engine simulation.
- **After:** Explicit sentence shown on screen, in trace, in route print report, and in route JSON export: "Engine run is the standard Ring Road scenario. The route supplies length, lanes and speed limit only."
- **Commit:** `a0c66ac`

### H4 — MPR/capacity mismatch (slider/card/PDF/engine)
- **Before:** Slider/card could show one MPR while engine/PDF used another stepped MPR (e.g. 65 requested vs 70 run / 50 shown).
- **After:** `updateMPR()` uses one canonical run MPR (10% engine step) for slider/card/capacity/engine/PDF; when requested differs it shows "requested → run (engine 10% step)" on screen.
- **Commit:** `5a95d11`

### H5 — Case Study cards and PDF conflict-rate clarity
- **Before:** Case Study cards used "(assumed ref.)" only; PDF showed conflict rate per hour from short window without min TTC and without short-window note.
- **After:** Case Study cards marked "illustrative, not simulated; assumed/assumed ref.". PDF now prints Min TTC and Min PET and labels conflict rates "short window, not a rate estimate".
- **Commit:** (this commit)

## Live review v38 fixes (2026-12-08)

### V38-1 — Upload/import file handlers received no event
- **Before:** Delegated `change` handler passed `[el.value]`/args only; file inputs (`cal-upload`, `rp-import`) called handlers with no File event, so selecting a file did nothing.
- **After:** Delegation passes the change event for file inputs (and `data-pass-event`), so real file selection reaches `calibrationUpload()` / `rpImportPresets()`.
- **Commit:** `1eaedb0`

### V38-2 — Calibration schema/example links returned HTML
- **Before:** `/calibration/*.json` was not included in Vercel static builds and fell through to SPA fallback, returning HTML.
- **After:** Added `calibration/**` to `vercel.json` static builds so schema/example JSON files are published and downloadable.
- **Commit:** `1e6c2b9`

### V38-3 — Tau/capacity cards did not refresh after upload/reset
- **Before:** After upload/reset, Tau/capacity cards stayed stale until the MPR slider moved; reset did not visibly restore built-in values.
- **After:** Added `_calRefreshUI()` (calls `updateMPR`/`updatePhysicsBox`/capacity render/meta refresh) on both upload and reset; reset clears active calibration and restores built-in (assumed) display.
- **Commit:** `02f015c`

### V38-4 — "Run engine on route" crashed (getContext undefined)
- **Before:** Route run called `SAE_Sim.createInstance()` with no canvas/wrong API, causing `Cannot read properties of undefined (reading 'getContext')`.
- **After:** Route run uses `SAE_EngineRuns.run(mpr,seed,{force:true})` (same IDM engine as Part A) with the selected preset's exact MPR and SAE mix applied; corridor geometry is built from route shape and fed through OSM import (`parseOSM`) for the corridor/network. Results/trace/report/JSON render from the run object.
- **Commit:** `6755d9d`

### V38-5 — Lanes/speed always fallback
- **Before:** Corridor lanes/speed were always assumed fallback (user inputs), even when OSM tags existed.
- **After:** Route planner does a best-effort Overpass query for OSM tags near the route midpoint and applies `lanes`/`maxspeed` when present (labelled as OSM tag, best-effort). If unavailable/fails, fields remain assumed fallback (explicitly labelled).
- **Commit:** `f44c82c`

### V38-6 (F2) — Capacity fluctuated over time
- **Before:** `weightedFleetParams()` adjusted speed/pHV using `simulatedTraffic.volume/hvShare` (sine-wave feed), so capacity changed over time (e.g. 2719→2723, PDF 3180→3181).
- **After:** Capacity is computed once from inputs/assumptions (MPR/params/grade/fleet); simulatedTraffic remains a visual illustrative indicator only and no longer alters capacity.
- **Commit:** `237b9a5`

### V38-7 (F3) — PDF/SSAM MPR mismatch and conflict-rate artefact
- **Before:** Snapshot used slider MPR while SSAM came from stepped engine run (e.g. slider 65% / run 30% mismatch possible), and TTC conflicts counted overlap artefacts (gap < 0) producing min TTC 0.00 and inflated rates.
- **After:** Snapshot uses the engine run MPR as canonical when a run exists (slider shown only as note if rounded to engine step); PDFs show one run MPR. TTC conflict detection excludes physical-overlap artefacts (`gap < 0.5m` ignored) and keeps episode-based counting.
- **Commit:** `311c544`

### V38-8 (F4) — Case Study KPI cards unsourced
- **Before:** Case Study cards showed `1,800–2,000`, `3,060–3,200`, `60–75 min` etc. without source labels.
- **After:** Those values are labelled `(assumed ref.)` / `(assumed)` in the case-study KPI cards and speed-loss card.
- **Commit:** `fad01c2`

### V38-9 (F5) — Commit id fetched from GitHub at runtime
- **Before:** `resolveCommitId()` fetched the latest commit from GitHub API at runtime (network-dependent, not baked).
- **After:** Commit id is baked into build (`assets/constants.js` `meta.commit` / `_saeCommitId`); no GitHub runtime fetch.
- **Commit:** (this commit)

## Assumptions / placeholders / unverified
- Engine results are **simulation outputs** from the bundled IDM model and assumed FLEET parameters; not field-validated.
- TTC/PET thresholds and several parameters remain **assumed** (shown in constants/register/UI where relevant).
- Commit ID may display as `unknown` until runtime GitHub API resolves.
- Live browser/SW-cache verification on `sae.fimtosoft.com` was not performed by this agent; SW cache bumped (`sae-autosim-v34`). Please clear SW/cache and review live before Part B.
