import {Ctx, ellipse, H, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';

/*
 * S8 (beat 09): the visa ballot as an arcade lottery cabinet in a dim hall. Balls tumble in the globe;
 * the queue of applicants behind Uto grows with the counter (actors given by the beat).
 */
export const FLOOR = 190;
export const CAB = {x: 90, top: 112};

export const drawBallot = (ctx: Ctx, e: Env) => {
  rect(ctx, 'nightB', 0, 0, W, FLOOR);
  rect(ctx, 'nightC', 0, 60, W, FLOOR - 60);
  for (let x = 6; x < W; x += 30) rect(ctx, 'nightB', x, 70, 2, FLOOR - 70); // wall panels
  rect(ctx, 'wood3', 0, FLOOR, W, H - FLOOR);
  rect(ctx, 'wood2', 0, FLOOR, W, 2);
  for (let i = 0; i < 12; i++) rect(ctx, 'wood2', Math.round(hash2(i, 9) * W), FLOOR + 6 + i * 9, 14, 1);
  // light pool under the cabinet
  ellipse(ctx, 'nightC', CAB.x, FLOOR + 3, 40, 5);

  const {x, top} = CAB;
  // cabinet
  rect(ctx, 'navy', x - 20, top, 40, FLOOR - top);
  rect(ctx, 'roofBlue', x - 20, top, 4, FLOOR - top);
  rect(ctx, 'sea3', x + 16, top, 4, FLOOR - top);
  rect(ctx, 'oilskin', x - 20, top, 40, 9); // marquee
  rect(ctx, 'oilskinShade', x - 20, top + 8, 40, 1);
  // screen with the globe
  rect(ctx, 'ink', x - 15, top + 13, 30, 28);
  ellipse(ctx, 'nightB', x, top + 27, 12, 12);
  ellipse(ctx, 'nightC', x - 3, top + 24, 6, 6);
  const t = ambient(top + 27, e.lt);
  for (let i = 0; i < 9; i++) {
    const a = t * (2.2 + (i % 3) * 0.7) + i * 0.7;
    const r = 4 + (i % 3) * 2.5;
    const bx = Math.round(x + Math.cos(a) * r);
    const by = Math.round(top + 27 + Math.sin(a * 1.3) * r);
    rect(ctx, (['cream', 'roofRed', 'roofGreen', 'oilskin'] as const)[i % 4], bx, by, 2, 2);
  }
  px(ctx, 'cream', x - 7, top + 19);
  // control panel + ball tray
  rect(ctx, 'sea3', x - 18, top + 45, 36, 8);
  rect(ctx, 'roofRed', x - 10, top + 47, 4, 3);
  rect(ctx, 'roofGreen', x + 6, top + 47, 4, 3);
  rect(ctx, 'ink', x - 6, top + 60, 12, 6);
  rect(ctx, 'cream', x - 1, top + 62, 2, 2);
};
