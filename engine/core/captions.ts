import type {Beat, CaptionChunk, Word} from './types';

/** Karaoke captions: <= 52 chars per chunk, break on sentence punctuation (or a long comma clause). */
export const chunkWords = (beats: Beat[]): CaptionChunk[] => {
  const out: CaptionChunk[] = [];
  beats.forEach((b) => {
    let cur: Word[] = [];
    const flush = () => {
      if (!cur.length) return;
      out.push({words: cur, start: cur[0].start, end: cur.at(-1)!.end, hl: b.hl});
      cur = [];
    };
    b.words.forEach((w) => {
      const len = [...cur, w].map((x) => x.w).join(' ').length;
      if (cur.length && len > 52) flush();
      cur.push(w);
      if (/[.?!…]\s*$/.test(w.w) || /:$/.test(w.w) || (/,$/.test(w.w) && cur.map((x) => x.w).join(' ').length > 22)) flush();
    });
    flush();
  });
  return out;
};
