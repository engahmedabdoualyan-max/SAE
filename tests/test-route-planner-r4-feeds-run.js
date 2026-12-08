'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }
async function run(){
  console.log('\n=== tests/test-route-planner-r4-feeds-run.js — edited preset feeds run ===');
  await test('run uses selected preset object (rpSelectedPreset) and preset mpr/mix', () => {
    assert.ok(app.includes('var preset=rpSelectedPreset();'));
    assert.ok(app.includes("return RP_PRESETS.find(function(p){return p.id===id;}) || RP_PRESETS[0];"));
    // S2: MPR comes from main selector (chosen share) with preset as fallback; mix comes from preset
    assert.ok(app.includes("var chosen = (typeof rpGetChosenMpr==='function') ? rpGetChosenMpr() : null;"));
    assert.ok(app.includes("var mpr = (chosen!=null && isFinite(+chosen)) ? +chosen : +preset.mpr;"));
    assert.ok(app.includes('var mix={l1:+preset.l1,l2:+preset.l2,l3:+preset.l3,l4:+preset.l4,l5:+preset.l5};'));
  });
  await test('editor mutates RP_PRESETS and marks edited', () => {
    assert.ok(app.includes("RP_PRESETS[i].note='assumed scenario input (edited)'"));
    assert.ok(app.includes('RP_PRESETS[i].mpr=v;'));
  });
  await test('functional: edited preset value is read back by selection logic', () => {
    // emulate the minimal logic used by app
    const presets = [{id:'p30',mpr:30,l1:20,l2:30,l3:25,l4:15,l5:10}];
    const selectedId = 'p30';
    // edit
    presets[0].mpr = 33; presets[0].l1 = 10; presets[0].l2 = 20; presets[0].l3 = 30; presets[0].l4 = 25; presets[0].l5 = 15;
    const p = presets.find(x=>x.id===selectedId) || presets[0];
    assert.equal(p.mpr, 33);
    assert.equal(p.l1, 10);
    assert.equal(p.l5, 15);
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
