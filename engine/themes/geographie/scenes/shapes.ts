import {PalKey} from '../../../core/palette';
import {ambient, rock} from '../../../core/scenes/shapes';
import {Ctx, H, W, ellipse, hash2, line, px, rect, aRect} from '../../../core/pixel/draw';

/** Banded sea (5 depth bands) with scrolling wave glints, a sun glitter column and optional reflection hook. */
export const sea = (ctx: Ctx, hy: number, lt: number, glintX = 95) => {
  const span = H - hy;
  const cuts = [0, 0.05, 0.14, 0.3, 0.55, 1];
  const keys: PalKey[] = ['farBlue', 'seaLight', 'sea1', 'sea2', 'sea3'];
  keys.forEach((k, i) => rect(ctx, k, 0, hy + Math.round(span * cuts[i]), W, Math.round(span * cuts[i + 1]) - Math.round(span * cuts[i]) + 1));
  // wave dashes: lighter crests, scrolling, spacing grows with depth
  for (let r = 0; r < 18; r++) {
    const y = hy + 3 + Math.round(Math.pow(r / 17, 1.6) * (H - hy - 14));
    const len = 3 + Math.round(r / 2.2);
    const sp = 14 + r * 3;
    const off = (ambient(y, lt) * (4 + r * 0.8) * (r % 2 ? 1 : -1) + r * 17) % sp;
    for (let x = -sp + off; x < W; x += sp) {
      const jx = x + Math.round(hash2(r, Math.round((x - off) / sp)) * 6);
      rect(ctx, r < 3 ? 'foam' : r < 8 ? 'seaLight' : 'sea1', jx, y, len, 1);
    }
  }
  // sun glitter column
  for (let i = 0; i < 9; i++) {
    const g = ambient(hy + 5 + i * 6, lt);
    const y = hy + 4 + i * 6 + (Math.floor(g * 3 + i) % 2);
    const w = 2 + (i % 3) * 3;
    if (Math.floor(g * 2.5 + i * 1.7) % 3) rect(ctx, 'haze', glintX - w / 2 + Math.sin(g + i) * 2, y, w, 1);
  }
};

/** Foreground swell silhouette for the bottom 24 % (dark, low contrast; still, since it sits under the captions). */
export const fgSwell = (ctx: Ctx, time: number, base = 262, key: PalKey = 'sea3', crest: PalKey = 'sea2') => {
  const lt = ambient(base - 5, time);
  for (let x = 0; x < W; x++) {
    const y = base + Math.round(Math.sin(x * 0.07 + lt * 1.2) * 3 + Math.sin(x * 0.19 - lt * 0.8) * 1.2);
    rect(ctx, key, x, y, 1, H - y);
    px(ctx, crest, x, y);
  }
  for (let i = 0; i < 7; i++) {
    const x = Math.round(((hash2(i, 31) * W + lt * 3) % (W + 10)) - 5);
    rect(ctx, 'sea2', x, base + 12 + (i % 3) * 14, 7, 1);
  }
};

export const ring = (ctx: Ctx, k: PalKey, cx: number, cy: number, rx: number, ry: number, dash = 3, off = 0) => {
  const n = Math.max(32, Math.round(rx * 5));
  for (let i = 0; i < n; i++) {
    if (dash && Math.floor((i + off) / dash) % 2) continue;
    const a = (i / n) * Math.PI * 2;
    px(ctx, k, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry);
  }
};

/** Boat (side view); rim-lit hull, 3 tones. (cx, wy) = waterline centre. */
export const boat = (ctx: Ctx, cx: number, wy: number, len: number, o: {hull?: PalKey; stripe?: PalKey; cabin?: boolean; funnel?: boolean; mast?: boolean} = {}) => {
  const x0 = Math.round(cx - len / 2);
  const hull = o.hull ?? 'r1';
  for (let i = 0; i < 8; i++) rect(ctx, hull, x0 + Math.floor(i * 1.1), wy - 8 + i, len - Math.floor(i * 2.2), 1);
  for (let i = 4; i < 8; i++) rect(ctx, 'r2', x0 + Math.floor(i * 1.1) + 2, wy - 8 + i, len - Math.floor(i * 2.2) - 2, 1);
  rect(ctx, o.stripe ?? 'roofBlue', x0 + 1, wy - 8, len - 2, 2);
  rect(ctx, 'r4', x0, wy - 9, len, 1);
  rect(ctx, 'r3', x0, wy - 10, len, 1);
  if (o.cabin) {
    rect(ctx, 'wall', x0 + len - 26, wy - 21, 18, 11);
    rect(ctx, 'wallShade', x0 + len - 11, wy - 21, 3, 11);
    rect(ctx, 'sky2', x0 + len - 24, wy - 18, 5, 4);
    rect(ctx, 'sky2', x0 + len - 17, wy - 18, 5, 4);
    rect(ctx, 'r2', x0 + len - 27, wy - 22, 20, 2);
  }
  if (o.funnel) {
    rect(ctx, o.stripe ?? 'roofBlue', x0 + len - 19, wy - 32, 7, 10);
    rect(ctx, 'r3', x0 + len - 19, wy - 32, 7, 2);
  }
  if (o.mast) {
    rect(ctx, 'r3', x0 + 14, wy - 30, 1, 20);
    rect(ctx, 'wall', x0 + 15, wy - 29, 8, 5);
  }
};

/** Dark foreground rocks with surf foam for the bottom of the sea shots (low contrast, nothing important). */
export const fgRocks = (ctx: Ctx, time: number) => {
  const lt = ambient(H - 30, time);
  rock(ctx, 20, H + 2, 70, 46, 'r1', 'r2', 'r3');
  rock(ctx, 168, H + 2, 56, 34, 'r1', 'r2', 'r3');
  rock(ctx, 62, H + 2, 26, 14, 'r1', 'r2', 'r3');
  for (let i = 0; i < 14; i++) {
    const side = i < 8 ? 0 : 1;
    const x = (side ? 140 : 8) + Math.round(hash2(i, 51) * (side ? 40 : 50));
    const y = H - 18 - Math.round(hash2(i, 52) * 12) - Math.round(Math.abs(Math.sin(lt * 2 + i)) * 3);
    px(ctx, 'foam', x, y);
    if (i % 2) px(ctx, 'seaLight', x + 1, y + 1);
  }
  for (let x = 0; x < W; x += 3) {
    const y = H - 8 + Math.round(Math.sin(x * 0.2 + lt * 2) * 1);
    if (x > 80 && x < 130) px(ctx, 'sea2', x, y);
  }
};

/**
 * Coconut palm (side view): curved trunk leaning by `lean`, 7 fronds swaying gently.
 * (x, base) = foot of the trunk, h = trunk height. Promoted from geo-02 (Pitcairn village) for geo-03 (Tuvalu).
 */
export const palm = (ctx: Ctx, x: number, base: number, h: number, f: number, lean = 1, frond: [PalKey, PalKey] = ['g3', 'g2']) => {
  for (let i = 0; i < h; i++) {
    const xx = Math.round(x + lean * Math.pow(i / h, 2) * 8);
    rect(ctx, i % 4 === 0 ? 'wood3' : 'wood2', xx, base - i, 2, 1);
  }
  const tx = Math.round(x + lean * 8);
  const ty = base - h;
  const sw = Math.round(Math.sin(ambient(ty, f / 30) * 1.5) * 1);
  for (const [dx, dy] of [[-12, 4], [-8, 7], [12, 4], [9, 8], [0, -4], [-6, -2], [7, -2]]) {
    line(ctx, frond[0], tx, ty, tx + dx + sw, ty + dy);
    line(ctx, frond[1], tx, ty - 1, tx + Math.round(dx * 0.7) + sw, ty + Math.round(dy * 0.7) - 1);
  }
  ellipse(ctx, 'wood3', tx, ty + 1, 1, 1);
};
