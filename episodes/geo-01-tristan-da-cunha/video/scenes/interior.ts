import {PalKey} from '../../../../engine/core/palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, pixelate, px, rect, W} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {drawActors} from '../../../../engine/core/scenes/actors';
import {ACTION_BOTTOM, bands, cloud, clouds, fgGrass, gable, gull, house, ridge, skyDay, specks, vignette} from '../../../../engine/core/scenes/shapes';
import {sea, fgSwell, fgRocks, ring, boat} from '../../../../engine/themes/geographie/scenes/shapes';

/* ================================================================== interior */
export const drawInterior = (ctx: Ctx, e: Env) => {
  bands(ctx, [['dusk1', 0, 30], ['hazeWarm', 30, 150]]);
  rect(ctx, 'wood2', 0, 150, W, 5);
  rect(ctx, 'wood1', 0, 150, W, 1);
  rect(ctx, 'wood3', 0, 155, W, 45);
  for (let x = 0; x < W; x += 20) rect(ctx, 'wood2', x, 160, 1, 40);
  // floor
  rect(ctx, 'wood1', 0, 200, W, H - 200);
  for (let y = 205; y < H; y += 11) rect(ctx, 'wood2', 0, y, W, 1);
  for (let y = 205, r = 0; y < H; y += 11, r++) for (let x = (r % 2) * 22; x < W; x += 44) rect(ctx, 'wood2', x, y, 1, 11);
  // window
  rect(ctx, 'wood3', 14, 78, 54, 62);
  rect(ctx, 'sky3', 17, 81, 48, 20);
  rect(ctx, 'sky1', 17, 101, 48, 8);
  rect(ctx, 'sea1', 17, 109, 48, 28);
  rect(ctx, 'seaLight', 17, 109, 48, 5);
  const t = clamp(e.lt / (e.beat.end - e.beat.start - 0.5));
  const sx = Math.round(lerp(18, 54, t));
  rect(ctx, 'r1', sx, 107, 10, 4);
  rect(ctx, 'wall', sx + 5, 103, 4, 4);
  rect(ctx, 'wood3', 40, 81, 2, 56);
  rect(ctx, 'wood3', 17, 107, 48, 2);
  rect(ctx, 'roofRed', 8, 74, 10, 68);
  rect(ctx, 'redShade', 8, 74, 3, 68);
  rect(ctx, 'roofRed', 64, 74, 10, 68);
  rect(ctx, 'redShade', 71, 74, 3, 68);
  // light shaft from the window
  for (let i = 0; i < 70; i++) aRect(ctx, 'haze', 0.16 - i * 0.0015, 68 + i * 1.2, 90 + i * 1.5, 46, 1);
  specks(ctx, e.f, 22, 'haze', 90, 200, 2, -3, 4);
  // shelf with books
  rect(ctx, 'wood2', 118, 112, 52, 3);
  const bk: PalKey[] = ['roofRed', 'roofBlue', 'g2', 'oilskinShade', 'roofGreen', 'wood3'];
  for (let i = 0; i < 9; i++) rect(ctx, bk[i % 6], 120 + i * 5, 98 + (i % 3), 4, 14 - (i % 3));
  rect(ctx, 'wood3', 118, 115, 52, 1);
  // desk
  rect(ctx, 'wood1', 6, 170, W - 12, 4);
  rect(ctx, 'haze', 6, 170, W - 12, 1);
  rect(ctx, 'wood2', 6, 174, W - 12, 10);
  rect(ctx, 'wood3', 10, 184, 8, 40);
  rect(ctx, 'wood3', W - 18, 184, 8, 40);
  // CRT computer with glow
  aRect(ctx, 'g0', 0.12, 44, 108, 68, 60);
  rect(ctx, 'r3', 56, 118, 56, 48);
  rect(ctx, 'wall', 58, 120, 52, 44);
  rect(ctx, 'wallShade', 100, 120, 10, 44);
  rect(ctx, 'ink', 63, 125, 42, 31);
  for (let i = 0; i < 6; i++) rect(ctx, 'g1', 66, 128 + i * 4, 10 + ((i * 7) % 17) + 4, 1);
  if (Math.floor(e.f / 12) % 2) rect(ctx, 'g0', 66, 152, 4, 2);
  for (let y = 125; y < 156; y += 3) aRect(ctx, 'g0', 0.07, 63, y, 42, 1);
  rect(ctx, 'wallShade', 68, 164, 30, 3);
  rect(ctx, 'wall', 64, 167, 38, 3);
  // envelope (focal key prop), floating
  const ex = Math.round(lerp(116, 128, easeInOut(t)));
  const ey = Math.round(138 + Math.sin(e.lt * 3) * 3);
  rect(ctx, 'r3', ex - 1, ey - 1, 28, 20);
  rect(ctx, 'cream', ex, ey, 26, 18);
  rect(ctx, 'snow2', ex, ey + 12, 26, 6);
  line(ctx, 'r4', ex, ey, ex + 13, ey + 9);
  line(ctx, 'r4', ex + 25, ey, ex + 13, ey + 9);
  rect(ctx, 'roofRed', ex + 11, ey + 7, 4, 4);
  specks(ctx, e.f, 6, 'oilskin', ey - 8, ey + 20, 0, -6, 11);
  // parcel on the floor
  rect(ctx, 'r3', 124, 194, 40, 28);
  rect(ctx, 'sep3', 125, 195, 38, 26);
  rect(ctx, 'sep2', 125, 211, 38, 10);
  rect(ctx, 'cream', 141, 195, 6, 26);
  // muted foreground: rug edge (cropped by the frame) + chair back, both close to the floor tones
  rect(ctx, 'wood3', 40, 262, 140, H - 262);
  rect(ctx, 'wood2', 44, 266, 136, H - 266);
  for (let x = 52; x < W; x += 14) rect(ctx, 'wood1', x, 270, 3, H - 270);
  rect(ctx, 'wood3', 44, 266, 136, 1);
  rect(ctx, 'wood3', 0, 236, 38, H - 236);
  rect(ctx, 'wood2', 3, 240, 5, H - 240);
  rect(ctx, 'wood2', 14, 240, 5, H - 240);
  rect(ctx, 'wood2', 25, 240, 5, H - 240);
  rect(ctx, 'wood1', 0, 236, 38, 2);
  specks(ctx, e.f, 8, 'haze', 240, 316, 2, -3, 37);
  vignette(ctx, 0.2);
};

