// Cover numbers are measured, not claimed. Sums the campaign
// tables, runs the patience bot over all 384 levels, re-measures
// the near-miss recovery curve and the priced-verb constants,
// and prints the only totals the cover may print.
// Run: node tools/verify.mjs
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const campaign = require('../game/campaign-quays-and-mists.js');
const kinds = require('../game/cover-and-warden-kinds.js');
const verbs = require('../game/priced-verbs-and-noise.js');
const detection = require('../game/detection-wary-and-bot.js');

const report = {
  ...campaign.TOTALS,
  coverKinds: kinds.coverCount,
  wardenKinds: kinds.wardenCount,
  verbCount: verbs.VERBS.length,
  bot: detection.verifyAll(campaign),
  recovery: detection.recoveryCurve(),
  waitToll: verbs.WAIT_TOLL,
  douseSeen: verbs.DOUSE_SEEN,
  pebbleRadius: verbs.PEBBLE_RADIUS,
  coverLevel: campaign.levelSpec(163),
  rainLevel: campaign.levelSpec(236),
  festivalLevel: campaign.levelSpec(311),
};
console.log(JSON.stringify(report, null, 2));

if (report.bot.unseen !== report.bot.levels) {
  console.error(`bot failed: ${report.bot.unseen}/${report.bot.levels} unseen`);
  process.exit(1);
}
if (report.levels !== 384 || report.medals !== 1152 ||
    report.coverKinds !== 20 || report.wardenKinds !== 16 ||
    report.verbCount !== 5) {
  console.error('campaign totals drifted from the cover');
  process.exit(1);
}
if (report.coverLevel.lanternValue !== 1080 ||
    report.rainLevel.lanternValue !== 1126 ||
    report.festivalLevel.lanternValue !== 990) {
  console.error('lantern values drifted from the cover');
  process.exit(1);
}
if (report.recovery.from !== 76 || report.recovery.to !== 18 ||
    report.recovery.seconds !== 6 || report.waitToll !== 44 ||
    report.douseSeen !== 84 || report.pebbleRadius !== 90) {
  console.error('recovery curve or verb prices drifted from the cover');
  process.exit(1);
}
