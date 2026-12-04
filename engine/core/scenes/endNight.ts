import {PalKey} from '../palette';
import {aRect, Ctx, ellipse, H, hash2, px, rect, W} from '../pixel/draw';
import type {Env} from '../types';
import {drawActors} from './actors';
import {ridge, specks} from './shapes';

export const drawEnd = (ctx: Ctx, e: Env, hideAt: number) => {
  const k: PalKey[] = ['nightA', 'nightA', 'nightB', 'nightB', 'nightC', 'nightC'];
  k.forEach((c, i) => rect(ctx, c, 0, Math.round(i * 24), W, 25));
  for (let i = 0; i < 70; i++) {
    const tw = Math.floor(e.f / 14 + i) % 5;
    if (tw) px(ctx, tw === 1 ? 'sky4' : 'sky2', Math.round(hash2(i, 1) * W), Math.round(hash2(i, 2) * 130));
  }
  aRect(ctx, 'haze', 0.14, 112, 36, 40, 40);
  ellipse(ctx, 'haze', 132, 56, 10, 10);
  ellipse(ctx, 'nightC', 129, 54, 8, 8);
  ridge(ctx, 'nightC', 168, 26, 0.9, 0.05, 'sky4');
  ridge(ctx, 'nightB', 176, 16, 3.5, 0.08, 'nightC');
  rect(ctx, 'nightA', 0, 180, W, H - 180);
  ellipse(ctx, 'nightB', 90, 178, 60, 9);
  ellipse(ctx, 'nightC', 90, 176, 56, 6);
  specks(ctx, e.f, 18, 'sun', 100, 240, 3, -6, 13);
  if (e.sec < hideAt) drawActors(ctx, e, 'nightA');
  for (let x = 0; x < W; x += 4) rect(ctx, 'nightA', x, 254 - Math.round(hash2(x, 3) * 8), 2, 70);
};

