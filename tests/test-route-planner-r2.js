'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) {
  results.total += 1;
  try { await fn(); results.passed += 1; console.log(`  ok   ${name}`); }
  catch (err) { results.failed += 1; console.error(`  FAIL ${name}`); console.error(`       ${err.message}`); }
}
async function run() {
  console.log('\n=== tests/test-route-planner-r2.js — R2 route inputs ===');
  await test('R2: road type/direction/weather fields exist', () => {
    for (const id of ['rp-roadtype','rp-direction','rp-weather']) assert.ok(html.includes('id="'+id+'"'), 'missing '+id);
    assert.match(html, /Road type/); assert.match(html, /Direction/); assert.match(html, /Weather/);
  });
  await test('R2: corridor/run record includes roadType/direction/weather with source labels', () => {
    assert.ok(app.includes("roadType:roadType"));
    assert.ok(app.includes("direction:direction"));
    assert.ok(app.includes("weather:weather"));
    assert.ok(app.includes("roadTypeSrc"));
    assert.ok(app.includes('user input / default'));
  });
  await test('R2: trace/export/report include the fields', () => {
    assert.ok(app.includes("corridor.roadType"));
    assert.ok(app.includes("corridor.direction"));
    assert.ok(app.includes("corridor.weather"));
    assert.ok(app.includes("Road type', (c.roadType"));
    assert.ok(app.includes("Weather', (c.weather"));
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
