import timeline from './ep01.timeline.json';
import {fitUi, limit, MARGIN_END} from './timing';
import type {ActorSpec, Beat, CaptionChunk, EpisodeData, UiSpec, Word} from './types';

/** Episode 01 v2. Word timings come from faster-whisper (tools/align.py -> ep01.timeline.json). */
type TL = {duration: number; beats: {id: string; words: Word[]}[]};
const TL = timeline as TL;
const VOICE_END = TL.beats[TL.beats.length - 1].words.at(-1)!.end;
const TAIL = 4.0;
export const DURATION = Math.round((VOICE_END + TAIL) * 10) / 10;

const clean = (w: string) => w.toLowerCase().replace(/[.,:;?!…«» ]/g, '');
/** beat boundaries = middle of the pauses between beats (contiguous) */
const bounds = TL.beats.map((b, i) => {
  const first = b.words[0].start;
  const prevEnd = i ? TL.beats[i - 1].words.at(-1)!.end : 0;
  return {start: i ? (prevEnd + first) / 2 : 0, end: 0};
});
bounds.forEach((b, i) => (b.end = i < bounds.length - 1 ? bounds[i + 1].start : DURATION));
const words = (id: string) => TL.beats.find((b) => b.id === id)!.words;
/** start time of the first word of beat `id` beginning with `prefix` */
const at = (id: string, prefix: string, which: 'start' | 'end' = 'start') => {
  const w = words(id).find((x) => clean(x.w).startsWith(prefix));
  if (!w) throw new Error(`word "${prefix}" not found in beat ${id}`);
  return w[which];
};

const MINI = (id: string, x: number, y: number, o: Partial<ActorSpec> = {}): ActorSpec => ({
  id, x, y, rig: 'mini', outfit: 'red', skin: 1, age: 'adult', phase: Math.round(x * 3), ...o,
});
const UTO = (age: 'child' | 'teen' | 'adult' | 'old', x: number, y: number, o: Partial<ActorSpec> = {}): ActorSpec => ({
  id: 'uto', x, y, rig: 'full', outfit: 'fisherman', skin: 1, age, mascot: true, ...o,
});

/** the 7 families: Glass = Uto's mother (full rig, baby in arms), 6 villagers behind */
const FAMILIES: ActorSpec[] = [
  MINI('green', 30, 172, {tag: 'Green', tagRow: 0, outfit: 'red', skin: 1, longHair: true}),
  MINI('hagan', 46, 174, {tag: 'Hagan', tagRow: 1, outfit: 'blue', skin: 2}),
  MINI('lavarello', 62, 172, {tag: 'Lavarello', tagRow: 0, outfit: 'grey', skin: 3}),
  {...UTO('adult', 90, 190), id: 'glass-ma', tag: 'Glass', tagRow: 0, outfit: 'wool', longHair: true, holdBaby: true, flip: false, mascot: false},
  MINI('repetto', 118, 172, {tag: 'Repetto', tagRow: 0, outfit: 'green', skin: 2}),
  MINI('rogers', 134, 174, {tag: 'Rogers', tagRow: 1, outfit: 'red', skin: 4, kid: true}),
  MINI('swain', 150, 172, {tag: 'Swain', tagRow: 0, outfit: 'fisherman', skin: 3}),
];
const OUTFITS_CYCLE = ['red', 'blue', 'green', 'grey', 'wool', 'fisherman'] as const;
const crowd = (xs: number[], y: number, seed = 0): ActorSpec[] =>
  xs.map((x, i) => MINI(`c${seed}-${i}`, x, y, {outfit: OUTFITS_CYCLE[(i + seed) % 6], skin: ((i + seed) % 4) + 1, longHair: i % 3 === 0, phase: i * 5 + seed}));

const KW_HOOK = "L'ÎLE LA PLUS\nISOLÉE DU MONDE";

const spec = (id: string): Pick<Beat, 'id' | 'start' | 'end' | 'words'> => {
  const i = TL.beats.findIndex((b) => b.id === id);
  return {id, start: bounds[i].start, end: bounds[i].end, words: words(id)};
};
const T = (id: string) => bounds[TL.beats.findIndex((b) => b.id === id)];

const switch09 = at('09', 'toute');
const end13 = TL.beats.at(-1)!;
const logoAt = VOICE_END - 0.1;
const continueAt = VOICE_END + 0.15;

const beats: Beat[] = [
  {
    ...spec('01'),
    scene: {type: 'map', zoom: {start: 0, end: 2.6}},
    camera: {x: 90, y: 152, s: 1},
    hl: ['isolée'],
    ui: [
      {type: 'keyword', at: -0.2, dur: T('01').end - MARGIN_END + 0.2, text: KW_HOOK},
      {type: 'pressFlash', at: 0.25, dur: 0.3},
    ],
  },
  {
    ...spec('02'),
    scene: {type: 'island'},
    camera: {from: {x: 90, y: 152, s: 1}, to: {x: -30, y: 158, s: 1.5}, ease: 'inOut'},
    hl: ['habitants', '240', 'tristan'],
    ui: [
      {type: 'levelCard', at: T('02').start, dur: at('02', '240') - T('02').start, world: 'MONDE 1 · GÉOGRAPHIE', title: 'Tristan da Cunha'},
      {type: 'keyword', at: at('02', '240'), dur: T('02').end - at('02', '240'), text: '240\nHABITANTS'},
    ],
  },
  {
    ...spec('03'),
    scene: {type: 'island', inland: true},
    camera: {x: -86, y: 140, s: 2.2},
    actors: FAMILIES,
    hl: ['sept', 'noms'],
    ui: [
      {type: 'fact', at: at('03', 'sept'), label: '7 NOMS DE FAMILLE'},
      {type: 'tags', at: T('03').start + 0.35},
    ],
  },
  {
    ...spec('04'),
    scene: {type: 'ocean', circle: {start: at('04', 'à') - T('04').start, end: T('04').end - T('04').start - MARGIN_END}},
    actors: [UTO('child', 90, 176)],
    hl: ['2400', 'kilomètres'],
    ui: [{type: 'choice', at: T('04').start, dur: T('04').end - T('04').start, options: ['240 km', '2 400 km'], correct: 1, revealAt: at('04', '2400')}],
  },
  {
    ...spec('05'),
    scene: {type: 'sea', kind: 'ship'},
    hl: ['aéroport', 'six'],
    ui: [{type: 'fact', at: at('05', "d'aéro"), label: 'AUCUN AÉROPORT'}],
  },
  {
    ...spec('06'),
    scene: {type: 'interior'},
    hl: ['tdcu', '1zz', 'internet', 'semaines'],
    ui: [{type: 'fact', at: at('06', 'tdcu'), label: 'CODE POSTAL : TDCU 1ZZ'}],
  },
  {
    ...spec('07'),
    scene: {type: 'ground', kind: 'school'},
    actors: [
      ...[30, 46, 62].map((x, i) => MINI(`k${i}`, x, 168, {kid: true, outfit: OUTFITS_CYCLE[i], skin: i + 1})),
      UTO('child', 90, 178),
      ...[118, 134, 150].map((x, i) => MINI(`k${i + 3}`, x, 168, {kid: true, outfit: OUTFITS_CYCLE[i + 3], skin: i + 1, flip: true})),
    ],
    hl: ['école', 'cousins'],
    ui: [{type: 'checkpoint', at: T('07').start, dur: 1.8, label: '6 ANS'}],
  },
  {
    ...spec('08'),
    scene: {type: 'sea', kind: 'fishing'},
    actors: [UTO('teen', 66, 181), MINI('pere', 104, 181, {outfit: 'fisherman', skin: 2, flip: true})],
    hl: ['langouste'],
    ui: [{type: 'checkpoint', at: T('08').start, dur: 1.8, label: '16 ANS'}],
  },
  {
    ...spec('09'),
    scene: {type: 'flashback', switchAt: switch09},
    camera: {x: 90, y: 196, s: 1},
    sepia: true,
    actors: [
      {id: 'ev1', x: 10, y: 146, rig: 'full', outfit: 'wool', skin: 1, age: 'adult', longHair: true, prop: 'suitcase', walk: {to: 150, start: switch09, end: limit(T('09'))}},
      MINI('ev2', -16, 172, {outfit: 'blue', skin: 2, walk: {to: 128, start: switch09, end: limit(T('09'))}, prop: 'suitcase'}),
      MINI('ev3', -36, 174, {outfit: 'grey', skin: 3, kid: true, walk: {to: 108, start: switch09, end: limit(T('09'))}}),
    ],
    hl: ['1961', 'volcan', 'évacuée'],
    ui: [{type: 'checkpoint', at: T('09').start, dur: switch09 - T('09').start, label: 'AN 1961', clock: true}],
  },
  {
    ...spec('10'),
    scene: {type: 'sea', kind: 'harbour'},
    actors: [MINI('b1', -30, 181, {outfit: 'fisherman', skin: 1}), MINI('b2', -18, 181, {outfit: 'red', skin: 2}), MINI('b3', -6, 181, {outfit: 'blue', skin: 3, kid: true})],
    hl: ['calshot', 'rentrés'],
    ui: [{type: 'fact', at: at('10', 'calshot'), label: 'PORT DE CALSHOT'}],
  },
  {
    ...spec('11'),
    scene: {type: 'ground', kind: 'wedding'},
    actors: [
      ...crowd([24, 40, 56], 170, 0),
      ...crowd([124, 140, 156], 170, 3),
      ...crowd([32, 48, 132, 148], 160, 1),
      MINI('bride', 106, 180, {bride: true, outfit: 'wool', skin: 1, flip: true}),
      UTO('adult', 80, 182),
    ],
    hl: ['trente', 'cents', 'invités'],
    ui: [{type: 'checkpoint', at: T('11').start, dur: 1.8, label: '30 ANS'}],
  },
  {
    ...spec('12'),
    scene: {type: 'ground', kind: 'potato'},
    actors: [MINI('f1', 30, 152, {outfit: 'grey', skin: 3}), MINI('f2', 150, 154, {outfit: 'green', skin: 2, flip: true}), UTO('old', 92, 192, {prop: 'hoe'})],
    hl: ['patates', 'vieillis'],
    ui: [],
  },
  {
    ...spec('13'),
    scene: {type: 'end', hideUtoAt: logoAt},
    actors: [UTO('adult', 90, 180)],
    hl: ['prochaine', 'naître'],
    ui: [{type: 'endCard', at: T('13').start, logoAt, continueAt}],
  },
];
void end13;

/** Captions: <= 36 chars, break on sentence punctuation. */
const chunkWords = (): CaptionChunk[] => {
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
// fit every UI element inside its beat: animation end <= beat end - MARGIN_END (see timing.ts, tools/check-timing.ts)
beats.forEach((b) => {
  b.ui = b.ui.map((u) => fitUi(b, u));
});

export const CHUNKS = chunkWords();

export const ep01: EpisodeData = {
  id: 'ep01',
  title: 'Tristan da Cunha',
  voice: 'audio/voice.wav',
  durationSec: DURATION,
  hud: {level: 'Tristan da Cunha', total: 5, showFrom: 0},
  audio: {musicDb: -18, sfxDb: -6},
  beats,
};
export type {UiSpec};
