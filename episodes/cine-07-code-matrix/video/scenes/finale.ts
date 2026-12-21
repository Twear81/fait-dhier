/** L'assiette vide, le livre qui se referme, la salle de cinéma : beats 08 à 10. Les temps sont en secondes absolues. */
import {aRect, backOut, Ctx, drawSprite, easeInOut, ellipse, hash2, lerp, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import {drawCinemaHall, glyphs, HALL_SCREEN} from '../../../../engine/themes/cinema';
import {kana} from './kana';
import './palette';
import {BOOK, codeRain, cookbook, crt, maki, prog, star} from './props';
import {halo, table} from './studio';
import {uto} from './uto';

/** Pieds d'Uto au zoom 2. */
const FEET = 196;

/* ---------------- S8 : l'assiette vide (beat 08) ---------------- */

/** Les trois katakana tirés de la pluie, en très grand : [x, y, numéro]. */
const BIG: [number, number, number][] = [
  [72, 108, 1],
  [102, 108, 14],
  [132, 108, 8],
];

/**
 * Beat 08 : Uto en toque, l'assiette vide, devant l'écran qui pleut un code illisible ; à `no` (« aucune »), un « ? » ;
 * aux instants de `marks`, trois katakana grossissent sur l'écran (les traits simples).
 */
export const chefScene = (o: {no: number; marks: [number, number, number]}): Scene => ({
  id: 'mx:chef',
  draw: (ctx, e) => {
    rect(ctx, 'stage1', 0, 0, W, 199);
    halo(ctx, 110, 122, 74);
    rect(ctx, 'wood2', 0, 170, W, 29);
    rect(ctx, 'wood1', 0, 170, W, 2);
    rect(ctx, 'stage1', 0, 199, W, 121);
    crt(ctx, 60, 82, 110, 80, (_sx, sy, _sw, sh) => {
      codeRain(ctx, ambient(100, e.sec), sy + sh);
      BIG.forEach(([x, y, n], i) => {
        const p = prog(e.sec, o.marks[i], 0.16);
        if (p <= 0) return;
        const d = Math.round((1 - backOut(p)) * 5);
        aRect(ctx, 'mxNight', 0.9, x - 4, y - 4, 28, 28);
        kana(ctx, n, x - d, y - d, 'mxGlow', 4);
      });
    });
    uto(ctx, e, 30, FEET, {hold: 'plate', toque: true});
    const p = prog(e.sec, o.no, 0.2);
    if (p > 0) glyphs(ctx, '?', 26, Math.round(lerp(118, 108, backOut(p))), 'cream', 3);
    vignette(ctx, 0.3);
  },
  spans: () => [
    {what: 'point d’interrogation', start: o.no, end: o.no + 0.2},
    {what: 'grands katakana', start: o.marks[0], end: o.marks[2] + 0.16},
  ],
});

/* ---------------- S9 : le livre qui se referme (beat 09) ---------------- */

const TOP = 112;
const CLOSE = 0.6;

/** Le livre fermé, couverture sans titre : (x, y) = coin haut gauche, `w` × 84. */
const closed = (ctx: Ctx, x: number, y: number, w: number, label: boolean) => {
  rect(ctx, 'r3', x - 1, y - 1, w + 6, 88);
  rect(ctx, 'wall', x + 2, y + 2, w + 2, 84); // les pages
  rect(ctx, 'wallShade', x + 2, y + 83, w + 2, 1);
  rect(ctx, 'velvetDark', x, y, w, 82);
  rect(ctx, 'velvetRed', x + 7, y + 2, w - 9, 78);
  if (w < 56) return;
  for (const [cx, cy] of [[x + w - 7, y + 2], [x + w - 7, y + 75]]) rect(ctx, 'blond', cx, cy, 5, 5);
  if (label) {
    rect(ctx, 'blond', x + 17, y + 18, w - 28, 34);
    rect(ctx, 'cream', x + 19, y + 20, w - 32, 30);
  }
};

/**
 * Beat 09 : le livre de recettes ouvert se referme à `shut` (« refuse ») : couverture sans titre ;
 * à `ask` (« nommer »), un « ? » sur l'étiquette vide ; à `shine` (« dernier »), il scintille.
 */
export const closingScene = (o: {shut: number; ask: number; shine: number}): Scene => ({
  id: 'mx:closing',
  draw: (ctx, e) => {
    rect(ctx, 'stage1', 0, 0, W, 180);
    halo(ctx, 90, 136, 80);
    table(ctx, 180);
    const p = easeInOut(prog(e.sec, o.shut, CLOSE));
    const open = () => {
      cookbook(ctx, TOP);
      maki(ctx, BOOK.x + 23, TOP + 17, 15);
      maki(ctx, BOOK.x + 55, TOP + 14, 14);
      maki(ctx, BOOK.x + 39, TOP + 33, 18);
    };
    if (p <= 0) open();
    else if (p < 0.5) {
      // la page de droite se soulève et passe par-dessus le pli : on ne garde que la moitié gauche, puis le volet
      const half = BOOK.w / 2;
      const cx = BOOK.x + half;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, cx, 320);
      ctx.clip();
      open();
      ctx.restore();
      const w = Math.max(2, Math.round(half * (1 - p * 2)));
      rect(ctx, 'r3', cx - 1, TOP + 1 - Math.round(p * 16), w + 6, 82);
      rect(ctx, 'velvetDark', cx, TOP + 2 - Math.round(p * 16), w + 4, 80);
    } else {
      // la couverture retombe sur la page de gauche, le livre revient au centre et se dresse
      const q = (p - 0.5) * 2;
      const w = Math.round(lerp(BOOK.w / 2, 72, q));
      closed(ctx, Math.round(lerp(BOOK.x + BOOK.w / 2 - 6 - w * q, 54, q)), Math.round(lerp(TOP, 94, q)), Math.max(6, Math.round(w * Math.min(1, q * 1.4))), q > 0.8);
    }
    const ask = prog(e.sec, o.ask, 0.2);
    if (ask > 0 && p >= 1) glyphs(ctx, '?', 88, Math.round(lerp(104, 119, backOut(ask))), 'velvetRed', 3);
    const s = prog(e.sec, o.shine, 0.5);
    if (s > 0) {
      [[50, 96], [130, 104], [58, 170], [126, 168], [92, 84]].forEach(([x, y], i) => {
        const r = Math.round(Math.sin((Math.PI / 2) * Math.min(1, Math.max(0, s * 1.5 - i * 0.1))) * 5);
        if (r > 0) star(ctx, x, y, r);
      });
    }
    vignette(ctx, 0.3);
  },
  spans: () => [
    {what: 'livre refermé', start: o.shut, end: o.shut + CLOSE},
    {what: 'point d’interrogation', start: o.ask, end: o.ask + 0.2},
    {what: 'scintillement', start: o.shine, end: o.shine + 0.5},
  ],
  sfx: () => [{at: o.shut + CLOSE - 0.05, name: 'pop'}],
});

/* ---------------- S10 : la salle de cinéma (beat 10) ---------------- */

/** Uto vu de dos, tête et épaules (16 × 17, dessiné au zoom 3) : le casque autour du cou, l'écharpe sur la nuque. */
const BACK = [
  '....hhhhhhhh....',
  '...hhhhhhhhhh...',
  '..hhhhhhhhhhhh..',
  '..hhhhhghhhhhh..',
  '..hhhhhhhhhhhh..',
  '.shhhhhhhhhhhhs.',
  '.shhhhhhhhhhhhs.',
  '..hhhhhhhhhhhh..',
  '..ghhhhhhhhhhg..',
  '...ggssssssgg...',
  '..iissssssssii..',
  '..riSSSSSSSSir..',
  '...SSSSSSSSSS...',
  '.YYYYdSSdYYYYYY.',
  'YYYYYSSSYYYYYYYY',
  'yYYYYSSdYYYYYYYy',
  'yYYYYSdYYYYYYYYy',
];
const LEGEND = {h: 'wood2', g: 'wood3', s: 'skin1', i: 'ink', r: 'r4', S: 'accent', d: 'accentShade', Y: 'r4', y: 'r1'} as const;

/** Rangée d'Uto, au premier plan : haut des dossiers et largeur d'un fauteuil. */
const SEAT_TOP = 182;
const SEAT_W = 56;
const BX = 80; // axe d'Uto
const RISE = 0.35;

/** Le bras levé : manche, main, baguettes et le maki attrapé ; `dy` = encore caché derrière le fauteuil. */
const arm = (ctx: Ctx, dy: number) => {
  for (let i = 0; i <= 24; i++) {
    const x = BX + 18 + i;
    const y = SEAT_TOP + 4 - i + dy;
    rect(ctx, 'r1', x - 4, y, 10, 4);
    rect(ctx, 'r4', x - 4, y - 2, 8, 4);
  }
  const hx = BX + 42;
  const hy = SEAT_TOP - 24 + dy;
  for (const [ox, oy] of [[0, 0], [5, 2]]) {
    for (let i = 0; i <= 28; i++) rect(ctx, 'ply1', Math.round(hx + ox - i * 0.45), hy + oy - i, 2, 2);
  }
  maki(ctx, hx - 10, hy - 34, 9);
  ellipse(ctx, 'skin2', hx + 2, hy, 6, 6);
  ellipse(ctx, 'skin1', hx + 1, hy - 1, 5, 5);
};

/**
 * Beat 10 : on est derrière Uto, assis dans la salle face à la pluie de code ; à `food`, les makis tombent
 * à l'écran et Uto en lève un au bout de ses baguettes.
 */
export const hallEndScene = (o: {food: number}): Scene => ({
  id: 'mx:hall',
  draw: (ctx, e) => {
    drawCinemaHall(ctx, e, {
      glow: 0.9,
      screen: (c, env, r) => {
        codeRain(c, ambient(100, env.sec), r.y + r.h);
        const t = env.sec - o.food;
        if (t < 0) return;
        [12, 32, 104, 126].forEach((x, i) => {
          const y = r.y - 8 + Math.floor((t * (34 + hash2(i, 81) * 20) + hash2(i, 82) * 50) % (r.h + 16));
          maki(c, r.x + x, y, 7);
        });
      },
    });
    const p = prog(e.sec, o.food, RISE);
    if (p > 0) arm(ctx, Math.round((1 - backOut(p)) * 46));
    const bob = Math.floor(Math.floor((e.f / 30) * 8) / 4) % 2;
    const top = SEAT_TOP - 49 + bob;
    ctx.save();
    ctx.translate(BX - 24, top);
    ctx.scale(3, 3);
    drawSprite(ctx, BACK, LEGEND, 0, 0);
    ctx.restore();
    // liseré de la lumière verte de l'écran sur le haut de la silhouette
    for (let col = 0; col < 16; col++) {
      const row = BACK.findIndex((l) => l[col] !== '.');
      if (row >= 0) aRect(ctx, 'mxGreen', 0.75, BX - 24 + col * 3, top + row * 3, 3, 1);
    }
    // la rangée d'Uto : fauteuils vus de dos, qui cachent le bas du corps (immobile sous les sous-titres)
    rect(ctx, 'stage1', 0, SEAT_TOP + 6, W, 320 - SEAT_TOP - 6); // l'ombre entre et sous les fauteuils
    for (let x = BX - SEAT_W / 2 - SEAT_W; x < W; x += SEAT_W) {
      rect(ctx, 'velvetDark', x + 3, SEAT_TOP, SEAT_W - 6, 66);
      rect(ctx, 'velvetDark', x + 6, SEAT_TOP + 66, SEAT_W - 12, 3); // bas du dossier arrondi
      rect(ctx, 'velvetRed', x + 5, SEAT_TOP, SEAT_W - 10, 4);
      rect(ctx, 'velvetRed', x + 8, SEAT_TOP + 9, SEAT_W - 16, 2); // couture
      for (const cx of [x + 3, x + SEAT_W - 5]) rect(ctx, 'stage1', cx, SEAT_TOP, 2, 2);
      for (const ax of [x, x + SEAT_W - 3]) rect(ctx, 'stage2', ax, SEAT_TOP + 40, 3, 40); // accoudoirs
      aRect(ctx, 'mxGreen', 0.35, x + 5, SEAT_TOP, SEAT_W - 10, 1);
    }
    vignette(ctx, 0.3);
    if (e.sec >= o.food + RISE) star(ctx, BX + 46, SEAT_TOP - 66, 2);
  },
  spans: () => [{what: 'bras levé avec le maki', start: o.food, end: o.food + RISE}],
});
