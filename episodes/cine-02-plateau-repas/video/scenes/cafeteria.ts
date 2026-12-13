import {aRect, Ctx, rect} from '../../../../engine/core/pixel/draw';
import type {ScreenRect} from '../../../../engine/themes/cinema';

/* Le décor de cantine du lycée, en fond : néons, murs carrelés, frise, tables. Dessiné dans un rectangle (écran ou plein cadre). */

export const drawCafeteria = (ctx: Ctx, r: ScreenRect) => {
  const {x, y, w, h} = r;
  rect(ctx, 'wall', x, y, w, h);
  // néons au plafond
  rect(ctx, 'wallShade', x, y, w, 6);
  for (let i = x + 8; i < x + w; i += 34) {
    rect(ctx, 'snow', i, y + 2, 20, 2);
    aRect(ctx, 'spot1', 0.25, i - 4, y + 4, 28, 6);
  }
  // carrelage (moitié basse du mur) et frise
  const tile = y + Math.round(h * 0.42);
  rect(ctx, 'roofGreen', x, tile - 3, w, 2);
  rect(ctx, 'sky2', x, tile, w, h - tile + y);
  for (let yy = tile + 5; yy < y + h; yy += 6) rect(ctx, 'sky3', x, yy, w, 1);
  for (let xx = x + 3; xx < x + w; xx += 6) rect(ctx, 'sky3', xx, tile, 1, h - tile + y);
  // tables lointaines (silhouettes) en bas
  const ty = y + h - 12;
  for (let xx = x - 6; xx < x + w; xx += 46) {
    rect(ctx, 'slate', xx, ty, 34, 3);
    rect(ctx, 'r1', xx + 3, ty + 3, 2, 9);
    rect(ctx, 'r1', xx + 29, ty + 3, 2, 9);
  }
  // le décor est un peu éteint pour que le plateau et la nourriture ressortent
  aRect(ctx, 'stage1', 0.35, x, y, w, h);
};
