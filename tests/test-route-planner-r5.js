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
  console.log('\n=== tests/test-route-planner-r5.js — R5 compare scenarios ===');
  await test('R5: compare UI exists', () => {
    assert.ok(html.includes('rpRunAllPresets'));
    assert.ok(html.includes('rp-compare'));
    assert.ok(html.includes('rp-show-baseline'));
  });
  await test('R5: comparison logic exists and export/report include it', () => {
    assert.ok(app.includes('function rpRunAllPresets'));
    assert.ok(app.includes('function rpRenderComparison'));
    assert.ok(app.includes('comparison: _rpState.compare||null'));
    assert.ok(app.includes('Scenario comparison (R5)'));
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
