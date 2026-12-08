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
  console.log('\n=== tests/test-route-planner-r4.js — R4 presets editor ===');
  await test('R4: quick apply/reset/sum UI exists', () => {
    assert.ok(html.includes('rpQuickApplyMpr'));
    assert.ok(html.includes('rpResetPresets'));
    assert.ok(html.includes('rp-preset-sum'));
    assert.ok(app.includes('Auto-adjust'));
  });
  await test('R4: preset editor functions exist', () => {
    for(const fn of ['rpResetPresets','rpQuickApplyMpr','_rpPresetSum','rpRenderPresetTable']) assert.ok(app.includes(fn), fn);
    assert.ok(app.includes('RP_PRESETS_DEFAULT'));
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
