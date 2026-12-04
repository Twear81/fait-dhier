import {PalKey} from '../../../core/palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, pixelate, px, rect, W} from '../../../core/pixel/draw';
import type {Env} from '../../../core/types';
import {drawActors} from '../../../core/scenes/actors';
import {ACTION_BOTTOM, ambient, bands, cloud, clouds, gable, gull, house, ridge, rock, skyDay, specks, vignette} from '../../../core/scenes/shapes';
import {boat, fgRocks, fgSwell, ring, sea} from './shapes';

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

export type MapTarget = {lon: number; lat: number};
export const drawMap = (ctx: Ctx, e: Env, z0: number, z1: number, TRISTAN: MapTarget) => {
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
    const g = ambient(gy2, e.lt);
    if (!land[gy2 * W + gx] && Math.floor(g * 2 + i) % 3) rect(ctx, i % 2 ? 'seaLight' : 'sea1', (gx + Math.floor(g * 3)) % W, gy2, 3 + (i % 3), 1);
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
      const y = 70 + Math.round(hash2(i, 62) * 190);
      const x = Math.round(((hash2(i, 61) * (W + 80) - ambient(y + 8, e.lt) * (4 + (i % 3) * 3)) % (W + 80) + W + 80) % (W + 80)) - 40;
      cloud(ctx, x, y, 26 + (i % 3) * 10, 0.72 * cover);
    }
  }
};
const smoothStep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

