'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

async function run(){
  console.log('\n=== tests/test-v73a-standard-ring-run.js — V73a standard scenario + AR step bar ===');

  await test('engine fallback guards missing rt.latlngs (standard ring scenario)', () => {
    assert.match(app, /Array\.isArray\(rt\.latlngs\) && rt\.latlngs\.length>=2/);
    assert.match(app, /_rpState\.routeGeometry && Array\.isArray\(_rpState\.routeGeometry\.latlngs\)/);
    assert.match(app, /geomDistanceM/);
  });

  await test('Run all presets stops spinner / reports errors on failure', () => {
    assert.match(app, /function rpRunAllPresets\([\s\S]*?_rpRunIndicator\(false\)/);
    assert.match(app, /Run all presets failed/);
  });

  await test('step bar and progress are localized in Arabic', () => {
    assert.match(app, /1\. المسار/);
    assert.match(app, /2\. السيناريوهات/);
    assert.match(app, /3\. التشغيل/);
    assert.match(app, /4\. التقرير/);
    assert.match(app, /الخطوة/);
  });

  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
