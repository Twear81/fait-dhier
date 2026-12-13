import {aRect, Ctx, drawSprite, ellipse, Legend, px, rect} from '../../../../engine/core/pixel/draw';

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

/** Petit chien (jack russell) de profil vers la droite, une corde dans la gueule ; `shake` -1..1 incline la tête. 22 × 14. */
export const dog = (ctx: Ctx, x: number, y: number, shake: number) => {
  const d = Math.round(shake);
  const rows = grid(22, 14, [
    [2, 13, 'bb'],
    [3, 12, 'bwwwb'],
    [4, 12, 'wwewww'],
    [5, 12, 'wwwwwwn'],
    [6, 2, 'w'],
    [6, 11, 'wwwww'],
    [7, 3, 'wwwwwwwwwww'],
    [8, 3, 'wwbbbwwwwww'],
    [9, 3, 'wwbbbwwwww'],
    [10, 3, 'wwwwwwwwww'],
    [11, 3, 'w.w....w.w'],
    [12, 3, 'w.w....w.w'],
  ]);
  ctx.save();
  ctx.translate(x + 15, y + 7);
  ctx.rotate(d * 0.12);
  ctx.translate(-(x + 15), -(y + 7));
  // la corde, tenue dans la gueule, qui fouette
  for (let i = 0; i < 10; i++) rect(ctx, 'ply1', x + 19 + i, y + 6 + Math.round(Math.sin(i / 2 + d) * 2 * d), 1, 2);
  ctx.restore();
  drawSprite(ctx, rows, {w: 'snow', b: 'wood2', e: 'ink', n: 'ink'}, x, y, {outline: 'r3'});
};

/** Petit cœur pixel 5 × 4. */
export const heart = (ctx: Ctx, x: number, y: number) =>
  drawSprite(ctx, ['rr.rr', 'rrrrr', '.rrr.', '..r..'], {r: 'roofRed'}, x, y, {outline: null});

/**
 * Tête de T-rex en ombre chinoise, de profil vers la gauche, au zoom 1 de la grille (≈ 80 × 50) ; (x, y) = bout du museau.
 * `drop` = ouverture de la mâchoire (px), `throat` 0..1 = la gorge qui gonfle (grondement bouche fermée), œil jaune.
 */
export const trex = (ctx: Ctx, x: number, y: number, drop: number, throat: number) => {
  const shape = (k: 'ink' | 'nightC', o: number) => {
    ellipse(ctx, k, x + 50 - o, y + 2 - o, 32, 16); // crâne
    rect(ctx, k, x - o, y - 6 - o, 56, 14); // museau
    ellipse(ctx, k, x + 34 - o, y - 12 - o, 10, 5); // arcade
    rect(ctx, k, x + 2 - o, y + 8 + drop - o, 50, 8); // mâchoire
    rect(ctx, k, x + 56 - o, y + 8 - o, 40, 60); // cou
    if (throat > 0) ellipse(ctx, k, x + 46 - o, y + 18 + drop, Math.round(8 + 10 * throat), Math.round(4 + 8 * throat)); // gorge
  };
  shape('nightC', 1); // liseré de lune (décalé en haut à gauche)
  shape('ink', 0);
  if (drop > 1) {
    rect(ctx, 'stage2', x + 6, y + 8, 46, drop); // intérieur de la gueule
    for (let t = 8; t < 50; t += 5) rect(ctx, 'bw2', x + t, y + 8, 2, 2); // dents du haut
    for (let t = 10; t < 50; t += 5) rect(ctx, 'bw2', x + t, y + 6 + drop, 2, 2); // dents du bas
  } else for (let t = 8; t < 50; t += 5) px(ctx, 'bw2', x + t, y + 8);
  rect(ctx, 'spot2', x + 32, y - 8, 3, 2); // œil
  px(ctx, 'ink', x + 33, y - 8);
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
