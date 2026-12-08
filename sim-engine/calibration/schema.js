export function validateCalibrationObject(obj) {
  function num(v, name, min, max) {
    if (typeof v !== 'number' || !isFinite(v)) throw new Error(name + ': must be a number');
    if (v < min || v > max) throw new Error(name + ': out of range [' + min + ', ' + max + ']');
    return v;
  }
  function str(v, name) {
    if (typeof v !== 'string' || !v.trim()) throw new Error(name + ': required string');
    return v.trim();
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('root: must be a JSON object');
  if (obj.schema !== 'sae-calibration-v1') throw new Error('schema: must be "sae-calibration-v1"');
  str(obj.name, 'name'); str(obj.country, 'country'); str(obj.tool, 'tool'); str(obj.toolVersion, 'toolVersion'); str(obj.date, 'date'); str(obj.author, 'author');
  if (!obj.road || typeof obj.road !== 'object') throw new Error('road: required object');
  num(obj.road.speedLimit_kmh, 'road.speedLimit_kmh', 5, 200);
  num(obj.road.lanes, 'road.lanes', 1, 10);
  num(obj.road.grade_pct, 'road.grade_pct', -15, 15);
  if (obj.road.capacityPerLane_vph != null) num(obj.road.capacityPerLane_vph, 'road.capacityPerLane_vph', 100, 5000);
  if (obj.road.reactionFactor != null) num(obj.road.reactionFactor, 'road.reactionFactor', 0.1, 3);
  str(obj.road.source, 'road.source'); str(obj.road.status, 'road.status');
  if (!obj.saeLevels || typeof obj.saeLevels !== 'object') throw new Error('saeLevels: required object');
  ['L1','L2','L3','L4','L5'].forEach(function (k) {
    var s = obj.saeLevels[k]; if (!s || typeof s !== 'object') throw new Error('saeLevels.' + k + ': required object');
    num(s.reaction_s, 'saeLevels.' + k + '.reaction_s', 0, 10);
    num(s.minGap_m, 'saeLevels.' + k + '.minGap_m', 0, 20);
    num(s.accel_mps2, 'saeLevels.' + k + '.accel_mps2', 0, 10);
    num(s.decel_mps2, 'saeLevels.' + k + '.decel_mps2', 0, 15);
    num(s.sigma, 'saeLevels.' + k + '.sigma', 0, 2);
    num(s.desiredSpeed_mps, 'saeLevels.' + k + '.desiredSpeed_mps', 0, 60);
    str(s.source, 'saeLevels.' + k + '.source'); str(s.status, 'saeLevels.' + k + '.status');
  });
  if (!obj.profiles || typeof obj.profiles !== 'object' || Array.isArray(obj.profiles)) throw new Error('profiles: required object');
  Object.keys(obj.profiles).forEach(function (pk) {
    var p = obj.profiles[pk]; if (!p || typeof p !== 'object') throw new Error('profiles.' + pk + ': required object');
    num(p.reaction_s, 'profiles.' + pk + '.reaction_s', 0, 10);
    num(p.minGap_m, 'profiles.' + pk + '.minGap_m', 0, 20);
    num(p.accel_mps2, 'profiles.' + pk + '.accel_mps2', 0, 10);
    num(p.decel_mps2, 'profiles.' + pk + '.decel_mps2', 0, 15);
    num(p.sigma, 'profiles.' + pk + '.sigma', 0, 2);
    num(p.desiredSpeed_mps, 'profiles.' + pk + '.desiredSpeed_mps', 0, 60);
    num(p.length_m, 'profiles.' + pk + '.length_m', 1, 30);
    str(p.source, 'profiles.' + pk + '.source'); str(p.status, 'profiles.' + pk + '.status');
  });
  return obj;
}
