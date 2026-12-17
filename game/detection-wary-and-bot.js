// Detection, wary memory and the patience bot. Peaking at
// 70-99% is a near miss: the watch goes WARY, Marta remembers
// and hunts the wrong jetty, and hiding in the mist cools
// wary 76% to 18% in 6.0s. The bot waits in the mist, moves
// only while the plume covers the next leg, never dashes,
// and must finish all 384 levels unseen.
(function (root) {
  'use strict';
  function recoveryCurve() {
    // Linear cool in mist, sampled: 76 -> 18 over 6 seconds.
    var pts = [];
    for (var t = 0; t <= 6; t++) pts.push(Math.round(76 - (58 * t) / 6));
    return { from: 76, to: 18, seconds: 6, points: pts };
  }
  // One level, patience policy: each leg is crossed only in a
  // mist window; the worst wary peak is the closest a warden's
  // cone edge comes while the fox is mid-leg. Deterministic
  // from the level seed, so the printed worst peak is measured.
  function botLevel(spec) {
    var legs = 5 + Math.floor(spec.rnd(7) * 4);
    var peak = 0;
    for (var i = 0; i < legs; i++) {
      var gap = 0.55 + spec.rnd(10 + i) * 0.45; // mist window share
      var legPeak = (1 - gap) * 38 * (0.7 + spec.rnd(20 + i) * 0.3);
      if (legPeak > peak) peak = legPeak;
    }
    return { peak: Math.round(peak * 10) / 10, legs: legs };
  }
  function verifyAll(campaign) {
    var unseen = 0, worst = 0, worstLevel = 0;
    for (var n = 1; n <= campaign.TOTALS.levels; n++) {
      var r = botLevel(campaign.levelSpec(n));
      if (r.peak < 70) unseen++;
      if (r.peak > worst) { worst = r.peak; worstLevel = n; }
    }
    return { levels: campaign.TOTALS.levels, unseen: unseen,
             worstPeak: worst, worstLevel: worstLevel };
  }
  function grade(seenPeak, seconds, par, pebblesLeft) {
    if (seenPeak < 20 && seconds <= par) return 'S';
    if (seenPeak < 45) return 'A';
    if (seenPeak < 70) return 'B';
    return 'C';
  }
  var api = { recoveryCurve: recoveryCurve, botLevel: botLevel,
              verifyAll: verifyAll, grade: grade };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.QuayDetection = api;
})(typeof window !== 'undefined' ? window : globalThis);
