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
const ASIA: Poly = [[60, 45], [60, 72], [180, 70], [178, 64], [160, 60], [142, 54], [135, 44], [129, 40], [126, 37], [121, 32], [121, 25], [110, 20], [106, 10], [104, 1], [101, 3], [98, 8], [98, 16], [92, 22], [88, 22], [80, 15], [77, 8], [72, 20], [66, 25], [57, 26], [60, 32], [48, 30]];
const JAPAN: Poly = [[130, 31], [135, 34], [140, 35], [142, 40], [141, 45], [139, 40], [133, 35]];
const AUS: Poly = [[113, -22], [114, -26], [115, -34], [118, -35], [123, -34], [129, -32], [132, -32], [135, -35], [138, -35], [140, -38], [146, -39], [150, -37], [153, -32], [153, -25], [146, -19], [145, -15], [142, -11], [141, -13], [136, -12], [132, -11], [129, -15], [126, -14], [122, -18]];
const NZ_N: Poly = [[172.7, -34.4], [174.5, -36], [178.5, -37.7], [177, -39.3], [175, -41.6], [174.7, -41.3], [173, -40.5], [174.6, -38]];
const NZ_S: Poly = [[172.7, -40.5], [174.3, -41.7], [171, -44], [169, -46.6], [166.5, -46], [168, -44], [171.5, -41.6]];
/** Spitsberg (Svalbard), l'île principale de l'archipel */
const SVALBARD: Poly = [[10.8, 78.9], [12.5, 79.8], [16, 79.9], [18.5, 80.1], [22, 79.6], [21.5, 78.6], [19, 77.4], [16.5, 76.6], [14, 77.2], [13, 78.1]];
const LANDS = [SA, AF, EU, ARAB, NA, MADA, UK, ASIA, JAPAN, AUS, NZ_N, NZ_S, SVALBARD];
/** longitudes wrap around the date line (Pacific zooms see both sides) */
const wrap = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;

const landKey = (lon0: number, lat: number, snowAbove = 90): PalKey | null => {
  const lon = wrap(lon0);
  if (inside(GREEN, lon, lat)) return 'snow';
  if (!LANDS.some((p) => inside(p, lon, lat))) return null;
  if (lat > snowAbove) return 'snow';
  if (inside(ANDES, lon, lat) || inside(ETH, lon, lat)) return 'wood1';
  if (inside(AMAZON, lon, lat) || inside(CONGO, lon, lat)) return 'forest';
  if (inside(ARAB, lon, lat)) return 'ochre';
  if (inside(AUS, lon, lat) && lat > -32 && lon > 118 && lon < 146) return 'ochre';
  if (inside(NAMIB, lon, lat)) return 'ochre';
  if (inside(AF, lon, lat) && lat > 17 + 3 * Math.sin(lon / 5) && lat < 30 + 2 * Math.cos(lon / 4) && lon > -16 && lon < 34) return 'ochre';
  if (lat > 62) return 'g2';
  return 'g1';
};
const EDGE: Partial<Record<PalKey, PalKey>> = {snow: 'snow2', ochre: 'ochreShade', forest: 'g4', wood1: 'wood2', g2: 'g3'};

export type MapTarget = {lon: number; lat: number};
/**
 * `from`: centre of the map before the zoom (default: Atlantic). `snow`: the target island has a snow cap.
 * `marker`: 'island' draws a little island at the target (default), 'land' only the pin (inland places).
 * `snowAbove`: land north of this latitude is drawn snow-covered (winter scenes).
 * `maxScale`: grid px per degree at the end of the zoom (default 230: a single island fills the frame; lower it
 * for an archipelago so the whole group still fits when the scene takes over).
 */
export type MapOptions = {from?: MapTarget; snow?: boolean; marker?: 'island' | 'land'; snowAbove?: number; maxScale?: number};
export const drawMap = (ctx: Ctx, e: Env, z0: number, z1: number, TRISTAN: MapTarget, opts: MapOptions = {}) => {
  const from = opts.from ?? {lon: -18, lat: -8};
  const t = clamp((e.lt - z0) / (z1 - z0));
  const k = 0.7 * Math.pow((opts.maxScale ?? 230) / 0.7, Math.pow(t, 2.6));
  const c = easeOut(Math.pow(t, 1.4));
  const lonC = lerp(from.lon, TRISTAN.lon, c);
  const latC = lerp(from.lat, TRISTAN.lat, c);
  const land = new Array<PalKey | null>(W * H);
  for (let y = 0; y < H; y++) {
    const lat = latC - (y + 0.5 - 150) / k;
    for (let x = 0; x < W; x++) land[y * W + x] = landKey(lonC + (x + 0.5 - 90) / k, lat, opts.snowAbove);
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
  if (opts.marker === 'land') {
    // inland target: no island, the pin and the pulsing ring are enough
  } else if (R > 1) {
    ellipse(ctx, 'seaLight', cx, cy, R + 6, R + 6);
    ellipse(ctx, 'hazeWarm', cx, cy, R + 1, R + 1);
    ellipse(ctx, 'g1', cx, cy, R, R);
    ellipse(ctx, 'g2', cx + 1, cy + 1, Math.round(R * 0.7), Math.round(R * 0.7));
    ellipse(ctx, 'r1', cx, cy, Math.round(R * 0.4), Math.round(R * 0.4));
    if (opts.snow ?? true) ellipse(ctx, 'snow', cx - 1, cy - 1, Math.max(1, Math.round(R * 0.15)), Math.max(1, Math.round(R * 0.15)));
    else ellipse(ctx, 'laterite', cx + Math.round(R * 0.5), cy + Math.round(R * 0.3), Math.max(1, Math.round(R * 0.2)), Math.max(1, Math.round(R * 0.12)));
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

