/**
 * @file bootModules.js — ES-module bootstrap for features that ship as modules.
 * Deferred by nature; waits one tick after DOMContentLoaded so that the
 * script-tag integration files (wireUp.js) finish injecting sections first.
 *
 * Wires:
 *  - sticky navigation bar (navigationManager)
 *  - the REAL NetworkEditor (editor/networkEditor.js) into #ne-map,
 *    delegating the sidebar stub handlers to it via window.__saeRealEditor
 */
import { initNavigation } from './navigationManager.js';
import { createNetworkEditor } from '../editor/networkEditor.js';
import { createGraphSimRunner } from './graphSimRunner.js';
import { initDevPlan } from './devPlan.js';
import { getEmissionFactors } from '../analysis/emissions.js';
import { getNoiseLevel } from '../analysis/noise.js';
import { v2xPenetrationImpact } from '../analysis/v2x.js';

/** Create a free OpenStreetMap/Leaflet map for the network editor. */
function ensureLeafletMap(el) {
  if (typeof L === 'undefined' || !el) return null;
  const map = L.map(el, { zoomControl: true }).setView([30.0444, 31.2357], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  setTimeout(() => { try { map.invalidateSize(); } catch (e) {} }, 250);
  return map;
}

function initRealNetworkEditor() {
  const host = document.getElementById('ne-map');
  if (!host || window.__saeRealEditor) return;

  /* The editor renders its own floating toolbar; our sidebar is authoritative,
     so hide only its toolbar (keep its status + properties panels). */
  const style = document.createElement('style');
  style.textContent = '.sae-net-editor-toolbar{display:none!important}';
  document.head.appendChild(style);

  const el = document.getElementById('ne-map');
  if (!el) return;
  const map = ensureLeafletMap(el); /* model-only when Leaflet is unavailable */
  try {
    const ed = createNetworkEditor('ne-map', map);
    window.__saeRealEditor = ed;
    if (ed.on) {
      ed.on('network-changed', () => {
        if (window.SAE_NetworkEditor) window.SAE_NetworkEditor._updateStats();
      });
    }
    if (window.SAE_NetworkEditor) window.SAE_NetworkEditor._updateStats();
  } catch (err) {
    console.error('NetworkEditor init failed:', err);
  }
}

  /* Nav buttons must work across the main/case view split: auto-toggle the
     view before scrolling when the target section lives in the other view. */
  function wireNavViewSwitching() {
    if (window.__saeNavViewWired) return;
    window.__saeNavViewWired = true;
    document.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('.sae-subnav-btn') : null;
      if (!btn || btn.disabled) return;
      var id = btn.dataset.target;
      var el = id ? document.getElementById(id) : null;
      if (!el) return;
      var isCaseSection = el.classList.contains('case-view');
      var inCaseMode = document.body.classList.contains('view-case');
      if ((isCaseSection && !inCaseMode) || (!isCaseSection && inCaseMode)) {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof window.setView === 'function') {
          window.setView(isCaseSection ? 'case' : 'main');
        } else {
          document.body.classList.toggle('view-case', isCaseSection);
        }
        setTimeout(function () {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }, true); /* capture: run before the bar's own smooth-scroll handler */
  }

  function boot() {
  if (window.__saeModulesBooted) return;
  window.__saeModulesBooted = true;

  /* Expose physics-backed analysis functions to the classic-script layer. */
  window.SAE_AnalysisEngine = { getEmissionFactors, getNoiseLevel, v2xPenetrationImpact };

  var isAr = (document.documentElement.lang === 'ar');
  initNavigation([
    { id: 'hero', label: isAr ? 'الرئيسية' : 'Home' },
    { id: 'sim', label: isAr ? 'المحاكاة' : 'Simulation' },
    { id: 'ringroad', label: isAr ? 'الطريق الدائري' : 'Ring Road' },
    { id: 'network-editor', label: isAr ? 'محرر الشبكة' : 'Network Editor' },
    { id: 'network-runner', label: isAr ? 'التشغيل' : 'Runner' },
    { id: 'signal-editor', label: isAr ? 'الإشارات' : 'Signals' },
    { id: 'calibration-section', label: isAr ? 'المعايرة' : 'Calibration' },
    { id: 'advanced-analysis', label: isAr ? 'التحليل' : 'Analysis' },
    { id: 'sim-lab', label: isAr ? 'المختبر' : 'Lab' },
    { id: 'scenario-manager', label: isAr ? 'السيناريوهات' : 'Scenarios' },
    { id: 'cloud-run', label: isAr ? 'تشغيل سحابي' : 'Cloud Run' },
    { id: 'reports-section', label: isAr ? 'التقارير' : 'Reports' },
    { id: 'dev-plan', label: isAr ? 'خطة التطوير' : 'Dev Plan' }
  ]);

  wireNavViewSwitching();
  initRealNetworkEditor();
  initNetworkRunner();
  initDevPlan();
}

/* ── Network Runner: IDM on the edited/imported graph ─────────────── */
function initNetworkRunner() {
  const runner = createGraphSimRunner('runner-canvas');
  if (!runner) return;
  let lastNetJSON = null;

  const setStatus = (t) => {
    const el = document.getElementById('nr-status');
    if (el) el.textContent = t;
  };
  const refreshKpis = () => {
    const st = runner.getStats();
    if (!st) return;
    const set = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = v;
    };
    set('nr-kpi-veh', st.active);
    set('nr-kpi-speed', st.avgSpeedKmh);
    set('nr-kpi-done', st.exited);
    set('nr-kpi-los', `${st.los} · ${st.routesBuilt}`);
    if (!runner.running && st.time > 0) setStatus(`paused @ t=${Math.round(st.time)}s`);
  };

  window.SAE_Runner = {
    start() {
      try {
        const ed = window.__saeRealEditor;
        const j = ed && ed.getNetwork ? ed.getNetwork().toJSON() : null;
        if (!j || !j.nodes || j.nodes.length < 2) {
          if (window.SAE_NetworkEditor) window.SAE_NetworkEditor._showToast(
            'Draw or import a network first (OSM / SUMO / xodr)');
          return false;
        }
        const sameNet = lastNetJSON &&
          JSON.stringify(j).length === JSON.stringify(lastNetJSON).length;
        const opts = {
          vph: parseInt(document.getElementById('nr-vph')?.value || '900', 10),
          duration: 600,
          kRoutes: parseInt(document.getElementById('nr-k')?.value || '2', 10),
          seed: 42,
        };
        if (!sameNet || !window.__saeRunnerLoaded) {
          runner.load(j, opts);
          lastNetJSON = j;
          window.__saeRunnerLoaded = true;
        }
        runner.run();
        setStatus('running…');
        return true;
      } catch (err) {
        if (window.SAE_NetworkEditor) window.SAE_NetworkEditor._showToast(
          'Runner error: ' + err.message);
        return false;
      }
    },
    pause() { runner.pause(); refreshKpis(); },
    reset() {
      window.__saeRunnerLoaded = false;
      runner.reset(42);
      setStatus('');
      refreshKpis();
    },
    tick(n) { runner.tick(n); refreshKpis(); },
    getStats: () => runner.getStats(),
  };

  setInterval(() => { if (runner && runner.sim) { try { refreshKpis(); } catch (e) { /* noop */ } } }, 400);

  /* deep-link parity: #run=1 boots the runner after editor content exists */
  if (location.hash === '#run=1') setTimeout(() => window.SAE_Runner.start(), 600);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0));
} else {
  setTimeout(boot, 0);
}
