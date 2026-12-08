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
  console.log('\n=== tests/test-v71a-run-buttons-visible.js — V71a run view visible ===');
  await test('run buttons exist inside rp-view-run', () => {
    const runStart = html.indexOf('id="rp-view-run"');
    const reportStart = html.indexOf('id="rp-sec-report"');
    assert.ok(runStart > -1 && reportStart > runStart);
    const chunk = html.slice(runStart, reportStart);
    assert.match(chunk, /data-call-click="rpRunEngine"/);
    assert.match(chunk, /data-call-click="rpRunAllPresets"/);
    assert.match(chunk, /id="rp-results"/);
  });
  await test('rpApplyStepView removes hidden/display for active view', () => {
    assert.match(app, /el\.classList\.toggle\('hidden', !active\)/);
    assert.match(app, /el\.style\.removeProperty\('display'\)/);
    assert.match(app, /el\.removeAttribute\('hidden'\)/);
  });
  await test('blocked run step shows action buttons', () => {
    assert.match(app, /Run engine now/);
    assert.match(app, /Run all 9 presets now/);
  });
  await test('rp_title is Route Planner (not Simulation Replay)', () => {
    assert.doesNotMatch(fs.readFileSync(path.join(ROOT,'locales/en.js'),'utf8'), /"rp_title": "Simulation Replay"/);
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
