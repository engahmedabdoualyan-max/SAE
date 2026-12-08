'use strict';
// R1 — Route Planner map toolbar / map picking.
// Run with: node tests/test-route-planner-r1.js

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) {
  results.total += 1;
  try { await fn(); results.passed += 1; console.log(`  ok   ${name}`); }
  catch (err) { results.failed += 1; console.error(`  FAIL ${name}`); console.error(`       ${err.message}`); }
}

async function run() {
  console.log('\n=== tests/test-route-planner-r1.js — R1 map picking toolbar ===');

  await test('R1: toolbar buttons and hint exist in HTML', () => {
    for (const id of ['rp-tool-origin','rp-tool-destination','rp-tool-waypoint','rp-tool-measure','rp-tool-draw','rp-tool-select','rp-layer-osm','rp-layer-satellite','rp-layer-dark','rp-map-hint']) {
      assert.ok(html.includes('id="'+id+'"'), 'missing ' + id);
    }
    assert.match(html, /Choose Origin, then tap the map/);
  });

  await test('R1: map click/tool handlers exist in app.js', () => {
    for (const fn of ['rpSetTool','rpSetLayer','rpHandleMapClick','rpSetOrigin','rpSetDestination','rpAddWaypoint','rpRouteFromPoints','rpClear']) {
      assert.ok(app.includes('function '+fn), 'missing ' + fn);
    }
    assert.ok(app.includes("map.on('click'"), 'map click handler missing');
  });

  await test('R1: JSON export and print report include origin/destination/waypoints', () => {
    assert.ok(app.includes('origin:{lat:'), 'export missing origin coords');
    assert.ok(app.includes('destination:{lat:'), 'export missing destination coords');
    assert.ok(app.includes('waypoints:_rpState.route.waypoints'), 'export missing waypoints');
    assert.ok(app.includes('Origin:') && app.includes('Destination:'), 'print report missing coords labels');
  });

  await test('R1: place-name search remains as alternative', () => {
    assert.ok(html.includes('id="rp-start"'));
    assert.ok(html.includes('id="rp-end"'));
    assert.ok(app.includes('async function rpPlanRoute'));
  });

  await test('R1: README lists remaining TODOs', () => {
    assert.match(readme, /TODO/i);
  });

  return { ...results };
}

module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
