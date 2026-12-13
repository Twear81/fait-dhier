import {aRect, Ctx, ellipse, px, rect} from '../../../../engine/core/pixel/draw';

/*
 * Le plateau et les quatre aliments, d'après les captures de la scène : plateau noir, pomme rouge,
 * sandwich carré (deux tranches) sur une assiette en carton blanche, brique de lait bleue à pignon blanc,
 * gelée verte dans un bol blanc. (x, y) = centre, à l'échelle de la grille (les scènes les dessinent au zoom 2).
 */

/** Pomme rouge, rayon 5, tige et reflet. */
export const apple = (ctx: Ctx, x: number, y: number) => {
  ellipse(ctx, 'redShade', x, y + 1, 5, 5);
  ellipse(ctx, 'roofRed', x - 1, y, 4, 4);
  rect(ctx, 'wood3', x, y - 6, 1, 2);
  rect(ctx, 'cream', x - 3, y - 2, 2, 1);
  px(ctx, 'cream', x - 3, y - 1);
};

/** Sandwich carré (deux tranches de pain de mie) posé sur une assiette en carton blanche, 16 × 9. */
export const sandwich = (ctx: Ctx, x: number, y: number) => {
  ellipse(ctx, 'snow2', x, y + 4, 8, 2);
  ellipse(ctx, 'snow', x, y + 3, 8, 2);
  rect(ctx, 'sep3', x - 6, y - 4, 12, 7);
  rect(ctx, 'blond', x - 5, y - 4, 10, 3);
  rect(ctx, 'sep2', x - 6, y - 1, 12, 1); // la jointure des deux tranches
  rect(ctx, 'blond', x - 5, y, 10, 2);
};

/** Brique de lait bleue à pignon blanc, 8 × 12. */
export const milk = (ctx: Ctx, x: number, y: number) => {
  rect(ctx, 'navy', x - 4, y - 3, 8, 10);
  rect(ctx, 'chromaBlue', x - 4, y - 3, 6, 10);
  rect(ctx, 'snow', x - 3, y + 1, 3, 3); // étiquette blanche
  for (let r = 0; r < 3; r++) rect(ctx, r === 2 ? 'snow2' : 'snow', x - 4 + r, y - 4 - r, 8 - 2 * r, 1);
  rect(ctx, 'snow2', x - 1, y - 7, 2, 1);
};

/** Gelée verte dans un bol blanc, 14 × 8 (wob = la gelée tremble). */
export const jello = (ctx: Ctx, x: number, y: number, wob = 0) => {
  ellipse(ctx, 'jelloShade', x + wob, y - 2, 5, 3);
  ellipse(ctx, 'jello', x - 1 + wob, y - 3, 4, 2);
  px(ctx, 'cream', x - 2 + wob, y - 4);
  rect(ctx, 'snow', x - 7, y - 1, 14, 2); // bord du bol
  rect(ctx, 'snow2', x - 6, y + 1, 12, 2);
  rect(ctx, 'snow2', x - 4, y + 3, 8, 1);
  aRect(ctx, 'bw3', 0.4, x - 6, y + 2, 12, 1);
};

/** Plateau de cantine noir, vu un peu de dessus et incliné : surface (3 lignes), bord avant (2 lignes), `w` de large, pente `slope`. (x, y) = centre. */
export const tray = (ctx: Ctx, x: number, y: number, w = 50, slope = -0.18) => {
  for (let i = 0; i < w; i++) {
    const yy = Math.round(y + (i - w / 2) * slope);
    const xx = x - w / 2 + i;
    const edge = i === 0 || i === w - 1;
    rect(ctx, 'metal1', xx, yy - 1, 1, 1); // rebord arrière, accroche la lumière
    rect(ctx, edge ? 'stage3' : 'stage2', xx, yy, 1, 3); // surface
    rect(ctx, 'ink', xx, yy + 3, 1, 2); // bord avant
    if (i > 1 && i < w - 2 && i % 9 === 4) px(ctx, 'metal1', xx, yy); // reflets
  }
};
