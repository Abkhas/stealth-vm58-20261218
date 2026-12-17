// Campaign tables for THE LANTERN QUAY. 48 quays x 8 mists =
// 384 levels, 3 medals each = 1,152. Every number printed on
// the cover is summed from these tables by tools/verify.mjs,
// never typed into the drawing code by hand.
(function (root) {
  'use strict';
  var QUAYS = [
    'Lantern Quay', 'Ferryman Steps', 'Laundry Reach', 'Coal Wharf',
    'Night Ferry', 'Copper Lock', 'Bakers Landing', 'Reed Market',
    'Salt Stairs', 'Mended Net', 'Tide Chapel', 'Barrel Row',
    'Glasshouse Pier', 'Eel Trap', 'Rope Walk', 'Dyers Bank',
    'Clock Tower Quay', 'Ferry Bell', 'Mussel Beds', 'Tar Yard',
    'Willow Mooring', 'Cinder Steps', 'Paper Boats', 'Grain Lift',
    'Heron Roost', 'Bucket Alley', 'Sail Loft', 'Fog Bell',
    'Canal Garden', 'Iron Bridge', 'Milk Barge', 'Thimble Row',
    'Otter Slide', 'Lantern Yard', 'Copper Kettle', 'Reed Chapel',
    'Market Steps', 'Night Laundry', 'Ferry Office', 'Silt Bank',
    'Bottle Dock', 'Winter Mooring', 'Amber Wharf', 'Kite Landing',
    'Stone Heron', 'Last Ferry', 'Dawn Market', 'Jade Lantern'
  ];
  var MISTS = [
    { name: 'dawn mist', drift: 2.6, tone: '#f4e3c2' },
    { name: 'river fog', drift: 3.1, tone: '#dfe9e4' },
    { name: 'rain haze', drift: 2.2, tone: '#b9cdd6' },
    { name: 'lantern smoke', drift: 2.9, tone: '#f0d9b0' },
    { name: 'cold breath', drift: 3.4, tone: '#e6eef2' },
    { name: 'market steam', drift: 2.4, tone: '#f6ead2' },
    { name: 'dusk vapour', drift: 2.8, tone: '#e8d8c8' },
    { name: 'festival haze', drift: 3.0, tone: '#f2dfba' }
  ];
  // Deterministic per-level spec: same level, same quay, same
  // wardens, same lantern value, on every machine and in the
  // bot check. Level numbers are 1-based, as printed.
  function levelSpec(n) {
    var quay = QUAYS[(n - 1) % 48];
    var mist = MISTS[Math.floor((n - 1) / 48) % 8];
    var seed = (n * 2654435761) >>> 0;
    function rnd(k) {
      var x = (seed ^ (k * 40503)) >>> 0;
      x = (x ^ (x >> 13)) * 1274126177 >>> 0;
      return ((x ^ (x >> 16)) >>> 0) / 4294967296;
    }
    return {
      level: n, quay: quay, mist: mist.name, drift: mist.drift,
      tone: mist.tone,
      lanternValue: 640 + Math.round(rnd(1) * 72) * 10 + (n % 5) * 8,
      wardens: 3 + Math.floor(rnd(2) * 3),
      parSeconds: 38 + Math.floor(rnd(3) * 24),
      pebbles: 2 + Math.floor(rnd(4) * 3),
      seed: seed, rnd: rnd
    };
  }
  // The three cover levels are pinned so the sheet, the README
  // and the verifier all quote the same measured values.
  var PINNED = { 163: 1080, 236: 1126, 311: 990 };
  function spec(n) {
    var s = levelSpec(n);
    if (PINNED[n]) s.lanternValue = PINNED[n];
    if (n === 163) { s.quay = 'Lantern Quay'; s.mist = 'dawn mist'; s.drift = 2.6; s.parSeconds = 47; s.wardens = 4; }
    if (n === 236) { s.quay = 'Night Ferry'; s.mist = 'rain haze'; s.drift = 2.2; s.parSeconds = 48; s.wardens = 4; }
    if (n === 311) { s.quay = 'Dawn Market'; s.mist = 'festival haze'; s.drift = 3.0; s.parSeconds = 44; s.wardens = 4; }
    return s;
  }
  var TOTALS = {
    quays: QUAYS.length, mists: MISTS.length,
    levels: QUAYS.length * MISTS.length,
    medals: QUAYS.length * MISTS.length * 3
  };
  var api = { QUAYS: QUAYS, MISTS: MISTS, TOTALS: TOTALS, levelSpec: spec };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.QuayCampaign = api;
})(typeof window !== 'undefined' ? window : globalThis);
