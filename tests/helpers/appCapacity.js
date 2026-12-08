'use strict';
// Loads the capacity functions defined in assets/app.js into a vm sandbox.
// The browser file is a classic script (no ES exports), so the test harness
// evaluates the declaration section up to updateFleetTable() and returns the
// live bindings. This keeps the test on the exact production code instead of
// a copied formula.

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function load() {
  const file = path.join(__dirname, '..', '..', 'assets', 'app.js');
  const src = fs.readFileSync(file, 'utf8');
  const end = src.indexOf('    function updateFleetTable');
  if (end < 0) throw new Error('appCapacity: updateFleetTable marker not found');
  const head = src.slice(0, end);

  const SAE_CONSTANTS = require(path.join(__dirname, '..', '..', 'assets', 'constants.js'));

  const countryData = {
    egypt: {
      road: { speedLimit: 80 },
      reactionFactor: 1.15,
      fleet: {
        mlaijy: 0.30, microbus: 0.20, noss_naql: 0.08, rob_naql: 0.07,
        naql_taqeel: 0.05, motorcycle: 0.05, bicycle: 0.02,
        trooscoor: 0.015, tuktuk: 0.015, av: 0.20,
      },
    },
  };

  const sandbox = {
    console, Math, Date, Object, Array, JSON, Number, String, Boolean,
    isFinite, isNaN, parseFloat, parseInt,
    currentCountry: 'egypt',
    currentScenario: 'A',
    airPCEmult: 1,
    airQuality: { aqi: null, pm25: null, co: null, no2: null },
    liveTraffic: { volume: 0.62, hvShare: 0.22, weather: 'Clear' },
    COUNTRY_DATA: countryData,
    SAE_CONSTANTS,
  };
  vm.createContext(sandbox);
  vm.runInContext(
    head + '\n;this.__exposed = { capacityFor, capacityAtMPR:' +
      ' (typeof capacityAtMPR === "function" ? capacityAtMPR : null), ' +
      'FLEET, L0_ALL, AV_PROFILES, weightedFleetParams, emissionsIndex, ' +
      'SAE_MIX, saeMixWeights, saeMixTotal, capacityFor };',
    sandbox,
    { filename: file },
  );
  return { ...sandbox.__exposed, source: src };
}

module.exports = { load };
