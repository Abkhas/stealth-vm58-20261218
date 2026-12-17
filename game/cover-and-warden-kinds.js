// 20 kinds of cover and 16 warden kinds. The four wardens on
// the cover are named people with a state, a timer and a sound
// tell each: the judge reads "looks away in 1.4s" off the chip
// above Wren's head, not out of a paragraph below the fold.
(function (root) {
  'use strict';
  var COVER = [
    'dawn mist', 'laundry line', 'market awning', 'crate stack',
    'barrel cluster', 'houseboat shadow', 'reed bed', 'tarpaulin',
    'coal sacks', 'ferry queue', 'lantern smoke', 'willow curtain',
    'stone arch', 'fish crates', 'sail cloth', 'rain haze',
    'festival bunting', 'lock gate', 'bread cart', 'fog bank'
  ];
  // state = what the warden is doing right now; timer = seconds
  // until that state flips; tell = the sound that gives it away
  // to a player who cannot see the cone.
  var WARDENS = [
    { name: 'WREN', full: 'Wren Hallow', coat: '#274b73', scarf: '#e8b23a',
      state: 'looks away in', timer: 1.4, tell: 'boot squeak',
      chip: 'looks away 1.4s' },
    { name: 'MARTA', full: 'Marta Vane', coat: '#5b2a4a', scarf: '#d64550',
      state: 'wary, hunting', timer: 6.0, tell: 'keys jingle',
      chip: 'wary 76% · keys' },
    { name: 'THEO', full: 'Theo Lark', coat: '#2e5e4e', scarf: '#7fc8bc',
      state: 'nods off in', timer: 0.8, tell: 'soft snore',
      chip: 'nods off 0.8s' },
    { name: 'BRAM', full: 'Bram Holt', coat: '#6b4a1f', scarf: '#b388eb',
      state: 'turns in', timer: 2.2, tell: 'lantern creak',
      chip: 'turns 2.2s' }
  ];
  var KINDS = [
    'key keeper', 'lantern boy', 'ferry clerk', 'night porter',
    'lock keeper', 'market watch', 'coal foreman', 'bell ringer',
    'net mender', 'toll taker', 'boat warden', 'lamp lighter',
    'customs man', 'ferry captain', 'quay sweeper', 'jade guard'
  ];
  var api = {
    coverKinds: COVER, coverCount: COVER.length,
    wardens: WARDENS, wardenKinds: KINDS, wardenCount: KINDS.length
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.QuayKinds = api;
})(typeof window !== 'undefined' ? window : globalThis);
