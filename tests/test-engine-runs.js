'use strict';
// A8/A9 — seeded engine runs feed the dashboard and SSAM panel.
// Run with: node tests/test-engine-runs.js
//
// The browser files are classic scripts, so this harness evaluates the real
// fullIntegration.js + engineRuns.js in a vm sandbox with a stub canvas.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { load } = require('./helpers/appCapacity.js');
const K = require('../assets/constants.js');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) {
  results.total += 1;
  try { await fn(); results.passed += 1; console.log(`  ok   ${name}`); }
  catch (err) { results.failed += 1; console.error(`  FAIL ${name}`); console.error(`       ${err.message}`); }
}
const repo = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(repo, p), 'utf8');

function ctx2d() {
  return new Proxy({ canvas: { width: 800, height: 320 } }, {
    get(target, prop) {
      if (prop in target) return target[prop];
      if (prop === 'measureText') return () => ({ width: 10 });
      if (prop === 'getImageData') return () => ({ data: [] });
      return () => {};
    },
    set(target, prop, value) { target[prop] = value; return true; },
  });
}

function loadEngine() {
  const { FLEET } = load();
  const canvas = {
    width: 800, height: 320,
    parentElement: { clientWidth: 816 },
    getContext: () => ctx2d(),
  };
  const sandbox = {
    console, Math, Object, Array, JSON, Number, String, Boolean, Date,
    isFinite, isNaN, parseFloat, parseInt, setTimeout,
    document: {
      createElement: () => ({ style: {}, appendChild() {}, getContext: () => ctx2d() }),
      body: { appendChild() {} },
    },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
    CustomEvent: function () {},
    dispatchEvent() {},
    FLEET,
    CORRIDORS: {
      egypt: {
        markers: [
          { lat: 30.10, lng: 31.20 }, { lat: 30.11, lng: 31.21 },
          { lat: 30.12, lng: 31.22 }, { lat: 30.13, lng: 31.23 },
        ],
        lanes: 4, speedLimit: 22.2, segmentLength: 500,
      },
    },
    SAE_CONSTANTS: K,
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(read('sim-engine/integration/fullIntegration.js'), sandbox, { filename: 'fullIntegration.js' });
  vm.runInContext(read('sim-engine/integration/engineRuns.js'), sandbox, { filename: 'engineRuns.js' });
  return { R: sandbox.SAE_EngineRuns, canvas, sandbox };
}

async function run() {
  console.log('\n=== tests/test-engine-runs.js — A8/A9 engine-fed dashboard ===');

  const { R, canvas, sandbox } = loadEngine();

  await test('A9: trajectory TTC below 0.6 s is counted, no fixed floor', () => {
    const frames = [0, 1].map((t) => ({
      t,
      vehicles: [
        { id: 1, x: 0, lane: 0, speed: 20, len: 4.5, type: 'mlaijy' },
        { id: 2, x: 10, lane: 0, speed: 10, len: 4.5, type: 'mlaijy' },
      ],
    }));
    const m = R._test.conflictMetrics(frames, { roadLenM: 400 });
    assert.ok(m.ttcAvg != null && m.ttcAvg < 0.6, `expected TTC < 0.6, got ${m.ttcAvg}`);
    assert.ok(m.ttcAvg > 0.5, `expected TTC around 0.55, got ${m.ttcAvg}`);
    assert.ok(m.ttcMin != null && m.ttcMin <= m.ttcAvg);
    assert.equal(m.thresholds.ttcS, 1.5);
    assert.equal(m.thresholds.petS, 3.0);
    assert.ok(/assumed/i.test(m.thresholds.source));
  });

  await test('A9: PET is computed from lane-change crossing times', () => {
    const tracks = [
      { id: 1, points: [
        { t: 0, x: 5, lane: 0, speed: 10, len: 4.5 },
        { t: 10, x: 20, lane: 1, speed: 10, len: 4.5 },
      ] },
      { id: 2, points: [
        { t: 0, x: 100, lane: 1, speed: 10, len: 4.5 },
        { t: 10.5, x: 20, lane: 1, speed: 10, len: 4.5 },
      ] },
    ];
    const events = R._test.laneChangePET(tracks);
    assert.equal(events.length, 1);
    assert.ok(Math.abs(events[0].pet - 0.5) < 1e-6, `PET ${events[0].pet}`);
  });

  await test('A8: COPERT CO2 factor matches analysis/emissions.js at 50 km/h', () => {
    const ef = R._test.emissionFactors('passenger car', 50);
    assert.ok(Math.abs(ef.CO2 - 185) < 1e-6, `CO2 ${ef.CO2}`);
    const bus = R._test.emissionFactors('bus', 50);
    assert.ok(bus.CO2 > ef.CO2);
  });

  await test('A10: SAE mix weights capacity (100% L1 differs from 100% L5)', () => {
    const h = load();
    h.SAE_MIX.L1 = 100; h.SAE_MIX.L2 = 0; h.SAE_MIX.L3 = 0; h.SAE_MIX.L4 = 0; h.SAE_MIX.L5 = 0;
    const l1 = h.capacityFor(100).C;
    assert.deepEqual(Array.from(h.saeMixWeights()), [1, 0, 0, 0, 0]);
    h.SAE_MIX.L1 = 0; h.SAE_MIX.L5 = 100;
    const l5 = h.capacityFor(100).C;
    assert.deepEqual(Array.from(h.saeMixWeights()), [0, 0, 0, 0, 1]);
    assert.notEqual(l1, l5, `L1 ${l1} vs L5 ${l5}`);
  });

  await test('A10: engine spawns only the selected SAE level', () => {
    const sim = sandbox.SAE_Sim;
    function types(mix) {
      const inst = sim.createInstance(canvas, sandbox.FLEET, sandbox.CORRIDORS, 100, () => {});
      inst.setSaeMix(mix);
      inst.restart(1);
      for (let i = 0; i < 900; i++) inst.tick(1);
      const av = inst.getVehicles().filter((v) => v.isAv);
      const keys = [...new Set(av.map((v) => v.typeKey))];
      inst.destroy();
      return keys;
    }
    assert.deepEqual(types({ L1: 100, L2: 0, L3: 0, L4: 0, L5: 0 }), ['av_l1']);
    assert.deepEqual(types({ L1: 0, L2: 0, L3: 0, L4: 0, L5: 100 }), ['av_l5']);
  });

  await test('A10: mix UI is wired to app state and engine cache', () => {
    const idx = read('index.html');
    for (let i = 1; i <= 5; i++) assert.ok(idx.includes(`data-sae-mix="L${i}"`));
    assert.ok(idx.includes('id="sae-mix-sum"'));
    const app = read('assets/app.js');
    assert.ok(/var SAE_MIX = \{ L1: 20/.test(app));
    assert.ok(/saeMixWeights\(\)/.test(app));
    assert.ok(/SAE_EngineRuns\.clear\(\)/.test(app));
  });

  await test('A11: runScenarios is deterministic for same seeds and inputs', () => {
    const a = R.runScenarios({ seeds: 2, baseSeed: R.baseSeed, mprSteps: [0, 100], canvas: canvas });
    const b = R.runScenarios({ seeds: 2, baseSeed: R.baseSeed, mprSteps: [0, 100], canvas: canvas });
    assert.equal(a.summary.length, 2);
    assert.equal(a.runs.length, 4);
    assert.equal(a.meta.seeds, 2);
    assert.deepStrictEqual(Array.from(a.meta.mprSteps), [0, 100]);
    assert.equal(a.csv, b.csv);
    assert.equal(a.json, b.json);
    assert.ok(a.csv.includes('ci95_low'));
    assert.ok(a.csv.includes('run_ids'));
    assert.ok(a.json.includes('_disclaimer'));
    assert.ok(a.json.includes('"version"'));
  });

  await test('A11: aggregate + CSV carry mean, 95% interval and run metadata', () => {
    const mk = (id, flow) => ({
      runId: id, seed: 1, mpr: 0,
      flow, density: 10, speed: 40, delay: 2, queue: 3, vehicles: 20,
      emissions: { co2GPerKm: 200 },
      safety: { ttcAvg: 1.0, petAvg: 2.0, rearEndPerHour: 5, laneChangePerHour: 2 },
    });
    const agg = R._test.aggregate(0, [mk('a', 600), mk('b', 700)]);
    assert.equal(agg.n, 2);
    assert.equal(agg.metrics.flow.mean, 650);
    assert.ok(agg.metrics.flow.ci95 > 0);
    const csv = R._test.scenarioCsv({
      meta: { paramSet: 'test', version: '1.0.0', buildDate: '2026-12-08', commit: 'abc123' },
      summary: [agg],
    });
    assert.ok(csv.startsWith('# '), 'disclaimer header');
    assert.ok(csv.includes('ci95_low') && csv.includes('ci95_high'));
    assert.ok(csv.includes('1.0.0') && csv.includes('2026-12-08') && csv.includes('abc123'));
    const json = R._test.scenarioJson({
      meta: { version: '1.0.0' }, summary: [agg], runs: [],
    });
    assert.ok(json.includes('_disclaimer'));
  });

  await test('A8: one seeded run returns run id, seed and consistent flow/density/speed', () => {
    const r = R.run(30, R.baseSeed, { canvas, quiet: true });
    assert.ok(r, 'engine run returned null');
    assert.match(r.runId, /^IDM-30-20260824-/);
    assert.equal(r.seed, 20260824);
    assert.equal(r.mpr, 30);
    assert.ok(r.flow > 0 && r.speed > 0 && r.density > 0);
    assert.ok(Math.abs(r.flow - r.density * r.speed) < 1, 'q = k x v');
    assert.ok(r.safety && r.safety.thresholds.ttcS === 1.5);
    assert.ok(r.emissions.co2GPerKm > 0);
    assert.ok(r.measuredSeconds > 0);
  });

  await test('A8: same MPR/seed is served from cache (deterministic run id)', () => {
    const a = R.get(30, R.baseSeed);
    const b = R.run(30, R.baseSeed, { canvas });
    assert.equal(a, b);
    assert.equal(R._test.stepOf(34), 30);
    assert.equal(R._test.stepOf(36), 40);
  });

  await test('A8: dashboard and SSAM markup have provenance slots', () => {
    const idx = read('index.html');
    assert.ok(idx.includes('id="engine-provenance"'));
    assert.ok(idx.includes('id="ssam-provenance"'));
    assert.ok(idx.includes('/sim-engine/integration/engineRuns.js'));
    const app = read('assets/app.js');
    assert.ok(/SAE_EngineRuns\.get\(/.test(app));
    assert.ok(/engine_source_formula/.test(app));
    assert.ok(/engineStep\(/.test(app));
    assert.ok(!/Math\.max\(0\.6,\s*baseTTC/.test(app), 'no 0.6 s TTC floor');
    assert.ok(idx.includes('Counted when TTC &lt; 1.5 s'));
    assert.ok(idx.includes('Counted when PET &lt; 3.0 s'));
    assert.ok(!/ca_ttc_range"[^>]*>Range: 0\.6s/.test(idx));
  });

  return results;
}

if (require.main === module) run().then((r) => { if (r.failed) process.exitCode = 1; });
module.exports = { __run: run };
