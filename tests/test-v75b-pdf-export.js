'use strict';
// V75b/V75d — PDF export: no bare `ssam` ReferenceError; charts include axis titles/units/value captions.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers/appCapacity.js');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

async function run(){
  console.log('\n=== tests/test-v75b-pdf-export.js — V75b/V75d PDF export charts+meta ===');
  const repo = path.join(__dirname, '..');
  const read = (p) => fs.readFileSync(path.join(repo, p), 'utf8');
  const app = read('assets/app.js');

  await test('V75b: generatePDFReport has no bare undefined `ssam` usage (fixes ReferenceError)', () => {
    assert.match(app, /function generatePDFReport\(\)/);
    const fn = app.slice(app.indexOf('function generatePDFReport'), app.indexOf('function computeConflictAnalysis'));
    assert.doesNotMatch(fn, /ssam\./);
    assert.match(fn, /ssamData/);
    assert.match(fn, /ssamData\.runId/);
  });

  await test('V75b: generatePDFReport includes run ID, seed, calibration state and single-seed note', () => {
    const fn = app.slice(app.indexOf('function generatePDFReport'), app.indexOf('function computeConflictAnalysis'));
    assert.match(fn, /Run ID:/);
    assert.match(fn, /Seed: /);
    assert.match(fn, /single fixed seed/);
    assert.match(fn, /not calibrated|calibrated \(user file\)/);
  });

  await test('V75d: PDF chart descriptors exist and carry axis titles, units, value captions, model flags', () => {
    assert.match(app, /function _rpPdfChartDescriptors/);
    const fn = app.slice(app.indexOf('function _rpPdfChartDescriptors'), app.indexOf('function generatePDFReport'));
    assert.match(fn, /xTitle/);
    assert.match(fn, /yTitle/);
    assert.match(fn, /unit/);
    assert.match(fn, /model/);
    assert.match(fn, /rp-chart-/);
  });

  await test('V75d: PDF charts add pages, images and single-seed note (not merged units)', () => {
    const fn = app.slice(app.indexOf('function generatePDFReport'), app.indexOf('function computeConflictAnalysis'));
    assert.match(fn, /doc\.addPage\(\)/);
    assert.match(fn, /doc\.addImage/);
    assert.match(fn, /Single seed, 81 s window/);
    assert.match(fn, /_rpPdfChartDescriptors\(\)/);
  });

  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
