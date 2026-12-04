import {random} from 'remotion';
import {col, PalKey} from '../palette';

export type Ctx = CanvasRenderingContext2D;
/** Logical grid */
export const W = 180;
export const H = 320;
export const SCALE = 6;

export const rect = (ctx: Ctx, k: PalKey, x: number, y: number, w: number, h: number) => {
  const x0 = Math.round(x);
  const y0 = Math.round(y);
  const x1 = Math.round(x + w);
  const y1 = Math.round(y + h);
  if (x1 <= x0 || y1 <= y0) return;
  ctx.fillStyle = col(k);
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
};

export const px = (ctx: Ctx, k: PalKey, x: number, y: number) => {
  ctx.fillStyle = col(k);
  ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
};

/** Filled ellipse, scanline, no anti-aliasing */
export const ellipse = (ctx: Ctx, k: PalKey, cx: number, cy: number, rx: number, ry: number) => {
  cx = Math.round(cx);
  cy = Math.round(cy);
  if (rx < 0.5 || ry < 0.5) {
    px(ctx, k, cx, cy);
    return;
  }
  for (let dy = -Math.floor(ry); dy <= Math.floor(ry); dy++) {
    const half = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry + 0.5))));
    rect(ctx, k, cx - half, cy + dy, half * 2 + 1, 1);
  }
};

export const line = (ctx: Ctx, k: PalKey, x0: number, y0: number, x1: number, y1: number) => {
  x0 = Math.round(x0);
  y0 = Math.round(y0);
  x1 = Math.round(x1);
  y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  for (let i = 0; i < 2000; i++) {
    px(ctx, k, x0, y0);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      x0 += sx;
    }
    if (e2 <= dx) {
      err += dx;
      y0 += sy;
    }
  }
};

// ---------- seeded noise (remotion random → deterministic) ----------
export const rnd = (n: number) => random(n);
export const hash2 = (x: number, y: number, seed = 0) => random(x * 127.1 + y * 311.7 + seed * 74.7);
export const vnoise = (x: number, seed = 0) => {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  const a = random(i * 13.37 + seed * 71.3);
  const b = random((i + 1) * 13.37 + seed * 71.3);
  return a + (b - a) * u;
};

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
/** ordered-dither threshold 0..1 */
export const bayer = (x: number, y: number) => (BAYER[y & 3][x & 3] + 0.5) / 16;

// ---------- easing ----------
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const easeInOut = (t: number) => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
export const backOut = (t: number) => {
  t = clamp(t);
  const c1 = 1.9;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- sprites ----------
export type Legend = Record<string, PalKey>;

/** Draw a char-matrix sprite. (x,y) = top-left. Optional 1px outline around opaque cells. */
export const drawSprite = (
  ctx: Ctx,
  rows: string[],
  legend: Legend,
  x: number,
  y: number,
  opts: {flip?: boolean; outline?: PalKey | null; swap?: Partial<Record<PalKey, PalKey>>} = {},
) => {
  const {flip = false, outline = 'r3', swap} = opts;
  const h = rows.length;
  const w = Math.max(...rows.map((r) => r.length));
  x = Math.round(x);
  y = Math.round(y);
  const cell = (cx: number, cy: number): string => {
    if (cy < 0 || cy >= h) return '.';
    const r = rows[cy];
    const sx = flip ? w - 1 - cx : cx;
    if (sx < 0 || sx >= r.length) return '.';
    const ch = r[sx];
    return ch === ' ' ? '.' : ch;
  };
  if (outline) {
    ctx.fillStyle = col(outline);
    for (let cy = -1; cy <= h; cy++) {
      for (let cx = -1; cx <= w; cx++) {
        if (cell(cx, cy) !== '.') continue;
        if (
          cell(cx - 1, cy) !== '.' ||
          cell(cx + 1, cy) !== '.' ||
          cell(cx, cy - 1) !== '.' ||
          cell(cx, cy + 1) !== '.'
        ) {
          ctx.fillRect(x + cx, y + cy, 1, 1);
        }
      }
    }
  }
  for (let cy = 0; cy < h; cy++) {
    for (let cx = 0; cx < w; cx++) {
      const ch = cell(cx, cy);
      if (ch === '.') continue;
      let key = legend[ch];
      if (!key) continue;
      if (swap && swap[key]) key = swap[key]!;
      ctx.fillStyle = col(key);
      ctx.fillRect(x + cx, y + cy, 1, 1);
    }
  }
};

// ---------- sepia flashback post-process ----------
const SEP_RAMP = ['sep0', 'sep1', 'sep2', 'sep3', 'sep4'] as const;
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Remaps every pixel to the 5-tone sepia ramp by luminance (keeps the palette lock). */
export const sepia = (ctx: Ctx) => {
  const img = ctx.getImageData(0, 0, W, H);
  const ramp = SEP_RAMP.map((k) => hex(col(k)));
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = (0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255;
    const k = ramp[Math.min(4, Math.max(0, Math.round(Math.pow(lum, 0.9) * 4)))];
    d[i] = k[0];
    d[i + 1] = k[1];
    d[i + 2] = k[2];
  }
  ctx.putImageData(img, 0, 0);
};

/** Block-pixelates the current canvas (nearest sample, keeps the palette). */
export const pixelate = (ctx: Ctx, size: number) => {
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  const out = new Uint8ClampedArray(d.length);
  for (let y = 0; y < H; y++) {
    const sy = Math.min(H - 1, Math.floor(y / size) * size + (size >> 1));
    for (let x = 0; x < W; x++) {
      const sx = Math.min(W - 1, Math.floor(x / size) * size + (size >> 1));
      const i = (y * W + x) * 4;
      const j = (sy * W + sx) * 4;
      out[i] = d[j];
      out[i + 1] = d[j + 1];
      out[i + 2] = d[j + 2];
      out[i + 3] = 255;
    }
  }
  ctx.putImageData(new ImageData(out, W, H), 0, 0);
};

/** Soft translucent rect (light shafts, glows, shadows). */
export const aRect = (ctx: Ctx, k: PalKey, a: number, x: number, y: number, w: number, h: number) => {
  ctx.globalAlpha = a;
  rect(ctx, k, x, y, w, h);
  ctx.globalAlpha = 1;
};
