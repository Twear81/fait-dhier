import {PalKey} from '../../../../engine/core/palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, pixelate, px, rect, W} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {drawActors} from '../../../../engine/core/scenes/actors';
import {ACTION_BOTTOM, bands, cloud, clouds, fgGrass, gable, gull, house, ridge, skyDay, specks, vignette} from '../../../../engine/core/scenes/shapes';
import {sea, fgSwell, fgRocks, ring, boat} from '../../../../engine/themes/geographie/scenes/shapes';

/* ================================================================== island */
const VX = 80;
const HOUSES: [number, number, number, PalKey][] = [[-36, 15, 10, 'roofRed'], [-16, 14, 9, 'roofBlue'], [4, 17, 11, 'roofGreen'], [26, 14, 9, 'roofRed'], [46, 16, 10, 'roofBlue']];

export const drawIsland = (ctx: Ctx, e: Env, inland: boolean, erupt: boolean) => {
  const {x: ox, y: gy, s: z} = e.cam;
  const PH = Math.round(84 * z);
  const HW = Math.round(78 * z);
  if (erupt) {
    const k: PalKey[] = ['r3', 'r3', 'r2', 'r1', 'r4', 'mist1'];
    k.forEach((c, i) => rect(ctx, c, 0, Math.round((i * gy) / 6), W, Math.round(gy / 6) + 1));
  } else skyDay(ctx, gy);
  if (!erupt) clouds(ctx, e.lt, 96);
  // far depth layers
  if (!erupt) {
    ridge(ctx, 'farBlue', gy, 10, 1.3, 0.04);
    ridge(ctx, 'midBlue', gy, 5, 4.1, 0.09);
    if (!inland) {
      // Nightingale: far islet
      for (let i = 0; i < 9; i++) rect(ctx, 'midBlue', 150 + i - Math.round(i * 0.3), gy - 9 + Math.abs(i - 4) + 0, 1, 9 - Math.abs(i - 4));
    }
  }
  if (inland) rect(ctx, 'g1', 0, gy, W, H - gy);
  else sea(ctx, gy, e.lt, ox + 10);
  // cone: lit / base / shadow in grass and rock, snow cap
  const peak = gy - PH;
  for (let dy = 0; dy <= PH; dy++) {
    const hw = Math.round(HW * Math.pow(dy / PH, 0.85));
    const rocky = dy < PH * 0.38;
    const snow = dy < PH * 0.15;
    const split = ox + Math.round(hw * 0.05);
    const shadowAt = ox + Math.round(hw * 0.45);
    const lit: PalKey = erupt ? 'r5' : snow ? 'snow' : rocky ? 'r5' : 'g1';
    const base: PalKey = erupt ? 'r4' : snow ? 'snow2' : rocky ? 'r4' : 'g2';
    const shade: PalKey = erupt ? 'r2' : snow ? 'mist2' : rocky ? 'r1' : 'g3';
    rect(ctx, lit, ox - hw, peak + dy, split - (ox - hw), 1);
    rect(ctx, base, split, peak + dy, shadowAt - split, 1);
    rect(ctx, shade, shadowAt, peak + dy, ox + hw - shadowAt, 1);
    if (dy > 3 && dy < PH - 2) px(ctx, 'haze', ox - hw, peak + dy);
  }
  if (erupt) {
    const flick = Math.floor(e.f / 3) % 2;
    rect(ctx, 'oilskin', ox - 4, peak, 9, 2);
    rect(ctx, 'accentLight', ox - 2, peak, 5, 1);
    for (let i = 0; i < 4; i++) {
      const lx = ox - 8 + i * 6 + (i === 2 ? flick : 0);
      line(ctx, i % 2 ? 'accent' : 'oilskin', ox - 1 + (i - 1.5) * 2, peak + 2, lx, peak + Math.round(PH * (0.5 + 0.12 * i)));
    }
    for (let i = 0; i < 7; i++) {
      const age = (e.lt * 0.6 + i / 7) % 1;
      // plume stays below the banner zone (grid y >= 78)
      const r = 4 + age * 9;
      const yy = peak - 4 - age * Math.max(10, peak - 4 - 87);
      const xx = ox + Math.sin(i * 2) * 5 + age * 14;
      ellipse(ctx, 'r1', xx + 2, yy + 2, r, r * 0.7);
      ellipse(ctx, 'r5', xx, yy, r, r * 0.7);
      ellipse(ctx, 'snow2', xx - r * 0.3, yy - r * 0.25, r * 0.55, r * 0.3);
    }
    specks(ctx, e.f, 40, 'snow2', 80, 190, -3, 26, 5);
    aRect(ctx, 'accent', 0.18, 0, gy, W, 6);
  } else {
    // wispy snow blowing off the peak + mist band around the base
    specks(ctx, e.f, 7, 'snow', peak + 4, peak + 30, 14, 3, 2);
    aRect(ctx, 'haze', 0.3, ox - HW, gy - Math.round(PH * 0.22), HW * 2, Math.round(PH * 0.22));
    aRect(ctx, 'haze', 0.14, ox - HW, gy - Math.round(PH * 0.5), HW * 2, Math.round(PH * 0.28));
  }
  // village on the foot of the island
  const base = inland ? gy + 6 : gy - 1;
  if (!inland) {
    // shore mound
    for (let x = -50; x <= 50; x++) {
      const hh = Math.round(Math.max(0, 5 * z * (1 - Math.pow(x / 50, 2))));
      const xx = ox + Math.round((VX + x) * z);
      rect(ctx, 'g2', xx, gy - hh, 1, hh + 1);
      if (hh > 0) px(ctx, 'g0', xx, gy - hh);
    }
    // reflection of the cone in the sea
    aRect(ctx, 'sea3', 0.3, ox - HW * 0.9, gy + 2, HW * 1.8, Math.round(26 * z));
  }
  HOUSES.forEach(([o, w, h, roof], i) => house(ctx, ox + Math.round((VX + o) * z), base + (inland ? (i % 2) * 4 : 0), Math.round(w * z), Math.round(h * z), roof, e.f, i % 2 === 0));
  if (inland) {
    // fences, bushes, path
    for (let x = 4; x < W; x += 6) rect(ctx, 'wall', x, gy + 12, 2, 4);
    rect(ctx, 'wallShade', 0, gy + 14, W, 1);
    ellipse(ctx, 'g3', 14, gy + 8, 8, 4);
    ellipse(ctx, 'g2', 13, gy + 7, 6, 3);
    ellipse(ctx, 'g3', 166, gy + 10, 9, 4);
    ellipse(ctx, 'g2', 165, gy + 9, 7, 3);
    rect(ctx, 'sep3', 70, gy + 20, 50, 3);
    rect(ctx, 'sep2', 76, gy + 40, 60, 3);
    rect(ctx, 'g2', 0, gy + 26, W, 3);
    rect(ctx, 'g0', 0, gy, W, 2);
    // wind-blown seeds
    specks(ctx, e.f, 12, 'haze', 90, 200, 6, -2, 9);
  } else {
    // boat + gulls
    const bx = Math.round(lerp(150, 120, (Math.sin(e.lt * 0.4) + 1) / 2));
    boat(ctx, bx, gy + 22, 22, {hull: 'r1', stripe: 'roofBlue'});
    gull(ctx, ((e.lt * 9) % 220) - 20, 98 + Math.sin(e.lt * 2) * 3, e.f);
    gull(ctx, ((e.lt * 7 + 90) % 220) - 20, 112 + Math.sin(e.lt * 2 + 1) * 3, e.f + 3);
    fgSwell(ctx, e.lt);
    fgRocks(ctx, e.lt);
  }
  if (inland) fgGrass(ctx, e.f, 250);
};

