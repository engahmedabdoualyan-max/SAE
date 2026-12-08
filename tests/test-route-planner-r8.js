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
  console.log('\n=== tests/test-route-planner-r8.js — R8 step bar / new simulation ===');
  await test('R8: step bar and buttons exist', () => {
    for(const id of ['rp-step-route','rp-step-scenarios','rp-step-run','rp-step-report']) assert.ok(html.includes(id));
    assert.ok(html.includes('rpStartNewSimulation'));
    assert.ok(html.includes('Start New Simulation'));
  });
  await test('R8: JS functions exist', () => {
    for(const fn of ['rpGoStep','rpStepNext','rpStepBack','rpStartNewSimulation']) assert.ok(app.includes('function '+fn), fn);
  });
  await test('R8: contact details in footer', () => {
    assert.ok(html.includes('info@fimtosoft.com'));
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
