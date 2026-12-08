'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'assets/styles.css'), 'utf8');
const nav = fs.readFileSync(path.join(ROOT, 'sim-engine/integration/navigationManager.js'), 'utf8');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

async function run(){
  console.log('\n=== tests/test-v3-header-overflow.js — V3 overflow guards ===');
  await test('header row has overflow-hidden/min-w-0 guards', () => {
    assert.match(html, /flex items-center justify-between gap-2 h-14 min-w-0 overflow-hidden/);
  });
  await test('logo can truncate (min-w-0/shrink/overflow-hidden/truncate)', () => {
    assert.match(html, /shrink min-w-0 group overflow-hidden/);
    assert.match(html, /header-title[^"]*truncate/);
  });
  await test('lang and theme are compact 36px controls', () => {
    assert.match(html, /id="lang-select"[^>]*class="absolute inset-0 w-9 h-9 opacity-0/);
    assert.match(html, /id="theme-toggle"[^>]*class="w-9 h-9/);
  });
  await test('lang/theme also available in mobile drawer', () => {
    assert.match(html, /id="lang-select-mobile"/);
    assert.match(html, /theme-icon-mirror/);
  });
  await test('subnav bar is clipped and scroller scrolls horizontally', () => {
    assert.match(nav, /max-w-full overflow-hidden/);
    assert.match(nav, /overflow-x-auto overflow-y-hidden whitespace-nowrap max-w-full w-full/);
    assert.match(css, /\[data-sae-subnav\]\s*\{[^}]*max-width:\s*100%/);
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
