import {aRect, Ctx, ellipse, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient} from '../../../../engine/core/scenes/shapes';

/*
 * L'intérieur d'une voiture tout-terrain générique, la nuit, sous la pluie : pare-brise sur la jungle,
 * tableau de bord en bas. Aucune couleur ni aucun logo du parc du film.
 */

/** Haut du tableau de bord (les objets sont posés dessus). */
export const DASH_Y = 178;

/** La jungle de nuit sous la pluie (ciel, troncs, fougères), jusqu'à `bottom`. */
export const drawJungle = (ctx: Ctx, f: number, bottom = DASH_Y) => {
  rect(ctx, 'nightA', 0, 0, W, 80);
  rect(ctx, 'nightB', 0, 80, W, bottom - 80);
  for (const [x, w] of [[14, 7], [58, 5], [104, 9], [150, 6]] as const) rect(ctx, 'jungle1', x, 40, w, bottom - 40);
  // fougères au premier plan de la jungle
  for (let i = 0; i < 12; i++) {
    const x = Math.round(hash2(i, 4) * W);
    ellipse(ctx, i % 2 ? 'jungle2' : 'jungle1', x, bottom - 4 - Math.round(hash2(i, 5) * 10), 12, 8);
  }
  // pluie (zone d'action seulement)
  for (let i = 0; i < 40; i++) {
    const x = Math.round((hash2(i, 1) * W + ambient(0, f) * 0.6) % W);
    const y = Math.round((hash2(i, 2) * bottom + ambient(0, f) * 5) % bottom);
    aRect(ctx, 'rain', 0.35, x, y, 1, 3);
  }
};

/** Habitacle : toit, montants du pare-brise, rétroviseur, gouttes sur la vitre, tableau de bord (fixe sous les sous-titres). */
const cabin = (ctx: Ctx) => {
  rect(ctx, 'stage1', 0, 0, W, 16);
  for (let y = 16; y < DASH_Y; y++) {
    const w = 6 + Math.round((y - 16) * 0.1);
    rect(ctx, 'stage1', 0, y, w, 1);
    rect(ctx, 'stage1', W - w, y, w, 1);
  }
  rect(ctx, 'stage2', W / 2 - 1, 16, 2, 6); // tige du rétroviseur
  rect(ctx, 'stage1', W / 2 - 12, 22, 24, 7);
  rect(ctx, 'stage3', W / 2 - 11, 23, 22, 1);
  for (let i = 0; i < 18; i++) px(ctx, 'sky3', 10 + Math.round(hash2(i, 7) * (W - 20)), 30 + Math.round(hash2(i, 8) * (DASH_Y - 40)));
  // tableau de bord
  rect(ctx, 'stage3', 0, DASH_Y, W, 2);
  rect(ctx, 'stage2', 0, DASH_Y + 2, W, 320 - DASH_Y - 2);
  rect(ctx, 'stage1', 0, DASH_Y + 14, W, 1);
  for (const x of [26, 140]) {
    ellipse(ctx, 'stage1', x, DASH_Y + 40, 9, 7); // compteurs, lueur faible (sous les sous-titres : fixes)
    aRect(ctx, 'chromaGreen', 0.25, x - 6, DASH_Y + 36, 12, 6);
  }
  // volant (bas, décor fixe)
  ellipse(ctx, 'stage1', 40, 290, 46, 34);
  ellipse(ctx, 'stage2', 40, 292, 38, 26);
  line(ctx, 'stage1', 40, 292, 86, 300);
};

export const drawCar = (ctx: Ctx, f: number) => {
  drawJungle(ctx, f);
  cabin(ctx);
};
