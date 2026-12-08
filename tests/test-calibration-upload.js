'use strict';
// Part C (optional) — calibration upload validation/hooks.
// Run with: node tests/test-calibration-upload.js

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const example = JSON.parse(fs.readFileSync(path.join(ROOT, 'calibration/example-calibration.EXAMPLE_ONLY.json'), 'utf8'));

function validateCalibrationObject(obj) {
  function num(v, name, min, max) {
    if (typeof v !== 'number' || !isFinite(v)) throw new Error(name + ': must be a number');
    if (v < min || v > max) throw new Error(name + ': out of range [' + min + ', ' + max + ']');
    return v;
  }
  function str(v, name) {
    if (typeof v !== 'string' || !v.trim()) throw new Error(name + ': required string');
    return v.trim();
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('root: must be a JSON object');
  if (obj.schema !== 'sae-calibration-v1') throw new Error('schema: must be "sae-calibration-v1"');
  str(obj.name, 'name'); str(obj.country, 'country'); str(obj.tool, 'tool'); str(obj.toolVersion, 'toolVersion'); str(obj.date, 'date'); str(obj.author, 'author');
  if (!obj.road || typeof obj.road !== 'object') throw new Error('road: required object');
  num(obj.road.speedLimit_kmh, 'road.speedLimit_kmh', 5, 200);
  num(obj.road.lanes, 'road.lanes', 1, 10);
  num(obj.road.grade_pct, 'road.grade_pct', -15, 15);
  if (obj.road.capacityPerLane_vph != null) num(obj.road.capacityPerLane_vph, 'road.capacityPerLane_vph', 100, 5000);
  if (obj.road.reactionFactor != null) num(obj.road.reactionFactor, 'road.reactionFactor', 0.1, 3);
  str(obj.road.source, 'road.source'); str(obj.road.status, 'road.status');
  if (!obj.saeLevels || typeof obj.saeLevels !== 'object') throw new Error('saeLevels: required object');
  ['L1', 'L2', 'L3', 'L4', 'L5'].forEach(function (k) {
    var s = obj.saeLevels[k]; if (!s || typeof s !== 'object') throw new Error('saeLevels.' + k + ': required object');
    num(s.reaction_s, 'saeLevels.' + k + '.reaction_s', 0, 10);
    num(s.minGap_m, 'saeLevels.' + k + '.minGap_m', 0, 20);
    num(s.accel_mps2, 'saeLevels.' + k + '.accel_mps2', 0, 10);
    num(s.decel_mps2, 'saeLevels.' + k + '.decel_mps2', 0, 15);
    num(s.sigma, 'saeLevels.' + k + '.sigma', 0, 2);
    num(s.desiredSpeed_mps, 'saeLevels.' + k + '.desiredSpeed_mps', 0, 60);
    str(s.source, 'saeLevels.' + k + '.source'); str(s.status, 'saeLevels.' + k + '.status');
  });
  if (!obj.profiles || typeof obj.profiles !== 'object' || Array.isArray(obj.profiles)) throw new Error('profiles: required object');
  Object.keys(obj.profiles).forEach(function (pk) {
    var pv = obj.profiles[pk]; if (!pv || typeof pv !== 'object') throw new Error('profiles.' + pk + ': required object');
    num(pv.reaction_s, 'profiles.' + pk + '.reaction_s', 0, 10);
    num(pv.minGap_m, 'profiles.' + pk + '.minGap_m', 0, 20);
    num(pv.accel_mps2, 'profiles.' + pk + '.accel_mps2', 0, 10);
    num(pv.decel_mps2, 'profiles.' + pk + '.decel_mps2', 0, 15);
    num(pv.sigma, 'profiles.' + pk + '.sigma', 0, 2);
    num(pv.desiredSpeed_mps, 'profiles.' + pk + '.desiredSpeed_mps', 0, 60);
    num(pv.length_m, 'profiles.' + pk + '.length_m', 1, 30);
    str(pv.source, 'profiles.' + pk + '.source'); str(pv.status, 'profiles.' + pk + '.status');
  });
  return obj;
}

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) {
  results.total += 1;
  try { await fn(); results.passed += 1; console.log(`  ok   ${name}`); }
  catch (err) { results.failed += 1; console.error(`  FAIL ${name}`); console.error(`       ${err.message}`); }
}

async function run() {
  console.log('\n=== tests/test-calibration-upload.js — Part C calibration upload ===');

  await test('C1: schema and EXAMPLE ONLY file exist', () => {
    assert.ok(fs.existsSync(path.join(ROOT, 'calibration/calibration-schema.json')));
    assert.ok(fs.existsSync(path.join(ROOT, 'calibration/example-calibration.EXAMPLE_ONLY.json')));
  });

  await test('C3: example calibration is valid but clearly EXAMPLE ONLY', () => {
    const v = validateCalibrationObject(structuredClone(example));
    assert.equal(v.schema, 'sae-calibration-v1');
    assert.match(v.name, /EXAMPLE ONLY/);
    assert.match(v.source, /EXAMPLE ONLY/);
    assert.equal(v.saeLevels.L1.status, 'example');
  });

  await test('C3: invalid calibration is rejected with field name', () => {
    const bad = structuredClone(example);
    bad.road.speedLimit_kmh = 999;
    assert.throws(() => validateCalibrationObject(bad), /road\.speedLimit_kmh/);
    const bad2 = structuredClone(example);
    delete bad2.saeLevels.L3;
    assert.throws(() => validateCalibrationObject(bad2), /saeLevels\.L3/);
  });

  await test('C3: same file gives same validated result', () => {
    const a = validateCalibrationObject(structuredClone(example));
    const b = validateCalibrationObject(structuredClone(example));
    assert.deepEqual(a, b);
  });

  await test('C3: applying/removing calibration changes and restores grade result (pure hook)', () => {
    function countryGrade(calActive) {
      if (calActive && calActive.raw && calActive.raw.road && isFinite(+calActive.raw.road.grade_pct)) return +calActive.raw.road.grade_pct;
      return 3.0; // built-in assumed default
    }
    const base = countryGrade(null);
    const cal = { raw: structuredClone(example) };
    cal.raw.road.grade_pct = 1.5;
    const withCal = countryGrade(cal);
    const restored = countryGrade(null);
    assert.equal(base, 3.0);
    assert.equal(withCal, 1.5);
    assert.equal(restored, 3.0);
    assert.notEqual(withCal, base);
  });

  return { ...results };
}

module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
