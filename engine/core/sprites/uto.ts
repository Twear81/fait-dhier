import {Ctx, drawSprite, Legend} from '../pixel/draw';
import {PalKey, SKINS} from '../palette';

/**
 * Mascot rig (~12x18 logical px) + villagers (same rig, palette swaps).
 * Parts are [leftOffset, "cells"] rows, composed into one grid so the outline is clean.
 * Tokens: s/t skin+shade, e eye, B/b/w hat main/shade/band (or hair), Y/y jacket, P pants,
 * k boots, S/d scarf, h hair, c cane.
 */
export type Age = 'baby' | 'child' | 'teen' | 'adult' | 'old';
/** Built-in outfits; an episode can add its own with registerOutfit (Uto's skin of the day). */
export type BuiltinOutfit = 'fisherman' | 'red' | 'blue' | 'green' | 'grey' | 'wool';
export type OutfitId = BuiltinOutfit | (string & {});
export type OutfitLook = Omit<Look, 'skin' | 'longHair'>;

export type Look = {
  skin: number;
  jacket: [PalKey, PalKey];
  pants: PalKey;
  boots: PalKey;
  hat: [PalKey, PalKey, PalKey] | null;
  hair: [PalKey, PalKey];
  scarf: boolean;
  longHair: boolean;
  /** scarf pulled up over the nose and mouth (extreme cold) */
  faceScarf?: boolean;
  /** keep the hat on the child and old rigs too (they get a hair cap by default) */
  hatAlways?: boolean;
};

export const OUTFITS: Record<string, OutfitLook> = {
  // Épisode 1 : pêcheur de l'Atlantique sud (ciré jaune + bonnet de laine), écharpe orange signature
  fisherman: {jacket: ['oilskin', 'oilskinShade'], pants: 'r1', boots: 'r3', hat: ['roofBlue', 'navy', 'sky4'], hair: ['r2', 'r3'], scarf: true},
  red: {jacket: ['roofRed', 'redShade'], pants: 'r2', boots: 'r3', hat: null, hair: ['r2', 'r3'], scarf: false},
  blue: {jacket: ['roofBlue', 'navy'], pants: 'r1', boots: 'r3', hat: ['wall', 'wallShade', 'snow'], hair: ['skin4', 'skin5'], scarf: false},
  green: {jacket: ['roofGreen', 'g3'], pants: 'r2', boots: 'r3', hat: null, hair: ['blond', 'skin2'], scarf: false},
  grey: {jacket: ['r4', 'r1'], pants: 'r2', boots: 'r3', hat: ['r1', 'r2', 'r4'], hair: ['snow2', 'sky3'], scarf: false},
  wool: {jacket: ['wall', 'wallShade'], pants: 'navy', boots: 'r3', hat: ['roofRed', 'redShade', 'wall'], hair: ['skin5', 'r3'], scarf: false},
};

/**
 * Extension point: declares an outfit from an episode or a theme (same idea as registerPalette).
 * Uto's outfits must keep `scarf: true` (the orange scarf is on every skin).
 */
const BUILTIN_IDS = new Set(Object.keys(OUTFITS));
export const registerOutfit = (id: string, look: OutfitLook) => {
  if (BUILTIN_IDS.has(id)) throw new Error(`outfit "${id}" is built in, pick another id`);
  OUTFITS[id] = look; // re-registering (hot reload) just replaces it
};
const outfit = (id: OutfitId): OutfitLook => {
  const o = OUTFITS[id];
  if (!o) throw new Error(`unknown outfit "${id}" (registerOutfit missing?)`);
  return o;
};

type Part = [number, string][];

/**
 * Adult rig: 14 wide x 22 tall + 1 px outline = 16 x 24 logical px (centre column = x).
 * Child / teen / old are the same parts with rows removed (proportional, no scaling).
 */
const HEAD: Part = [
  [8, 'BBBB'],
  [6, 'BBBBBBBB'],
  [5, 'BBBBBBBBBB'],
  [4, 'BBBBBBBBBBBB'],
  [4, 'BBBBBBBBBBbb'],
  [4, 'wwwwwwwwwwww'],
  [4, 'ssssssssssss'],
  [4, 'sssessssesss'],
  [4, 'sssessssesss'],
  [4, 'sssssttsssss'],
  [5, 'ssssssss'],
];
const BLINK_ROW = 7;
const SCARF: Part = [
  [4, 'SSSSSSSSSSSS'],
  [4, 'SdSSSSSSSSdS'],
];
const COLLAR: Part = [
  [4, 'YYYYYYYYYYYY'],
  [4, 'YyYYYYYYYYyY'],
];
const BODY: Part = [
  [4, 'YYYYYYYYYYYY'],
  [3, 'YyYYYYYYYYYYyY'],
  [3, 'YyYYYYYYYYYYyY'],
  [3, 'sYYYYYYYYYYYYs'],
  [4, 'yYYYYYYYYYYy'],
];
const LEGS_APART: Part = [
  [6, 'PPPPPPPP'],
  [6, 'PPP..PPP'],
  [6, 'PPP..PPP'],
  [5, 'kkkk..kkkk'],
];
const LEGS_PASS: Part = [
  [6, 'PPPPPPPP'],
  [7, 'PPPPPP'],
  [7, 'PPPPPP'],
  [7, 'kkkkkk'],
];
const LEGS_STRIDE_A: Part = [
  [6, 'PPPPPPPP'],
  [5, 'PPP....PPP'],
  [4, 'PPP....PPP'],
  [3, 'kkkk....kkkk'],
];
const LEGS_STRIDE_B: Part = [
  [6, 'PPPPPPPP'],
  [7, 'PPP.PPP'],
  [7, 'PPP.PPP'],
  [7, 'kkk.kkk'],
];
// scarf tail: 3 flutter frames (behind the head, left)
const TAILS: Part[] = [
  [
    [1, 'SSS'],
    [0, 'dSS'],
    [0, 'dS'],
  ],
  [
    [1, 'SSS'],
    [1, 'SSd'],
    [2, 'Sd'],
  ],
  [
    [2, 'SS'],
    [0, 'dSSS'],
    [0, 'SS'],
  ],
];

export const GRID_W = 20;

class Grid {
  g: string[][];
  constructor(public w: number, public h: number) {
    this.g = Array.from({length: h}, () => Array(w).fill('.'));
  }
  blit(part: Part, x: number, y: number) {
    part.forEach(([off, cells], r) => {
      for (let i = 0; i < cells.length; i++) {
        const ch = cells[i];
        const gx = x + off + i;
        const gy = y + r;
        if (ch === '.' || gx < 0 || gx >= this.w || gy < 0 || gy >= this.h) continue;
        this.g[gy][gx] = ch;
      }
    });
  }
  rows() {
    return this.g.map((r) => r.join(''));
  }
}

export type PersonState = {
  /** frames @30fps since the beginning of the animation */
  t: number;
  anim: 'idle' | 'walk';
};

const pick = <T,>(arr: T[], idx: number[]): T[] => idx.map((i) => arr[i]);

/** Build the char matrix of a mascot / villager for the current animation frame (idle 8fps, walk 4 frames). */
export const composePerson = (age: Exclude<Age, 'baby'>, look: Look, st: PersonState): string[] => {
  const grid = new Grid(GRID_W, 30);
  const f8 = Math.floor((st.t / 30) * 8); // 8 fps clock
  const walking = st.anim === 'walk';
  const bob = walking ? (f8 % 2 === 1 ? 1 : 0) : Math.floor(f8 / 4) % 2; // breathing / step bob
  const blink = !walking && f8 % 20 >= 18;
  const old = age === 'old';
  const child = age === 'child';
  const teen = age === 'teen';

  let head: Part = HEAD.map((r, i) => (blink && i === BLINK_ROW ? [r[0], r[1].replace(/e/g, 's')] : r)) as Part;
  if (look.faceScarf && look.scarf) head = head.map((r, i) => (i === 9 ? [4, 'sSSSSSSSSSSs'] : i === 10 ? [5, 'dSSSSSSd'] : r)) as Part;
  if (child) head = pick(head, [0, 1, 2, 4, 5, 6, 7, 8, look.faceScarf && look.scarf ? 9 : 10]);
  if (!look.hat || ((old || child) && !look.hatAlways)) {
    // hair cap instead of beanie
    head = head.map((r, i) => {
      const [o, c] = r;
      if (i === 0) return [o, '.'.repeat(c.length)] as [number, string];
      if (i <= 4) return [o, c.replace(/[Bbw]/g, (m) => (m === 'b' ? 'g' : 'h'))] as [number, string];
      return r;
    }) as Part;
  }
  const y0 = 2; // top margin for bob
  const headY = y0 + bob + (old ? 1 : 0);
  const headX = old ? 2 : 0;

  const legs = walking ? [LEGS_STRIDE_A, LEGS_PASS, LEGS_STRIDE_B, LEGS_PASS][f8 % 4] : LEGS_APART;
  let body: Part = BODY;
  let legsPart: Part = legs;
  if (child) {
    body = pick(BODY, [0, 4]);
    legsPart = pick(legs, [0, 2, 3]);
  } else if (teen) body = pick(BODY, [0, 3, 4]);
  

  const scarfY = y0 + head.length + (old ? 1 : 0);
  const bodyY = y0 + head.length + 2;
  const legsY = bodyY + body.length;

  if (look.scarf) {
    const tail = TAILS[Math.floor((st.t / 30) * 7) % 3];
    grid.blit(tail, 3, scarfY + bob);
  }
  grid.blit(body, 0, bodyY);
  grid.blit(legsPart, 0, legsY);
  grid.blit(look.scarf ? SCARF : COLLAR, headX, scarfY + bob);
  grid.blit(head, headX, headY);
  if (look.longHair) {
    for (let i = 5; i < head.length + 2; i++) {
      grid.blit([[4, 'h']], headX, headY + i);
      grid.blit([[15, 'h']], headX, headY + i);
    }
  }
  if (old) {
    grid.blit([[4, 'h']], headX, headY + 5);
    grid.blit([[15, 'h']], headX, headY + 5);
    grid.blit([[4, 'h']], headX, headY + 6);
    grid.blit([[15, 'h']], headX, headY + 6);
  }
  return grid.rows().filter((r, i, arr) => i < arr.findLastIndex((x) => /[^.]/.test(x)) + 1);
};

export const lookLegend = (look: Look): Legend => {
  const [sk, ss] = SKINS[look.skin] ?? SKINS[1];
  return {
    s: sk,
    t: ss,
    e: 'ink',
    B: look.hat ? look.hat[0] : look.hair[0],
    b: look.hat ? look.hat[1] : look.hair[1],
    w: look.hat ? look.hat[2] : look.hair[0],
    g: look.hair[1],
    h: look.hair[0],
    Y: look.jacket[0],
    y: look.jacket[1],
    P: look.pants,
    k: look.boots,
    S: 'accent',
    d: 'accentShade',
    c: 'r1',
  };
};

/** The scarf is the signature: brighten it when `glow` (0..1) is on. */
export const drawPerson = (
  ctx: Ctx,
  x: number,
  y: number,
  opts: {
    outfit: OutfitId;
    skin: number;
    age: Exclude<Age, 'baby'>;
    t: number;
    anim?: 'idle' | 'walk';
    flip?: boolean;
    longHair?: boolean;
    glow?: boolean;
  },
) => {
  const base = outfit(opts.outfit);
  const look: Look = {...base, skin: opts.skin, longHair: !!opts.longHair};
  const rows = composePerson(opts.age, look, {t: opts.t, anim: opts.anim ?? 'idle'});
  const legend = lookLegend(look);
  if (opts.age === 'old') {
    legend.h = 'snow';
    legend.g = 'sky3';
  }
  if (opts.glow) {
    legend.S = 'accentLight';
    legend.d = 'accent';
  }
  // (x, y) = feet-center. Rows are GRID_W wide, so flipping mirrors the whole grid around the body.
  const h = rows.length;
  const left = x - GRID_W / 2;
  drawSprite(ctx, rows, legend, left, y - h, {flip: opts.flip});
};

/** Mini villager rig 8x12 (background people: smaller + simpler than Uto's 12x18 rig). */
const MINI: string[] = [
  '..BBBB..',
  '.BBBBBB.',
  '.sssses.',
  '.ssssss.',
  '..YYYY..',
  '.YYYYYY.',
  '.YyYYyY.',
  '.sYYYYs.',
  '..PPPP..',
  '..PPPP..',
  '..P..P..',
  '..k..k..',
];
export const drawMini = (
  ctx: Ctx,
  x: number,
  y: number,
  o: {outfit: OutfitId; skin: number; t: number; flip?: boolean; kid?: boolean; bride?: boolean; walk?: boolean},
) => {
  const look = {...outfit(o.outfit), skin: o.skin, longHair: false};
  const f8 = Math.floor((o.t / 30) * 8);
  const bob = o.walk ? f8 % 2 : Math.floor(f8 / 4) % 2;
  let rows = MINI.slice();
  if (o.kid) rows = [...rows.slice(0, 5), ...rows.slice(7)]; // shorter body
  if (o.bride) rows = rows.map((r, i) => (i >= 8 ? '.wwwwww.' : i >= 4 ? r.replace(/Y/g, 'w').replace(/y/g, 'x') : r));
  if (o.walk && f8 % 2) rows[rows.length - 2] = '.P....P.';
  const legend = lookLegend(look);
  legend.w = 'snow';
  legend.x = 'snow2';
  // mini: hair cap instead of hat when none
  drawSprite(ctx, rows, legend, x - 4, y - rows.length - bob, {flip: o.flip, outline: 'r3'});
};
