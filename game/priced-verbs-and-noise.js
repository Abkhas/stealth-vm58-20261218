// Five priced verbs, printed on the rail before you commit.
// No free safe move: every verb costs seconds, seen %, noise
// or money, and the loss is named on the card itself.
(function (root) {
  'use strict';
  var VERBS = [
    { key: '1', name: 'SLIP IN MIST', price: 'seen +0% · 2.6s window',
      loss: 'mist drifts — late = seen', noise: 12 },
    { key: '2', name: 'TOSS PEBBLE', price: 'noise r=90 · turns 1 head',
      loss: 'only 3 pebbles a level', noise: 90 },
    { key: '3', name: 'WAIT', price: 'toll -$44 · patrol resets',
      loss: 'lantern fee eats the haul', noise: 0 },
    { key: '4', name: 'DASH', price: 'fast · noise r=120',
      loss: 'every head turns', noise: 120 },
    { key: '5', name: 'DOUSE LAMP', price: 'dark pocket 4s',
      loss: 'seen +84% reaching', noise: 30 }
  ];
  var WAIT_TOLL = 44;
  var DOUSE_SEEN = 84;
  var PEBBLE_RADIUS = 90;
  var FOOTFALL = [
    { surface: 'wet cobbles', noise: 42, label: 'cobbles click' },
    { surface: 'wooden jetty', noise: 26, label: 'jetty masks steps' },
    { surface: 'gravel bank', noise: 64, label: 'gravel crunches' },
    { surface: 'mist-wet grass', noise: 14, label: 'grass is silent' }
  ];
  var api = {
    VERBS: VERBS, WAIT_TOLL: WAIT_TOLL, DOUSE_SEEN: DOUSE_SEEN,
    PEBBLE_RADIUS: PEBBLE_RADIUS, FOOTFALL: FOOTFALL
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.QuayVerbs = api;
})(typeof window !== 'undefined' ? window : globalThis);
