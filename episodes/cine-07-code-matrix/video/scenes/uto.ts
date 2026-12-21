import {Ctx, ellipse, rect} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {drawBig} from '../../../../engine/themes/cinema';
import {brush} from './props';
import './skin';

/**
 * Uto « Copiste de la Matrice » au zoom 2, pieds en (x, feet) : sweat gris, casque de walkman autour du cou.
 * `hold` : pinceau, assiette vide ou baguettes (rien par défaut) ; `toque` : la toque de cuisinier.
 */
export const uto = (ctx: Ctx, e: Env, x: number, feet: number, o: {hold?: 'brush' | 'plate'; toque?: boolean} = {}) => {
  drawBig(ctx, x, feet, {outfit: 'mxCopyist', skin: 1, age: 'adult', t: e.f, glow: e.glow});
  const bob = Math.floor(Math.floor((e.f / 30) * 8) / 4) % 2; // même respiration que le rig
  ctx.save();
  ctx.translate(x, feet + bob * 2);
  ctx.scale(2, 2);
  // le casque : deux oreillettes de part et d'autre du cou, le fil qui descend au walkman
  for (const cx of [-7, 4]) {
    rect(ctx, 'ink', cx, -11, 3, 4);
    rect(ctx, 'r4', cx + 1, -10, 1, 2);
  }
  rect(ctx, 'ink', 5, -7, 1, 3);
  rect(ctx, 'metal2', 4, -5, 3, 3);
  if (o.toque) {
    // toque haute à plis, bandeau sur le front
    ellipse(ctx, 'wallShade', -3, -26, 4, 4);
    ellipse(ctx, 'wallShade', 3, -26, 4, 4);
    ellipse(ctx, 'snow', 0, -28, 5, 4);
    rect(ctx, 'snow', -5, -27, 10, 5);
    for (const lx of [-3, 0, 3]) rect(ctx, 'wallShade', lx, -26, 1, 4);
    rect(ctx, 'snow', -5, -22, 10, 2);
    rect(ctx, 'wallShade', -5, -20, 10, 1);
  }
  ctx.restore();
  const hx = x + 14;
  const hy = feet - 12;
  if (o.hold === 'brush') brush(ctx, hx - 2, hy + 6, 24);
  if (o.hold === 'plate') {
    ellipse(ctx, 'r3', hx + 8, hy, 14, 5);
    ellipse(ctx, 'snow', hx + 8, hy - 1, 13, 4);
    ellipse(ctx, 'snow2', hx + 8, hy - 1, 8, 2);
  }
};
