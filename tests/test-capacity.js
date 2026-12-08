'use strict';
// A1 (Part A) — single headway-based capacity function.
// Run with: node tests/test-capacity.js

const assert = require('node:assert/strict');
const { load } = require('./helpers/appCapacity.js');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) {
  results.total += 1;
  try { await fn(); results.passed += 1; console.log(`  ok   ${name}`); }
  catch (err) { results.failed += 1; console.error(`  FAIL ${name}`); console.error(`       ${err.message}`); }
}

async function run() {
  console.log('\n=== tests/test-capacity.js — A1 capacity ===');

  await test('capacity equals 3600/headway × fHV (headway model, not a line)', () => {
    const { capacityFor } = load();
    for (const mpr of [0, 10, 25, 50, 75, 100]) {
      const r = capacityFor(mpr);
      const expected = Math.round(3600 / r.headway * r.fHV);
      assert.equal(r.C, expected);
      const impliedV = (r.weighted.len + r.weighted.gap) / (r.headway - r.weighted.tau);
      assert.ok(impliedV > 5 && impliedV <= 22.23, `implied speed ${impliedV}`);
    }
  });

  await test('changing human tau changes capacity at MPR 0', () => {
    const a = load();
    const before = a.capacityFor(0).C;
    a.FLEET.mlaijy.cf.reaction *= 2;
    const after = a.capacityFor(0).C;
    assert.notEqual(after, before);
    assert.ok(after < before, 'longer reaction must reduce capacity');
  });

  await test('changing an AV profile changes capacity at MPR 100', () => {
    const a = load();
    const before = a.capacityFor(100).C;
    a.FLEET.av_l5.cf.reaction *= 2;
    const after = a.capacityFor(100).C;
    assert.notEqual(after, before);
    assert.ok(after < before);
  });

  await test('no linear 1800 + 1400×MPR formula remains in app.js', () => {
    const { source } = load();
    assert.ok(!/1800\s*\+\s*[^;\n]*(?:1400|MPR)/i.test(source), 'found 1800 + … formula');
    assert.ok(!/\*\s*1400\b/.test(source), 'found ×1400');
  });

  await test('capacity is monotonic and in a plausible band 1500–4000', () => {
    const { capacityFor } = load();
    let prev = 0;
    for (let mpr = 0; mpr <= 100; mpr += 5) {
      const c = capacityFor(mpr).C;
      assert.ok(c >= 1500 && c <= 4000, `MPR ${mpr} -> ${c}`);
      assert.ok(c > prev, `capacity must rise with MPR (MPR ${mpr})`);
      prev = c;
    }
  });

  return results;
}

if (require.main === module) run().then((r) => { if (r.failed) process.exitCode = 1; });
module.exports = { __run: run };
