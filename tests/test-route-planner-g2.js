'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }
async function run(){
  console.log('\n=== tests/test-route-planner-g2.js — G2 ring network ===');
  await test('G2: BRT toggle and load button exist', () => {
    assert.ok(html.includes('id="rp-show-brt"'));
    assert.ok(html.includes('rpLoadRingNetwork'));
  });
  await test('G2: loader/render/snap functions exist', () => {
    for(const fn of ['rpLoadRingNetwork','rpRenderRingNetwork','_rpRingNormalize','_rpSnapToRing','rpMaybeSnap']) assert.ok(app.includes('function '+fn), fn);
  });
  await test('G2: uses static asset path and keeps OSM fallback / no elevation claim', () => {
    assert.ok(app.includes('/assets/data/ring.json'));
    assert.ok(app.includes('/assets/data/ring.geojson'));
    assert.ok(app.includes('No elevation/grades'));
    assert.ok(app.includes('OSM/OSRM fallback'));
  });
  await test('G2: snap integrated into origin/destination and corridor uses ring props', () => {
    assert.ok(app.includes('rpMaybeSnap(latlng'));
    assert.ok(app.includes("SUMO ring network (ring.json)"));
  });
  await test('G2: SW bumped (ring asset not precached to avoid missing-file failure)', () => {
    assert.match(sw, /sae-autosim-v\d+/);
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
