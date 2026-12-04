import type {Beat, CaptionChunk, Word} from './types';

/** Max characters of one caption chunk (2 balanced lines of ~28 characters, bible §8). */
export const CHUNK_MAX = 52;
/** A comma ends the chunk once the clause before it is at least this long. */
const COMMA_MIN = 22;
/** Words a chunk must not end on: articles, prepositions, conjunctions, relatives, subject pronouns. */
const WEAK = new Set(
  ('le la les l un une des du de d au aux à en dans sur sous par pour avec sans chez vers entre ' +
    'et ou mais donc ni car que qu qui dont où quand si comme ce cet cette ces son sa ses leur leurs mon ma mes ton ta tes ' +
    'notre nos votre vos je j tu il elle on nous vous ils elles ne n se s y plus très').split(' '),
);

const text = (ws: Word[]) => ws.map((w) => w.w).join(' ');
const bare = (w: Pick<Word, 'w'>) => w.w.toLowerCase().replace(/[.,:;?!…«»"\u00a0]/g, '');
/** weak word, or an elided one left alone (« l' », « qu' ») */
export const isWeak = (w: Pick<Word, 'w'>) => WEAK.has(bare(w)) || /['’]$/.test(w.w);

/**
 * Split one clause (no sentence punctuation inside) that is longer than CHUNK_MAX into the fewest chunks,
 * as balanced as possible, never ending a chunk on a weak word when it can be avoided, preferring commas and breaks before a function word.
 */
const splitClause = (ws: Word[]): Word[][] => {
  if (text(ws).length <= CHUNK_MAX) return [ws];
  const n = ws.length;
  // best[i] = cost of splitting ws[0..i): [chunks, penalty]
  const best: {k: number; p: number; prev: number}[] = Array.from({length: n + 1}, () => ({k: Infinity, p: Infinity, prev: -1}));
  best[0] = {k: 0, p: 0, prev: -1};
  const total = text(ws).length;
  const minK = Math.ceil(total / CHUNK_MAX);
  const ideal = total / minK;
  for (let j = 1; j <= n; j++) {
    for (let i = j - 1; i >= 0; i--) {
      const len = text(ws.slice(i, j)).length;
      if (len > CHUNK_MAX && j - i > 1) break;
      if (best[i].k === Infinity) continue;
      const last = ws[j - 1];
      let p = ((len - ideal) / 10) ** 2;
      if (j < n && isWeak(last)) p += 50;
      if (j < n && /[,;]$/.test(last.w)) p -= 5;
      if (j < n && isWeak(ws[j])) p -= 2; // the next chunk opens on a function word: a phrase boundary
      const k = best[i].k + 1;
      const cand = best[i].p + p;
      if (k < best[j].k || (k === best[j].k && cand < best[j].p)) best[j] = {k, p: cand, prev: i};
    }
  }
  const out: Word[][] = [];
  for (let j = n; j > 0; j = best[j].prev) out.unshift(ws.slice(best[j].prev, j));
  return out;
};

/**
 * Karaoke captions: a chunk always ends on sentence punctuation (. ? ! … :), on a comma once the clause is long
 * enough, and a clause longer than CHUNK_MAX is split in balanced chunks that never end on a weak word.
 */
export const chunkWords = (beats: Beat[]): CaptionChunk[] => {
  const out: CaptionChunk[] = [];
  beats.forEach((b) => {
    let cur: Word[] = [];
    const flush = () => {
      for (const ws of splitClause(cur)) out.push({words: ws, start: ws[0].start, end: ws.at(-1)!.end, hl: b.hl});
      cur = [];
    };
    b.words.forEach((w) => {
      cur.push(w);
      if (/[.?!…:]\s*$/.test(w.w) || (/[,;]$/.test(w.w) && text(cur).length > COMMA_MIN)) flush();
    });
    if (cur.length) flush();
  });
  return out;
};
