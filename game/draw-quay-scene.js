// Drawing THE LANTERN QUAY. One large inhabited scene left,
// priced-verb rail right, near-miss strip and counts footer
// below. Safe ground and danger are opposites at a glance:
// mist near-white inside a dashed cyan boundary, vision cones
// saturated crimson, quay deep teal. White = hidden,
// red = seen, teal = open ground. Every warden wears a chip
// with their state timer; the fox wears its noise ring.
(function (root) {
  'use strict';
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function pill(c, x, y, text, bg, fg, size) {
    c.font = 'bold ' + (size || 14) + 'px sans-serif';
    var w = c.measureText(text).width + 18;
    c.fillStyle = bg; rr(c, x, y, w, (size || 14) + 12, 8); c.fill();
    c.fillStyle = fg; c.textBaseline = 'middle';
    c.fillText(text, x + 9, y + ((size || 14) + 12) / 2 + 1);
    return w;
  }
  function cone(c, x, y, ang, len, spread) {
    c.beginPath(); c.moveTo(x, y);
    c.arc(x, y, len, ang - spread, ang + spread); c.closePath();
    c.fillStyle = 'rgba(214,40,57,0.60)'; c.fill();
    c.strokeStyle = 'rgba(120,10,25,0.85)'; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(x, y);
    c.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    c.strokeStyle = 'rgba(255,220,220,0.7)'; c.lineWidth = 1.5; c.stroke();
  }
  function warden(c, x, y, w, flip) {
    // Tall silhouette: coat, peaked cap, scarf, lantern glow.
    c.fillStyle = 'rgba(255,190,80,0.35)';
    c.beginPath(); c.arc(x + (flip ? -20 : 20), y + 16, 22, 0, 7); c.fill();
    c.fillStyle = w.coat;
    c.beginPath(); c.moveTo(x - 13, y + 44); c.lineTo(x - 9, y - 6);
    c.lineTo(x + 9, y - 6); c.lineTo(x + 13, y + 44); c.closePath(); c.fill();
    c.fillStyle = '#f2c79b'; c.beginPath(); c.arc(x, y - 16, 10, 0, 7); c.fill();
    c.fillStyle = '#14213d';
    c.fillRect(x - 11, y - 28, 22, 7);
    c.fillRect(x + (flip ? -18 : 4), y - 22, 14, 4);
    c.fillStyle = w.scarf; c.fillRect(x - 9, y - 7, 18, 7);
    c.fillRect(x + (flip ? -14 : 8), y, 6, 16);
    c.fillStyle = '#ffd166';
    c.fillRect(x + (flip ? -26 : 16), y + 10, 9, 12);
    c.strokeStyle = '#7a4a12'; c.lineWidth = 1.5;
    c.strokeRect(x + (flip ? -26 : 16), y + 10, 9, 12);
    c.fillStyle = '#101828';
    c.fillRect(x - 11, y + 44, 8, 14); c.fillRect(x + 3, y + 44, 8, 14);
  }
  function fox(c, x, y) {
    c.strokeStyle = '#ffd166'; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y + 6, 30, 0, 7); c.stroke();
    c.fillStyle = '#e07a2f';
    c.beginPath(); c.ellipse(x, y + 12, 24, 13, 0, 0, 7); c.fill();
    c.beginPath(); c.arc(x + 22, y, 12, 0, 7); c.fill();
    c.beginPath(); c.moveTo(x + 14, y - 8); c.lineTo(x + 18, y - 22);
    c.lineTo(x + 24, y - 9); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 24, y - 9); c.lineTo(x + 30, y - 21);
    c.lineTo(x + 33, y - 6); c.closePath(); c.fill();
    c.fillStyle = '#fff4e0';
    c.beginPath(); c.ellipse(x + 30, y + 5, 8, 6, 0, 0, 7); c.fill();
    c.fillStyle = '#101828'; c.beginPath(); c.arc(x + 26, y - 2, 2.4, 0, 7); c.fill();
    // Ringed tail, unmistakable at shrink size.
    c.strokeStyle = '#e07a2f'; c.lineWidth = 11; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 22, y + 14);
    c.quadraticCurveTo(x - 46, y + 2, x - 42, y - 18); c.stroke();
    c.strokeStyle = '#fff4e0'; c.lineWidth = 11;
    c.beginPath(); c.moveTo(x - 43, y - 10);
    c.quadraticCurveTo(x - 43, y - 16, x - 42, y - 18); c.stroke();
    c.fillStyle = '#8a4a16';
    c.fillRect(x - 14, y + 20, 6, 12); c.fillRect(x + 10, y + 20, 6, 12);
  }
  function stall(c, x, y, w, awn, label) {
    c.fillStyle = '#5a3d22'; c.fillRect(x, y + 26, w, 52);
    c.fillStyle = '#7a5636'; c.fillRect(x + 4, y + 32, w - 8, 20);
    for (var i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? '#f6ead2' : awn;
      c.beginPath();
      c.moveTo(x - 6 + i * (w + 12) / 6, y + 28);
      c.lineTo(x + 6 + i * (w + 12) / 6, y);
      c.lineTo(x + 18 + i * (w + 12) / 6, y);
      c.lineTo(x + 6 + i * (w + 12) / 6, y + 28);
      c.closePath(); c.fill();
    }
    c.fillStyle = '#ffd166';
    for (var j = 0; j < 5; j++) {
      c.beginPath(); c.arc(x + 14 + j * (w - 24) / 4, y + 42, 6, 0, 7); c.fill();
    }
    c.fillStyle = '#fff'; c.font = 'bold 12px sans-serif';
    c.textBaseline = 'middle'; c.fillText(label, x + 8, y + 66);
  }
  function boat(c, x, y, w, hull, cabin) {
    c.fillStyle = hull;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y);
    c.lineTo(x + w - 22, y + 26); c.lineTo(x + 22, y + 26);
    c.closePath(); c.fill();
    c.fillStyle = cabin; c.fillRect(x + w * 0.28, y - 34, w * 0.44, 34);
    c.fillStyle = '#ffd166';
    for (var i = 0; i < 3; i++) c.fillRect(x + w * 0.33 + i * w * 0.14, y - 26, 14, 16);
    c.fillStyle = '#3a2a18'; c.fillRect(x + w * 0.48, y - 58, 5, 26);
    c.fillStyle = '#e8b23a';
    c.beginPath(); c.arc(x + w * 0.48 + 2, y - 62, 6, 0, 7); c.fill();
  }
  function crates(c, x, y) {
    var cols = ['#8a6238', '#75522e', '#97703f'];
    [[0, 0], [34, 0], [17, -30], [68, 0]].forEach(function (p, i) {
      c.fillStyle = cols[i % 3]; c.fillRect(x + p[0], y + p[1], 32, 30);
      c.strokeStyle = '#4a3418'; c.lineWidth = 2;
      c.strokeRect(x + p[0], y + p[1], 32, 30);
      c.beginPath(); c.moveTo(x + p[0], y + p[1]);
      c.lineTo(x + p[0] + 32, y + p[1] + 30); c.stroke();
    });
    c.fillStyle = '#6b4a6e';
    c.beginPath(); c.ellipse(x + 118, y + 15, 15, 17, 0, 0, 7); c.fill();
    c.strokeStyle = '#3d2740'; c.stroke();
  }
  var VARIANTS = {
    cover: { level: 163, headline: 'Mist hides you. Wren looks away in 1.4s.',
      sky: ['#f7c98b', '#7fb3b0'], ground: '#1d4a4a', quay: '#2a6b66',
      water: '#14424f', wary: 76, verb: 0, clock: '0:31 / par 0:47',
      obj: '1 LIFT THE LANTERN   2 OUT UNSEEN' },
    rain: { level: 236, headline: 'Rain masks steps. Bram turns in 2.2s.',
      sky: ['#3d5a73', '#274b5e'], ground: '#173c3c', quay: '#20524e',
      water: '#0e2f3d', wary: 41, verb: 2, clock: '0:38 / par 0:48',
      obj: '1 LIFT THE LANTERN   2 OUT UNSEEN' },
    festival: { level: 311, headline: 'Bunting hides you. Theo nods off in 0.8s.',
      sky: ['#f9d976', '#8fc1b5'], ground: '#245c50', quay: '#2f7a68',
      water: '#175263', wary: 18, verb: 3, clock: '0:22 / par 0:44',
      obj: '1 LIFT THE LANTERN   2 OUT UNSEEN' }
  };
  function draw(c, kind, state) {
    var v = VARIANTS[kind] || VARIANTS.cover;
    var spec = root.QuayCampaign.levelSpec(v.level);
    var W = root.QuayKinds.wardens;
    var bot = root.QuayDetection.verifyAll(root.QuayCampaign);
    // Header
    c.fillStyle = '#14213d'; c.fillRect(0, 0, 1024, 64);
    c.fillStyle = '#fff'; c.font = 'bold 27px sans-serif';
    c.textBaseline = 'middle'; c.fillText('THE LANTERN QUAY', 16, 24);
    c.fillStyle = '#ffd166'; c.font = 'bold 17px sans-serif';
    c.fillText(v.headline, 16, 50);
    pill(c, 560, 8, 'LV ' + v.level + '/384 · ' + spec.quay, '#274b73', '#fff', 14);
    pill(c, 560, 36, v.obj, '#1d4a4a', '#bff0d8', 13);
    pill(c, 842, 8, 'WARY ' + v.wary + '%', '#7a1626', '#ffd9de', 15);
    pill(c, 842, 36, v.clock, '#274b73', '#fff', 14);
    // Scene sky + rooftops
    var g = c.createLinearGradient(0, 64, 0, 340);
    g.addColorStop(0, v.sky[0]); g.addColorStop(1, v.sky[1]);
    c.fillStyle = g; c.fillRect(0, 64, 712, 460);
    c.fillStyle = 'rgba(20,33,61,0.55)';
    [0, 90, 190, 300, 420, 540, 630].forEach(function (x, i) {
      var h = 52 + (i * 37) % 46;
      c.fillRect(x, 196 - h, 96, h);
      c.beginPath(); c.moveTo(x - 4, 196 - h); c.lineTo(x + 48, 168 - h);
      c.lineTo(x + 100, 196 - h); c.closePath(); c.fill();
      c.fillStyle = '#ffd166';
      for (var j = 0; j < 4; j++) c.fillRect(x + 12 + j * 22, 182 - h + (j % 2) * 18, 9, 12);
      c.fillStyle = 'rgba(20,33,61,0.55)';
    });
    // String lanterns across the quay
    c.strokeStyle = 'rgba(20,33,61,0.7)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, 108);
    c.quadraticCurveTo(356, 168, 712, 104); c.stroke();
    for (var i = 0; i <= 14; i++) {
      var t = i / 14, lx = t * 712;
      var ly = (1 - t) * (1 - t) * 108 + 2 * (1 - t) * t * 168 + t * t * 104;
      c.fillStyle = ['#e64550', '#ffd166', '#7fc8bc', '#f49ac1'][i % 4];
      c.beginPath(); c.ellipse(lx, ly + 11, 8, 11, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,220,150,0.35)';
      c.beginPath(); c.arc(lx, ly + 11, 17, 0, 7); c.fill();
    }
    if (kind === 'festival') { // bunting second row
      c.strokeStyle = 'rgba(20,33,61,0.6)';
      c.beginPath(); c.moveTo(0, 150);
      c.quadraticCurveTo(356, 214, 712, 146); c.stroke();
      for (var b = 0; b < 18; b++) {
        var bt = b / 18, bx = bt * 712;
        var by = (1 - bt) * (1 - bt) * 150 + 2 * (1 - bt) * bt * 214 + bt * bt * 146;
        c.fillStyle = ['#e64550', '#ffd166', '#2a9d8f', '#f49ac1'][b % 4];
        c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + 20, by + 2);
        c.lineTo(bx + 10, by + 24); c.closePath(); c.fill();
      }
    }
    // Ground: quay cobbles, jetty, canal water
    c.fillStyle = v.quay; c.fillRect(0, 330, 712, 118);
    c.fillStyle = 'rgba(255,255,255,0.10)';
    for (var r2 = 0; r2 < 4; r2++)
      for (var cx = 0; cx < 18; cx++)
        c.fillRect(8 + cx * 40 + (r2 % 2) * 18, 340 + r2 * 26, 30, 16);
    c.fillStyle = '#7a5636'; c.fillRect(0, 448, 712, 18);
    c.strokeStyle = '#4a3418';
    for (var p2 = 0; p2 < 24; p2++) {
      c.beginPath(); c.moveTo(p2 * 30, 448); c.lineTo(p2 * 30, 466); c.stroke();
    }
    c.fillStyle = v.water; c.fillRect(0, 466, 712, 58);
    c.strokeStyle = 'rgba(160,220,230,0.5)'; c.lineWidth = 2;
    for (var wv = 0; wv < 12; wv++) {
      c.beginPath();
      c.arc(30 + wv * 60, 486 + (wv % 3) * 12, 16, 0.15, 2.6); c.stroke();
    }
    // Vision cones first: stalls and crates clip them visually.
    cone(c, 150, 300, 0.35, 210, 0.42);          // Marta, right
    cone(c, 472, 292, Math.PI - 0.18, 196, 0.42); // Wren, left
    cone(c, 548, 352, Math.PI + 0.5, 168, 0.4);   // Bram, up-left
    cone(c, 612, 428, Math.PI - 0.35, 158, 0.4);  // Theo, left
    // Lived-in props: stalls, laundry, crates, boats
    stall(c, 24, 252, 138, '#c0392b', 'BREAD · hot rolls');
    stall(c, 486, 238, 132, '#2471a3', 'ROPE + NETS');
    c.strokeStyle = '#f6ead2'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(196, 210); c.lineTo(430, 196); c.stroke();
    ['#f6ead2', '#7fc8bc', '#f49ac1', '#ffd166', '#a8c8ec'].forEach(function (col, i) {
      c.fillStyle = col; c.fillRect(212 + i * 44, 204 - i * 2, 32, 42);
    });
    pill(c, 238, 172, 'laundry = cover', 'rgba(20,33,61,0.85)', '#fff', 12);
    crates(c, 178, 392); crates(c, 428, 404);
    boat(c, 18, 486, 210, '#7a2e35', '#f6ead2');
    boat(c, 492, 492, 196, '#20524e', '#f2d8a8');
    if (kind === 'rain') {
      // Iron bridge arch over the night ferry, puddle rings below.
      c.strokeStyle = '#101828'; c.lineWidth = 13;
      c.beginPath(); c.arc(560, 300, 150, Math.PI, 2 * Math.PI); c.stroke();
      c.lineWidth = 5;
      for (var br = 0; br < 7; br++) {
        var ba = Math.PI + br * Math.PI / 6;
        c.beginPath();
        c.moveTo(560 + Math.cos(ba) * 150, 300 + Math.sin(ba) * 150);
        c.lineTo(560 + Math.cos(ba) * 150, 300); c.stroke();
      }
      c.strokeStyle = 'rgba(190,225,240,0.75)'; c.lineWidth = 2;
      [[120, 452], [300, 458], [470, 450], [610, 456]].forEach(function (p) {
        c.beginPath(); c.ellipse(p[0], p[1], 26, 7, 0, 0, 7); c.stroke();
        c.beginPath(); c.ellipse(p[0], p[1], 13, 4, 0, 0, 7); c.stroke();
      });
      c.strokeStyle = 'rgba(200,230,245,0.55)'; c.lineWidth = 1.5;
      for (var rn = 0; rn < 90; rn++) {
        var rx = (rn * 83) % 712, ry = 70 + (rn * 57) % 430;
        c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 15); c.stroke();
      }
      pill(c, 470, 150, 'rain masks steps · noise halved',
        'rgba(20,33,61,0.88)', '#cfeaf5', 13);
    }
    if (kind === 'festival') {
      c.fillStyle = 'rgba(20,33,61,0.75)';
      [60, 96, 140, 186, 330, 372, 414, 640].forEach(function (x, i) {
        c.beginPath(); c.arc(x, 402 + (i % 2) * 16, 9, 0, 7); c.fill();
        c.fillRect(x - 8, 410 + (i % 2) * 16, 16, 30);
      });
      pill(c, 250, 150, 'festival crowd = moving cover',
        'rgba(20,33,61,0.88)', '#ffe9b8', 13);
    }
    // Mist plume: near-white, dashed cyan boundary
    c.fillStyle = 'rgba(250,252,250,0.88)';
    c.beginPath(); c.ellipse(298, 392, 134, 82, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(244, 364, 86, 54, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(360, 366, 82, 50, 0, 0, 7); c.fill();
    c.setLineDash([9, 7]); c.strokeStyle = '#19c2d8'; c.lineWidth = 3.5;
    c.beginPath(); c.ellipse(298, 392, 134, 82, 0, 0, 7); c.stroke();
    c.setLineDash([]);
    // Pebble arc + splash, before characters
    c.setLineDash([3, 7]); c.strokeStyle = '#ffd166'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(322, 392);
    c.quadraticCurveTo(430, 300, 522, 366); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#ffd166'; c.lineWidth = 2.5;
    [10, 19, 28].forEach(function (rad) {
      c.beginPath(); c.ellipse(522, 372, rad, rad * 0.36, 0, 0, 7); c.stroke();
    });
    pill(c, 282, 288, 'pebble → turns Bram', 'rgba(90,58,10,0.92)', '#ffe9b8', 13);
    // Fox + noise ring
    var fx = state ? state.x : kind === 'rain' ? 244 : kind === 'festival' ? 356 : 298;
    var fy = state ? state.y : kind === 'rain' ? 416 : 404;
    c.setLineDash([6, 6]); c.strokeStyle = '#f59e0b'; c.lineWidth = 3;
    c.beginPath(); c.arc(fx, fy + 6, 46, 0, 7); c.stroke(); c.setLineDash([]);
    c.save(); c.translate(fx, fy); c.scale(1.3, 1.3); fox(c, 0, 0); c.restore();
    pill(c, fx - 62, fy + 44, 'YOU · noise r=42', 'rgba(90,58,10,0.92)', '#fff', 13);
    pill(c, 196, 478, 'MIST — HIDDEN HERE · drifts 2.6s',
      'rgba(10,90,105,0.94)', '#d8fbff', 14);
    // Jade lantern on plinth + EXIT ferry gate, both in frame
    c.fillStyle = '#3a2a18'; c.fillRect(636, 330, 44, 66);
    c.fillStyle = 'rgba(80,255,190,0.4)';
    c.beginPath(); c.arc(658, 306, 40, 0, 7); c.fill();
    c.fillStyle = '#1fae7a'; rr(c, 640, 282, 36, 48, 9); c.fill();
    c.fillStyle = '#bff5dc'; rr(c, 647, 290, 22, 32, 6); c.fill();
    c.fillStyle = '#0d5c3f'; c.font = 'bold 17px sans-serif';
    c.fillText('玉', 650, 308);
    pill(c, 596, 246, 'STEAL $' + spec.lanternValue.toLocaleString('en-US'),
      '#0d5c3f', '#d8ffe9', 15);
    c.fillStyle = '#14532d'; c.fillRect(652, 404, 52, 92);
    c.fillStyle = '#22c55e'; rr(c, 650, 378, 56, 30, 6); c.fill();
    c.fillStyle = '#06280f'; c.font = 'bold 17px sans-serif';
    c.fillText('EXIT', 659, 394);
    c.fillStyle = '#d8ffe9'; c.font = 'bold 12px sans-serif';
    c.fillText('ferry →', 658, 424);
    // Wardens + state-timer chips (the INKPAW lesson, on cover)
    var pos = [[455, 300], [150, 300], [600, 420], [532, 332]];
    var order = [0, 1, 2, 3];
    order.forEach(function (idx, i) {
      warden(c, pos[i][0], pos[i][1], W[idx], idx === 0 || idx === 3);
    });
    pill(c, 398, 232, 'WREN · looks away 1.4s', '#14213d', '#ffd166', 14);
    pill(c, 66, 238, 'MARTA · wary 76% · keys jingle', '#5b1230', '#ffd9de', 13);
    pill(c, 486, 452, 'THEO · nods off 0.8s', '#14213d', '#bff0d8', 13);
    pill(c, 416, 384, 'BRAM · turns 2.2s', '#14213d', '#e3d0ff', 13);
    pill(c, 14, 76, 'NEAR MISS wary 76%→18% in 6.0s in mist',
      'rgba(122,22,38,0.94)', '#fff', 14);
    // Right rail: five priced verbs
    c.fillStyle = '#1b2a4a'; c.fillRect(712, 64, 312, 460);
    c.fillStyle = '#ffd166'; c.font = 'bold 16px sans-serif';
    c.fillText('NEXT MOVE — priced first', 726, 84);
    root.QuayVerbs.VERBS.forEach(function (verb, i) {
      var y = 96 + i * 59;
      c.fillStyle = i === v.verb ? '#ffd166' : '#f6ead2';
      rr(c, 726, y, 284, 53, 9); c.fill();
      c.fillStyle = '#14213d'; c.font = 'bold 16px sans-serif';
      c.fillText(verb.key + '  ' + verb.name, 738, y + 16);
      c.font = 'bold 14px sans-serif'; c.fillStyle = '#7a1626';
      c.fillText(verb.price, 738, y + 35);
      c.font = '12.5px sans-serif'; c.fillStyle = '#44506b';
      c.textAlign = 'right'; c.fillText(verb.loss, 998, y + 16); c.textAlign = 'left';
    });
    c.fillStyle = '#ffd166'; c.font = 'bold 15px sans-serif';
    c.fillText('WARDENS — state + sound tell', 726, 402);
    W.forEach(function (w, i) {
      var y = 426 + i * 25;
      c.fillStyle = w.scarf; c.beginPath(); c.arc(736, y, 7, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.font = 'bold 13.5px sans-serif';
      c.fillText(w.name + ' ' + w.state + ' ' + w.timer.toFixed(1) + 's',
        750, y);
      c.fillStyle = '#a8c8ec'; c.font = '12.5px sans-serif';
      c.fillText('♪ ' + w.tell, 928, y);
    });
    // Bottom: near-miss recovery + controls + counts footer
    c.fillStyle = '#f6ead2'; c.fillRect(0, 524, 1024, 58);
    c.fillStyle = '#7a1626'; c.font = 'bold 16px sans-serif';
    c.fillText('NEAR MISS: wary 76% → 18% in 6.0s hiding in mist · ' +
      'Marta hunts the wrong jetty', 16, 544);
    c.fillStyle = '#e5d9bd'; rr(c, 16, 556, 430, 14, 7); c.fill();
    c.fillStyle = '#d62839'; rr(c, 16, 556, 430 * 0.18, 14, 7); c.fill();
    c.fillStyle = '#14213d'; c.font = 'bold 13.5px sans-serif';
    c.fillText('WASD move · Shift dash · Q pebble · Space wait -$44 · ' +
      'F douse · E lift · R retry', 470, 563);
    c.fillStyle = '#101828'; c.fillRect(0, 582, 1024, 58);
    c.fillStyle = '#fff'; c.font = 'bold 19px sans-serif';
    c.fillText('48 QUAYS × 8 MISTS = 384 LEVELS · 20 COVER KINDS · ' +
      '1,152 MEDALS', 16, 604);
    c.fillStyle = '#7fe7c4'; c.font = 'bold 16px sans-serif';
    c.fillText('BOT ' + bot.unseen + '/384 UNSEEN · worst peak ' +
      bot.worstPeak.toFixed(1) + '% · 16 warden kinds · 5 priced verbs',
      16, 628);
  }
  root.QuayDraw = { draw: draw, pill: pill, rr: rr };
})(typeof window !== 'undefined' ? window : globalThis);
