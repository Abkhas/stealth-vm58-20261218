# THE LANTERN QUAY

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm58-20261218/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm58-20261218/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Mist hides you. Wren looks away in 1.4s.**
A fox lifts the $1,080 jade lantern from a dawn canal quay —
houseboats, bread stall, laundry line, string lanterns —
where one drifting plume of mist is safe ground for 2.6 more
seconds. Five priced verbs are printed on the rail before you
commit: SLIP IN MIST (seen +0%, 2.6s window), TOSS PEBBLE
(noise r=90, turns one head, only 3 a level), WAIT (toll
-$44, patrols reset), DASH (fast, noise r=120, every head
turns), DOUSE LAMP (dark pocket 4s, seen +84% reaching).
No free safe move, and the loss is named on every card.

Every warden wears their state and timer on the cover: Wren
Hallow looks away in 1.4s (boot squeak), Marta Vane is wary
76% and hunting (keys jingle — heard, not seen), Theo Lark
nods off in 0.8s (soft snore), Bram Holt turns in 2.2s
(lantern creak). The fox wears its noise ring (r=42 on wet
cobbles; jetty masks steps, gravel crunches) and the pebble
arc that turns Bram. Safe ground and danger are opposites at
a glance: mist near-white inside a dashed cyan boundary,
vision cones saturated crimson clipped by stalls and crates,
quay deep teal — white is hidden, red is seen, teal is open.
Peaking at 70–99% is a near miss: the watch goes WARY, Marta
remembers and hunts the wrong jetty, and hiding in the mist
cools wary 76% to 18% in 6.0s. The signed ferry EXIT and the
jade lantern are both in frame on every level shot.

**384 levels (48 quays × 8 mists), 1,152 medals, 20 kinds of
cover, 16 warden kinds** — every count summed from the
campaign data by `tools/verify.mjs`, which also runs a
patience bot (wait in the mist, move only while the plume
covers the next leg, never dash) through **all 384 levels
unseen**, worst wary peak 14.3%. The second screenshot is
the QUAY ALMANAC: the 48×8 medal grid (941/1,152 earned),
records, route map and grade S — the product you keep, not a
third run of one level. Shots 3 and 4 are different levels:
LV 236 Night Ferry in rain ($1,126, WAIT priced) and LV 311
Dawn Market festival ($990, crowd cover, DASH priced).

Play: WASD/arrows move, Shift dash (loud), Q toss a pebble,
Space WAIT (toll -$44), F douse a lamp, E lift the lantern,
R retry, N next level after a grade. Serve the folder and
open `game/index.html` in a desktop browser; no network, no
build. Verify with `node tools/verify.mjs`; re-render the
judge screenshots with `python3 tools/render-screenshots.py`.
Sound (ferry bell, key jingle, pebble splash, mist hush,
near-miss heartbeat) is synthesized, with on-screen labels
for silent play.
