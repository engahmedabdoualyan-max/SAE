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
  console.log('\n=== tests/test-v70a-step-views.js — V70a active step view visibility ===');

  await test('step view containers exist', () => {
    ['rp-view-route','rp-view-scenarios','rp-view-run','rp-sec-report'].forEach(id => {
      assert.match(html, new RegExp(`id="${id}"`), id);
    });
  });

  await test('run view is not nested inside scenarios view', () => {
    const sStart = html.indexOf('id="rp-view-scenarios"');
    const rStart = html.indexOf('id="rp-view-run"');
    assert.ok(sStart > -1 && rStart > -1);
    const chunk = html.slice(sStart, rStart);
    const opens = (chunk.match(/<div\b/g) || []).length;
    const closes = (chunk.match(/<\/div>/g) || []).length;
    assert.ok(closes >= opens, `scenarios view not closed before run view (opens=${opens}, closes=${closes})`);
  });

  await test('_rpApplyStepView toggles active step views/navs', () => {
    assert.match(app, /function _rpApplyStepView\(/);
    assert.match(app, /rp-view-route/);
    assert.match(app, /rp-view-scenarios/);
    assert.match(app, /rp-view-run/);
    assert.match(app, /rp-sec-report/);
    assert.match(app, /classList\.toggle\('hidden', !active\)/);
    assert.match(app, /removeProperty\('display'\)/);
  });

  await test('rpGoStep applies view and report nav has no dead Next', () => {
    assert.match(app, /_rpApplyStepView\(\)/);
    assert.match(html, /data-rp-stage-nav="report"[\s\S]*?Download PDF/);
    assert.match(html, /id="rp-next-report"[^>]*class="hidden"/);
  });

  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
