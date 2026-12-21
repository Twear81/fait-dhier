import {chunkWords} from './captions';
import {fitUi, limit, POP_DUR} from './timing';
import type {Beat, CaptionChunk, EpisodeData, Word} from './types';
import type {UtoSkin} from './sprites/utoSkin';

export type TimelineJson = {duration: number; beats: {id: string; words: Word[]}[]};

const clean = (w: string) => w.toLowerCase().replace(/[.,:;?!…«»\s\u00a0\u202f]/g, '');
/** time kept after the last word: the video ends on the closing question, logo on screen */
const TAIL = 0.8;

/** Helpers over timeline.json (word timings from the Whisper alignment). Beat boundaries = middle of the pauses. */
export const makeTimeline = (tl: TimelineJson) => {
  const voiceEnd = tl.beats[tl.beats.length - 1].words.at(-1)!.end;
  const duration = Math.round((voiceEnd + TAIL) * 10) / 10;
  const bounds = tl.beats.map((b, i) => {
    const first = b.words[0].start;
    const prevEnd = i ? tl.beats[i - 1].words.at(-1)!.end : 0;
    return {start: i ? (prevEnd + first) / 2 : 0, end: 0};
  });
  bounds.forEach((b, i) => (b.end = i < bounds.length - 1 ? bounds[i + 1].start : duration));
  const index = (id: string) => {
    const i = tl.beats.findIndex((b) => b.id === id);
    if (i < 0) throw new Error(`beat "${id}" not found in timeline.json`);
    return i;
  };
  const words = (id: string) => tl.beats[index(id)].words;
  return {
    voiceEnd,
    duration,
    words,
    /** {start, end} of a beat in seconds */
    T: (id: string) => bounds[index(id)],
    /** id + start + end + words, to spread at the top of a Beat */
    spec: (id: string): Pick<Beat, 'id' | 'start' | 'end' | 'words'> => ({id, start: bounds[index(id)].start, end: bounds[index(id)].end, words: words(id)}),
    /** time of the first word of beat `id` that starts with `prefix` (lowercase, no punctuation) */
    at: (id: string, prefix: string, which: 'start' | 'end' = 'start') => {
      const w = words(id).find((x) => clean(x.w).startsWith(prefix));
      if (!w) throw new Error(`word "${prefix}" not found in beat ${id}`);
      return w[which];
    },
  };
};
export type Timeline = ReturnType<typeof makeTimeline>;

export type EpisodeDef = {
  /** e.g. "geo-01-tristan-da-cunha": also the Remotion composition id */
  slug: string;
  /** theme id (engine/themes) */
  theme: string;
  /** voice file, relative to the video/ folder of the episode (read by tools/sync-assets.mjs) */
  voice: string;
  title: string;
  /** `total`: facts counted by the hourglass counter, only for episodes made before 2026-12-21; omitted = no counter */
  hud: {level: string; total?: number; showFrom: number};
  /**
   * The hook (docs/trame.md §1, acte 1): the text shown in the banner from frame 0, fully popped, until the end of the
   * first beat (4 to 6 words, '\n' for a 2nd line). The engine places it and keeps the HUD hidden during the hook;
   * the first beat declares no other UI. Required by `npm run check` (except the episodes listed in tools/check-hook.ts).
   */
  hook?: {text: string};
  /** musicDb: music level under speech (default -18); sfxDb: offset on every SFX level (default 0) */
  audio?: {musicDb?: number; sfxDb?: number};
  /** sources shown on the end card, e.g. ['tristandacunha.org', 'BBC News (2005)'] */
  credits: string[];
  /** Uto's skin of the day */
  skin: UtoSkin;
  timeline: TimelineJson;
  beats: (t: Timeline, skin: UtoSkin) => Beat[];
};

export type EpisodeBundle = {slug: string; data: EpisodeData; chunks: CaptionChunk[]};

/** Declares an episode: builds the beats from the timeline, fits every UI element inside its beat, chunks the captions. */
export const defineEpisode = (def: EpisodeDef): EpisodeBundle => {
  const t = makeTimeline(def.timeline);
  const beats = def.beats(t, def.skin);
  let showFrom = def.hud.showFrom;
  if (def.hook) {
    // already at full scale on frame 0 (the frame TikTok and Reels show before the video plays)
    const b0 = beats[0];
    b0.ui = [{type: 'keyword', at: -POP_DUR, dur: limit(b0) + POP_DUR, text: def.hook.text}, ...b0.ui];
    showFrom = Math.max(showFrom, b0.end);
  }
  beats.forEach((b) => {
    b.ui = b.ui.map((u) => fitUi(b, u));
  });
  return {
    slug: def.slug,
    chunks: chunkWords(beats),
    data: {
      id: def.slug,
      title: def.title,
      theme: def.theme,
      voice: `episodes/${def.slug}/voice.wav`,
      durationSec: t.duration,
      hud: {...def.hud, showFrom},
      hook: def.hook,
      audio: {musicDb: def.audio?.musicDb ?? -18, sfxDb: def.audio?.sfxDb ?? 0},
      credits: ['SOURCES', ...def.credits],
      beats,
    },
  };
};
