import type {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, drawSprite, ellipse, Legend, rect} from '../../../../engine/core/pixel/draw';

/*
 * Les animaux qu'on enregistre (en couleur, ce sont les héros) et les dinosaures (en ombre chinoise).
 * Coordonnées de grille ; les scènes les dessinent au zoom 2 ou 3. (x, y) = coin haut gauche sauf mention.
 */

/** Grille de caractères à partir de segments [ligne, colonne, texte]. */
export const grid = (w: number, h: number, segs: [number, number, string][]) => {
  const rows = Array.from({length: h}, () => '.'.repeat(w).split(''));
  for (const [r, c, s] of segs) for (let i = 0; i < s.length; i++) if (s[i] !== ' ') rows[r][c + i] = s[i];
  return rows.map((r) => r.join(''));
};

/** Oie de profil vers la droite, cou tendu, ailes ouvertes, bec ouvert (`open`). 30 × 24. */
const gooseRows = (open: boolean) =>
  grid(30, 24, [
    [0, 21, 'www'],
    [1, 20, 'wwwwe'],
    [2, 20, 'wwwww' + (open ? 'oo' : 'ooo')],
    [3, 20, 'wwww' + (open ? '.m.' : 'ooo')],
    [4, 20, 'www' + (open ? 'oo' : '')],
    [5, 19, 'www'],
    [6, 18, 'www'],
    [7, 17, 'www'],
    [8, 16, 'wwww'],
    // ailes levées
    [4, 2, 'WW'],
    [5, 2, 'WWWW'],
    [6, 3, 'WWWWWW'],
    [7, 4, 'WWWWWWWW'],
    [8, 5, 'WWWwwwwWWW'],
    [9, 4, 'wwwwwwwwwwwwwwww'],
    [10, 2, 'wwwwwwwwwwwwwwwwwww'],
    [11, 1, 'gwwwwwwwwwwwwwwwwww'],
    [12, 2, 'ggwwwwwwwwwwwwwwww'],
    [13, 4, 'ggggwwwwwwwwwwww'],
    [14, 7, 'gggggggggg'],
    [15, 10, 'o'],
    [15, 15, 'o'],
    [16, 10, 'o'],
    [16, 15, 'o'],
    [17, 9, 'ooo'],
    [17, 14, 'ooo'],
  ]);
const GOOSE: Legend = {w: 'snow', W: 'snow2', g: 'bw2', o: 'oilskin', e: 'ink', m: 'redShade'};
export const goose = (ctx: Ctx, x: number, y: number, open: boolean) => drawSprite(ctx, gooseRows(open), GOOSE, x, y, {outline: 'r3'});

/** Éléphanteau de profil vers la gauche, trompe levée quand il barrit (`up`). 30 × 22. */
const calfRows = (up: boolean) =>
  grid(30, 22, [
    ...(up
      ? ([
          [0, 1, 'kk'],
          [1, 0, 'kkk'],
          [2, 1, 'kkk'],
          [3, 2, 'kkk'],
          [4, 3, 'kkk'],
          [5, 4, 'kkkk'],
        ] as [number, number, string][])
      : ([
          [9, 3, 'kk'],
          [10, 2, 'kk'],
          [11, 2, 'kk'],
          [12, 2, 'kk'],
          [13, 3, 'kk'],
        ] as [number, number, string][])),
    [3, 9, 'KKKKKK'],
    [4, 7, 'kkkKKKKKKK'],
    [5, 6, 'kkkkkKKKKKKKK'],
    [6, 5, 'kkekkKKKKKKKKkkkkkkk'],
    [7, 5, 'kkkkkKKKKKKKKkkkkkkkkkk'],
    [8, 5, up ? 'mmkkkKKKKKKKKkkkkkkkkkkk' : 'kkkkkKKKKKKKKkkkkkkkkkkk'],
    [9, 6, 'kkkkKKKKKKKkkkkkkkkkkkkk'],
    [10, 7, 'kkkKKKKKkkkkkkkkkkkkkkk'],
    [11, 8, 'kkkkkkkkkkkkkkkkkkkkkk'],
    [12, 8, 'kkkkkkkkkkkkkkkkkkkkkkk'],
    [13, 8, 'kkkkkkkkkkkkkkkkkkkkkkk'],
    [14, 9, 'kkkkkkkkkkkkkkkkkkkkk'],
    [15, 9, 'kkkk......kkkk...kkkk'],
    [16, 9, 'kkkk......kkkk...kkkk'],
    [17, 9, 'kkkk......kkkk...kkkk'],
    [18, 9, 'ssss......ssss...ssss'],
  ]);
const CALF: Legend = {k: 'r4', K: 'r5', e: 'ink', m: 'skin3', s: 'snow2'};
export const calf = (ctx: Ctx, x: number, y: number, up: boolean) => drawSprite(ctx, calfRows(up), CALF, x, y, {outline: 'r3'});

const DOG = [
  '................................',
  '..k.....................BBB.....',
  '..Wk...................BBBBB....',
  '..Wk..................dBBBBBB...',
  '..WW..................dBBBeBWW..',
  '...WBBB...............BBBBBWWWN.',
  '...WBBBBWWWWWWWWWWWWWWWBBBWWWWW.',
  '...WWBBWWWWWWWWWWWWWWWWWBWWWwm..',
  '...WWWWWWWWWWWWWWWWWWWWWWWww....',
  '....WWWWWWWWWWWWWWWWWWWWWww.....',
  '....wWWWwwwwwwwwwwwwwWWWw.......',
  '....wWW..............WW.WW......',
  '...wWW...............WW..WW.....',
  '...WW................WW...WW....',
  '..WW.................WW....WW...',
  '.kWW................kWW.....kWW.',
];
/**
 * Jack russell de profil vers la droite, arc-bouté en arrière (tire sur la corde), 32 × 16.
 * Blanc, tête brune à liseré blanc, tache brune à la base de la queue dressée. `dy` -1..1 : la corde fouette.
 */
export const dog = (ctx: Ctx, x: number, y: number, dy: number) => {
  drawSprite(ctx, DOG, {W: 'snow', w: 'snow2', B: 'wood1', d: 'wood3', e: 'ink', N: 'ink', m: 'skin4', k: 'r3'}, x, y, {outline: 'r3'});
  // la corde serrée dans la gueule, puis qui fouette vers la droite
  const my = y + 7;
  rect(ctx, 'ply2', x + 26, my, 3, 2); // le bout qui dépasse derrière les crocs
  for (let i = 0; i < 16; i++) {
    const yy = my + Math.round(i * 0.3 + Math.sin(i / 2.2) * 2 * dy);
    rect(ctx, 'ply2', x + 29 + i, yy, 1, 2);
    if (i % 3 !== 0) rect(ctx, 'ply1', x + 29 + i, yy, 1, 1);
  }
  rect(ctx, 'snow2', x + 28, my - 1, 1, 1); // un croc sur la corde
};

/** Petit cœur pixel 5 × 4. */
export const heart = (ctx: Ctx, x: number, y: number) =>
  drawSprite(ctx, ['rr.rr', 'rrrrr', '.rrr.', '..r..'], {r: 'roofRed'}, x, y, {outline: null});

/** Bord supérieur de la tête (museau, bosse du naseau, front, arcade, crâne), x de 0 (museau) à 58. */
const topEdge = (x: number) => {
  if (x < 2) return 7;
  if (x < 8) return 5 - (x >= 3 && x <= 6 ? 1 : 0); // bosse du naseau
  if (x < 24) return Math.round(5 - ((x - 8) * 5) / 16);
  if (x < 31) return x >= 25 && x <= 29 ? -3 + Math.abs(x - 27) : 0; // corne de l'arcade
  return Math.round(1 + 14 * (1 - Math.sqrt(Math.max(0, 1 - ((x - 31) / 17) ** 2))));
};
/** Bord inférieur de la mâchoire du haut et de la joue. */
const upperBottom = (x: number) => (x < 2 ? 15 : x < 4 ? 17 : x <= 32 ? 18 : x <= 44 ? 28 : 28 - (x - 44) * 3);

export type TrexOpts = {
  /** ouverture de la mâchoire au bout du museau (px) */
  drop: number;
  /** 0..1 : la gorge qui gonfle (grondement bouche fermée) */
  throat?: number;
  /** ombre portée : tout d'une couleur, sans détail */
  shadow?: boolean;
  /** longueur du cou sous la tête */
  neck?: number;
};

/**
 * Tête de T-rex de profil vers la gauche, ≈ 60 × 30 (+ le cou), à dessiner au zoom 2 ; (x, y) = haut du museau.
 * De nuit : peau sombre modelée (liseré de lune sur le dessus, ventre plus sombre), arcade saillante, œil jaune fendu,
 * rangée de dents irrégulières ; la mâchoire du bas pivote sur la charnière (cisaillement vertical, pixels entiers).
 */
export const trex = (ctx: Ctx, x: number, y: number, o: TrexOpts) => {
  const sh = !!o.shadow;
  const fill = (k: PalKey, cx: number, top: number, h: number) => h > 0 && rect(ctx, sh ? 'ink' : k, x + cx, y + top, 1, h);
  const neck = o.neck ?? 60;
  // le cou, épais, qui descend derrière la mâchoire
  for (let yy = 16; yy < 16 + neck; yy++) {
    const k = yy - 16;
    const l = Math.round(32 + k * 0.25 - Math.min(k, 14) * 0.2);
    const r = Math.round(49 + k * 0.35);
    rect(ctx, sh ? 'ink' : 'r2', x + l, y + yy, r - l, 1);
    if (!sh) {
      rect(ctx, 'r1', x + r - 6, y + yy, 5, 1);
      rect(ctx, 'nightC', x + r - 1, y + yy, 1, 1); // liseré de lune sur la nuque
      if (k % 6 === 3) rect(ctx, 'r3', x + l + 2, y + yy, Math.round((r - l) * 0.5), 1); // plis de la gorge
    }
  }
  // gorge qui gonfle
  const t = o.throat ?? 0;
  if (t > 0) {
    ellipse(ctx, sh ? 'ink' : 'r1', x + 34, y + 34 + Math.round(o.drop / 3), Math.round(5 + 8 * t), Math.round(3 + 7 * t));
    if (!sh) ellipse(ctx, 'r4', x + 32, y + 32 + Math.round(o.drop / 3), Math.round(2 + 3 * t), Math.round(1 + 3 * t));
  }
  // mâchoire du bas, cisaillée autour de la charnière (x = 40)
  const shear = (cx: number) => Math.round((o.drop * Math.max(0, 40 - cx)) / 38);
  if (o.drop > 1 && !sh) {
    for (let cx = 2; cx <= 38; cx++) {
      const d = shear(cx);
      rect(ctx, 'velvetDark', x + cx, y + 18, 1, d + 2); // l'intérieur de la gueule
      if (cx > 7 && cx < 34) rect(ctx, 'velvetRed', x + cx, y + 18 + d - 1, 1, 2); // la langue
    }
  }
  for (let cx = 2; cx <= 42; cx++) {
    const d = shear(cx);
    const bot = Math.round(24 + ((cx - 2) * 7) / 40);
    fill('r1', cx, 19 + d, bot - 19);
    fill('r2', cx, 19 + d + Math.round((bot - 19) * 0.6), Math.round((bot - 19) * 0.4) + 1);
    if (!sh) {
      rect(ctx, 'r4', x + cx, y + 19 + d, 1, 1); // lèvre du bas
      if (o.drop > 1 && cx % 4 === 1 && cx < 34) rect(ctx, 'snow2', x + cx, y + 17 + d, 1, 2); // dents du bas
    }
  }
  // tête : modelé (liseré de lune, lumière, ton moyen, ombre)
  for (let cx = 0; cx <= 48; cx++) {
    const top = topEdge(cx);
    const bot = upperBottom(cx);
    const mid = Math.round(top + (bot - top) * 0.5);
    fill('r1', cx, top, bot - top);
    fill('r2', cx, mid, bot - mid);
    if (!sh) {
      rect(ctx, 'nightC', x + cx, y + top, 1, 1);
      rect(ctx, 'r4', x + cx, y + top + 1, 1, cx > 1 && cx < 24 ? 2 : 1);
    }
  }
  if (sh) return;
  // lèvre du haut et dents irrégulières
  rect(ctx, 'r3', x + 1, y + 17, 32, 1);
  for (const [cx, h] of [[3, 2], [6, 3], [9, 2], [12, 3], [15, 4], [19, 3], [22, 2], [26, 3], [29, 2]] as const)
    rect(ctx, 'snow2', x + cx, y + 18, 1, h);
  // naseau, écailles du museau, rides
  rect(ctx, 'ink', x + 4, y + 6, 2, 2);
  for (const [cx, cy] of [[9, 8], [13, 7], [17, 6], [11, 11], [16, 10], [21, 9]] as const) rect(ctx, 'r2', x + cx, y + cy, 2, 1);
  // joue musclée et fenêtre du crâne derrière l'œil
  ellipse(ctx, 'r1', x + 40, y + 19, 6, 6);
  rect(ctx, 'r4', x + 37, y + 14, 5, 1);
  rect(ctx, 'r3', x + 34, y + 10, 2, 6);
  // corne de l'arcade, orbite profonde, œil jaune fendu
  rect(ctx, 'r4', x + 25, y - 2, 4, 1);
  rect(ctx, 'r3', x + 25, y + 3, 7, 1);
  rect(ctx, 'ink', x + 27, y + 4, 4, 3);
  rect(ctx, 'spot2', x + 27, y + 4, 3, 2);
  rect(ctx, 'ink', x + 28, y + 4, 1, 2);
};

/** Ondes basses concentriques (le grondement), centrées en (x, y), phase `k` 0..1. */
export const rumble = (ctx: Ctx, x: number, y: number, k: number, a = 1) => {
  for (let i = 0; i < 3; i++) {
    const r = 8 + ((i / 3 + k) % 1) * 50;
    const alpha = a * 0.35 * (1 - r / 60);
    for (let d = 0; d < 360; d += 8) {
      const t = (d * Math.PI) / 180;
      aRect(ctx, 'spot1', alpha, Math.round(x + r * Math.cos(t)), Math.round(y + r * 0.6 * Math.sin(t)), 2, 1);
    }
  }
};
