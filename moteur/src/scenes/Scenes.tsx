import React from 'react';
import {PalKey} from '../palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, pixelate, px, rect, sepia, W} from '../pixel/draw';
import {PixelCanvas} from '../pixel/PixelCanvas';
import type {Beat, Camera} from '../episodes/types';
import {drawActor} from './actors';
import {
  ACTION_BOTTOM, bands, boat, cloud, clouds, fgGrass, fgRocks, fgSwell, gable, house, ridge, ring, rock, sea, skyDay, specks, vignette,
} from './shapes';

type Env = {f: number; sec: number; lt: number; beat: Beat; cam: Camera; glow: boolean};

const actors = (ctx: Ctx, e: Env, shade: PalKey = 'g3', mapper?: (a: NonNullable<Beat['actors']>[number]) => NonNullable<Beat['actors']>[number]) =>
  [...(e.beat.actors ?? [])]
    .map((a) => (mapper ? mapper(a) : a))
    .sort((a, b) => a.y - b.y)
    .forEach((a) => drawActor(ctx, a, e.f, e.sec, shade, e.glow));

const gull = (ctx: Ctx, x: number, y: number, f: number) => {
  const up = Math.floor(f / 7) % 2 === 0;
  x = Math.round(x);
  y = Math.round(y);
  px(ctx, 'snow', x, y);
  px(ctx, 'snow', x - 1, y + (up ? -1 : 0));
  px(ctx, 'snow', x + 1, y + (up ? -1 : 0));
  px(ctx, 'snow2', x - 2, y + (up ? -2 : 1));
  px(ctx, 'snow2', x + 2, y + (up ? -2 : 1));
};

/* ================================================================== world map (hook) */
type Poly = [number, number][];
const SA: Poly = [[-77, 8], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-44, -2], [-35, -6], [-39, -14], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-64, -41], [-66, -47], [-69, -52], [-72, -54], [-74, -47], [-73, -38], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0]];
const AF: Poly = [[-17, 21], [-10, 30], [-6, 36], [10, 37], [20, 32], [32, 31], [34, 28], [38, 18], [43, 12], [51, 12], [46, 3], [40, -5], [40, -15], [35, -24], [32, -29], [27, -34], [20, -35], [18, -30], [12, -17], [13, -8], [9, 0], [9, 4], [0, 5], [-8, 4], [-13, 8], [-17, 14]];
const EU: Poly = [[-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [10, 58], [20, 60], [30, 70], [60, 70], [60, 45], [40, 45], [28, 41], [26, 38], [20, 40], [15, 38], [12, 44], [8, 44], [3, 43], [0, 38]];
const ARAB: Poly = [[34, 28], [38, 18], [43, 12], [51, 12], [58, 22], [56, 26], [48, 30], [40, 32]];
const NA: Poly = [[-125, 48], [-123, 40], [-117, 32], [-110, 24], [-98, 18], [-90, 16], [-83, 9], [-78, 8], [-80, 25], [-76, 35], [-70, 42], [-64, 47], [-55, 50], [-62, 58], [-78, 62], [-90, 68], [-110, 68], [-130, 70], [-140, 60], [-130, 52]];
const GREEN: Poly = [[-55, 60], [-45, 60], [-20, 70], [-20, 82], [-60, 82], [-72, 76]];
const MADA: Poly = [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]];
const UK: Poly = [[-6, 50], [2, 51], [0, 56], [-4, 59], [-6, 55]];
const AMAZON: Poly = [[-72, 2], [-60, 6], [-50, 0], [-52, -8], [-62, -12], [-72, -9]];
const CONGO: Poly = [[10, 4], [22, 5], [28, -2], [22, -8], [12, -6], [10, -1]];
const ANDES: Poly = [[-79, 6], [-75, 6], [-68, -20], [-69, -45], [-72, -52], [-74, -45], [-72, -20], [-77, -8]];
const ETH: Poly = [[34, 12], [42, 12], [41, 5], [35, 4]];
const NAMIB: Poly = [[13, -17], [20, -18], [23, -28], [16, -30], [14, -23]];
const inside = (p: Poly, x: number, y: number) => {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
  }
  return c;
};
export const TRISTAN = {lon: -12.3, lat: -37.1};
const LANDS = [SA, AF, EU, ARAB, NA, MADA, UK];

const landKey = (lon: number, lat: number): PalKey | null => {
  if (inside(GREEN, lon, lat)) return 'snow';
  if (!LANDS.some((p) => inside(p, lon, lat))) return null;
  if (inside(ANDES, lon, lat) || inside(ETH, lon, lat)) return 'wood1';
  if (inside(AMAZON, lon, lat) || inside(CONGO, lon, lat)) return 'forest';
  if (inside(ARAB, lon, lat)) return 'ochre';
  if (inside(NAMIB, lon, lat)) return 'ochre';
  if (inside(AF, lon, lat) && lat > 17 + 3 * Math.sin(lon / 5) && lat < 30 + 2 * Math.cos(lon / 4) && lon > -16 && lon < 34) return 'ochre';
  if (lat > 62) return 'g2';
  return 'g1';
};
const EDGE: Partial<Record<PalKey, PalKey>> = {snow: 'snow2', ochre: 'ochreShade', forest: 'g4', wood1: 'wood2', g2: 'g3'};

const drawMap = (ctx: Ctx, e: Env, z0: number, z1: number) => {
  const t = clamp((e.lt - z0) / (z1 - z0));
  const k = 0.7 * Math.pow(230 / 0.7, Math.pow(t, 2.6));
  const c = easeOut(Math.pow(t, 1.4));
  const lonC = lerp(-18, TRISTAN.lon, c);
  const latC = lerp(-8, TRISTAN.lat, c);
  const land = new Array<PalKey | null>(W * H);
  for (let y = 0; y < H; y++) {
    const lat = latC - (y + 0.5 - 150) / k;
    for (let x = 0; x < W; x++) land[y * W + x] = landKey(lonC + (x + 0.5 - 90) / k, lat);
  }
  const has = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && land[y * W + x] !== null;
  const near = (x: number, y: number, d: number) =>
    has(x + d, y) || has(x - d, y) || has(x, y + d) || has(x, y - d) || has(x + d - 1, y + d - 1) || has(x - d + 1, y + d - 1) || has(x + d - 1, y - d + 1) || has(x - d + 1, y - d + 1);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const k0 = land[y * W + x];
      if (k0) {
        const edge = !has(x - 1, y) || !has(x + 1, y) || !has(x, y - 1) || !has(x, y + 1);
        px(ctx, edge ? EDGE[k0] ?? 'g3' : k0, x, y);
      } else px(ctx, near(x, y, 2) ? 'seaLight' : near(x, y, 5) ? 'sea1' : near(x, y, 11) ? 'sea2' : 'sea3', x, y);
    }
  }
  const cx = Math.round(90 + (TRISTAN.lon - lonC) * k);
  const cy = Math.round(150 - (TRISTAN.lat - latC) * k);
  const R = Math.max(1, Math.round(0.2 * k));
  if (R > 1) {
    ellipse(ctx, 'seaLight', cx, cy, R + 6, R + 6);
    ellipse(ctx, 'hazeWarm', cx, cy, R + 1, R + 1);
    ellipse(ctx, 'g1', cx, cy, R, R);
    ellipse(ctx, 'g2', cx + 1, cy + 1, Math.round(R * 0.7), Math.round(R * 0.7));
    ellipse(ctx, 'r1', cx, cy, Math.round(R * 0.4), Math.round(R * 0.4));
    ellipse(ctx, 'snow', cx - 1, cy - 1, Math.max(1, Math.round(R * 0.15)), Math.max(1, Math.round(R * 0.15)));
  } else px(ctx, 'g3', cx, cy);
  for (let i = 0; i < 60; i++) {
    const gx = Math.round(hash2(i, 71) * W);
    const gy2 = Math.round(hash2(i, 72) * H);
    if (!land[gy2 * W + gx] && Math.floor(e.lt * 2 + i) % 3) rect(ctx, i % 2 ? 'seaLight' : 'sea1', (gx + Math.floor(e.lt * 3)) % W, gy2, 3 + (i % 3), 1);
  }
  const pulse = Math.floor(e.f / 5) % 4;
  ring(ctx, 'accent', cx, cy, R + 8 + pulse * 3, R + 8 + pulse * 3, 0);
  if (k < 150) {
    const bob = Math.floor(e.f / 6) % 2;
    rect(ctx, 'r3', cx - 4, cy - 20 - bob, 9, 4);
    rect(ctx, 'accent', cx - 3, cy - 19 - bob, 7, 2);
    rect(ctx, 'r3', cx - 3, cy - 16 - bob, 7, 1);
    rect(ctx, 'accent', cx - 2, cy - 16 - bob, 5, 1);
    rect(ctx, 'accent', cx - 1, cy - 15 - bob, 3, 1);
    rect(ctx, 'accent', cx, cy - 14 - bob, 1, 1);
  }
  // drifting cloud cover that thins out while zooming
  const cover = 1 - smoothStep(0.25, 0.7, t);
  if (cover > 0.05) {
    for (let i = 0; i < 9; i++) {
      const x = Math.round(((hash2(i, 61) * (W + 80) - e.lt * (4 + (i % 3) * 3)) % (W + 80) + W + 80) % (W + 80)) - 40;
      cloud(ctx, x, 70 + Math.round(hash2(i, 62) * 190), 26 + (i % 3) * 10, 0.72 * cover);
    }
  }
};
const smoothStep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ================================================================== island */
const VX = 80;
const HOUSES: [number, number, number, PalKey][] = [[-36, 15, 10, 'roofRed'], [-16, 14, 9, 'roofBlue'], [4, 17, 11, 'roofGreen'], [26, 14, 9, 'roofRed'], [46, 16, 10, 'roofBlue']];

const drawIsland = (ctx: Ctx, e: Env, inland: boolean, erupt: boolean) => {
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

/* ================================================================== ocean (distance) */
const drawOcean = (ctx: Ctx, e: Env, c0: number, c1: number) => {
  const cx = 90;
  const cy = 156;
  rect(ctx, 'sea3', 0, 0, W, H);
  ellipse(ctx, 'sea2', cx, cy, 150, 110);
  ellipse(ctx, 'sea1', cx, cy, 100, 64);
  ellipse(ctx, 'seaLight', cx, cy, 58, 26);
  // glints and cloud shadows
  for (let i = 0; i < 34; i++) {
    const x = Math.round(((hash2(i, 3) * W + e.lt * (2 + (i % 4))) % W));
    const y = 80 + Math.round(hash2(i, 4) * 170);
    if (Math.floor(e.lt * 2 + i) % 3) rect(ctx, 'seaLight', x, y, 3 + (i % 3), 1);
  }
  for (let i = 0; i < 3; i++) {
    const x = ((hash2(i, 12) * (W + 80) + e.lt * 5) % (W + 80)) - 40;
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

/* ================================================================== sea scenes */
const drawShip = (ctx: Ctx, e: Env) => {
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

const drawFishing = (ctx: Ctx, e: Env) => {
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
  actors(ctx, e, 'r3', (a) => ({...a, y: a.y + sw}));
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

const drawHarbour = (ctx: Ctx, e: Env) => {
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
  actors(ctx, e, 'r3', (a) => ({...a, x: x + a.x, y: a.y + bob}));
  for (let xx = 0; xx < W; xx++) {
    const y = wy - 3 + Math.round(Math.sin(xx * 0.1 + e.lt * 2) * 1.5);
    rect(ctx, 'sea2', xx, y, 1, 10);
    px(ctx, 'seaLight', xx, y);
  }
  fgSwell(ctx, e.lt, 256);
  fgRocks(ctx, e.lt);
};

/* ================================================================== interior */
const drawInterior = (ctx: Ctx, e: Env) => {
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

/* ================================================================== ground scenes */
const petals = (ctx: Ctx, e: Env, n: number, cols: PalKey[]) => {
  for (let i = 0; i < n; i++) {
    const x = Math.round(hash2(i, 5) * W + Math.sin(e.lt * 2 + i) * 4);
    const y = Math.round(((hash2(i, 8) * 130 + e.lt * (12 + (i % 4) * 5)) % 130) + 70);
    px(ctx, cols[i % cols.length], x, y);
  }
};

const tree = (ctx: Ctx, x: number, base: number, s = 1) => {
  rect(ctx, 'wood3', x - 1, base - 10 * s, 3, 10 * s);
  ellipse(ctx, 'g3', x, base - 16 * s, 9 * s, 8 * s);
  ellipse(ctx, 'g2', x - 1, base - 18 * s, 7 * s, 6 * s);
  ellipse(ctx, 'g1', x - 3, base - 20 * s, 4 * s, 3 * s);
};


/* ---- potato field: soil, rows of leafy potato plants, dug-up potatoes, basket ---- */
const potatoClump = (ctx: Ctx, cx: number, base: number, s: number, f: number, seed: number, dark = false) => {
  const sw = Math.round(Math.sin(f / 22 + seed) * (s > 1.6 ? 1 : 0));
  const L: [PalKey, PalKey, PalKey] = dark ? ['g2', 'g3', 'g4'] : ['g1', 'g2', 'g3'];
  ellipse(ctx, 'wood3', cx, base, Math.round(5 * s), Math.max(1, Math.round(1.4 * s))); // mound shadow
  ellipse(ctx, 'wood2', cx, base - 1, Math.round(4 * s), Math.max(1, Math.round(1.1 * s)));
  const blobs: [number, number, number][] = [[-2, -1, 2.6], [2, -1, 2.6], [0, -2.6, 2.8], [-1, -3.6, 2], [1.5, -3.2, 2]];
  blobs.forEach(([dx, dy, r], i) => {
    const x = Math.round(cx + dx * s * 0.9 + (dy < -2 ? sw : 0));
    const y = Math.round(base + dy * s);
    const rr = Math.max(2, Math.round(r * s * 0.9));
    ellipse(ctx, L[2], x + 1, y + 1, rr, Math.max(1, Math.round(rr * 0.7)));
    ellipse(ctx, L[1], x, y, rr, Math.max(1, Math.round(rr * 0.7)));
    ellipse(ctx, L[0], x - 1, y - 1, Math.max(1, Math.round(rr * 0.55)), Math.max(1, Math.round(rr * 0.35)));
    if (!dark && i === 2) px(ctx, 'sun', x + rr - 1, y - Math.round(rr * 0.5)); // warm rim light
  });
  if (!dark && s >= 1.5) {
    px(ctx, 'snow', Math.round(cx - 1 + sw), Math.round(base - 5.2 * s));
    px(ctx, 'roofBlue', Math.round(cx + 2 + sw), Math.round(base - 4.4 * s));
  }
};
const potatoField = (ctx: Ctx, e: Env, hy: number) => {
  const soil: [PalKey, number][] = [['wood2', hy + 4], ['wood2', hy + 28], ['wood3', 190], ['wood3', 232]];
  rect(ctx, 'wood2', 0, hy + 4, W, H - hy - 4);
  rect(ctx, 'wood3', 0, 180, W, H - 180);
  aRect(ctx, 'dusk1', 0.22, 0, hy + 4, W, 30); // warm haze on the far soil
  void soil;
  const rows: [number, number][] = [[146, 0.8], [158, 1], [172, 1.3]];
  rows.forEach(([y, s], r) => {
    rect(ctx, 'wood1', 0, y + 1, W, 1); // furrow light line
    const step = Math.round(15 * s);
    for (let x = ((r * 7) % step) - step; x < W + step; x += step) potatoClump(ctx, x, y, s, e.f, x + r * 3);
  });
  // dug-up potatoes scattered between Uto and the basket
  const pots: [number, number][] = [[74, 192], [112, 190], [124, 196], [84, 198], [136, 194], [34, 194]];
  pots.forEach(([x, y]) => {
    ellipse(ctx, 'ochreShade', x, y + 1, 3, 1);
    ellipse(ctx, 'ochre', x, y, 3, 2);
    px(ctx, 'cream', x - 1, y - 1);
  });
  // wicker basket full of potatoes
  const bx = 54;
  const by = 196;
  for (let i = 0; i < 9; i++) {
    const hw = 13 - Math.floor(i * 0.7); // tapered body, narrower at the bottom
    rect(ctx, 'r3', bx - hw - 1, by - 9 + i, hw * 2 + 2, 1);
    rect(ctx, i % 3 === 2 ? 'wood2' : 'wood1', bx - hw, by - 9 + i, hw * 2, 1);
  }
  for (let i = 0; i < 6; i++) rect(ctx, 'wood2', bx - 9 + i * 4, by - 8, 1, 7);
  rect(ctx, 'wood3', bx - 14, by - 10, 28, 2);
  line(ctx, 'wood3', bx - 12, by - 10, bx - 8, by - 20);
  line(ctx, 'wood3', bx + 12, by - 10, bx + 8, by - 20);
  rect(ctx, 'wood3', bx - 8, by - 21, 16, 1);
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, 'ochreShade', bx - 8 + i * 4, by - 9, 3, 2);
    ellipse(ctx, 'ochre', bx - 8 + i * 4, by - 10, 3, 2);
  }
  px(ctx, 'cream', bx - 7, by - 11);
  px(ctx, 'cream', bx + 1, by - 11);
};
const potatoForeground = (ctx: Ctx, e: Env) => {
  // front row: drawn over the actors' feet so Uto stands inside the field
  rect(ctx, 'wood1', 0, 205, W, 1);
  for (let x = -8, i = 0; x < W + 20; x += 30, i++) potatoClump(ctx, x, 206, 1.9, e.f, i * 7 + 2);
  rect(ctx, 'wood3', 0, 258, W, H - 258);
  aRect(ctx, 'r3', 0.35, 0, 276, W, H - 276);
  for (let x = -6, i = 0; x < W + 20; x += 34, i++) potatoClump(ctx, x + (i % 2) * 6, 284 + (i % 2) * 6, 2.8, e.f, i * 5, true);
  for (let x = 10, i = 0; x < W + 20; x += 48, i++) potatoClump(ctx, x, 316, 3.6, e.f, i * 3 + 1, true);
  for (let i = 0; i < 16; i++) px(ctx, 'wood2', Math.round(hash2(i, 77) * W), 262 + Math.round(hash2(i, 78) * 54));
  specks(ctx, e.f, 10, 'sun', 250, 316, 3, -6, 51);
};

const drawGround = (ctx: Ctx, e: Env, kind: 'school' | 'street' | 'wedding' | 'potato') => {
  if (kind === 'potato') {
    const hy = 134;
    const k: PalKey[] = ['dusk4', 'dusk3', 'dusk2', 'dusk1', 'hazeWarm', 'sun'];
    k.forEach((c, i) => rect(ctx, c, 0, Math.round((i * hy) / 6), W, Math.round(hy / 6) + 1));
    aRect(ctx, 'sun', 0.25, 50, 80, 80, 54);
    ellipse(ctx, 'sun', 90, 128, 20, 20);
    ellipse(ctx, 'hazeWarm', 90, 128, 14, 14);
    cloud(ctx, Math.round(((20 + e.lt * 2) % 240) - 30), 96, 40, 0.5);
    cloud(ctx, Math.round(((140 + e.lt * 1.4) % 240) - 30), 112, 30, 0.4);
    ridge(ctx, 'dusk3', hy + 2, 18, 0.7, 0.045);
    ridge(ctx, 'dusk4', hy + 4, 10, 2.9, 0.08);
    aRect(ctx, 'dusk2', 0.25, 0, hy - 14, W, 14);
    potatoField(ctx, e, hy);
    specks(ctx, e.f, 22, 'sun', 90, 240, 3, -7, 6);
    specks(ctx, e.f, 10, 'oilskin', 110, 240, 2, -5, 8);
  } else if (kind === 'street') {
    const hy = 150;
    bands(ctx, [['slate', 0, 40], ['mist2', 40, 80], ['mist1', 80, 110], ['haze', 110, hy]]);
    ridge(ctx, 'slate', 120, 28, 1.7, 0.07);
    for (let i = 0; i < 3; i++) {
      const x0 = i * 62 - 8;
      rect(ctx, 'brick', x0, 62, 58, 96);
      rect(ctx, 'brickShade', x0 + 48, 62, 10, 96);
      rect(ctx, 'r2', x0 - 2, 56, 62, 7);
      rect(ctx, 'slate', x0 - 2, 56, 62, 2);
      rect(ctx, 'r1', x0 + 40, 44, 6, 14);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 2; c++) {
          const wx = x0 + 8 + c * 22;
          const wy = 72 + r * 28;
          rect(ctx, 'r3', wx - 1, wy - 1, 14, 20);
          const lit = (i + r + c) % 2 === 0;
          rect(ctx, lit ? 'oilskin' : 'slate', wx, wy, 12, 18);
          if (lit) aRect(ctx, 'oilskin', 0.2, wx - 3, 158 + r * 0 + 0, 18, 0);
          rect(ctx, 'r3', wx + 5, wy, 2, 18);
          rect(ctx, 'r3', wx, wy + 8, 12, 1);
        }
      }
      rect(ctx, 'r2', x0 + 22, 120, 12, 38);
      rect(ctx, 'oilskinShade', x0 + 30, 138, 2, 2);
    }
    // lamp post with glow
    rect(ctx, 'r3', 168, 96, 3, 60);
    rect(ctx, 'r3', 160, 94, 12, 3);
    aRect(ctx, 'oilskin', 0.3, 148, 86, 36, 50);
    rect(ctx, 'oilskin', 161, 97, 8, 4);
    // wet cobbles: reflections of the lit windows
    rect(ctx, 'slate', 0, 158, W, 10);
    rect(ctx, 'r1', 0, 168, W, H - 168);
    for (let i = 0; i < 6; i++) aRect(ctx, 'oilskin', 0.18, 20 + i * 29, 172, 6, 40);
    aRect(ctx, 'oilskin', 0.2, 165, 160, 6, 60);
    for (let y = 176; y < H; y += 12) for (let x = ((y / 12) % 2) * 9; x < W; x += 18) rect(ctx, 'slate', x, y, 8, 1);
    // puddle ripples
    for (let i = 0; i < 3; i++) {
      const ph = ((e.lt * 1.2 + i * 0.4) % 1);
      ring(ctx, 'rain', 40 + i * 60, 186 + i * 6, 3 + ph * 8, 1 + ph * 2, 0);
    }
  } else {
    const hy = 150;
    skyDay(ctx, hy);
    clouds(ctx, e.lt, 90);
    ridge(ctx, 'farBlue', hy, 24, 0.4, 0.04);
    ridge(ctx, 'midBlue', hy, 12, 2.6, 0.07);
    const grassTop: PalKey = 'g0';
    rect(ctx, grassTop, 0, hy, W, 3);
    rect(ctx, 'g1', 0, hy + 3, W, 26);
    rect(ctx, 'g2', 0, hy + 29, W, H - hy - 29);
    if (kind === 'school') {
      // school building
      rect(ctx, 'r3', 38, 98, 108, 54);
      rect(ctx, 'wall', 40, 100, 90, 50);
      rect(ctx, 'wallShade', 130, 100, 14, 50);
      gable(ctx, 92, 100, 116, 14, 'roofRed');
      for (let c = 0; c < 5; c++) {
        rect(ctx, 'r3', 46 + c * 17, 108, 11, 15);
        rect(ctx, 'oilskin', 47 + c * 17, 109, 9, 13);
        rect(ctx, 'wall', 51 + c * 17, 109, 1, 13);
      }
      rect(ctx, 'r2', 82, 126, 20, 26);
      rect(ctx, 'wood2', 84, 128, 16, 24);
      // bell tower + waving flag
      rect(ctx, 'wall', 86, 70, 12, 18);
      rect(ctx, 'wallShade', 94, 70, 4, 18);
      gable(ctx, 92, 71, 18, 6, 'roofRed');
      rect(ctx, 'oilskinShade', 90, 76, 4, 5);
      rect(ctx, 'r3', 91, 46, 1, 22);
      const fw = Math.floor(e.f / 5) % 3;
      for (let i = 0; i < 12; i++) rect(ctx, 'roofBlue', 92 + i, 47 + Math.round(Math.sin(i * 0.7 + e.f * 0.3) * 1), 1, 6 - (i > 8 ? 1 : 0));
      void fw;
      tree(ctx, 16, 156, 1.1);
      tree(ctx, 166, 158, 1);
      for (let x = 20; x < 160; x += 5) rect(ctx, 'wall', x, 150, 2, 6);
      rect(ctx, 'wallShade', 20, 154, 140, 1);
    } else {
      // wedding: chapel in the distance, trees, flower arch, bunting
      rect(ctx, 'wall', 150, 118, 14, 18);
      rect(ctx, 'wallShade', 160, 118, 4, 18);
      gable(ctx, 157, 118, 22, 8, 'roofBlue');
      rect(ctx, 'wall', 154, 100, 6, 14);
      gable(ctx, 157, 101, 10, 5, 'roofBlue');
      tree(ctx, 20, 156, 1.2);
      tree(ctx, 44, 152, 0.9);
      tree(ctx, 160, 160, 1.1);
      rect(ctx, 'wall', 62, 100, 5, 62);
      rect(ctx, 'wall', 113, 100, 5, 62);
      rect(ctx, 'wall', 62, 96, 56, 6);
      rect(ctx, 'wallShade', 62, 101, 56, 1);
      for (let i = 0; i < 18; i++) {
        const c: PalKey[] = ['roofRed', 'snow', 'oilskin', 'roofBlue', 'g1'];
        px(ctx, c[i % 5], 62 + i * 3, 94 + (i % 2));
        px(ctx, c[(i + 2) % 5], 60 + (i % 3), 100 + i * 3);
        px(ctx, c[(i + 1) % 5], 117 - (i % 3), 100 + i * 3);
      }
      // bunting
      const flags: PalKey[] = ['roofRed', 'snow', 'roofBlue', 'oilskin'];
      for (let i = 0; i < 19; i++) {
        const x = 4 + i * 9;
        const y = 88 + Math.round(Math.sin(i * 0.33) * 5 + 8 + Math.sin(e.f / 14 + i) * 0.8);
        rect(ctx, flags[i % 4], x, y, 4, 4);
        rect(ctx, flags[i % 4], x + 1, y + 4, 2, 1);
      }
      petals(ctx, e, 30, ['roofRed', 'snow', 'snow2', 'g0']);
    }
    specks(ctx, e.f, 14, 'haze', 100, 230, 5, -3, 14);
  }
  if (kind === 'potato') actors(ctx, e, 'g4');
  else actors(ctx, e, kind === 'street' ? 'r1' : 'g3');
  if (kind === 'street') {
    // rain: two parallax layers, over the actors
    for (let i = 0; i < 70; i++) {
      const near = i % 3 === 0;
      const x = Math.round(hash2(i, 2) * (W + 20) - ((e.lt * (near ? 16 : 9)) % 20));
      const sp = near ? 150 : 90;
      const y = Math.round((hash2(i, 4) * 190 + e.lt * sp) % 190) + 60;
      rect(ctx, near ? 'cream' : 'rain', x, y, 1, near ? 5 : 3);
    }
    // foreground railing silhouette
    rect(ctx, 'r3', 0, 262, W, 3);
    for (let x = 4; x < W; x += 12) rect(ctx, 'r3', x, 262, 2, 40);
  } else if (kind === 'potato') {
    potatoForeground(ctx, e);
    vignette(ctx, 0.16);
  } else {
    fgGrass(ctx, e.f, 250);
    if (kind === 'wedding') petals(ctx, e, 16, ['roofRed', 'snow']);
  }
};

const drawEnd = (ctx: Ctx, e: Env, hideAt: number) => {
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
  if (e.sec < hideAt) actors(ctx, e, 'nightA');
  for (let x = 0; x < W; x += 4) rect(ctx, 'nightA', x, 254 - Math.round(hash2(x, 3) * 8), 2, 70);
};

/* ================================================================== dispatcher */
export const SceneView: React.FC<{beat: Beat; sec: number; cam: Camera; glow: boolean; trans?: number}> = ({beat, sec, cam, glow, trans = 0}) => (
  <PixelCanvas
    draw={(ctx, f) => {
      const lt = sec - beat.start;
      const e: Env = {f, sec, lt, beat, cam, glow};
      const sc = beat.scene;
      switch (sc.type) {
        case 'map': {
          // fast zoom Atlantic -> island, then a quick pixelation swap (no flash)
          const SIZES = [2, 3, 5, 8, 12, 12, 8, 5, 3, 2];
          const i = Math.floor((lt - sc.zoom.end) * 30);
          const showMap = lt < sc.zoom.end + 5 / 30;
          if (showMap) drawMap(ctx, e, sc.zoom.start, sc.zoom.end);
          else drawIsland(ctx, e, false, false);
          if (i >= 0 && i < SIZES.length) pixelate(ctx, SIZES[i]);
          break;
        }
        case 'island':
          drawIsland(ctx, e, !!sc.inland, false);
          actors(ctx, e);
          break;
        case 'flashback':
          if (sec < sc.switchAt) drawIsland(ctx, e, false, true);
          else drawGround(ctx, e, 'street');
          break;
        case 'ocean':
          drawOcean(ctx, e, sc.circle.start, sc.circle.end);
          actors(ctx, e, 'g2');
          break;
        case 'sea':
          if (sc.kind === 'ship') drawShip(ctx, e);
          else if (sc.kind === 'fishing') drawFishing(ctx, e);
          else drawHarbour(ctx, e);
          break;
        case 'interior':
          drawInterior(ctx, e);
          break;
        case 'ground':
          drawGround(ctx, e, sc.kind);
          break;
        case 'end':
          drawEnd(ctx, e, sc.hideUtoAt);
          break;
      }
      if (beat.sepia) sepia(ctx);
      if (trans > 1) pixelate(ctx, trans); // 8-frame pixel dissolve around every cut
    }}
  />
);
void ACTION_BOTTOM;
void house;
