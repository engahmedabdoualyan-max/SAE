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
  console.log('\n=== tests/test-v4-p0-report-page.js — V4 P0 report page ===');
  await test('old top Back/Next row removed (only bottom gated nav remains)', () => {
    assert.doesNotMatch(html, /<button[^>]*data-call-click="rpStepBack"[^>]*>Back<\/button>/);
    assert.match(html, /data-rp-stage-nav="run"/);
    assert.match(html, /data-rp-stage-nav="report"/);
  });
  await test('Next/Back labels have JS hooks for Arabic/RTL', () => {
    assert.match(html, /class="rp-next-label"/);
    assert.match(html, /class="rp-back-label"/);
    assert.match(app, /_syncLangUI/);
    assert.match(app, /التالي/);
    assert.match(app, /السابق/);
  });
  await test('Report has required tabs and keeps trace/refs', () => {
    ['overview','charts','compare','details','method','refs'].forEach(t => {
      assert.match(html, new RegExp(`data-rp-tab="${t}"`));
      assert.match(html, new RegExp(`id="rp-report-panel-${t}"`));
    });
    assert.match(html, /id="rp-trace"/);
    assert.match(html, /id="rp-refs-body"/);
  });
  await test('Report page has header/KPI/chart containers and caveat', () => {
    assert.match(html, /id="rp-report-header"/);
    assert.match(html, /id="rp-report-kpis"/);
    assert.match(html, /id="rp-report-charts"/);
    assert.match(html, /Single seed, 81 s window\. Differences are not statistically meaningful\./);
  });
  await test('Report JS renders from compare rows only (no score/best)', () => {
    assert.match(app, /function rpRenderReportPage\(/);
    assert.match(app, /function rpRenderReportCharts\(/);
    assert.match(app, /function rpReportTab\(/);
    assert.match(app, /engine value, single seed/);
    assert.doesNotMatch(app, /best scenario/i);
    assert.doesNotMatch(app, /overall score/i);
  });
  await test('Run-all marks run complete and renders report', () => {
    assert.match(app, /_rpState\.lastRun = _rpState\.lastRun \|\|/);
    assert.match(app, /rpRenderReportPage\(\)/);
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
