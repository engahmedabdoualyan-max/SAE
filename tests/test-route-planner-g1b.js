'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

async function run(){
  console.log('\n=== tests/test-route-planner-g1b.js — G1b geocoder hardening ===');
  await test('G1b: timeout helper and 6s per-service timeout exist', () => {
    assert.ok(app.includes('function _rpFetchWithTimeout'));
    assert.ok(app.includes('_rpFetchWithTimeout(url,{headers:headers}, 6000)'));
    assert.ok(app.includes("_rpFetchWithTimeout(purl,{headers:{'Accept':'application/json'}}, 6000)"));
  });
  await test('G1b: not-found message and failed-cache 60s exist', () => {
    assert.ok(app.includes("Not found: try a shorter name or tap the map"));
    assert.ok(app.includes('__miss'));
    assert.ok(app.includes('60000'));
  });
  await test('G1b: retry with shorter name before first comma', () => {
    assert.ok(app.includes("raw.split(',')[0].trim()"));
    assert.ok(app.includes('tryOnce(shorter)'));
  });
  await test('G1b: caller clears searching status / shows clean message', () => {
    assert.ok(app.includes("msg.indexOf('Not found')===0 ? msg : ('Search failed: '+msg)"));
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
