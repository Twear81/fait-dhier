/** Le studio et la table à dessin : beats 02 à 05. Les temps sont en secondes absolues. */
import {aRect, Ctx, easeInOut, easeOut, ellipse, hash2, lerp, rect, W} from '../../../../engine/core/pixel/draw';
import {CAP_TOP, vignette} from '../../../../engine/core/scenes/shapes';
import type {Env, Scene} from '../../../../engine/core/types';
import {chairBack, chairFront, CHAIR_SEAT, drawSeated} from '../../../../engine/themes/cinema';
import {kana, nihonWord} from './kana';
import './palette';
import {bookSpine, brush, brushLine, crt, magazine, prog, star} from './props';
import {uto} from './uto';

/** Pieds d'Uto au zoom 2. */
const FEET = 196;

/** Le bois de la table, de y = `top` au bas de l'image (décor fixe sous les sous-titres). */
export const table = (ctx: Ctx, top: number) => {
  rect(ctx, 'wood2', 0, top, W, 320 - top);
  rect(ctx, 'wood1', 0, top, W, 2);
  for (let y = top + 8; y < 320; y += 9) aRect(ctx, 'wood3', 0.5, 0, y, W, 1);
};

/** Le halo d'une lampe de bureau, centré en (x, y). */
export const halo = (ctx: Ctx, x: number, y: number, r: number) => {
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = 0.05;
    ellipse(ctx, 'spot2', x, y, r - i * Math.round(r / 6), Math.round((r - i * Math.round(r / 6)) * 0.7));
  }
  ctx.globalAlpha = 1;
};

/* ---------------- S2 : l'écran vide (beat 02) ---------------- */

/** Studio d'effets visuels la nuit : un grand écran vide dont le curseur clignote ; Uto devant, le graphiste assis en retrait. */
export const studioScene = (): Scene => ({
  id: 'mx:studio',
  draw: (ctx, e) => {
    rect(ctx, 'stage1', 0, 0, W, 199);
    for (let x = 0; x < W; x += 30) rect(ctx, 'stage2', x, 0, 1, 170);
    halo(ctx, 100, 122, 70);
    // le bureau
    rect(ctx, 'stage2', 0, 172, W, 27);
    rect(ctx, 'wood2', 0, 166, W, 6);
    rect(ctx, 'wood1', 0, 166, W, 2);
    rect(ctx, 'stage1', 0, 199, W, 121);
    crt(ctx, 66, 92, 76, 66, (sx, sy) => {
      if (Math.floor(e.sec * 2) % 2 === 0) rect(ctx, 'mxGreen', sx + 4, sy + 4, 5, 8); // le curseur
    });
    // le graphiste, assis, tourné vers Uto
    chairBack(ctx, 160, FEET);
    drawSeated(ctx, 160, FEET - CHAIR_SEAT, FEET, {outfit: 'mxArtist', skin: 0, age: 'adult', t: e.f + 17, glasses: true, flip: true});
    chairFront(ctx, 160, FEET);
    uto(ctx, e, 32, FEET, {hold: 'brush'});
    vignette(ctx, 0.3);
  },
});

/* ---------------- S3 : la pile de livres de cuisine (beat 03) ---------------- */

const DESK = 172;
/** Les cinq livres de la pile, de bas en haut : [décalage x, largeur, couverture]. */
const PILE: [number, number, 'velvetRed' | 'navy' | 'wall' | 'roofGreen' | 'ply1'][] = [
  [30, 118, 'velvetRed'],
  [38, 104, 'wall'],
  [34, 108, 'navy'],
  [42, 100, 'roofGreen'],
  [36, 104, 'ply1'],
];
const BOOK_H = 11;
const FALL = 0.22;

/** Le mémo de la commande : une feuille, puis le tampon « ニホン » (Japon). */
const memo = (ctx: Ctx, sec: number, stamp: number) => {
  rect(ctx, 'r3', 50, 88, 80, 78);
  rect(ctx, 'cream', 51, 89, 78, 76);
  for (let i = 0; i < 4; i++) rect(ctx, 'wallShade', 60, 98 + i * 7, i === 3 ? 34 : 60, 2);
  const p = prog(sec, stamp, 0.18);
  if (p <= 0) return;
  const d = Math.round((1 - easeOut(p)) * 14); // le tampon tombe sur la feuille
  rect(ctx, 'velvetRed', 59 - d, 126 - d, 62 + d * 2, 32 + d * 2);
  rect(ctx, 'cream', 62 - d, 129 - d, 56 + d * 2, 26 + d * 2);
  nihonWord(ctx, 65, 135 - d, 'velvetRed', 3);
};

/** Beat 03 : sur la table à dessin, le mémo reçoit « Japon » à `stamp` ; à partir de `drop`, les livres de cuisine tombent en pile. */
export const pileScene = (o: {stamp: number; drop: number; gap: number}): Scene => {
  const land = (i: number) => o.drop + i * o.gap;
  return {
    id: 'mx:pile',
    draw: (ctx, e) => {
      rect(ctx, 'stage2', 0, 0, W, DESK);
      halo(ctx, 90, 130, 80);
      table(ctx, DESK);
      const out = easeInOut(prog(e.sec, o.drop - 0.1, 0.35));
      ctx.save();
      ctx.translate(-Math.round(out * 140), 0);
      memo(ctx, e.sec, o.stamp);
      ctx.restore();
      PILE.forEach(([x, w, k], i) => {
        const p = prog(e.sec, land(i), FALL);
        if (p <= 0) return;
        const y = DESK + 2 - i * BOOK_H;
        bookSpine(ctx, x, Math.round(lerp(60, y, p * p)), w, BOOK_H, k, i + 2);
      });
      const p = prog(e.sec, land(PILE.length), FALL);
      if (p > 0) magazine(ctx, 68, Math.round(lerp(30, DESK + 2 - PILE.length * BOOK_H - 42, p * p)));
      vignette(ctx, 0.3);
    },
    spans: () => [
      {what: 'tampon', start: o.stamp, end: o.stamp + 0.18},
      {what: 'pile de livres', start: o.drop, end: land(PILE.length) + FALL},
    ],
    sfx: () => [{at: o.stamp + 0.15, name: 'select'}, ...[0, 2, 4, 5].map((i) => ({at: land(i) + FALL - 0.04, name: 'pop' as const}))],
  };
};

/* ---------------- S4 : la page, entre le scanner et le pinceau (beat 04) ---------------- */

/** La page de recettes, en grand : colonnes de katakana. */
const page = (ctx: Ctx, x: number, y: number) => {
  rect(ctx, 'r3', x - 1, y - 1, 70, 72);
  rect(ctx, 'cream', x, y, 68, 70);
  rect(ctx, 'velvetRed', x + 4, y + 4, 60, 1);
  rect(ctx, 'velvetRed', x + 4, y + 65, 60, 1);
  for (let c = 0; c < 6; c++) {
    for (let r = 0; r < 6; r++) if (hash2(c, r + 60) > 0.12) kana(ctx, c * 11 + r * 3, x + 56 - c * 10, y + 9 + r * 9, 'ink');
  }
};

/** Un scanner à plat ouvert : caisse basse, vitre, capot relevé. `sweep` 0..1 : la barre verte qui lit la vitre. */
const scanner = (ctx: Ctx, sweep: number) => {
  // capot relevé, en perspective
  for (let i = 0; i < 26; i++) {
    const x = 10 + Math.round(i * 0.35);
    rect(ctx, 'stage3', x, 148 + i, 62, 1);
    if (i > 2 && i < 23) rect(ctx, 'wall', x + 4, 148 + i, 54, 1);
  }
  rect(ctx, 'r4', 10, 147, 62, 1);
  // caisse, vitre
  rect(ctx, 'r3', 7, 173, 74, 23);
  rect(ctx, 'stage3', 8, 174, 72, 10);
  rect(ctx, 'sky1', 14, 176, 60, 6);
  rect(ctx, 'metal1', 8, 184, 72, 11);
  rect(ctx, 'metal2', 8, 184, 72, 1);
  rect(ctx, 'mxGreen', 70, 189, 4, 2);
  if (sweep > 0 && sweep < 1) {
    const x = 14 + Math.round(sweep * 56);
    aRect(ctx, 'mxGlow', 0.35, x - 3, 170, 10, 12);
    rect(ctx, 'mxGlow', x, 174, 4, 8);
  }
};

/**
 * Beat 04 (question du quiz) : la page en grand, le scanner à gauche (choix A), le pinceau à droite (choix B).
 * À `scan`, la barre du scanner balaie la vitre ; à `draw`, le pinceau trace un trait.
 */
export const choiceScene = (o: {scan: number; draw: number}): Scene => ({
  id: 'mx:choice',
  draw: (ctx, e) => {
    rect(ctx, 'stage2', 0, 0, W, 166);
    halo(ctx, 90, 120, 76);
    table(ctx, 166);
    page(ctx, 56, 80);
    scanner(ctx, prog(e.sec, o.scan, 0.55));
    // la feuille et le pinceau
    rect(ctx, 'snow', 100, 170, 70, 26);
    rect(ctx, 'wallShade', 100, 194, 70, 2);
    const p = easeInOut(prog(e.sec, o.draw, 0.28));
    if (p > 0) brushLine(ctx, 'ink', 108, 186, 138, 180, 4, p);
    brush(ctx, Math.round(108 + 30 * p), Math.round(186 - 6 * p), 30);
    vignette(ctx, 0.3);
  },
  spans: () => [
    {what: 'balayage du scanner', start: o.scan, end: o.scan + 0.55},
    {what: 'trait de pinceau', start: o.draw, end: o.draw + 0.28},
  ],
});

/* ---------------- S5 : le pinceau, puis l'abécédaire (beat 05) ---------------- */

/** « ホ » en grand, trait par trait : [x0, y0, x1, y1]. */
const STROKES: [number, number, number, number][] = [
  [28, 108, 90, 104],
  [59, 88, 60, 172],
  [60, 172, 50, 166],
  [44, 130, 26, 160],
  [76, 130, 94, 158],
];
const LEN = STROKES.map(([x0, y0, x1, y1]) => Math.hypot(x1 - x0, y1 - y0));
const TOTAL = LEN.reduce((a, b) => a + b, 0);

/** La main du graphiste qui tient le pinceau : la pointe est en (x, y), le bras sort en bas à droite. */
const hand = (ctx: Ctx, x: number, y: number) => {
  // l'avant-bras (manche du pull), épais, du poignet jusqu'au bord
  for (let i = 0; i < 70; i++) {
    rect(ctx, 'g3', x + 34 + i * 2, y - 14 + i, 4, 24);
    rect(ctx, 'roofGreen', x + 34 + i * 2, y - 14 + i, 4, 19);
  }
  rect(ctx, 'g3', x + 34, y - 15, 5, 26); // poignet de la manche
  // la paume et les doigts repliés sous le manche
  ellipse(ctx, 'skin2', x + 25, y - 11, 14, 13);
  ellipse(ctx, 'skin1', x + 24, y - 13, 13, 12);
  brush(ctx, x, y, 46);
  for (const [dx, dy, w] of [[11, -16, 15], [13, -9, 14], [17, -3, 12]]) {
    rect(ctx, 'skin2', x + dx, y + dy, w, 6);
    rect(ctx, 'skin1', x + dx, y + dy, w, 4);
  }
  ellipse(ctx, 'skin1', x + 27, y - 25, 7, 4); // le pouce par-dessus
};

/** L'abécédaire d'enfant ouvert (référence : tableau de katakana d'école) : une grille de cases, un caractère par case. */
const abc = (ctx: Ctx, x: number, y: number, open: number, lit: number) => {
  const w = Math.max(2, Math.round(64 * open));
  rect(ctx, 'navy', x, y - 2, w + 4, 80);
  rect(ctx, 'roofBlue', x + 1, y - 1, w + 2, 78);
  if (open < 1) return;
  const cols = ['spot2', 'sky1', 'roofGreen', 'roofRed'] as const;
  for (let r = 0; r < 5; r++) {
    rect(ctx, cols[r % 4], x + 4, y + 2 + r * 14, 6, 12);
    for (let c = 0; c < 4; c++) {
      const cx = x + 12 + c * 13;
      const cy = y + 2 + r * 14;
      const on = r === 2 && c === 1 && lit > 0;
      rect(ctx, on ? 'mxNight' : 'cream', cx, cy, 12, 12);
      kana(ctx, r * 4 + c, cx + 1, cy + 1, on ? (lit < 1 ? 'mxGreen' : 'mxGlow') : 'ink', 2);
    }
  }
};

/**
 * Beat 05 : la main du graphiste trace « ホ » en grand (de `start` à `end`), puis s'écarte ;
 * à `open`, l'abécédaire d'enfant s'ouvre à droite ; à `lit`, une de ses cases passe au vert.
 */
export const drawingScene = (o: {start: number; end: number; open: number; lit: number}): Scene => ({
  id: 'mx:drawing',
  draw: (ctx: Ctx, e: Env) => {
    table(ctx, 0);
    halo(ctx, 64, 130, 80);
    rect(ctx, 'r3', 9, 79, 100, 112);
    rect(ctx, 'cream', 10, 80, 98, 110);
    const done = prog(e.sec, o.start, o.end - o.start) * TOTAL;
    let acc = 0;
    let tip: [number, number] = [STROKES[0][0], STROKES[0][1]];
    STROKES.forEach(([x0, y0, x1, y1], i) => {
      const p = Math.min(1, Math.max(0, (done - acc) / LEN[i]));
      if (p > 0) {
        brushLine(ctx, 'ink', x0, y0, x1, y1, 7, p);
        tip = [Math.round(lerp(x0, x1, p)), Math.round(lerp(y0, y1, p))];
      }
      acc += LEN[i];
    });
    const away = easeInOut(prog(e.sec, o.end, 0.45));
    const open = easeOut(prog(e.sec, o.open, 0.35));
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, CAP_TOP - 1); // rien ne bouge derrière les sous-titres
    ctx.clip();
    hand(ctx, Math.round(tip[0] + away * 130), Math.round(tip[1] + away * 60));
    ctx.restore();
    if (open > 0) abc(ctx, 108, 92, open, prog(e.sec, o.lit, 0.4));
    if (prog(e.sec, o.lit, 0.4) >= 1) star(ctx, 148, 118, 3);
    aRect(ctx, 'stage1', 0.25, 0, CAP_TOP - 6, W, 320 - CAP_TOP + 6); // le bas reste calme
    vignette(ctx, 0.3);
  },
  spans: () => [
    {what: 'tracé du caractère', start: o.start, end: o.end + 0.45},
    {what: 'abécédaire ouvert', start: o.open, end: o.open + 0.35},
    {what: 'case allumée', start: o.lit, end: o.lit + 0.4},
  ],
});
