'use strict';
// V75a — batch run on route without OSRM geometry (standard Ring Road scenario) must not crash/hang.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers/appCapacity.js');
const K = require('../assets/constants.js');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

async function run(){
  console.log('\n=== tests/test-v75a-batch-standard.js — V75a batch run (no-lngs route) ===');
  const repo = path.join(__dirname, '..');
  const read = (p) => fs.readFileSync(path.join(repo, p), 'utf8');
  const src = read('assets/app.js');
  const end = src.indexOf('// override local haversineM use in rpPlanRoute by defining global-like helper');
  const slice = src.slice(0, end);

  const noop = function(){};
  const sandbox = {
    console, Math, Date, Object, Array, JSON, Number, String, Boolean,
    isFinite, isNaN, parseFloat, parseInt, URLSearchParams, URL, fetch,
    requestAnimationFrame: noop, cancelAnimationFrame: noop, navigator: { userAgent: 'node' },
    history: { pushState(){} }, performance: { now: () => Date.now() }, CustomEvent: function(){},
    MutationObserver: function(){}, IntersectionObserver: function(){}, ResizeObserver: function(){},
    devicePixelRatio: 1,
    window: { addEventListener: noop, removeEventListener: noop, dispatchEvent: noop, matchMedia: function(){ return { matches:false, addEventListener: noop, addListener: noop }; }, innerWidth: 1280, innerHeight: 800, location: { href: 'http://localhost/' }, localStorage: { getItem: function(){ return null; }, setItem: noop, removeItem: noop } },
    document: { addEventListener: noop, getElementById: function(){ return null; }, querySelectorAll: function(){ return []; }, querySelector: function(){ return null; }, createElement: function(){ return { style: {}, appendChild: noop }; }, body: { appendChild: noop } },
    location: { href: 'http://localhost/' }, localStorage: { getItem: function(){ return null; }, setItem: noop, removeItem: noop },
  };
  sandbox.SAE_CONSTANTS = K;
  sandbox.SAE_MIX = { L1: 10, L2: 20, L3: 25, L4: 25, L5: 20 };
  vm.createContext(sandbox);
  vm.runInContext(slice + '\n;this.__ex = { _rpState: _rpState, rpBuildOsmXmlFromRoute: rpBuildOsmXmlFromRoute };', sandbox, { filename: 'app-slice.js' });
  const api = sandbox.__ex;

  await test('V75a: rpBuildOsmXmlFromRoute returns null (fallback path) when route has no latlngs', () => {
    sandbox._rpState.route = { geomDistanceM: 199900, osmTags: null, osrmDurationS: 0, osrmDistanceM: 0 };
    sandbox._rpState.corridor = { lanes: 4, speedKmh: 100, lengthKm: 199.9, assumptions: [] };
    const xml = api.rpBuildOsmXmlFromRoute();
    assert.equal(xml, null, 'expected null -> fallback corridor used (no crash on undefined.length)');
  });

  await test('V75a: rpBuildOsmXmlFromRoute builds XML when route has valid latlngs', () => {
    sandbox._rpState.route = { latlngs: [[30.05,31.25],[30.06,31.26]], geomDistanceM: 199900, osmTags: { highway: 'primary', lanes: 4, maxspeed: 100 }, osrmDurationS: 3600, osrmDistanceM: 199900 };
    sandbox._rpState.corridor = { lanes: 4, speedKmh: 100, lengthKm: 199.9, assumptions: [] };
    const xml = api.rpBuildOsmXmlFromRoute();
    assert.ok(xml && xml.indexOf('<way') > -1, 'expected OSM XML with way');
  });

  await test('V75a: batch run failure stops indicator and surfaces error status', () => {
    const appSrc = read('assets/app.js');
    const runAll = appSrc.slice(appSrc.indexOf('function rpRunAllPresets'), appSrc.indexOf('function rpReportTab'));
    assert.match(runAll, /_rpRunIndicator\(false\)/);
    assert.match(runAll, /Run all presets failed/);
    assert.match(runAll, /rpSetStatus\(/);
    assert.match(runAll, /_rpBatchWatchdog/);
    assert.match(runAll, /setTimeout\(\_rpBatchWatchdog/);
    assert.match(runAll, /150000/);
  });

  await test('V75a: rpRenderComparison declares isAr (batch no longer throws isAr is not defined)', () => {
    const appSrc = read('assets/app.js');
    const fn = appSrc.slice(appSrc.indexOf('function rpRenderComparison'), appSrc.indexOf('function rpExportResult'));
    assert.match(fn, /var isAr = \(typeof currentLang/);
    assert.match(fn, /currentLang===\x27ar\x27\);/);
    assert.match(fn, /isAr\?/);
  });

  await test('V75a: _rpRunEngineOnCorridor fallback guards route geometry', () => {
    const appSrc = read('assets/app.js');
    const fn = appSrc.slice(appSrc.indexOf('function _rpRunEngineOnCorridor'), appSrc.indexOf('function _rpRunIndicator'));
    assert.match(fn, /Array\.isArray\(rt\.latlngs\) && rt\.latlngs\.length>=2/);
    assert.match(fn, /Array\.isArray\(_rpState[\s\S]{0,80}?routeGeometry/);
    assert.match(fn, /geomDistanceM/);
  });

  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
