'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'assets/styles.css'), 'utf8');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

async function run(){
  console.log('\n=== tests/test-v3b-overflow-fixes.js — V3b overflow fixes ===');
  await test('fleet selects are flex-wrap/min-w-0/w-full max-w-full', () => {
    assert.match(html, /id="fleet-sel-a"[^>]*w-full[^>]*max-w-full[^>]*min-w-0/);
    assert.match(html, /id="fleet-sel-b"[^>]*w-full[^>]*max-w-full[^>]*min-w-0/);
  });
  await test('fleet chart cards have min-w-0 overflow-x-auto', () => {
    assert.match(html, /id="fleet-chart-sensor"[\s\S]*?chart_safety/); // exists
    assert.match(html, /bg-slate-50 rounded-xl p-5 border border-slate-200 min-w-0 overflow-x-auto/);
  });
  await test('rp-sec-scenarios and containers have min-w-0', () => {
    assert.match(html, /id="rp-sec-scenarios"/);
    assert.match(html, /grid lg:grid-cols-2 gap-6 mt-6 min-w-0/);
    assert.match(html, /id="rp-map-search"[^>]*min-w-0/);
  });
  await test('main content wrapper uses overflow-x clip (not html)', () => {
    assert.match(html, /id="page-main"[^>]*overflow-x-clip/);
    assert.match(css, /#page-main\s*\{[^}]*overflow-x:\s*clip/);
    assert.doesNotMatch(css, /html\s*\{[^}]*overflow-x:\s*clip/);
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
