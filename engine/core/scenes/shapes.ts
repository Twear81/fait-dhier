import {col, PalKey} from '../palette';
import {aRect, Ctx, H, W, ellipse, hash2, px, rect} from '../pixel/draw';

/** Zones on the 180x320 grid (1 cell = 6 px): action 73-198, captions 205-243, bottom = decor only. */
export const ACTION_TOP = 73;

export const ACTION_BOTTOM = 198;

export const CAP_TOP = 205;

export const FG_TOP = 246;

/**
 * Ambient motion stops at the caption line (bible: nothing animated behind the captions nor in the bottom 24 %).
 * Time to use for an ambient element drawn at screen row `y`: `t` above the captions, frozen (0) from CAP_TOP down.
 * Elements that travel (particles, rain) are skipped instead once they reach CAP_TOP.
 */
export const ambient = (y: number, t: number) => (y < CAP_TOP ? t : 0);

export const bands = (ctx: Ctx, list: [PalKey, number, number][]) => list.forEach(([k, y0, y1]) => rect(ctx, k, 0, y0, W, y1 - y0));

/** 6-band vertical sky gradient from the top to the horizon `hy` (cool at the top, warm haze at the horizon). */
export const skyDay = (ctx: Ctx, hy: number) => {
  const k: PalKey[] = ['sky4', 'sky3', 'sky2', 'sky1', 'haze', 'hazeWarm'];
  const h = hy / k.length;
  k.forEach((c, i) => rect(ctx, c, 0, Math.round(i * h), W, Math.round((i + 1) * h) - Math.round(i * h) + 1));
};

/** Smooth silhouette ridge (sum of sines, no noise). Fills from the ridge line down to `base`. */
export const ridge = (ctx: Ctx, key: PalKey, base: number, amp: number, seed: number, freq = 0.05, lift?: PalKey) => {
  for (let x = 0; x < W; x++) {
    const v = 0.5 + 0.3 * Math.sin(x * freq + seed) + 0.2 * Math.sin(x * freq * 2.7 + seed * 1.7);
    const h = Math.max(1, Math.round(amp * v));
    rect(ctx, key, x, base - h, 1, h + 1);
    if (lift) px(ctx, lift, x, base - h);
  }
};

export const cloud = (ctx: Ctx, x: number, y: number, w: number, a = 1) => {
  ctx.globalAlpha = a;
  rect(ctx, 'snow', x + 3, y, w - 8, 2);
  rect(ctx, 'snow', x, y + 2, w, 3);
  rect(ctx, 'snow2', x + 1, y + 5, w - 4, 2);
  rect(ctx, 'mist2', x + 4, y + 7, w - 12, 1);
  ctx.globalAlpha = 1;
};

/** 3 clouds in 2 depth layers (the far one is slower and fainter). */
export const clouds = (ctx: Ctx, lt: number, y = 90) => {
  const wrap = (x0: number, v: number, w: number) => Math.round(((x0 + lt * v) % (W + 2 * w)) - w);
  cloud(ctx, wrap(30, 1.3, 34), y + 18, 26, 0.55);
  cloud(ctx, wrap(120, 2.4, 40), y, 38, 0.95);
  cloud(ctx, wrap(-10, 1.9, 40), y + 36, 30, 0.8);
};

/** drifting particles (dust, spray, petals, embers...). */
export const specks = (ctx: Ctx, f: number, n: number, key: PalKey, y0: number, y1: number, vx: number, vy: number, seed = 0, size = 1) => {
  const t = f / 30;
  for (let i = 0; i < n; i++) {
    const x = (((hash2(i, seed) * W + t * vx + Math.sin(t * 1.3 + i) * 2) % W) + W) % W;
    const y = (((hash2(i, seed + 7) * (y1 - y0) + t * vy) % (y1 - y0)) + (y1 - y0)) % (y1 - y0) + y0;
    if (y < ACTION_TOP - 20 || y + size > CAP_TOP) continue;
    rect(ctx, key, x, y, size, size);
  }
};

/** Foreground grass band: tufts and a few flowers, with a slow sway. */
export const fgGrass = (ctx: Ctx, f: number, y0 = 250, dark: PalKey = 'g3', mid: PalKey = 'g2', light: PalKey = 'g1') => {
  rect(ctx, dark, 0, y0 + 8, W, H - y0 - 8);
  rect(ctx, mid, 0, y0 + 14, W, H - y0 - 14);
  for (let i = 0; i < 26; i++) {
    const x = Math.round(hash2(i, 21) * W);
    const y = y0 + 4 + Math.round(hash2(i, 22) * 60);
    const sway = Math.round(Math.sin(ambient(y - 2, f) / 18 + i) * 1);
    rect(ctx, dark, x, y, 1, 3);
    rect(ctx, light, x + sway, y - 2, 1, 2);
    rect(ctx, dark, x - 2, y + 1, 1, 2);
    rect(ctx, dark, x + 2, y + 1, 1, 2);
  }
  for (let i = 0; i < 6; i++) px(ctx, i % 2 ? 'snow' : 'oilskin', Math.round(hash2(i, 41) * W), y0 + 10 + Math.round(hash2(i, 42) * 50));
  // bushes framing the bottom corners
  for (const bx of [8, 172]) {
    ellipse(ctx, dark, bx, H - 6, 22, 14);
    ellipse(ctx, mid, bx - 2, H - 9, 16, 9);
    ellipse(ctx, light, bx - 5, H - 12, 8, 4);
  }
};

/** Cartoon rock (3 tones). (cx, base) */
export const rock = (ctx: Ctx, cx: number, base: number, w: number, h: number, lit: PalKey = 'r4', mid: PalKey = 'r1', shade: PalKey = 'r2') => {
  for (let i = 0; i < h; i++) {
    const hw = Math.round((w / 2) * Math.sqrt(1 - Math.pow((h - 1 - i) / h, 2)));
    rect(ctx, mid, cx - hw, base - h + i, hw * 2, 1);
    rect(ctx, shade, cx + Math.round(hw * 0.2), base - h + i, hw - Math.round(hw * 0.2), 1);
    px(ctx, lit, cx - hw + 1, base - h + i);
    if (i < 2) rect(ctx, lit, cx - hw + 1, base - h + i, Math.max(1, hw), 1);
  }
};

/** Gable roof: apex up, widest row at the eaves (y = eave - 1), light left half / shade right half. */
export const gable = (ctx: Ctx, cx: number, eave: number, w: number, rh: number, roof: PalKey = 'roofRed') => {
  const apex = eave - rh;
  const shade: PalKey = roof === 'roofRed' ? 'redShade' : roof === 'roofBlue' ? 'navy' : roof === 'roofGreen' ? 'g3' : 'r2';
  for (let i = 0; i < rh; i++) {
    const rw = Math.max(2, Math.round((w * (i + 1)) / rh));
    const x = Math.round(cx - rw / 2);
    rect(ctx, roof, x, apex + i, rw, 1);
    rect(ctx, shade, Math.round(cx) + 1, apex + i, Math.max(0, x + rw - Math.round(cx) - 1), 1);
    px(ctx, 'haze', x, apex + i);
  }
  rect(ctx, 'r3', Math.round(cx - w / 2), eave - 1, w, 1); // eave shadow line
};

/** House with lit side, shadow side, 3-tone roof, window glow and optional chimney smoke. */
export const house = (ctx: Ctx, cx: number, base: number, w: number, h: number, roof: PalKey = 'roofRed', f = 0, smoke = false) => {
  const x0 = Math.round(cx - w / 2);
  const sh = Math.max(2, Math.round(w / 4));
  rect(ctx, 'wall', x0, base - h, w - sh, h);
  rect(ctx, 'wallShade', x0 + w - sh, base - h, sh, h);
  rect(ctx, 'r3', x0, base - 1, w, 1);
  const rh = Math.max(4, Math.round(w / 2.4));
  const apex = base - h - rh;
  gable(ctx, cx, base - h, w + 4, rh, roof);
  const wy = base - Math.round(h * 0.7);
  rect(ctx, 'ink', Math.round(cx - w / 2 + 3), wy, 3, 3);
  rect(ctx, 'oilskin', Math.round(cx - w / 2 + 3), wy, 3, 2);
  rect(ctx, 'r2', Math.round(cx + 1), base - Math.max(4, Math.round(h * 0.55)), 3, Math.max(4, Math.round(h * 0.55)));
  if (smoke) {
    rect(ctx, 'r1', Math.round(cx + w / 4), apex - 2, 2, 3);
    for (let i = 0; i < 4; i++) {
      const age = ((f / 30) * 0.5 + i / 4) % 1;
      aRect(ctx, 'snow2', 0.75 - age * 0.6, cx + w / 4 + Math.sin(age * 5 + i) * 2 + age * 5, apex - 3 - age * 14, 2 + age * 2, 2);
    }
  }
};

/** Soft darkening at the corners (translucent, Celeste-like). Drawn as stepped translucent frames. */
export const vignette = (ctx: Ctx, strength = 0.18) => {
  for (let i = 0; i < 5; i++) {
    const a = (strength / 5) * (5 - i);
    ctx.globalAlpha = a;
    ctx.fillStyle = col('vig');
    ctx.fillRect(0, i * 4, W, 4);
    ctx.fillRect(0, H - (i + 1) * 4, W, 4);
    ctx.fillRect(i * 3, 0, 3, H);
    ctx.fillRect(W - (i + 1) * 3, 0, 3, H);
  }
  ctx.globalAlpha = 1;
};

export const gull = (ctx: Ctx, x: number, y: number, f: number) => {
  const up = Math.floor(f / 7) % 2 === 0;
  x = Math.round(x);
  y = Math.round(y);
  px(ctx, 'snow', x, y);
  px(ctx, 'snow', x - 1, y + (up ? -1 : 0));
  px(ctx, 'snow', x + 1, y + (up ? -1 : 0));
  px(ctx, 'snow2', x - 2, y + (up ? -2 : 1));
  px(ctx, 'snow2', x + 2, y + (up ? -2 : 1));
};
