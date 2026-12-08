'use strict';
// T1 — Run ID includes mix hash; cache keyed by MPR+seed+mix.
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
    SAE_CONSTANTS: K, SAE_MIX: {L1:10,L2:20,L3:25,L4:25,L5:20} };
  sandbox.window = sandbox; vm.createContext(sandbox);
  vm.runInContext(read('sim-engine/integration/fullIntegration.js'), sandbox, { filename: 'fullIntegration.js' });
  vm.runInContext(read('sim-engine/integration/engineRuns.js'), sandbox, { filename: 'engineRuns.js' });
  return { R: sandbox.SAE_EngineRuns };
}
async function run(){
  console.log('\n=== tests/test-engine-runid-mix.js — T1 runId/cache includes mix ===');
  const { R } = loadEngine();
  const baseMix = {L1:10,L2:20,L3:25,L4:25,L5:20};
  const altMix  = {L1:0,L2:0,L3:0,L4:0,L5:100};
  const a = R.run(50, 20260824, { force:true, mix: baseMix });
  const b = R.run(50, 20260824, { force:true, mix: altMix });
  const c = R.run(50, 20260824, { force:false, mix: baseMix });

  await test('T1: different mix => different Run ID', () => {
    assert.ok(a && b);
    assert.notEqual(a.runId, b.runId);
  });
  await test('T1: same mix => same Run ID (cached)', () => {
    assert.ok(c);
    assert.equal(a.runId, c.runId);
  });
  await test('T1: runId contains mix hash segment', () => {
    assert.match(a.runId, /^IDM-50-20260824-[0-9a-f]{6}$/);
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
