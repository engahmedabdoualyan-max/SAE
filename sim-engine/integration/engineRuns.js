/**
 * @file engineRuns.js — seeded, headless IDM engine runs for the dashboard
 * (A8), trajectory-based surrogate safety (A9) and the scenario export (A11).
 *
 * Classic script (no ES module) so it can sit next to fullIntegration.js.
 * Exposes window.SAE_EngineRuns:
 *
 *   SAE_EngineRuns.get(mpr)          cached run at the nearest 10% step
 *   SAE_EngineRuns.ensure(mpr)       queue a run if missing
 *   SAE_EngineRuns.run(mpr, seed)    synchronous seeded run
 *   SAE_EngineRuns.runScenarios(opts) MPR 0..100, 10 seeds, CSV + JSON
 *   SAE_EngineRuns.getCommitId()     version-stamp helper
 *
 * Every number returned here comes from the engine in fullIntegration.js or
 * from the labels/constants in assets/constants.js. Where a parameter has no
 * source it is marked "assumed" in the run metadata.
 */
(function (root) {
  'use strict';

  var K = (root.SAE_CONSTANTS || (typeof SAE_CONSTANTS !== 'undefined' ? SAE_CONSTANTS : null));
  var CACHE = {};
  var PENDING = {};
  var SCENARIO = null;

  var VERSION = (K && K.meta && K.meta.version) || '1.0.0';
  var BUILD_DATE = (K && K.meta && K.meta.buildDate) || '2026-12-08';
  var BASE_SEED = (K && K.engineRuns && K.engineRuns.baseSeed.value) || 20260824;
  var STEP = (K && K.engineRuns && K.engineRuns.mprStep.value) || 10;
  var WARMUP = (K && K.engineRuns && K.engineRuns.warmupSteps.value) || 1500;
  var MEASURE = (K && K.engineRuns && K.engineRuns.measureSteps.value) || 6000;
  var SAMPLE = (K && K.engineRuns && K.engineRuns.sampleEvery.value) || 5;
  var SEED_COUNT = (K && K.engineRuns && K.engineRuns.scenarioSeeds.value) || 10;

  /* fullIntegration.js uses a 0.045 s tick and 0.5 m per canvas px. */
  var DT = 0.045;
  var PX_M = 0.5;

  var TTC_THRESHOLD = (K && K.safety && K.safety.ttcConflict.value) || 1.5;
  var PET_THRESHOLD = (K && K.safety && K.safety.petConflict.value) || 3.0;
  var LANE_TOL = (K && K.safety && K.safety.laneTolerance.value) || 0.35;

  /* ───────────────────────────── helpers ───────────────────────────── */

  function clamp(x, lo, hi) { return Math.min(hi, Math.max(lo, x)); }
  function round(x, d) {
    var p = Math.pow(10, d == null ? 2 : d);
    return Math.round(x * p) / p;
  }
  function stepOf(mpr) {
    var v = Number(mpr);
    if (!isFinite(v)) v = 0;
    return clamp(Math.round(v / STEP) * STEP, 0, 100);
  }
  function hashString(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }
  function mixKey(mix){
    mix = mix || {};
    var vals = ['L1','L2','L3','L4','L5','l1','l2','l3','l4','l5'];
    // normalize to L1..L5
    var l1 = +((mix.L1!=null?mix.L1:mix.l1)!=null?(mix.L1!=null?mix.L1:mix.l1):0);
    var l2 = +((mix.L2!=null?mix.L2:mix.l2)!=null?(mix.L2!=null?mix.L2:mix.l2):0);
    var l3 = +((mix.L3!=null?mix.L3:mix.l3)!=null?(mix.L3!=null?mix.L3:mix.l3):0);
    var l4 = +((mix.L4!=null?mix.L4:mix.l4)!=null?(mix.L4!=null?mix.L4:mix.l4):0);
    var l5 = +((mix.L5!=null?mix.L5:mix.l5)!=null?(mix.L5!=null?mix.L5:mix.l5):0);
    return [l1,l2,l3,l4,l5].map(function(x){ return (isFinite(x)?(+x).toFixed(2):'0.00'); }).join(',');
  }
  function runId(mpr, seed, mix, weather) {
    var mk = mixKey(mix || getSaeMix());
    var wh = weather ? String(weather) : '';
    var extra = mk + (wh?(':'+wh):'');
    return 'IDM-' + mpr + '-' + seed + '-' + hashString(VERSION + ':' + mpr + ':' + seed + ':' + extra).slice(0, 6);
  }
  function mean(a) {
    var v = a.filter(function (x) { return typeof x === 'number' && isFinite(x); });
    return v.length ? v.reduce(function (s, x) { return s + x; }, 0) / v.length : null;
  }
  function sd(a) {
    var v = a.filter(function (x) { return typeof x === 'number' && isFinite(x); });
    if (v.length < 2) return 0;
    var m = mean(v);
    return Math.sqrt(v.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / (v.length - 1));
  }
  function ci95(a) {
    var n = a.filter(function (x) { return typeof x === 'number' && isFinite(x); }).length;
    if (n < 2) return 0;
    return 1.96 * sd(a) / Math.sqrt(n);
  }

  function getFleet() {
    if (typeof FLEET !== 'undefined' && FLEET) return FLEET;
    return root.FLEET || {};
  }
  function getCorridors() {
    if (typeof CORRIDORS !== 'undefined' && CORRIDORS) return CORRIDORS;
    return root.CORRIDORS || {};
  }
  function getSaeMix() {
    if (typeof SAE_MIX !== 'undefined' && SAE_MIX) return SAE_MIX;
    return root.SAE_MIX || null;
  }

  /* ───────────────────── COPERT emissions (A8) ───────────────────────── */

  var TYPE_ALIAS = {
    av_l1: 'passenger car', av_l2: 'passenger car', av_l3: 'passenger car',
    av_l4: 'passenger car', av_l5: 'passenger car',
    car: 'passenger car', sedan: 'passenger car', 'passenger car': 'passenger car',
    bus: 'bus', microbus: 'bus',
    truck: 'truck', noss_naql: 'truck', rob_naql: 'truck', naql_taqeel: 'truck',
    motorcycle: 'motorcycle', motorbike: 'motorcycle',
    trooscoor: 'motorcycle', tuktuk: 'motorcycle', bicycle: 'motorcycle',
    mlaijy: 'passenger car'
  };
  function copertClass(typeKey) {
    var k = String(typeKey || '').toLowerCase();
    if (TYPE_ALIAS[k]) return TYPE_ALIAS[k];
    if (k.indexOf('av') === 0) return 'passenger car';
    return 'passenger car';
  }
  function copertTables() {
    if (K && K.copert) {
      var c = K.copert;
      return {
        referenceSpeed: (c.referenceSpeed && c.referenceSpeed.value) || 50,
        vMin: (c.vMin && c.vMin.value) || 5,
        idleFuelFloor: (c.idleFuelFloor && c.idleFuelFloor.value) || 0.03,
        co2: c.co2, fuel: c.fuel, speedCorrections: c.speedCorrections
      };
    }
    /* Fallback mirrors sim-engine/analysis/emissions.js; tests assert they match. */
    return {
      referenceSpeed: 50, vMin: 5, idleFuelFloor: 0.03,
      co2: {
        'passenger car': { a: 0.0030, b: -0.250, c: 180, d: 500 },
        bus: { a: 0.0200, b: -1.000, c: 1100, d: 3000 },
        truck: { a: 0.0150, b: -0.800, c: 850, d: 2500 },
        motorcycle: { a: 0.0020, b: -0.150, c: 95, d: 250 }
      },
      fuel: {
        'passenger car': { f0: 0.100, f1: -0.0024, f2: 0.00002, NOx: 8.0, PM: 0.010, CO: 15.0, HC: 1.5 },
        bus: { f0: 0.450, f1: -0.0090, f2: 0.00008, NOx: 28.0, PM: 1.20, CO: 9.0, HC: 3.0 },
        truck: { f0: 0.380, f1: -0.0075, f2: 0.00007, NOx: 25.0, PM: 1.00, CO: 8.0, HC: 2.5 },
        motorcycle: { f0: 0.045, f1: -0.0009, f2: 0.00001, NOx: 3.0, PM: 0.030, CO: 30.0, HC: 8.0 }
      },
      speedCorrections: { NOx: 0.60, PM: 0.80, CO: 1.20, HC: 1.00 }
    };
  }
  function emissionFactors(typeKey, speedKmh) {
    var t = copertTables();
    var cls = copertClass(typeKey);
    var v = clamp(Number(speedKmh) || 0, t.vMin || 5, 160);
    var c = t.co2[cls] || t.co2['passenger car'];
    var f = t.fuel[cls] || t.fuel['passenger car'];
    var co2 = Math.max(0, c.a * v * v + c.b * v + c.c + c.d / v);
    var Lkm = Math.max(t.idleFuelFloor || 0.03, f.f0 + f.f1 * v + f.f2 * v * v);
    var ref = t.referenceSpeed || 50;
    var noxBeta = (t.speedCorrections && t.speedCorrections.NOx) || 0.6;
    var noxCorr = 1 + noxBeta * (ref / Math.max(v, 1e-6) - 1);
    return { CO2: co2, NOx: f.NOx * noxCorr * Lkm };
  }

  /* ───────────────── trajectory safety metrics (A9) ────────────────── */

  function framesToTracks(frames) {
    var map = {};
    var order = [];
    for (var fi = 0; fi < frames.length; fi++) {
      var vs = frames[fi].vehicles || [];
      for (var vi = 0; vi < vs.length; vi++) {
        var v = vs[vi];
        if (!map[v.id]) { map[v.id] = { id: v.id, points: [] }; order.push(v.id); }
        map[v.id].points.push({
          t: frames[fi].t, x: v.x, lane: v.lane,
          speed: v.speed, len: v.len, type: v.type
        });
      }
    }
    return order.map(function (id) { return map[id]; });
  }

  /**
   * Minimum TTC for every same-lane pair (no floor: TTC < 0.6 s is valid).
   * @param {Array<{t:number,vehicles:Array}>} frames
   * @returns {Array<{a:string,b:string,ttc:number,t:number,x:number,lane:number}>}
   */
  function sameLaneTTC(frames, roadLenM) {
    /* Episode-based: count a conflict once per continuous TTC<threshold episode
     * (not once per sampled frame), to avoid inflating by sample rate. */
    var episodes = [];
    var active = {}; // key -> episode
    for (var fi = 0; fi < frames.length; fi++) {
      var f = frames[fi];
      var vs = f.vehicles || [];
      var seen = {};
      for (var i = 0; i < vs.length; i++) {
        for (var j = i + 1; j < vs.length; j++) {
          var A = vs[i], B = vs[j];
          if (Math.abs(A.lane - B.lane) > LANE_TOL) continue;
          var dx = B.x - A.x;
          var rear = dx > 0 ? A : B;
          var front = dx > 0 ? B : A;
          var gap = Math.abs(dx) - rear.len;
          if (gap < 0.5 || gap > 60) continue; /* exclude physical overlap/collision artefacts */
          var rel = rear.speed - front.speed;
          if (rel <= 0.05) continue;
          var ttc = Math.max(gap, 0) / rel;
          if (!isFinite(ttc) || ttc > 60) continue;
          var key = A.id < B.id ? A.id + '|' + B.id : B.id + '|' + A.id;
          seen[key] = true;
          if (ttc < TTC_THRESHOLD) {
            if (!active[key]) {
              active[key] = {
                a: A.id, b: B.id, ttc: ttc, minTtc: ttc, t: f.t,
                x: (A.x + B.x) / 2, lane: (A.lane + B.lane) / 2, frames: 1
              };
            } else {
              active[key].frames += 1;
              if (ttc < active[key].minTtc) {
                active[key].minTtc = ttc;
                active[key].ttc = ttc;
                active[key].t = f.t;
                active[key].x = (A.x + B.x) / 2;
                active[key].lane = (A.lane + B.lane) / 2;
              }
            }
          } else if (active[key]) {
            episodes.push(active[key]);
            delete active[key];
          }
        }
      }
      // close episodes for pairs no longer present/conflicting
      Object.keys(active).forEach(function (key) {
        if (!seen[key]) { episodes.push(active[key]); delete active[key]; }
      });
    }
    Object.keys(active).forEach(function (key) { episodes.push(active[key]); });
    return episodes;
  }

  function interpX(points, t) {
    if (!points || points.length === 0) return null;
    if (t <= points[0].t) return points[0];
    if (t >= points[points.length - 1].t) return points[points.length - 1];
    for (var i = 1; i < points.length; i++) {
      if (points[i].t >= t) {
        var a = points[i - 1], b = points[i];
        var span = b.t - a.t;
        var f = span > 0 ? (t - a.t) / span : 0;
        return {
          t: t, x: a.x + (b.x - a.x) * f, lane: a.lane + (b.lane - a.lane) * f,
          speed: a.speed + (b.speed - a.speed) * f, len: a.len, type: a.type
        };
      }
    }
    return null;
  }

  function crossingTime(points, x) {
    for (var i = 1; i < points.length; i++) {
      var a = points[i - 1], b = points[i];
      if ((a.x - x) * (b.x - x) <= 0 && a.x !== b.x) {
        var f = (x - a.x) / (b.x - a.x);
        return {
          t: a.t + (b.t - a.t) * f,
          lane: a.lane + (b.lane - a.lane) * f,
          speed: a.speed + (b.speed - a.speed) * f
        };
      }
    }
    return null;
  }

  /**
   * PET for lane-change events: time between the lane changer crossing a
   * conflict point and another vehicle in the target lane crossing it.
   */
  function laneChangePET(tracks) {
    var events = [];
    for (var i = 0; i < tracks.length; i++) {
      var tr = tracks[i];
      for (var pi = 1; pi < tr.points.length; pi++) {
        var a = tr.points[pi - 1], b = tr.points[pi];
        if (Math.floor(a.lane) === Math.floor(b.lane)) continue;
        var boundary = Math.max(Math.floor(a.lane), Math.floor(b.lane));
        var denom = b.lane - a.lane;
        if (Math.abs(denom) < 1e-9) continue;
        var f = (boundary - a.lane) / denom;
        f = clamp(f, 0, 1);
        var tCross = a.t + (b.t - a.t) * f;
        var xCross = a.x + (b.x - a.x) * f;
        var targetLane = b.lane;
        var minPet = Infinity;
        var petX = xCross;
        for (var j = 0; j < tracks.length; j++) {
          if (j === i) continue;
          var o = tracks[j];
          var hit = crossingTime(o.points, xCross);
          if (!hit) continue;
          if (Math.abs(hit.lane - targetLane) > 0.6) continue;
          var pet = Math.abs(hit.t - tCross);
          if (pet < minPet) { minPet = pet; petX = xCross; }
        }
        if (isFinite(minPet)) {
          events.push({ id: tr.id, t: tCross, x: petX, pet: minPet, lane: targetLane });
        }
      }
    }
    return events;
  }

  var ZONES = [
    { name: 'Qalyub Merge Inflow', from: 0.00, to: 0.33 },
    { name: 'Mostorod Bridge Bottleneck', from: 0.33, to: 0.70 },
    { name: 'Al-Salam Interchange Weaving', from: 0.70, to: 1.01 }
  ];

  /**
   * Pure conflict metrics from sampled frames. Exposed for tests.
   * @param {Array<{t:number,vehicles:Array}>} frames
   * @param {{roadLenM?:number}} [opts]
   */
  function conflictMetrics(frames, opts) {
    opts = opts || {};
    var roadLenM = opts.roadLenM || 400;
    if (!frames || frames.length < 2) {
      return {
        ttcAvg: null, petAvg: null, rearEndPerHour: 0, laneChangePerHour: 0,
        conflictCount: 0, thresholds: thresholdMeta(),
        hotspots: ZONES.map(function (z) { return { name: z.name, ttc: null, pet: null, rearEnd: 0, laneChange: 0 }; })
      };
    }
    var durationH = Math.max(1e-6, (frames[frames.length - 1].t - frames[0].t) / 3600);
    var ttcPairs = sameLaneTTC(frames, roadLenM);
    var ttcConf = ttcPairs.filter(function (p) { return p.ttc < TTC_THRESHOLD; });
    var tracks = framesToTracks(frames);
    var petEvents = laneChangePET(tracks);
    var petConf = petEvents.filter(function (e) { return e.pet < PET_THRESHOLD; });

    var hotspots = ZONES.map(function (z) {
      return { name: z.name, ttc: null, pet: null, rearEnd: 0, laneChange: 0, _ttc: [], _pet: [] };
    });
    function zoneIndex(x) {
      var frac = clamp((x / Math.max(1, roadLenM)), 0, 1);
      for (var i = 0; i < ZONES.length; i++) {
        if (frac >= ZONES[i].from && frac < ZONES[i].to) return i;
      }
      return ZONES.length - 1;
    }
    ttcConf.forEach(function (p) {
      var z = hotspots[zoneIndex(p.x)];
      z._ttc.push(p.ttc); z.rearEnd += 1;
    });
    petConf.forEach(function (e) {
      var z = hotspots[zoneIndex(e.x)];
      z._pet.push(e.pet); z.laneChange += 1;
    });
    hotspots.forEach(function (z) {
      z.ttc = z._ttc.length ? round(mean(z._ttc), 2) : null;
      z.pet = z._pet.length ? round(mean(z._pet), 2) : null;
      delete z._ttc; delete z._pet;
    });

    var ttcVals = ttcConf.map(function (p) { return p.ttc; });
    var petVals = petConf.map(function (e) { return e.pet; });
    return {
      ttcAvg: ttcConf.length ? round(mean(ttcVals), 2) : null,
      ttcMin: ttcConf.length ? round(Math.min.apply(Math, ttcVals), 2) : null,
      petAvg: petConf.length ? round(mean(petVals), 2) : null,
      petMin: petConf.length ? round(Math.min.apply(Math, petVals), 2) : null,
      rearEndPerHour: round(ttcConf.length / durationH, 1),
      laneChangePerHour: round(petConf.length / durationH, 1),
      conflictCount: ttcConf.length + petConf.length,
      thresholds: thresholdMeta(),
      hotspots: hotspots,
      measuredSeconds: round((frames[frames.length - 1].t - frames[0].t), 1)
    };
  }

  function thresholdMeta() {
    return {
      ttcS: TTC_THRESHOLD,
      petS: PET_THRESHOLD,
      source: 'assumed; 1.5 s is the severe-TTC band in sim-engine/analysis/safety.js, PET 3.0 s is an assumed SSAM threshold'
    };
  }

  /* ───────────────────────────── engine run ────────────────────────── */

  function makeCanvas(opts) {
    if (opts && opts.canvas) return { canvas: opts.canvas, host: null };
    if (root.__saeHeadlessCanvas) return { canvas: root.__saeHeadlessCanvas, host: null };
    if (typeof document === 'undefined') return null;
    var host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-10000px;top:-10000px;width:816px;height:360px;overflow:hidden;pointer-events:none';
    var canvas = document.createElement('canvas');
    canvas.width = 800; canvas.height = 320;
    canvas.style = canvas.style || {};
    host.appendChild(canvas);
    document.body.appendChild(host);
    if (!canvas.parentElement) canvas.parentElement = { clientWidth: 816 };
    if (typeof canvas.getContext !== 'function') {
      canvas.getContext = function () { return root.__sae2dStub || null; };
    }
    return { canvas: canvas, host: host };
  }

  function run(mpr, seed, opts) {
    opts = opts || {};
    mpr = stepOf(mpr);
    seed = (typeof seed === 'number') ? (seed | 0) : BASE_SEED;
    var mix = opts.mix || getSaeMix();
    var weather = opts.weather || null;
    var mk = mixKey(mix);
    var key = mpr + ':' + seed + ':' + mk + ':' + (weather||'');
    if (CACHE[key] && !opts.force) return CACHE[key];
    var sim = root.SAE_Sim;
    if (!sim || typeof sim.createInstance !== 'function') return null;

    var made = makeCanvas(opts);
    if (!made) return null;
    var lastKpi = {};
    var trackId = 0;
    var inst = null;
    try {
      inst = sim.createInstance(made.canvas, getFleet(), getCorridors(), mpr,
        function (k) { lastKpi = k || lastKpi; });
      if (typeof inst.loadTemplate === 'function') inst.loadTemplate('ring');
      if (typeof inst.setSaeMix === 'function') inst.setSaeMix(mix);
      if (typeof inst.restart === 'function') inst.restart(seed);
      if (typeof inst.setTrails === 'function') inst.setTrails(false);
      for (var w = 0; w < WARMUP; w++) inst.tick(1);
      var frames = [];
      var typeSpeed = {};
      var scale = (typeof inst.getScale === 'function') ? inst.getScale() : PX_M;
      var roadLenM = (typeof inst.getRoadLength === 'function') ? inst.getRoadLength() : 400;
      for (var s = 0; s < MEASURE; s++) {
        inst.tick(1);
        if (s % SAMPLE !== 0) continue;
        var vs = inst.getVehicles() || [];
        var out = [];
        for (var i = 0; i < vs.length; i++) {
          var v = vs[i];
          if (!v.__saeTrackId) v.__saeTrackId = ++trackId;
          var len = (v.type && isFinite(v.type.len)) ? v.type.len : 4.5;
          var typeKey = v.typeKey || (v.type && v.type.name) || 'mlaijy';
          out.push({
            id: v.__saeTrackId, x: v.x * scale, lane: v.lane,
            speed: v.speed, len: len, type: typeKey
          });
          if (!typeSpeed[typeKey]) typeSpeed[typeKey] = { sum: 0, n: 0 };
          typeSpeed[typeKey].sum += v.speed * 3.6;
          typeSpeed[typeKey].n += 1;
        }
        frames.push({ t: s * DT, vehicles: out });
      }
      var lanes = (typeof inst.getLaneCount === 'function') ? Math.max(1, inst.getLaneCount()) : 4;
      var speed = isFinite(lastKpi.avgSpeed) ? lastKpi.avgSpeed : null;
      /* Density from the sampled vehicle count over the engine road length. */
      var avgVehicles = 0;
      for (var fv = 0; fv < frames.length; fv++) avgVehicles += frames[fv].vehicles.length;
      avgVehicles = frames.length ? avgVehicles / frames.length : 0;
      var density = (roadLenM > 0) ? avgVehicles / ((roadLenM / 1000) * lanes) : null;
      /* Flow from the fundamental relation q = k x v using the same sampled
       * engine state, so flow, density and speed displayed together are
       * mutually consistent. The raw loop-detector counter in fullIntegration.js
       * advances x at 0.3x the wall-clock rate, so its total is time-inflated
       * and is not used as the headline flow. */
      var flow = (density != null && speed != null) ? density * speed : null;
      var safety = conflictMetrics(frames, { roadLenM: roadLenM });
      var co2W = 0, noxW = 0, co2N = 0;
      Object.keys(typeSpeed).forEach(function (tk) {
        var rec = typeSpeed[tk];
        var avg = rec.sum / Math.max(1, rec.n);
        var ef = emissionFactors(tk, avg);
        co2W += ef.CO2 * rec.n; noxW += ef.NOx * rec.n; co2N += rec.n;
      });
      var co2 = co2N ? [co2W / co2N] : [];
      var nox = co2N ? [noxW / co2N] : [];
      var result = {
        runId: runId(mpr, seed, mix, weather),
        seed: seed,
        mpr: mpr,
        requestedMpr: Number(mpr),
        mix: mix,
        weather: weather || null,
        engine: 'IDM engine (sim-engine/integration/fullIntegration.js)',
        engineVersion: VERSION,
        buildDate: BUILD_DATE,
        commit: getCommitId(),
        paramSet: 'FLEET profiles in assets/app.js (assumed unless a profile says otherwise)',
        steps: WARMUP + MEASURE,
        measuredSeconds: round(MEASURE * DT, 1),
        flow: flow == null ? null : round(flow, 0),
        density: density == null ? null : round(density, 2),
        speed: speed == null ? null : round(speed, 1),
        delay: isFinite(lastKpi.delay) ? round(Number(lastKpi.delay), 1) : null,
        queue: isFinite(lastKpi.queue) ? round(Number(lastKpi.queue), 0) : null,
        vc: lastKpi.vc == null ? null : lastKpi.vc,
        vehicles: lastKpi.vehicleCount == null ? null : lastKpi.vehicleCount,
        emissions: {
          co2GPerKm: co2.length ? round(mean(co2), 1) : null,
          noxGPerKm: nox.length ? round(mean(nox), 3) : null,
          source: 'COPERT coefficients in assets/constants.js, evaluated at engine average speeds (assumed)'
        },
        safety: safety
      };
      CACHE[key] = result;
      if (!opts.quiet && typeof root.CustomEvent === 'function' && typeof root.dispatchEvent === 'function') {
        try {
          root.dispatchEvent(new root.CustomEvent('sae-engine-run', { detail: result }));
        } catch (e) { /* older browsers */ }
      }
      return result;
    } catch (err) {
      if (typeof console !== 'undefined') console.warn('engineRuns: run failed', err);
      return null;
    } finally {
      if (inst && typeof inst.destroy === 'function') { try { inst.destroy(); } catch (e) {} }
      if (made.host && made.host.parentNode) made.host.parentNode.removeChild(made.host);
    }
  }

  function get(mpr, seed, mix, weather) {
    var step = stepOf(mpr);
    var s = (typeof seed === 'number') ? (seed | 0) : BASE_SEED;
    var mk = mixKey(mix || getSaeMix());
    var key = step + ':' + s + ':' + mk + ':' + (weather||'');
    return CACHE[key] || CACHE[step + ':' + s] || null;
  }

  function ensure(mpr, seed, mix, weather) {
    var step = stepOf(mpr);
    var s = (typeof seed === 'number') ? (seed | 0) : BASE_SEED;
    var mk = mixKey(mix || getSaeMix());
    var key = step + ':' + s + ':' + mk + ':' + (weather||'');
    if (CACHE[key] || PENDING[key]) return CACHE[key] || null;
    PENDING[key] = true;
    setTimeout(function () {
      PENDING[key] = false;
      run(step, s, {mix: mix || getSaeMix(), weather: weather || null});
    }, 0);
    return null;
  }

  function clear() {
    CACHE = {};
    PENDING = {};
    SCENARIO = null;
  }

  function precompute() {
    var steps = [];
    for (var m = 0; m <= 100; m += STEP) steps.push(m);
    function next(i) {
      if (i >= steps.length) return;
      setTimeout(function () {
        run(steps[i], BASE_SEED, { quiet: true });
        next(i + 1);
      }, 0);
    }
    next(0);
  }

  /* ─────────────────────── scenario export (A11) ───────────────────── */

  var SCENARIO_METRICS = [
    { key: 'flow', label: 'flow', unit: 'veh/h/lane' },
    { key: 'density', label: 'density', unit: 'veh/km/lane' },
    { key: 'speed', label: 'speed', unit: 'km/h' },
    { key: 'delay', label: 'delay', unit: 's' },
    { key: 'ttc', label: 'TTC', unit: 's' },
    { key: 'pet', label: 'PET', unit: 's' },
    { key: 'rearEnd', label: 'rear-end conflicts', unit: 'conflicts/h' },
    { key: 'laneChange', label: 'lane-change conflicts', unit: 'conflicts/h' },
    { key: 'co2', label: 'CO2', unit: 'g/veh-km' }
  ];

  function metricValue(run, key) {
    if (!run) return null;
    if (key === 'ttc') return run.safety ? run.safety.ttcAvg : null;
    if (key === 'pet') return run.safety ? run.safety.petAvg : null;
    if (key === 'rearEnd') return run.safety ? run.safety.rearEndPerHour : null;
    if (key === 'laneChange') return run.safety ? run.safety.laneChangePerHour : null;
    if (key === 'co2') return run.emissions ? run.emissions.co2GPerKm : null;
    return run[key];
  }

  function aggregate(mpr, runs) {
    var out = { mpr: mpr, n: runs.length, runIds: runs.map(function (r) { return r.runId; }), metrics: {} };
    SCENARIO_METRICS.forEach(function (m) {
      var vals = runs.map(function (r) { return metricValue(r, m.key); });
      out.metrics[m.key] = {
        mean: mean(vals) == null ? null : round(mean(vals), m.key === 'rearEnd' || m.key === 'laneChange' ? 1 : 2),
        ci95: round(ci95(vals), m.key === 'rearEnd' || m.key === 'laneChange' ? 1 : 2),
        n: vals.filter(function (x) { return typeof x === 'number' && isFinite(x); }).length
      };
    });
    return out;
  }

  function scenarioCsv(result) {
    var head = ['mpr', 'n', 'metric', 'mean', 'ci95_low', 'ci95_high', 'unit',
      'param_set', 'version', 'build_date', 'commit', 'run_ids'];
    var lines = ['# ' + ((K && K.meta && K.meta.disclaimer) || 'Simulation model. Parameters are assumed unless a source is shown. Not field-validated.'),
      head.join(',')];
    result.summary.forEach(function (row) {
      SCENARIO_METRICS.forEach(function (m) {
        var s = row.metrics[m.key];
        if (s.mean == null) return;
        lines.push([
          row.mpr, row.n, m.label, s.mean,
          round(s.mean - s.ci95, 2), round(s.mean + s.ci95, 2), m.unit,
          result.meta.paramSet.replace(/,/g, ';'),
          result.meta.version, result.meta.buildDate, result.meta.commit,
          row.runIds.join('|')
        ].join(','));
      });
    });
    return lines.join('\n') + '\n';
  }

  function scenarioJson(result) {
    return JSON.stringify({
      _disclaimer: (K && K.meta && K.meta.disclaimer) || 'Simulation model. Parameters are assumed unless a source is shown. Not field-validated.',
      meta: result.meta,
      summary: result.summary,
      runs: result.runs
    }, null, 2) + '\n';
  }

  function runScenarios(opts) {
    opts = opts || {};
    var seeds = Math.max(1, Math.min(50, opts.seeds || SEED_COUNT));
    var base = (typeof opts.baseSeed === 'number') ? opts.baseSeed : BASE_SEED;
    var progress = typeof opts.onProgress === 'function' ? opts.onProgress : function () {};
    var summary = [];
    var runs = [];
    var steps = [];
    if (Array.isArray(opts.mprSteps) && opts.mprSteps.length) {
      for (var mi = 0; mi < opts.mprSteps.length; mi++) steps.push(stepOf(opts.mprSteps[mi]));
    } else {
      for (var m = 0; m <= 100; m += STEP) steps.push(m);
    }
    for (var si = 0; si < steps.length; si++) {
      var mpr = steps[si];
      var group = [];
      for (var k = 0; k < seeds; k++) {
        var r = run(mpr, base + k, { force: true, quiet: true, canvas: opts.canvas });
        if (r) { group.push(r); runs.push(r); }
      }
      summary.push(aggregate(mpr, group));
      progress({ done: si + 1, total: steps.length, mpr: mpr });
    }
    var result = {
      meta: {
        version: VERSION,
        buildDate: BUILD_DATE,
        commit: getCommitId(),
        engine: 'IDM engine (fullIntegration.js), headless',
        paramSet: 'FLEET profiles in assets/app.js (assumed unless marked otherwise)',
        saeMix: getSaeMix(),
        seeds: seeds,
        baseSeed: base,
        mprSteps: steps,
        warmupSteps: WARMUP,
        measureSteps: MEASURE,
        sampleEvery: SAMPLE,
        thresholds: thresholdMeta(),
        determinism: 'No wall-clock timestamp is written; rerunning with the same seeds and version produces the same file.'
      },
      summary: summary,
      runs: runs
    };
    result.csv = scenarioCsv(result);
    result.json = scenarioJson(result);
    SCENARIO = result;
    return result;
  }

  function getCommitId() {
    if (K && K.meta && K.meta.commit && K.meta.commit !== 'dynamic') return K.meta.commit;
    return 'unknown';
  }

  root.SAE_EngineRuns = {
    version: VERSION,
    baseSeed: BASE_SEED,
    step: STEP,
    get: get,
    ensure: ensure,
    run: run,
    clear: clear,
    precompute: precompute,
    runScenarios: runScenarios,
    getCommitId: getCommitId,
    _test: {
      stepOf: stepOf,
      conflictMetrics: conflictMetrics,
      sameLaneTTC: sameLaneTTC,
      laneChangePET: laneChangePET,
      emissionFactors: emissionFactors,
      aggregate: aggregate,
      scenarioCsv: scenarioCsv,
      scenarioJson: scenarioJson,
      mean: mean,
      ci95: ci95
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
