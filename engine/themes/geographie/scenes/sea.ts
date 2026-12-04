import {PalKey} from '../../../core/palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, pixelate, px, rect, W} from '../../../core/pixel/draw';
import type {Env} from '../../../core/types';
import {drawActors} from '../../../core/scenes/actors';
import {ACTION_BOTTOM, bands, cloud, clouds, gable, gull, house, ridge, rock, skyDay, specks, vignette} from '../../../core/scenes/shapes';
import {boat, fgRocks, fgSwell, ring, sea} from './shapes';

/* ================================================================== sea scenes */
export const drawShip = (ctx: Ctx, e: Env) => {
  const hy = 140;
  skyDay(ctx, hy);
  // sun + glow
  aRect(ctx, 'sun', 0.25, 118, 66, 50, 50);
  ellipse(ctx, 'sun', 143, 104, 12, 12);
  clouds(ctx, e.lt, 84);
  // far coast with the flat-topped Table Mountain
  ridge(ctx, 'farBlue', hy, 12, 2.2, 0.05);
  rect(ctx, 'midBlue', 6, hy - 14, 34, 14);
  rect(ctx, 'midBlue', 2, hy - 8, 6, 8);
  rect(ctx, 'farBlue', 6, hy - 14, 34, 1);
  sea(ctx, hy, e.lt, 143);
  // "no plane" sign
  const sx = 90;
  const sy = 104;
  ellipse(ctx, 'r3', sx, sy, 17, 17);
  ellipse(ctx, 'cream', sx, sy, 16, 16);
  ellipse(ctx, 'sky2', sx, sy, 13, 13);
  rect(ctx, 'r2', sx - 9, sy - 1, 18, 3);
  rect(ctx, 'r2', sx - 1, sy - 9, 3, 18);
  rect(ctx, 'r2', sx - 5, sy - 5, 3, 3);
  rect(ctx, 'r2', sx + 3, sy - 5, 3, 3);
  rect(ctx, 'r2', sx - 5, sy + 4, 3, 3);
  rect(ctx, 'r2', sx + 3, sy + 4, 3, 3);
  line(ctx, 'roofRed', sx - 12, sy - 12, sx + 12, sy + 12);
  line(ctx, 'roofRed', sx - 11, sy - 12, sx + 13, sy + 12);
  line(ctx, 'roofRed', sx - 12, sy - 11, sx + 12, sy + 13);
  // ship crossing, bobbing on the swell
  const t = clamp(e.lt / (e.beat.end - e.beat.start - 0.5));
  const x = lerp(-40, 220, t);
  const bob = Math.round(Math.sin(e.lt * 2.2) * 1.6);
  const wy = 178 + bob;
  for (let i = 0; i < 9; i++) rect(ctx, 'foam', Math.round(x - 52 - i * 8 + (e.f % 4)), wy - 1 + (i % 2) * 2, 5, 1);
  boat(ctx, x, wy, 96, {cabin: true, funnel: true, hull: 'r1', stripe: 'roofRed', mast: true});
  // smoke from the funnel
  for (let i = 0; i < 7; i++) {
    const age = ((e.lt * 0.6 + i / 7) % 1);
    aRect(ctx, 'snow2', 0.8 - age * 0.7, x + 38 - age * 36, wy - 36 - age * 14, 4 + age * 6, 3 + age * 3);
  }
  aRect(ctx, 'sea3', 0.5, x - 46, wy, 92, 3);
  specks(ctx, e.f, 14, 'foam', wy - 2, wy + 10, -8, 0, 3);
  gull(ctx, ((e.lt * 11 + 40) % 240) - 20, 90 + Math.sin(e.lt * 2) * 3, e.f);
  fgSwell(ctx, e.lt, 258);
  fgRocks(ctx, e.lt);
};

export const drawFishing = (ctx: Ctx, e: Env) => {
  const hy = 118;
  skyDay(ctx, hy);
  aRect(ctx, 'hazeWarm', 0.35, 0, hy - 30, W, 30);
  ellipse(ctx, 'sun', 38, 104, 11, 11);
  clouds(ctx, e.lt, 86);
  ridge(ctx, 'farBlue', hy, 8, 3.1, 0.05);
  for (let i = 0; i < 24; i++) rect(ctx, 'midBlue', 144 + i, hy - 10 + Math.abs(i - 12) * 0.7, 1, 10 - Math.abs(i - 12) * 0.7);
  sea(ctx, hy, e.lt, 38);
  gull(ctx, ((e.lt * 8) % 220) - 20, 96, e.f);
  gull(ctx, ((e.lt * 6 + 100) % 220) - 20, 108, e.f + 4);
  const sw = Math.round(Math.sin(e.lt * 1.7) * 2);
  const wy = 190 + sw;
  boat(ctx, 90, wy, 112, {hull: 'r1', stripe: 'roofBlue'});
  // lobster pot
  rect(ctx, 'r3', 118, wy - 21, 18, 11);
  rect(ctx, 'oilskinShade', 119, wy - 20, 16, 9);
  for (let i = 0; i < 6; i++) rect(ctx, 'r3', 120 + i * 3, wy - 20, 1, 9);
  rect(ctx, 'r3', 119, wy - 16, 16, 1);
  drawActors(ctx, e, 'r3', (a) => ({...a, y: a.y + sw}));
  // spray + wave front
  specks(ctx, e.f, 18, 'foam', wy - 6, wy + 4, 4, -10, 8);
  for (let x = 0; x < W; x++) {
    const y = wy - 4 + Math.round(Math.sin(x * 0.12 + e.lt * 2) * 2);
    rect(ctx, 'sea2', x, y, 1, 14);
    px(ctx, 'foam', x, y);
  }
  fgSwell(ctx, e.lt, 256);
  fgRocks(ctx, e.lt);
};

export const drawHarbour = (ctx: Ctx, e: Env) => {
  const hy = 132;
  skyDay(ctx, hy);
  clouds(ctx, e.lt, 90);
  ridge(ctx, 'farBlue', hy, 16, 0.8, 0.045);
  ridge(ctx, 'midBlue', hy, 8, 3.3, 0.08);
  for (let i = 0; i < 6; i++) {
    const hb = hy - (i % 2) * 2;
    rect(ctx, 'wall', 12 + i * 10, hb - 5, 7, 5);
    rect(ctx, 'wallShade', 17 + i * 10, hb - 5, 2, 5);
    gable(ctx, 15.5 + i * 10, hb - 5, 11, 4, i % 2 ? 'roofBlue' : 'roofRed');
  }
  sea(ctx, hy, e.lt, 60);
  // pier (3-tone planks) + posts with reflections
  rect(ctx, 'wood1', 96, 168, 84, 3);
  rect(ctx, 'wood2', 96, 171, 84, 4);
  rect(ctx, 'wood3', 96, 175, 84, 1);
  for (let i = 0; i < 7; i++) rect(ctx, 'wood3', 100 + i * 12, 176, 4, 18);
  for (let i = 0; i < 7; i++) aRect(ctx, 'sea3', 0.45, 100 + i * 12 + Math.round(Math.sin(e.lt * 2 + i)), 196, 4, 10);
  // sign (text overlay in DOM)
  rect(ctx, 'wood3', 110, 150, 4, 18);
  rect(ctx, 'wood3', 164, 150, 4, 18);
  rect(ctx, 'r3', 102, 118, 72, 34);
  rect(ctx, 'wood2', 103, 119, 70, 32);
  rect(ctx, 'wall', 105, 121, 66, 28);
  rect(ctx, 'wallShade', 105, 146, 66, 3);
  gull(ctx, ((e.lt * 5) % 200), 106 + Math.sin(e.lt * 2) * 2, e.f);
  px(ctx, 'snow', 112, 149);
  // gull perched on a post
  rect(ctx, 'snow', 163, 148, 3, 2);
  px(ctx, 'ink', 165, 148);
  const t = clamp(e.lt / (e.beat.end - e.beat.start - 0.5));
  const x = lerp(-30, 56, easeOut(clamp(t / 0.45)));
  const bob = Math.round(Math.sin(e.lt * 2) * 1.2);
  const wy = 190 + bob;
  for (let i = 0; i < 6; i++) rect(ctx, 'foam', Math.round(x - 50 - i * 6), wy - 1 + (i % 2) * 2, 4, 1);
  boat(ctx, x, wy, 84, {cabin: true, hull: 'r1', stripe: 'roofRed'});
  drawActors(ctx, e, 'r3', (a) => ({...a, x: x + a.x, y: a.y + bob}));
  for (let xx = 0; xx < W; xx++) {
    const y = wy - 3 + Math.round(Math.sin(xx * 0.1 + e.lt * 2) * 1.5);
    rect(ctx, 'sea2', xx, y, 1, 10);
    px(ctx, 'seaLight', xx, y);
  }
  fgSwell(ctx, e.lt, 256);
  fgRocks(ctx, e.lt);
};

