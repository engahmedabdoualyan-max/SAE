'use strict';
// E1 — MPR must affect engine output (0/30/70 should not be identical).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { load } = require('./helpers/appCapacity.js');
const K = require('../assets/constants.js');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }
const repo = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(repo, p), 'utf8');
function ctx2d() {
  return new Proxy({ canvas: { width: 800, height: 320 } }, {
    get(target, prop) { if (prop in target) return target[prop]; if (prop === 'measureText') return () => ({ width: 10 }); if (prop === 'getImageData') return () => ({ data: [] }); return () => {}; },
    set(target, prop, value) { target[prop] = value; return true; },
  });
}
function loadEngine() {
  const { FLEET } = load();
  const canvas = { width: 800, height: 320, parentElement: { clientWidth: 816 }, getContext: () => ctx2d() };
  const sandbox = { console, Math, Object, Array, JSON, Number, String, Boolean, Date, isFinite, isNaN, parseFloat, parseInt, setTimeout,
    document: { createElement: () => ({ style: {}, appendChild() {}, getContext: () => ctx2d() }), body: { appendChild() {} } },
    requestAnimationFrame: () => 0, cancelAnimationFrame: () => {}, CustomEvent: function () {}, dispatchEvent() {},
    FLEET, CORRIDORS: { egypt: { markers: [{lat:30.10,lng:31.20},{lat:30.11,lng:31.21},{lat:30.12,lng:31.22},{lat:30.13,lng:31.23}], lanes:4, speedLimit:22.2, segmentLength:500 } },
    SAE_CONSTANTS: K };
  sandbox.window = sandbox; vm.createContext(sandbox);
  vm.runInContext(read('sim-engine/integration/fullIntegration.js'), sandbox, { filename: 'fullIntegration.js' });
  vm.runInContext(read('sim-engine/integration/engineRuns.js'), sandbox, { filename: 'engineRuns.js' });
  return { R: sandbox.SAE_EngineRuns, canvas };
}
async function run(){
  console.log('\n=== tests/test-engine-mpr-effect.js — E1 MPR affects engine output ===');
  const { R } = loadEngine();
  const r0 = R.run(0, 20260824, { force: true });
  const r30 = R.run(30, 20260824, { force: true });
  const r70 = R.run(70, 20260824, { force: true });

  await test('E1: runs produce numeric speed/flow', () => {
    for (const r of [r0,r30,r70]) { assert.ok(isFinite(+r.speed)); assert.ok(isFinite(+r.flow)); }
  });
  await test('E1: 0%,30%,70% are not all identical (speed/flow)', () => {
    const key = (r)=> (+r.speed).toFixed(3)+'|'+(+r.flow).toFixed(3)+'|'+(+r.vehicles).toFixed(3);
    const k0=key(r0), k30=key(r30), k70=key(r70);
    assert.ok(!(k0===k30 && k30===k70), `identical outputs: 0=${k0} 30=${k30} 70=${k70}`);
  });
  await test('E1: MPR 0 run records mpr 0 (not defaulted to 30)', () => {
    assert.equal(+r0.mpr, 0);
    assert.equal(+r30.mpr, 30);
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
