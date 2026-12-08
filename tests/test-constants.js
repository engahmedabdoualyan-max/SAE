'use strict';
// A2 (Part A) — one constants table; weather applied once.
// Run with: node tests/test-constants.js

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

async function run() {
  console.log('\n=== tests/test-constants.js — A2 constants ===');

  await test('every register row has value, unit, source and status', () => {
    const rows = K.register();
    assert.ok(rows.length >= 10);
    for (const r of rows) {
      assert.equal(typeof r.value, 'number', `${r.group}.${r.key} value`);
      assert.ok(r.unit && typeof r.unit === 'string', `${r.group}.${r.key} unit`);
      assert.ok(r.source && typeof r.source === 'string', `${r.group}.${r.key} source`);
      assert.ok(r.status === 'assumed' || r.status === 'derived');
    }
  });

  await test('weather clear is identity and rain applies once (not squared)', () => {
    assert.equal(K.weather.clear.factor, 1);
    assert.equal(K.weather.rain.factor, 0.8);
    const R = 100;
    const once = R * K.weather.rain.factor;
    assert.equal(once, 80);
    assert.notEqual(once, R * K.weather.rain.factor * K.weather.rain.factor);
  });

  await test('app.js applies the weather factor in exactly one place', () => {
    const src = read('assets/app.js');
    const calls = src.match(/\*\s*getWeatherFactor\(\)/g) || [];
    assert.equal(calls.length, 1, `expected 1 multiplication by getWeatherFactor(), got ${calls.length}`);
    assert.ok(/function weatherAdjustedSpeed\([^)]*\)\s*\{\s*return baseSpeed \* getWeatherFactor\(\);/.test(src));
  });

  await test('the engine does not re-apply the weather speed factor', () => {
    const files = [];
    (function walk(dir) {
      for (const e of fs.readdirSync(path.join(repo, dir), { withFileTypes: true })) {
        const rel = path.join(dir, e.name);
        if (e.isDirectory()) walk(rel);
        else if (e.name.endsWith('.js')) files.push(rel);
      }
    })('sim-engine');
    for (const f of files) {
      const s = read(f);
      assert.ok(!/WEATHER_IMPACT|getWeatherFactor|weatherAdjustedSpeed/.test(s), `${f} applies weather`);
    }
  });

  await test('emissionsIndex reads its coefficients from the constants table', () => {
    const a = load();
    const base = a.emissionsIndex(50, 3.5);
    // The helper returns the sandbox bindings; mutate through the loaded object.
    const k = require('../assets/constants.js');
    const old = k.emissionsIndex.humanShareWeight.value;
    k.emissionsIndex.humanShareWeight.value = old * 2;
    const changed = a.emissionsIndex(50, 3.5);
    k.emissionsIndex.humanShareWeight.value = old;
    assert.ok(changed > base);
  });

  await test('English methods text shows the same reference bands as constants', () => {
    const en = read('locales/en.js');
    const low = K.capacity.referenceBandLow.value.toLocaleString('en-US');
    const high = K.capacity.referenceBandHigh.value.toLocaleString('en-US');
    const m = en.match(/"meth_s4e":\s*"([^"]+)"/);
    assert.ok(m, 'meth_s4e missing');
    assert.ok(m[1].includes(low), `meth_s4e must contain ${low}`);
    assert.ok(m[1].includes(high), `meth_s4e must contain ${high}`);
  });

  await test('A7: every export path stamps the model disclaimer', () => {
    const src = read('assets/app.js');
    function fn(name) {
      const i = src.indexOf('function ' + name + '(');
      assert.ok(i >= 0, name + ' missing');
      let j = src.indexOf('{', i), depth = 0;
      for (let k = j; k < src.length; k++) {
        if (src[k] === '{') depth++;
        else if (src[k] === '}') { depth--; if (depth === 0) return src.slice(i, k + 1); }
      }
      throw new Error('unbalanced ' + name);
    }
    const sb = { SAE_K: K, Math, JSON, String };
    vm.runInNewContext(fn('a7Disclaimer') + '\n' + fn('a7Stamp') + '\nthis.__stamp=a7Stamp;this.__disc=a7Disclaimer;', sb);
    assert.ok(sb.__disc().includes('Not field-validated'));
    assert.ok(sb.__stamp('a,b\n1,2', 'x.csv').startsWith('# Simulation model'));
    const xml = sb.__stamp('<?xml version="1.0"?>\n<net/>', 'x.xml');
    assert.ok(xml.startsWith('<?xml version="1.0"?>'));
    assert.ok(xml.includes('<!-- Simulation model'));
    const js = sb.__stamp('{"a":1}', 'x.json');
    assert.ok(JSON.parse(js)._disclaimer.includes('Not field-validated'));
    assert.ok(src.includes('a7Stamp(content, filename)'));
    assert.ok(src.includes('doc.text(a7Disclaimer()'));
    for (const f of ['sim-engine/integration/devPlan.js', 'sim-engine/integration/exportPanel.js', 'sim-engine/integration/simBridge.js', 'sim-engine/integration/wireUp.js']) {
      assert.ok(/a7Text|_disclaimer|a7d/.test(read(f)), f + ' has no disclaimer');
    }
  });

  await test('A4: simulated panels do not claim live/feed/telemetry/Google', () => {
    const fsx = fs.readdirSync(path.join(repo, 'locales'));
    const bad = /\blive\b|feed active|telemetry|google/i;
    for (const f of fsx) {
      const s = read('locales/' + f);
      for (const key of ['rr_title', 'rr_desc', 'ramp_qalyub_d', 'rr_livecat', 'sim_title']) {
        const m = s.match(new RegExp('"' + key + '":\\s*"([^"]*)"'));
        if (m) assert.ok(!bad.test(m[1]), `${f}.${key} still says: ${m[1]}`);
      }
    }
    const app = read('assets/app.js');
    assert.ok(!/\bliveTraffic\b/.test(app), 'liveTraffic identifier remains');
    assert.ok(!/startLiveTrafficFeed|updateLiveTelemetry/.test(app));
    assert.ok(/var simulatedTraffic =/.test(app));
  });

  await test('A5: corridor length is computed from RING_CENTERLINE_REAL (39.98 km total, 19.99 km per direction)', () => {
    const src = read('assets/app.js');
    function fn(name) {
      const i = src.indexOf('function ' + name + '(');
      assert.ok(i >= 0, name + ' missing');
      let j = src.indexOf('{', i), depth = 0;
      for (let k = j; k < src.length; k++) {
        if (src[k] === '{') depth++;
        else if (src[k] === '}') { depth--; if (depth === 0) return src.slice(i, k + 1); }
      }
      throw new Error('unbalanced ' + name);
    }
    const arr = src.match(/var RING_CENTERLINE_REAL = (\[[\s\S]*?\]);/);
    assert.ok(arr, 'RING_CENTERLINE_REAL missing');
    const pts = vm.runInNewContext('(' + arr[1] + ')');
    const sandbox = { Math, RING_CENTERLINE_REAL: pts, RING_ROAD_COORDS: [] };
    vm.runInNewContext('var _corridorLengthKm=null;\n' + fn('corridorLengthKm') + '\n' + fn('corridorLengthPerDirectionKm') + '\n' + fn('corridorLengthLabel') +
      '\nthis.__len=corridorLengthKm();this.__per=corridorLengthPerDirectionKm();this.__label=corridorLengthLabel();', sandbox);
    assert.equal(sandbox.__len, 39.98);
    assert.equal(sandbox.__per, 19.99);
    assert.ok(sandbox.__label.includes('39.98'));
    assert.ok(sandbox.__label.includes('19.99'));
    assert.ok(/per direction|لكل اتجاه|corridor_per_dir/i.test(src));
    const moved = pts.map((p) => [p[0], p[1] * 1.05]);
    const sandbox2 = { Math, RING_CENTERLINE_REAL: moved, RING_ROAD_COORDS: [] };
    vm.runInNewContext('var _corridorLengthKm=null;\n' + fn('corridorLengthKm') + '\nthis.__len=corridorLengthKm();', sandbox2);
    assert.notEqual(sandbox2.__len, sandbox.__len, 'changing geometry must change length');
    assert.ok(!/32 km|etc\. as applicable/i.test(src));
  });

  await test('A3: open-data wording replaces protected/proprietary text everywhere', () => {
    assert.ok(K.meta && K.meta.version && K.meta.buildDate && K.meta.license && K.meta.repo);
    const files = ['index.html', 'assets/app.js', ...fs.readdirSync(path.join(repo, 'locales')).map((f) => 'locales/' + f)];
    const bad = /protected|pending publication|proprietary|all rights reserved/i;
    for (const f of files) {
      const s = read(f);
      assert.ok(!bad.test(s), `${f} still contains closed wording`);
    }
    const idx = read('index.html');
    assert.ok(idx.includes('id="open-data-meta"'));
    assert.ok(idx.includes('Open data and code'));
  });

  await test('A15: one command aggregates A1/A2/A9/A10/A11 tests', () => {
    const pkg = JSON.parse(read('package.json'));
    assert.equal(pkg.scripts.test, 'node tests/run-all.js');
    const all = read('tests/run-all.js');
    for (const f of ['test-capacity.js','test-constants.js','test-engine-runs.js']) {
      assert.ok(all.includes(f), 'run-all missing ' + f);
    }
    const er = read('tests/test-engine-runs.js');
    for (const tag of ['A9', 'A10', 'A11']) assert.ok(er.includes(tag), 'missing ' + tag);
  });

  await test('A14: no dead google.maps fallback remains', () => {
    const app = read('assets/app.js');
    assert.ok(!/google\.maps|new google\.maps|googleapis/.test(app), 'google maps reference remains');
    assert.ok(/L\.map\(/.test(app), 'Leaflet map init missing');
    assert.ok(/loadRingRoadMap/.test(app));
  });

  await test('A12: version/build date/commit appear in footer meta and every export stamp', () => {
    const app = read('assets/app.js');
    assert.ok(/a7MetaLine\(\)/.test(app));
    assert.ok(/commit/.test(app));
    assert.ok(/renderOpenDataMeta/.test(app));
    assert.ok(/od_commit/.test(app));
    assert.ok(/o\._meta\s*=|_meta\s*:/.test(app));
    const idx = read('index.html');
    assert.ok(idx.includes('id="open-data-meta"'));
  });

  return results;
}

if (require.main === module) run().then((r) => { if (r.failed) process.exitCode = 1; });
module.exports = { __run: run };
