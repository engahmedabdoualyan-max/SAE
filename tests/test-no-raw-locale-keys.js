'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

const results = { total: 0, passed: 0, failed: 0 };
async function test(name, fn) { results.total++; try { await fn(); results.passed++; console.log(`  ok   ${name}`); } catch(e){ results.failed++; console.error(`  FAIL ${name}`); console.error('       '+e.message); } }

function visibleText(html){
  return html
    .replace(/<script[\s\S]*?<\/script>/gi,' ')
    .replace(/<style[\s\S]*?<\/style>/gi,' ')
    .replace(/<code[\s\S]*?<\/code>/gi,' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi,' ')
    .replace(/<[^>]+>/g,' ')
    .replace(/&[a-zA-Z0-9#]+;/g,' ')
    .replace(/\s+/g,' ')
    .trim();
}

async function run(){
  console.log('\n=== tests/test-no-raw-locale-keys.js — no visible raw keys ===');
  const text = visibleText(html);
  const raw = text.match(/\b[a-z]+(?:_[a-z0-9]+)+\b/g) || [];
  // allowlist: known file-name tokens shown intentionally (not i18n keys)
  const allow = new Set(['pure_python_results','v_follower','v_leader','your_config','sae_vissim_override']);
  const bad = raw.filter(k => !allow.has(k) && !/^sae_/.test(k));
  await test('no visible raw locale/key-like tokens in index.html', () => {
    assert.deepEqual(bad, [], 'Found raw keys: ' + bad.slice(0,20).join(', '));
  });
  await test('known reported keys are not present as visible text', () => {
    ['rp_report_title','rp_new_sim','meth_s4_l5','noss_naql','rob_naql','naql_taqeel'].forEach(k => {
      assert(!text.includes(k), 'visible raw key: ' + k);
    });
  });
  return { ...results };
}
module.exports = { __run: run };
if (require.main === module) run().then(r => { process.exitCode = r.failed > 0 ? 1 : 0; });
