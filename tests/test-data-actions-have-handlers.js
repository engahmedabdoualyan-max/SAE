'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

function hasHandler(name, code){
  const patterns = [
    new RegExp(`function\\s+${name}\\s*\\(`),
    new RegExp(`async\\s+function\\s+${name}\\s*\\(`),
    new RegExp(`window\\.${name}\\s*=`),
    new RegExp(`(?:const|let|var)\\s+${name}\\s*=\\s*(?:async\\s*)?function`),
    new RegExp(`(?:const|let|var)\\s+${name}\\s*=\\s*(?:async\\s*)?\\(`)
  ];
  return patterns.some(r => r.test(code));
}

async function run(){
  console.log('\n=== tests/test-data-actions-have-handlers.js — delegation handlers exist ===');
  const names = new Set();
  const re = /data-call-(?:click|change|input)="([^"]+)"/g;
  let m;
  while((m = re.exec(html))) names.add(m[1]);

  await test('found data-call actions in HTML', () => {
    assert.ok(names.size > 10, 'too few actions found');
  });

  await test('every data-call-* action has a handler in app.js', () => {
    const missing = [...names].filter(n => !hasHandler(n, app)).sort();
    assert.deepEqual(missing, [], 'Missing handlers for: ' + missing.join(', '));
  });

  // specific critical ones
  await test('critical handlers exist (calibration/stepbar)', () => {
    ['rpSkipCalibration','calibrationUpload','calibrationReset','rpGoStep','rpStepNext','rpStepBack','rpStartNewSimulation'].forEach(n => {
      assert.ok(hasHandler(n, app), 'missing ' + n);
    });
  });

  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
