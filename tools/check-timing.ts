/**
 * Timing check: every in-beat animation must end at least MARGIN_END before its beat ends.
 * Run by `npm run check` (all episodes of engine/generated/registry.ts; exit code 1 on failure)
 */
import '../engine/themes';
import {EPISODES} from '../engine/generated/registry';
import {limit, MARGIN_END, spansOf} from '../engine/core/timing';

let bad = 0;
let n = 0;
const beats = EPISODES.flatMap((ep) => ep.data.beats.map((b) => ({...b, id: `${ep.slug}/${b.id}`})));
for (const b of beats) {
  const tagCount = b.actors?.filter((a) => a.tag).length ?? 0;
  for (const s of spansOf(b, tagCount)) {
    n++;
    if (process.env.VERBOSE) console.log(`beat ${s.beat} [${b.start.toFixed(2)}-${b.end.toFixed(2)}] ${s.what}: ${s.start.toFixed(2)} -> ${s.end.toFixed(2)}`);
    const slack = limit(b) - s.end;
    if (slack < -1e-3) {
      bad++;
      console.log(`FAIL beat ${s.beat} ${s.what}: ends ${s.end.toFixed(2)} s > beat end ${b.end.toFixed(2)} - ${MARGIN_END} (over by ${(-slack).toFixed(2)} s)`);
    } else if (s.start < b.start - 0.25 - 1e-3 && s.what !== 'keyword') {
      console.log(`warn beat ${s.beat} ${s.what}: starts ${(b.start - s.start).toFixed(2)} s before its beat`);
    }
    if (s.what === 'tags' && s.end > b.start + 0.6 * (b.end - b.start)) {
      bad++;
      console.log(`FAIL beat ${s.beat} tags complete at ${((s.end - b.start) / (b.end - b.start) * 100).toFixed(0)} % of the beat (> 60 %)`);
    }
  }
}
console.log(`${n} animations checked, ${bad} violation(s)`);
process.exit(bad ? 1 : 0);
