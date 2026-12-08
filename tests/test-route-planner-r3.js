'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }
async function run(){
  console.log('\n=== tests/test-route-planner-r3.js — R3 traffic data block ===');
  await test('R3: traffic inputs and mode exist', () => {
    for(const id of ['rp-density','rp-volume','rp-avg-speed','rp-travel-time','rp-accident','rp-co2','rp-fuel','rp-baseline-summary','rp-traffic-source']) assert.ok(html.includes('id="'+id+'"'), id);
    assert.ok(html.includes('rp-traffic-mode'));
    assert.ok(html.includes('Manual (user input)'));
  });
  await test('R3: derive/manual/baseline functions exist', () => {
    for(const fn of ['rpTrafficModeChanged','rpDeriveTrafficDefaults','_rpTrafficData','rpRenderBaselineSummary']) assert.ok(app.includes('function '+fn), fn);
  });
  await test('R3: traffic is stored in run and labeled', () => {
    assert.ok(app.includes('traffic: traffic'));
    assert.ok(app.includes("source: mode==='manual' ? 'user input'"));
    assert.ok(app.includes('assumed (derived'));
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
