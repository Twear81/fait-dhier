import {aRect, Ctx, ellipse, line, px, rect} from '../../../../engine/core/pixel/draw';

/* Le plateau et les quatre aliments (pomme, sandwich, brique de lait, gelée), dessinés à l'échelle de la grille, (x, y) = centre. */

/** Pomme rouge, rayon 5, tige et feuille. */
export const apple = (ctx: Ctx, x: number, y: number) => {
  ellipse(ctx, 'redShade', x, y + 1, 5, 5);
  ellipse(ctx, 'roofRed', x - 1, y, 4, 4);
  rect(ctx, 'redShade', x, y - 5, 1, 1);
  rect(ctx, 'wood3', x, y - 7, 1, 3);
  rect(ctx, 'g2', x + 1, y - 7, 3, 1);
  rect(ctx, 'g3', x + 2, y - 6, 2, 1);
  rect(ctx, 'cream', x - 3, y - 2, 2, 1);
  px(ctx, 'cream', x - 3, y - 1);
};

/** Sandwich en triangle (pain, salade, tomate), 14 × 9. */
export const sandwich = (ctx: Ctx, x: number, y: number) => {
  for (let r = 0; r < 9; r++) {
    const w = 14 - Math.round(r * 1.4);
    const k = r === 3 ? 'g1' : r === 5 ? 'roofRed' : r === 0 || r === 8 ? 'sep2' : 'blond';
    rect(ctx, k, x - 7, y + 4 - r, w, 1);
  }
  rect(ctx, 'sep2', x - 7, y - 4, 1, 9);
};

/** Brique de lait (pignon), 8 × 13. */
export const milk = (ctx: Ctx, x: number, y: number) => {
  rect(ctx, 'snow2', x - 4, y - 3, 8, 10);
  rect(ctx, 'snow', x - 4, y - 3, 6, 10);
  rect(ctx, 'navy', x - 3, y, 5, 4);
  rect(ctx, 'cream', x - 2, y + 1, 3, 1);
  for (let r = 0; r < 3; r++) rect(ctx, r === 2 ? 'snow2' : 'snow', x - 3 + r, y - 4 - r, 6 - 2 * r, 1);
  rect(ctx, 'snow2', x - 1, y - 7, 2, 1);
};

/** Cube de gelée verte, 11 × 10, qui tremble (wob = décalage de la face du haut). */
export const jello = (ctx: Ctx, x: number, y: number, wob = 0) => {
  rect(ctx, 'jelloShade', x - 5, y - 3, 11, 9);
  rect(ctx, 'jello', x - 5, y - 3, 8, 8);
  rect(ctx, 'jello', x - 5 + wob, y - 5, 11, 3);
  rect(ctx, 'cream', x - 3 + wob, y - 5, 3, 1);
  px(ctx, 'cream', x - 4, y - 1);
  aRect(ctx, 'cream', 0.35, x - 4, y, 1, 3);
};

/** Plateau de cantine vu un peu de dessus et incliné : surface (3 lignes), bord avant (2 lignes), `w` de large, pente `slope`. (x, y) = centre. */
export const tray = (ctx: Ctx, x: number, y: number, w = 50, slope = -0.18) => {
  for (let i = 0; i < w; i++) {
    const yy = Math.round(y + (i - w / 2) * slope);
    const xx = x - w / 2 + i;
    const edge = i === 0 || i === w - 1;
    rect(ctx, 'trayShade', xx, yy - 1, 1, 1); // rebord arrière
    rect(ctx, edge ? 'trayShade' : 'tray', xx, yy, 1, 3); // surface
    rect(ctx, 'trayShade', xx, yy + 3, 1, 2); // bord avant
    if (i > 1 && i < w - 2 && i % 9 === 4) px(ctx, 'spot2', xx, yy); // reflets
  }
};

/** Traits de vitesse (au-dessus de l'objet qui tombe). */
export const speed = (ctx: Ctx, x: number, y: number, n = 3) => {
  for (let i = 0; i < n; i++) line(ctx, 'spot1', x - 4 + i * 4, y - 6 - (i % 2) * 2, x - 4 + i * 4, y - 9 - (i % 2) * 2);
};
