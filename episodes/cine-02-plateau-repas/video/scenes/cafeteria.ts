import {aRect, Ctx, ellipse, rect} from '../../../../engine/core/pixel/draw';
import type {ScreenRect} from '../../../../engine/themes/cinema';

/*
 * Le décor de cantine du lycée, d'après les captures : plafond gris, suspensions, murs beiges, grandes baies lumineuses,
 * une affiche orange au mur, élèves en silhouettes. Dessiné dans un rectangle (écran ou plein cadre).
 */
export const drawCafeteria = (ctx: Ctx, r: ScreenRect) => {
  const {x, y, w, h} = r;
  rect(ctx, 'hazeWarm', x, y, w, h);
  // plafond gris et suspensions
  const ceil = Math.round(h * 0.22);
  rect(ctx, 'wallShade', x, y, w, ceil);
  rect(ctx, 'r5', x, y + ceil - 1, w, 1);
  for (let i = x + 14; i < x + w; i += 44) {
    rect(ctx, 'r1', i, y, 1, ceil - 2);
    ellipse(ctx, 'snow', i, y + ceil, 4, 2);
  }
  // grandes baies lumineuses
  const wy = y + ceil + Math.round(h * 0.18);
  rect(ctx, 'snow2', x + 10, wy, w - 20, 7);
  for (let i = x + 12; i < x + w - 12; i += 22) rect(ctx, 'sky1', i, wy + 1, 18, 4);
  // affiche orange
  rect(ctx, 'dusk2', x + w - 18, wy + 12, 8, 10);
  rect(ctx, 'sun', x + w - 16, wy + 15, 4, 4);
  // sol clair (le plateau noir doit s'en détacher)
  const fy = y + Math.round(h * 0.72);
  rect(ctx, 'snow2', x, fy, w, y + h - fy);
  rect(ctx, 'wallShade', x, fy, w, 1);
  // le décor est un peu éteint pour que le plateau et la nourriture ressortent
  aRect(ctx, 'stage1', 0.3, x, y, w, h);
};
