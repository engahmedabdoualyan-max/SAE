/* SAE AutoSim Hub — single source of truth for modelled constants (A2).
 *
 * Every numeric constant that is not taken from a live engine run should live
 * here with its unit, source and status. "assumed" means: no field calibration
 * or peer-reviewed source was available, so the value is an explicit modelling
 * assumption. The parameter register in the References tab and the A2 tests
 * read this file, so the displayed text and the code cannot drift apart.
 *
 * Classic script (no ES module): app.js reads window.SAE_CONSTANTS, Node tests
 * require() the same file.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.SAE_CONSTANTS = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function c(value, unit, source, status) {
    return { value: value, unit: unit, source: source, status: status || 'assumed' };
  }

  var WP = 'FHWA Road Weather Management / HCM weather-adjustment guidance';

  var K = {
    version: '2026.12.08',

    /* A3/A12: one place for version, date, licence and repository. */
    meta: {
      version: '1.0.0',
      buildDate: '2026-12-08',
      license: 'ISC',
      repo: 'https://github.com/engahmedabdoualyan-max/SAE',
      disclaimer: 'Simulation model. Parameters are assumed unless a source is shown. Not field-validated.',
      defaultsNote: 'Default scenario values are defaults, not calibrated field measurements.'
    },

    capacity: {
      referenceBandLow: c(1800, 'veh/h/lane', 'assumed conventional-traffic reference band', 'assumed'),
      referenceBandHigh: c(3200, 'veh/h/lane', 'assumed full-AV reference band', 'assumed'),
      secondsPerHour: c(3600, 's/h', 'definition', 'derived'),
      minSpeed: c(1, 'm/s', 'numeric guard against division by zero', 'assumed')
    },

    emissionsIndex: {
      gradeDivisor: c(10, '% grade', 'assumed linear grade term', 'assumed'),
      humanShareWeight: c(1.2, 'index units', 'assumed linear human-share term', 'assumed'),
      co2PerIndex: c(0.18, 'g/km', 'assumed illustrative conversion', 'assumed'),
      noxPerIndex: c(0.9, 'mg/km', 'assumed illustrative conversion', 'assumed'),
      aqiBase: c(40, 'AQI', 'assumed illustrative baseline', 'assumed'),
      aqiPerIndex: c(60, 'AQI/index', 'assumed illustrative slope', 'assumed'),
      aqiPerVolume: c(40, 'AQI/volume', 'assumed illustrative slope', 'assumed')
    },

    /* One weather table for the whole hub. factor is applied once per
     * indicator; nothing else may multiply by it again. */
    weather: {
      clear:   { factor: 1.00, label: 'Clear',    source: WP, status: 'assumed' },
      drizzle: { factor: 0.90, label: 'Drizzle',  source: WP, status: 'assumed' },
      rain:    { factor: 0.80, label: 'Rain',     source: WP, status: 'assumed' },
      fog:     { factor: 0.65, label: 'Fog',      source: WP, status: 'assumed' },
      snow:    { factor: 0.55, label: 'Snow',     source: WP, status: 'assumed' },
      ice:     { factor: 0.50, label: 'Ice/Snow', source: WP, status: 'assumed' }
    },

    nightSurface: {
      headlightRange: c(80, 'm', 'assumed night visibility', 'assumed'),
      laneDetection: c(0.92, 'fraction', 'assumed clear-night detection', 'assumed'),
      nightSpeedReduction: c(0.15, 'fraction', 'assumed night speed reduction', 'assumed'),
      crashRiskMultiplier: c(2.1, 'multiplier', 'assumed night risk multiplier', 'assumed'),
      friction: {
        dry: c(0.70, 'coefficient', 'assumed surface friction', 'assumed'),
        wet: c(0.45, 'coefficient', 'assumed surface friction', 'assumed'),
        snow: c(0.30, 'coefficient', 'assumed surface friction', 'assumed'),
        icy: c(0.20, 'coefficient', 'assumed surface friction', 'assumed')
      },
      brakingFactor: {
        dry: c(1.0, 'multiplier', 'assumed braking distance factor', 'assumed'),
        wet: c(1.56, 'multiplier', 'assumed braking distance factor', 'assumed'),
        snow: c(2.33, 'multiplier', 'assumed braking distance factor', 'assumed'),
        icy: c(3.5, 'multiplier', 'assumed braking distance factor', 'assumed')
      },
      wetCrashMultiplier: c(1.3, 'multiplier', 'assumed', 'assumed'),
      icyCrashMultiplier: c(1.8, 'multiplier', 'assumed', 'assumed')
    },

    /* Synthetic "simulated traffic" wave shown in the live-style panel. These
     * are not field measurements (see A4). */
    simulatedTraffic: {
      volumeBase: c(0.60, 'fraction', 'assumed synthetic sine-wave centre', 'assumed'),
      volumeAmplitude: c(0.10, 'fraction', 'assumed synthetic sine-wave amplitude', 'assumed'),
      volumePeriod: c(25, 's', 'assumed synthetic sine-wave period', 'assumed'),
      volumeMin: c(0.15, 'fraction', 'assumed clamp', 'assumed'),
      volumeMax: c(0.98, 'fraction', 'assumed clamp', 'assumed'),
      hvBase: c(0.22, 'fraction', 'assumed synthetic heavy-vehicle share', 'assumed'),
      hvAmplitude: c(0.04, 'fraction', 'assumed synthetic amplitude', 'assumed'),
      hvPeriod: c(40, 's', 'assumed synthetic period', 'assumed'),
      hvMin: c(0.08, 'fraction', 'assumed clamp', 'assumed'),
      hvMax: c(0.45, 'fraction', 'assumed clamp', 'assumed'),
      speedBase: c(35, 'km/h', 'assumed synthetic speed floor', 'assumed'),
      speedRange: c(30, 'km/h', 'assumed synthetic speed range', 'assumed'),
      capacityVolumeFactor: c(0.4, 'fraction', 'assumed demand effect on speed', 'assumed')
    },

    countryGrade: {
      egypt: c(3.5, '% grade', 'assumed corridor grade', 'assumed'),
      ksa: c(0.5, '% grade', 'assumed corridor grade', 'assumed'),
      uae: c(1.0, '% grade', 'assumed corridor grade', 'assumed'),
      jordan: c(4.0, '% grade', 'assumed corridor grade', 'assumed'),
      default: c(3.0, '% grade', 'assumed fallback', 'assumed')
    },

    /* Wiedemann-style speed/grade and PCE tables. Values are assumptions for
     * the hub's mixed Egyptian fleet, not calibrated measurements (A13 shows
     * the full per-profile register with CSV download). */
    phys: {
      dCoeff: { mlaijy: 0.25, microbus: 0.6, noss_naql: 0.8, rob_naql: 0.7, naql_taqeel: 1.4, motorcycle: 0.15, bicycle: 0.05, trooscoor: 0.5, tuktuk: 0.4, av: 0.1 },
      pceFlat: { mlaijy: 1.0, microbus: 1.5, noss_naql: 1.8, rob_naql: 1.6, naql_taqeel: 2.5, motorcycle: 0.5, bicycle: 0.3, trooscoor: 0.8, tuktuk: 0.7, av: 1.0 },
      pceIncline: { mlaijy: 1.1, microbus: 2.2, noss_naql: 2.6, rob_naql: 2.3, naql_taqeel: 4.5, motorcycle: 0.6, bicycle: 0.35, trooscoor: 1.1, tuktuk: 0.9, av: 1.0 },
      baseSpeed: { mlaijy: 25.0, microbus: 22.2, noss_naql: 20.8, rob_naql: 19.4, naql_taqeel: 16.7, motorcycle: 27.8, bicycle: 4.2, trooscoor: 12.0, tuktuk: 10.0, av: 22.0 }
    }
  };

  /* Flatten the register for the References tab and tests. */
  K.register = function () {
    var rows = [];
    function add(group, key, obj) {
      rows.push({ group: group, key: key, value: obj.value, unit: obj.unit, source: obj.source, status: obj.status });
    }
    add('capacity', 'referenceBandLow', K.capacity.referenceBandLow);
    add('capacity', 'referenceBandHigh', K.capacity.referenceBandHigh);
    add('emissionsIndex', 'gradeDivisor', K.emissionsIndex.gradeDivisor);
    add('emissionsIndex', 'humanShareWeight', K.emissionsIndex.humanShareWeight);
    Object.keys(K.weather).forEach(function (k) {
      var w = K.weather[k];
      add('weather', k, { value: w.factor, unit: 'speed factor', source: w.source, status: w.status });
    });
    Object.keys(K.countryGrade).forEach(function (k) {
      add('countryGrade', k, K.countryGrade[k]);
    });
    Object.keys(K.simulatedTraffic).forEach(function (k) {
      add('simulatedTraffic', k, K.simulatedTraffic[k]);
    });
    return rows;
  };

  return K;
});
