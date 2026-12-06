import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {ambient, clouds, gull, house, rock, skyDay, specks} from '../../../../engine/core/scenes/shapes';
import {fgSwell, sea} from '../../../../engine/themes/geographie/scenes/shapes';

/**
 * Pitcairn seen from the sea (refs: Bounty Bay at sunset, Adamstown from above).
 * No sand: black basalt shore + surf, red laterite cliffs, dense green slopes, high peak on the left,
 * plateau sloping down to the right, two sea stacks offshore.
 * Camera: x = island centre on screen, y = horizon, s = zoom.
 */
export type Era = '1790' | 'today';

/** silhouette, u in [-1, 1] -> height in [0, 1] */
const PROFILE: [number, number][] = [
  [-1, 0], [-0.94, 0.22], [-0.87, 0.68], [-0.72, 0.94], [-0.62, 1], [-0.52, 0.9], [-0.38, 0.68], [-0.22, 0.6],
  [0, 0.63], [0.2, 0.57], [0.42, 0.5], [0.66, 0.41], [0.84, 0.26], [0.95, 0.08], [1, 0],
];
const prof = (u: number) => {
  if (u <= -1 || u >= 1) return 0;
  for (let i = 1; i < PROFILE.length; i++) {
    const [u1, h1] = PROFILE[i];
    if (u <= u1) {
      const [u0, h0] = PROFILE[i - 1];
      return h0 + ((h1 - h0) * (u - u0)) / (u1 - u0);
    }
  }
  return 0;
};
/** smooth 1D value noise in [0, 1] */
const vn = (x: number, scale: number, seed: number) => {
  const i = Math.floor(x / scale);
  const f = x / scale - i;
  const a = hash2(i, seed);
  return a + (hash2(i + 1, seed) - a) * f * f * (3 - 2 * f);
};
/** red landslide scars (u centre, width in u, height ratio of the column) */
const SCARS: [number, number, number][] = [[-0.33, 0.05, 0.55], [0.04, 0.035, 0.35], [0.58, 0.05, 0.5]];
/** 1790: pandanus-thatch huts under the trees (u, size) */
const HUTS: [number, number][] = [[0.14, 7], [0.24, 6], [0.33, 8], [0.45, 6]];
/** today: white houses with tin roofs, scattered (u, roof) */
const HOUSES: [number, PalKey][] = [[0.1, 'roofRed'], [0.18, 'roofBlue'], [0.27, 'roofRed'], [0.36, 'roofGreen'], [0.44, 'roofRed'], [0.52, 'roofBlue'], [0.22, 'roofGreen']];

export const drawPitcairn = (ctx: Ctx, e: Env, era: Era) => {
  const {x: ox, y: gy, s: z} = e.cam;
  const PH = 70 * z;
  const HW = 82 * z;
  const tops: number[] = [];

  skyDay(ctx, gy);
  clouds(ctx, e.lt, 92);
  sea(ctx, gy, e.lt, ox + 40 * z);

  // island body, column by column
  for (let x = 0; x < W; x++) {
    const u = (x + 0.5 - ox) / HW;
    const h0 = prof(u);
    if (h0 <= 0) {
      tops[x] = gy + 1;
      continue;
    }
    // tree bumps on the skyline (not on the bare peak)
    const bump = u > -0.75 && u < -0.5 ? 0 : Math.round(hash2(Math.floor((x - ox) / (2 * z)), 3) * 2 * z);
    const h = Math.max(1, Math.round(PH * h0) + bump);
    const top = gy - h;
    tops[x] = top;
    const slope = prof(u + 0.03) - prof(u - 0.03); // > 0: faces the light (left)
    const peak = u > -0.8 && u < -0.45;
    // cliff band: tall on the peak, low and smoothly varying elsewhere
    const cliff = Math.min(h, Math.round(peak ? 0.55 * h * (0.85 + 0.3 * vn(x, 6, 8)) : (4 + vn(x, 8 * z, 9) * 8) * z));
    const scar = SCARS.find(([c, w]) => Math.abs(u - c) < w);
    const scarTop = scar ? gy - Math.round(h * scar[2] * (1 - Math.abs(u - scar[0]) / scar[1])) : gy;
    const wobble = Math.round(vn(x, 10, 6) * 3);
    for (let y = top; y <= gy; y++) {
      let k: PalKey;
      const chk = (x + y) % 2 === 0;
      if (y >= gy - Math.max(1, Math.round(2 * z))) k = hash2(x, y, 4) > 0.5 ? 'r3' : 'r2';
      else if (y > gy - cliff || y >= scarTop) {
        // horizontal strata, slightly wavy; the shaded flank of the peak is darker
        const s = (y + wobble) % 6;
        k = s === 0 ? 'lateriteShade' : s === 3 && hash2(x >> 1, y, 5) > 0.6 ? 'r1' : 'laterite';
        if (peak && slope < 0) k = s === 0 || s === 3 ? 'r1' : 'lateriteShade';
      } else if (y === top) k = slope < -0.005 ? 'g2' : 'g0';
      else if (slope > 0.04) k = 'g1';
      else if (slope > 0.02) k = chk ? 'g1' : 'g2';
      else if (slope < -0.04) k = 'g3';
      else if (slope < -0.025) k = chk ? 'g2' : 'g3';
      else k = 'g2';
      px(ctx, k, x, y);
    }
  }

  // jungle texture: tree crowns on the green slopes
  for (let i = 0; i < 70; i++) {
    const u = -0.95 + hash2(i, 11) * 1.9;
    if (u > -0.78 && u < -0.48) continue; // bare peak
    const x = Math.round(ox + u * HW);
    if (x < 1 || x >= W - 1) continue;
    const span = gy - tops[x];
    const y = Math.round(tops[x] + 2 + hash2(i, 12) * span * 0.55);
    const r = Math.max(1, Math.round((1.5 + hash2(i, 13) * 1.5) * z));
    ellipse(ctx, i % 3 ? 'g3' : 'g4', x, y, r, Math.max(1, Math.round(r * 0.7)));
    px(ctx, 'g1', x - Math.round(r / 2), y - Math.round(r / 2));
  }

  // village on the plateau
  const surf = (u: number) => tops[Math.max(0, Math.min(W - 1, Math.round(ox + u * HW)))];
  if (era === '1790') {
    HUTS.forEach(([u, s], i) => {
      const x = Math.round(ox + u * HW);
      const w = Math.max(3, Math.round(s * z));
      const y = surf(u) + Math.round((4 + (i % 2) * 3) * z);
      rect(ctx, 'wood2', x - Math.round(w / 2) + 1, y, w - 2, Math.max(1, Math.round(2 * z)));
      for (let r = 0; r < Math.max(2, Math.round(3 * z)); r++) rect(ctx, r === 0 ? 'ochre' : 'ochreShade', x - r, y - Math.max(2, Math.round(3 * z)) + r, 1 + 2 * r, 1);
      // thin cooking smoke
      if (i % 2 === 0) specks(ctx, e.f + i * 7, 3, 'haze', y - 14 * z, y - 2, 1.5, -3, 20 + i);
    });
  } else {
    HOUSES.forEach(([u, roof], i) => {
      const x = Math.round(ox + u * HW);
      const y = surf(u) + Math.round((5 + (i % 3) * 3) * z);
      house(ctx, x, y, Math.max(4, Math.round(6 * z)), Math.max(3, Math.round(4 * z)), roof, e.f, false);
    });
    // Bounty Bay jetty + longboat shed at the foot of the cliff
    const jx = Math.round(ox + 0.3 * HW);
    rect(ctx, 'wallShade', jx - Math.round(5 * z), gy - 1, Math.round(10 * z), 2);
    rect(ctx, 'r1', jx - Math.round(6 * z), gy - Math.round(4 * z), Math.round(5 * z), Math.round(3 * z));
    rect(ctx, 'slate', jx - Math.round(6 * z), gy - Math.round(5 * z), Math.round(5 * z), 1);
  }

  // surf on the basalt shore + two sea stacks offshore
  const t = ambient(gy, e.lt);
  for (let x = 0; x < W; x++) {
    if (tops[x] > gy) continue;
    if (Math.floor(t * 3 + hash2(Math.floor(x / 3), 7) * 6) % 3 !== 0) px(ctx, 'foam', x, gy + 1);
    if (hash2(x, Math.floor(t * 2)) > 0.8) px(ctx, 'foam', x, gy);
  }
  [[0.9, 5, 8], [1.12, 4, 6]].forEach(([u, w, h]) => {
    const sx = Math.round(ox + u * HW);
    rock(ctx, sx, gy + 2, Math.max(2, Math.round(w * z)), Math.max(3, Math.round(h * z)), 'r4', 'r1', 'r2');
    if (Math.floor(t * 2.5 + u * 5) % 2) rect(ctx, 'foam', sx - Math.round(w * z * 0.6), gy + 2, Math.round(w * z * 1.2), 1);
  });
  // soft reflection, following the silhouette, one line in two
  for (let x = 0; x < W; x++) {
    if (tops[x] > gy) continue;
    const rh = Math.round((gy - tops[x]) * 0.3);
    for (let y = gy + 3; y < gy + 3 + rh; y += 2) aRect(ctx, 'sea3', 0.3, x, y, 1, 1);
  }

  gull(ctx, ((e.lt * 9) % 220) - 20, 100 + Math.sin(e.lt * 2) * 3, e.f);
  gull(ctx, ((e.lt * 7 + 120) % 220) - 20, 114 + Math.sin(e.lt * 2 + 1) * 3, e.f + 3);
  fgSwell(ctx, e.lt);
};
