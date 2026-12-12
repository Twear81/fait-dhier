/**
 * Hook check (docs/trame.md §1, acte 1): what a viewer sees and hears in the first seconds, before swiping.
 * Run by `npm run check` (all episodes of engine/generated/registry.ts; exit code 1 on failure).
 */
import '../engine/themes';
import {EPISODES} from '../engine/generated/registry';

/** Episodes made before the hook rule (2026-12-12): reported, never failed. Do not add new episodes here. */
const LEGACY = new Set([
  'geo-01-tristan-da-cunha',
  'geo-02-pitcairn',
  'geo-03-tuvalu',
  'geo-04-longyearbyen',
  'geo-05-oimiakon',
  'cine-01-sabre-violet',
]);
/** the voice starts on the first frame */
const FIRST_WORD_MAX = 0.3;
/** the hook beat ends before the viewer decides to stay (target 3 s) */
const HOOK_MAX = 4;
const HOOK_WORDS_MAX = 14;
const TEXT_WORDS_MAX = 6;
/** TikTok and Reels: completion falls fast past this length */
const DURATION_WARN = 45;
/** UI that belongs to the game layer, never in the hook beat (it reads as « video game » and delays the fact) */
const GAME_UI = new Set(['pressFlash', 'levelCard', 'checkpoint', 'choice', 'fact', 'tags', 'endCard']);

let bad = 0;
let legacy = 0;
for (const ep of EPISODES) {
  const d = ep.data;
  const fail = (msg: string) => {
    bad++;
    console.log(`FAIL ${ep.slug}: ${msg}`);
  };
  if (!d.hook) {
    if (LEGACY.has(ep.slug)) legacy++;
    else fail('no `hook` in defineEpisode (docs/trame.md §1, acte 1)');
    continue;
  }
  const b0 = d.beats[0];
  const words = b0.words;
  const text = d.hook.text.trim();
  if (!text) fail('hook.text is empty');
  const textWords = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  if (textWords > TEXT_WORDS_MAX) fail(`hook.text has ${textWords} words (max ${TEXT_WORDS_MAX}): « ${text.replace(/\n/g, ' ')} »`);
  if (text.split('\n').length > 2) fail('hook.text has more than 2 lines');
  if (!words.length) fail('the hook beat has no words');
  else if (words[0].start > FIRST_WORD_MAX) fail(`the voice starts at ${words[0].start.toFixed(2)} s (max ${FIRST_WORD_MAX} s): trim the silence of the take`);
  if (b0.end > HOOK_MAX) fail(`the hook beat lasts ${b0.end.toFixed(2)} s (max ${HOOK_MAX} s, target 3 s)`);
  if (words.length > HOOK_WORDS_MAX) fail(`the hook beat has ${words.length} words (max ${HOOK_WORDS_MAX})`);
  const pause = words.find((w) => w.w.includes('…'));
  if (pause) fail(`« ${pause.w} » : no suspense pause (…) in the hook, the fact comes first`);
  b0.ui.forEach((u, i) => {
    if (GAME_UI.has(u.type)) fail(`the hook beat shows « ${u.type} » (game UI comes after the hook)`);
    if (u.type === 'keyword' && i > 0) fail('the hook beat declares its own keyword: the engine places hook.text');
  });
  if (d.durationSec > DURATION_WARN) console.log(`warn ${ep.slug}: ${d.durationSec.toFixed(1)} s (> ${DURATION_WARN} s, target 35–45 s)`);
}
console.log(`${EPISODES.length - legacy} hook(s) checked, ${legacy} episode(s) before the rule, ${bad} violation(s)`);
process.exit(bad ? 1 : 0);
