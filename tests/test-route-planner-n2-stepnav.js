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
  console.log('\n=== tests/test-route-planner-n2-stepnav.js — N2 bottom step nav ===');

  await test('bottom Next/Back nav exists for route/scenarios/run/report', () => {
    ['route','scenarios','run','report'].forEach(s => {
      assert.match(html, new RegExp(`data-rp-stage-nav="${s}"`), s);
      assert.match(html, new RegExp(`id="rp-next-${s}"`), s);
      assert.match(html, new RegExp(`id="rp-next-hint-${s}"`), s);
    });
  });

  await test('Route stage has Use standard Ring Road scenario action', () => {
    assert.match(html, /rpUseStandardRingRoad/);
    assert.match(app, /function\s+rpUseStandardRingRoad\s*\(/);
  });

  await test('step completion logic exists (route/scenarios/run)', () => {
    assert.match(app, /function\s+_rpRouteComplete\s*\(/);
    assert.match(app, /function\s+_rpScenariosComplete\s*\(/);
    assert.match(app, /function\s+_rpRunComplete\s*\(/);
    assert.match(app, /_rpState\.lastRun/);
  });

  await test('rpUpdateStepNav disables Next until complete and sets hint', () => {
    assert.match(app, /function\s+rpUpdateStepNav\s*\(/);
    assert.match(app, /nextBtn\.disabled\s*=\s*!complete/);
    assert.match(app, /Finish the route first/);
    assert.match(app, /Run the engine first/);
  });

  await test('rpStepNext blocks when current stage incomplete', () => {
    assert.match(app, /if\(cur && !_rpStepComplete\(cur\)\)\s*\{/);
    assert.match(app, /_rpStepMsg\(reason, true\)/);
    assert.match(app, /function rpStepNext\([\s\S]*?_rpStepComplete\([\s\S]*?rpGoStep\(/);
  });

  await test('Calibration remains optional (no calibration gate in step completion)', () => {
    // route/scenarios/run complete functions do not reference calibration
    const block = app.match(/function _rpRouteComplete[\s\S]*?function rpGoStep/);
    assert.ok(block, 'block found');
    const clean = block[0].replace(/\/\/[^\n]*/g, '');
    assert.doesNotMatch(clean, /calibrat/i);
  });

  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
