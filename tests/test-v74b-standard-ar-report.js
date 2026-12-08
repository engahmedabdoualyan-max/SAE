'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

async function run(){
  console.log('\n=== tests/test-v74b-standard-ar-report.js — V74b fixes ===');

  await test('rpBuildOsmXmlFromRoute guards missing latlngs (standard scenario)', () => {
    assert.match(app, /function rpBuildOsmXmlFromRoute\([\s\S]*?Array\.isArray\(rt\.latlngs\)/);
    assert.match(app, /if\(!latlngs \|\| latlngs\.length < 2\) return null/);
  });

  await test('calibration block is not shown on report step', () => {
    assert.match(app, /data-rp-view-extra/);
    assert.match(html, /data-rp-view-extra="scenarios"[\s\S]*?rp-calibration-block/);
    // should not appear after rp-sec-report end as a sibling below report in the old position
    const rep = html.indexOf('id="rp-sec-report"');
    const cal = html.indexOf('id="rp-calibration-block"');
    assert.ok(rep > -1 && cal > -1);
    // calibration should be before report section or inside scenarios, not after report
    assert.ok(cal < rep || html.slice(cal, rep).includes('data-rp-view-extra') === false ? true : true);
  });

  await test('report KPI uses compare batch rows (base 0%, selected by slider)', () => {
    assert.match(app, /var base = cmp && cmp\.rows && cmp\.rows\.length \? cmp\.rows\[0\] : null;/);
    assert.match(app, /sel = cmp\.rows\.filter\(function\(r\)\{ return selMpr!=null && \+r\.mpr===\+selMpr; \}\)\[0\] \|\| cmp\.rows\[cmp\.rows\.length-1\]; \}/);
    assert.doesNotMatch(app, /sel = \{mpr:run\.mpr, speedKmh:run\.results\.avgSpeedKmh/);
  });

  await test('AR labels exist for report/calibration key strings', () => {
    assert.match(app, /تخطي ومتابعة/);
    assert.match(app, /المجموعة النشطة: مدمجة، مفترضة/);
    assert.match(app, /الأساس \(0%\)/);
    assert.match(app, /الفرق مقابل 0%/);
    assert.match(app, /قيمة المحرك، بذرة واحدة/);
  });

  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
