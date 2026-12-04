import {PalKey} from '../../../core/palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, pixelate, px, rect, W} from '../../../core/pixel/draw';
import type {Env} from '../../../core/types';
import {drawActors} from '../../../core/scenes/actors';
import {ACTION_BOTTOM, ambient, bands, cloud, clouds, gable, gull, house, ridge, rock, skyDay, specks, vignette} from '../../../core/scenes/shapes';
import {boat, fgRocks, fgSwell, ring, sea} from './shapes';

/* ================================================================== ocean (distance) */
export const drawOcean = (ctx: Ctx, e: Env, c0: number, c1: number) => {
  const cx = 90;
  const cy = 156;
  rect(ctx, 'sea3', 0, 0, W, H);
  ellipse(ctx, 'sea2', cx, cy, 150, 110);
  ellipse(ctx, 'sea1', cx, cy, 100, 64);
  ellipse(ctx, 'seaLight', cx, cy, 58, 26);
  // glints and cloud shadows
  for (let i = 0; i < 34; i++) {
    const y = 80 + Math.round(hash2(i, 4) * 170);
    const g = ambient(y, e.lt);
    const x = Math.round(((hash2(i, 3) * W + g * (2 + (i % 4))) % W));
    if (Math.floor(g * 2 + i) % 3) rect(ctx, 'seaLight', x, y, 3 + (i % 3), 1);
  }
  for (let i = 0; i < 3; i++) {
    const x = ((hash2(i, 12) * (W + 80) + ambient(90 + i * 55 + 14, e.lt) * 5) % (W + 80)) - 40;
    aRect(ctx, 'sea3', 0.3, x, 90 + i * 55, 60, 14);
  }
  const t = easeOut(clamp((e.lt - c0) / (c1 - c0)));
  const rx = t * 78;
  const ry = t * 34;
  const off = Math.floor(e.f / 3);
  if (t > 0) {
    ring(ctx, 'cream', cx, cy, rx, ry, 3, off);
    ring(ctx, 'cream', cx, cy, rx + 1, ry + 1, 3, off);
  }
  // Sainte-Hélène at the edge of the circle
  const sx = cx + Math.round(78 * Math.cos(-0.35));
  const sy = cy + Math.round(34 * Math.sin(-0.35));
  ellipse(ctx, 'seaLight', sx, sy, 11, 6);
  ellipse(ctx, 'g2', sx, sy, 7, 3);
  ellipse(ctx, 'g1', sx - 1, sy - 1, 4, 2);
  rect(ctx, 'r1', sx + 2, sy - 3, 3, 2);
  // Uto's islet, surf foam
  ellipse(ctx, 'seaLight', cx, 178, 44, 13);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + e.lt * 0.4;
    if (i % 3) px(ctx, 'foam', cx + Math.cos(a) * 40, 178 + Math.sin(a) * 11);
  }
  ellipse(ctx, 'hazeWarm', cx, 177, 36, 10);
  ellipse(ctx, 'g1', cx, 175, 32, 8);
  ellipse(ctx, 'g0', cx - 3, 173, 24, 5);
  rock(ctx, 52, 178, 10, 6);
  rock(ctx, 130, 179, 8, 5);
  px(ctx, 'snow', 70, 176);
  px(ctx, 'oilskin', 112, 177);
};

