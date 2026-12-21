import {Ctx, rect, W} from '../../../../engine/core/pixel/draw';
import {drawBig} from '../../../../engine/themes/cinema/scenes';
import type {Env} from '../../../../engine/core/types';
import './skin';

export const FLOOR = 190;

/** L'atelier des accessoires : mur de planches, halo chaud, plancher (fixe). */
export const workshop = (ctx: Ctx) => {
  rect(ctx, 'stage1', 0, 0, W, FLOOR);
  for (let x = 0; x < W; x += 18) rect(ctx, 'stage2', x, 0, 1, FLOOR);
  ctx.globalAlpha = 0.07;
  for (let i = 0; i < 6; i++) rect(ctx, 'spot2', 50 - i * 8, 40 + i * 6, 80 + i * 16, FLOOR - 40 - i * 6);
  ctx.globalAlpha = 1;
  rect(ctx, 'wood2', 0, FLOOR, W, 320 - FLOOR);
  rect(ctx, 'wood1', 0, FLOOR, W, 2);
  for (let y = FLOOR + 10; y < 320; y += 10) rect(ctx, 'wood3', 0, y, W, 1);
};

/** Uto accessoiriste, zoom 2, avec son tablier ; `tool` : ce qu'il tient dans la main droite. */
export const uto = (ctx: Ctx, e: Env, x: number, y: number, o: {walk?: boolean; flip?: boolean; tool?: 'brush' | 'shaver' | 'none'} = {}) => {
  drawBig(ctx, x, y, {age: 'adult', outfit: 'propMaster', skin: 1, t: e.f, anim: o.walk ? 'walk' : 'idle', flip: o.flip});
  rect(ctx, 'wood1', x - 8, y - 16, 16, 9);
  rect(ctx, 'wood2', x - 8, y - 16, 16, 2);
  rect(ctx, 'wood3', x - 1, y - 14, 2, 7);
  const dir = o.flip ? -1 : 1;
  const hx = x + dir * 15;
  if (o.tool === 'brush') {
    rect(ctx, 'wood1', hx - 1, y - 22, 3, 10);
    rect(ctx, 'oilskin', hx - 2, y - 28, 5, 6);
  }
  if (o.tool === 'shaver') {
    rect(ctx, 'metal2', hx - 4, y - 18, 9, 8);
    rect(ctx, 'metal1', hx - 4 + (e.f % 2), y - 10, 9, 3);
  }
};
