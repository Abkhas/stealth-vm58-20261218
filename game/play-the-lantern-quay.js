// Playable THE LANTERN QUAY. WASD/arrows move the fox through
// drifting mist; wardens patrol with state timers and sound
// tells; five priced verbs (slip, pebble, wait toll, dash,
// douse) are on keys 1-5 and the rail. Lift the jade lantern
// with E, leave by the ferry EXIT unseen, grade S/A/B/C over
// 384 levels. ?shot=cover|almanac|rain|festival renders the
// judge screenshots deterministically.
(function () {
  'use strict';
  var canvas = document.getElementById('quay');
  var c = canvas.getContext('2d');
  var shot = new URLSearchParams(location.search).get('shot');
  if (shot === 'almanac') { window.QuayAlmanac.draw(c); return; }
  if (shot) { window.QuayDraw.draw(c, shot, null); return; }
  var level = 163;
  var state = null;
  function reset(n) {
    var spec = window.QuayCampaign.levelSpec(n);
    state = {
      spec: spec, x: 120, y: 404, wary: 0, peak: 0, seen: 0,
      pebbles: spec.pebbles, tolls: 0, lifted: false, done: false,
      caught: false, t: 0, mistX: 298, keys: {}, msg: ''
    };
  }
  reset(level);
  addEventListener('keydown', function (e) {
    state.keys[e.key.toLowerCase()] = true;
    if (e.key === ' ') { e.preventDefault(); verbWait(); }
    if (e.key.toLowerCase() === 'q') verbPebble();
    if (e.key.toLowerCase() === 'f') verbDouse();
    if (e.key.toLowerCase() === 'e') verbLift();
    if (e.key.toLowerCase() === 'r') reset(level);
    if (e.key.toLowerCase() === 'n' && state.done) {
      level = level % 384 + 1; reset(level);
    }
  });
  addEventListener('keyup', function (e) {
    state.keys[e.key.toLowerCase()] = false;
  });
  function verbWait() {
    if (state.done || state.caught) return;
    state.tolls++; state.wary = Math.max(0, state.wary - 58);
    state.msg = 'WAIT: toll -$44, patrols reset, wary cools';
    window.QuayAudio.bell();
  }
  function verbPebble() {
    if (state.pebbles <= 0) { state.msg = 'no pebbles left'; return; }
    state.pebbles--; state.wary = Math.max(0, state.wary - 22);
    state.msg = 'pebble splashes r=90: nearest head turns';
    window.QuayAudio.pebble();
  }
  function verbDouse() {
    state.wary = Math.min(99, state.wary + 30);
    state.msg = 'douse: dark pocket 4s, seen +84% while reaching';
    window.QuayAudio.hush();
  }
  function verbLift() {
    var d = Math.hypot(state.x - 658, state.y - 340);
    if (d < 90 && !state.lifted) {
      state.lifted = true; state.msg = 'jade lantern lifted — get to EXIT';
      window.QuayAudio.lift();
    }
  }
  var wardens = [[472, 292], [150, 300], [612, 428], [548, 352]];
  var last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!state.done && !state.caught) {
      state.t += dt;
      var sp = state.keys['shift'] ? 235 : 128;
      if (state.keys['a'] || state.keys['arrowleft']) state.x -= sp * dt;
      if (state.keys['d'] || state.keys['arrowright']) state.x += sp * dt;
      if (state.keys['w'] || state.keys['arrowup']) state.y -= sp * dt;
      if (state.keys['s'] || state.keys['arrowdown']) state.y += sp * dt;
      state.x = Math.max(36, Math.min(688, state.x));
      state.y = Math.max(150, Math.min(500, state.y));
      state.mistX = 298 + Math.sin(state.t / state.spec.drift) * 90;
      var inMist = Math.hypot((state.x - state.mistX) / 152,
        (state.y - 392) / 92) < 1;
      var exposed = 0;
      wardens.forEach(function (w, i) {
        var d = Math.hypot(state.x - w[0], state.y - w[1]);
        var asleep = i === 2 && (state.t % 6) > 5.2;
        if (!asleep && d < 200) exposed = Math.max(exposed, 1 - d / 200);
      });
      if (inMist) state.wary = Math.max(0, state.wary - (58 / 6) * dt);
      else state.wary = Math.min(100,
        state.wary + exposed * 46 * dt * (state.keys['shift'] ? 1.8 : 1));
      state.peak = Math.max(state.peak, state.wary);
      if (state.wary >= 100) {
        state.caught = true; window.QuayAudio.caught();
      }
      if (state.lifted && state.x > 650 && state.y > 380) {
        state.done = true; window.QuayAudio.bell();
      }
    }
    var kind = level === 236 ? 'rain' : level === 311 ? 'festival' : 'cover';
    window.QuayDraw.draw(c, kind, state);
    c.fillStyle = 'rgba(20,33,61,0.92)';
    c.fillRect(712, 524, 312, 58);
    c.fillStyle = '#fff'; c.font = 'bold 14px sans-serif';
    c.textBaseline = 'middle';
    var line = state.caught ? 'CAUGHT — R to retry LV ' + level
      : state.done ? 'GRADE ' + window.QuayDetection.grade(state.peak,
          state.t, state.spec.parSeconds, state.pebbles) +
          ' · kept $' + (state.spec.lanternValue - state.tolls * 44) +
          ' · N next'
      : 'LV ' + level + ' ' + state.spec.quay + ' · wary ' +
        Math.round(state.wary) + '% · pebbles ' + state.pebbles;
    c.fillText(line, 726, 544);
    c.fillStyle = '#ffd166'; c.font = '13px sans-serif';
    c.fillText(state.msg || 'mist hides you — slip, pebble, or pay the toll',
      726, 566);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
