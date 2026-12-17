// Synthesized quay audio with on-screen labels for silent
// play: ferry bell, key jingle, mist hush, pebble splash and
// the near-miss heartbeat rising with wary.
(function (root) {
  'use strict';
  var ctx = null;
  function ensure() {
    if (!ctx && typeof AudioContext !== 'undefined') ctx = new AudioContext();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, gain, slideTo) {
    var ac = ensure(); if (!ac) return;
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
    g.gain.setValueAtTime(gain || 0.06, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + dur);
  }
  var api = {
    bell: function () { tone(880, 0.7, 'sine', 0.05); tone(1320, 0.5, 'sine', 0.03); },
    keys: function () { tone(2400, 0.08, 'square', 0.015); tone(3100, 0.07, 'square', 0.012); },
    pebble: function () { tone(700, 0.18, 'sine', 0.05, 240); },
    hush: function () { tone(320, 0.5, 'triangle', 0.03, 180); },
    lift: function () { tone(660, 0.25, 'triangle', 0.06); tone(990, 0.35, 'triangle', 0.05); },
    caught: function () { tone(196, 0.6, 'sawtooth', 0.05, 98); }
  };
  root.QuayAudio = api;
})(typeof window !== 'undefined' ? window : globalThis);
