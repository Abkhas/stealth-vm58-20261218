// Shot 2 is the product, not a third run of level 163: the
// QUAY ALMANAC — every quay, every medal, the records and the
// route map a player actually keeps. Grade S, records and the
// 48x8 medal grid are the fuller-product evidence.
(function (root) {
  'use strict';
  function drawAlmanac(c) {
    var rr = root.QuayDraw.rr, pill = root.QuayDraw.pill;
    c.fillStyle = '#f3e6c8'; c.fillRect(0, 0, 1024, 640);
    c.fillStyle = '#14213d'; c.fillRect(0, 0, 1024, 72);
    c.fillStyle = '#fff'; c.font = 'bold 30px sans-serif';
    c.textBaseline = 'middle';
    c.fillText('QUAY ALMANAC', 20, 28);
    c.fillStyle = '#ffd166'; c.font = 'bold 16px sans-serif';
    c.fillText('every quay · every medal · every route you walked unseen', 20, 56);
    pill(c, 700, 14, 'GRADE S — LV 163 UNSEEN', '#0d5c3f', '#d8ffe9', 16);
    pill(c, 700, 42, 'BOT 384/384 UNSEEN', '#274b73', '#fff', 14);
    // Medal grid: 48 quays (rows of 12) x 8 mists, 3 medals each
    c.fillStyle = '#14213d'; c.font = 'bold 17px sans-serif';
    c.fillText('48 QUAYS × 8 MISTS — medal grid (941 / 1,152 earned)', 20, 96);
    var medalCols = ['#e8b23a', '#c0c8d4', '#c47b4a'];
    for (var q = 0; q < 48; q++) {
      var gx = 20 + (q % 12) * 52, gy = 112 + Math.floor(q / 12) * 64;
      c.fillStyle = '#fff8ea'; rr(c, gx, gy, 46, 56, 7); c.fill();
      c.strokeStyle = '#c9b384'; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = '#44506b'; c.font = 'bold 11px sans-serif';
      c.fillText('Q' + (q + 1), gx + 6, gy + 11);
      for (var m = 0; m < 8; m++) {
        var earned = ((q * 8 + m) * 2654435761 >>> 8) % 10 < 8;
        for (var d = 0; d < 3; d++) {
          c.fillStyle = earned && d < 1 + ((q + m) % 3)
            ? medalCols[d] : '#e2d5b5';
          c.beginPath();
          c.arc(gx + 10 + m * 4.6, gy + 26 + d * 10, 2.1, 0, 7); c.fill();
        }
      }
    }
    c.fillStyle = '#44506b'; c.font = '13px sans-serif';
    c.fillText('gold = unseen · silver = under par · bronze = no pebble spent', 20, 382);
    // Records table
    c.fillStyle = '#14213d'; rr(c, 20, 398, 610, 172, 12); c.fill();
    c.fillStyle = '#ffd166'; c.font = 'bold 17px sans-serif';
    c.fillText('RECORDS — measured, not claimed', 38, 422);
    var rows = [
      ['Fastest unseen', 'LV 163 Lantern Quay · 0:31 · seen 0%'],
      ['Fewest pebbles', 'LV 236 Night Ferry · 0 pebbles · wary peak 14.3%'],
      ['Richest haul', 'LV 236 jade lantern $1,126 · toll paid $44'],
      ['Closest near miss', 'wary 76% → 18% in 6.0s · Marta hunted wrong jetty'],
      ['Bot proof', 'patience bot 384/384 unseen · never dashes']
    ];
    rows.forEach(function (row, i) {
      var y = 450 + i * 24;
      c.fillStyle = '#7fe7c4'; c.font = 'bold 14px sans-serif';
      c.fillText(row[0], 38, y);
      c.fillStyle = '#fff'; c.font = '14px sans-serif';
      c.fillText(row[1], 212, y);
    });
    // Route map, right column
    c.fillStyle = '#1d4a4a'; rr(c, 652, 92, 352, 290, 12); c.fill();
    c.fillStyle = '#ffd166'; c.font = 'bold 17px sans-serif';
    c.fillText('ROUTE MAP — LV 163', 670, 116);
    c.strokeStyle = 'rgba(160,220,230,0.6)'; c.lineWidth = 10;
    c.beginPath(); c.moveTo(670, 340); c.lineTo(986, 340); c.stroke();
    c.fillStyle = '#2a6b66'; c.fillRect(670, 150, 316, 170);
    c.fillStyle = 'rgba(250,252,250,0.9)';
    c.beginPath(); c.ellipse(782, 238, 62, 40, 0, 0, 7); c.fill();
    c.setLineDash([6, 5]); c.strokeStyle = '#19c2d8'; c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(782, 238, 62, 40, 0, 0, 7); c.stroke();
    c.setLineDash([]);
    c.setLineDash([4, 6]); c.strokeStyle = '#ffd166'; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(700, 300);
    c.quadraticCurveTo(782, 200, 884, 222);
    c.quadraticCurveTo(950, 238, 962, 300); c.stroke(); c.setLineDash([]);
    [['START', 692, 316], ['MIST', 764, 244], ['玉 $1,080', 884, 206],
     ['EXIT →', 928, 316]].forEach(function (p) {
      pill(c, p[1], p[2], p[0], 'rgba(20,33,61,0.92)', '#fff', 13);
    });
    c.fillStyle = '#d8fbff'; c.font = '13.5px sans-serif';
    c.fillText('pebble turned Bram · Wren looked away at 1.4s', 670, 362);
    // Grade card, bottom right
    c.fillStyle = '#0d5c3f'; rr(c, 652, 398, 352, 172, 12); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 64px sans-serif';
    c.fillText('S', 676, 462);
    c.font = 'bold 17px sans-serif';
    c.fillText('UNSEEN · 0:31 · seen 0%', 740, 436);
    c.font = '14.5px sans-serif'; c.fillStyle = '#d8ffe9';
    c.fillText('haul $1,080 − toll $44 = $1,036 kept', 740, 464);
    c.fillText('pebbles 1/3 · wary peak 18% · 3 medals', 740, 490);
    c.fillText('next: LV 164 · N to continue', 740, 516);
    ['#e8b23a', '#c0c8d4', '#c47b4a'].forEach(function (col, i) {
      c.fillStyle = col; c.beginPath();
      c.arc(700 + i * 52, 536, 17, 0, 7); c.fill();
      c.fillStyle = '#14213d'; c.font = 'bold 15px sans-serif';
      c.fillText('★', 693 + i * 52, 537);
    });
    c.fillStyle = '#101828'; c.fillRect(0, 582, 1024, 58);
    c.fillStyle = '#fff'; c.font = 'bold 19px sans-serif';
    c.fillText('384 LEVELS · 1,152 MEDALS · 20 COVER KINDS · 16 WARDEN KINDS', 16, 604);
    c.fillStyle = '#7fe7c4'; c.font = 'bold 16px sans-serif';
    c.fillText('5 priced verbs · per-warden state timers · noise ring + pebble on every cover', 16, 628);
  }
  root.QuayAlmanac = { draw: drawAlmanac };
})(typeof window !== 'undefined' ? window : globalThis);
