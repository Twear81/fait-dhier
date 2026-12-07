import {PalKey} from '../../../../engine/core/palette';
import {Ctx, easeInOut, H, hash2, px, rect, vnoise, W} from '../../../../engine/core/pixel/draw';
import {ambient} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';
import {prog, Span} from './common';

/*
 * S4: Fongafale (the capital's islet) seen from above. A thin curved strip runs diagonally across the frame:
 * ocean on the upper-right side (reef flat, surf, deep blue), lagoon on the lower-left side (turquoise).
 * The runway takes most of the width in the middle of the strip.
 */
const P0 = {x: 18, y: 58};
const DIR = {x: 150, y: 170};
const LEN = Math.hypot(DIR.x, DIR.y);
const U = {x: DIR.x / LEN, y: DIR.y / LEN};
const N = {x: U.y, y: -U.x}; // points to the upper-right (ocean)

/** strip geometry at abscissa s (0..1 along the diagonal): centre offset and half width, in px */
const centre = (s: number) => 7 * Math.sin(s * Math.PI * 1.2);
const half = (s: number) => 6 + 8 * Math.exp(-Math.pow((s - 0.5) / 0.16, 2));
const RUNWAY = {s0: 0.33, s1: 0.68, hw: 4};
const onRunway = (c: {s: number; d: number}) => c.s > RUNWAY.s0 && c.s < RUNWAY.s1 && Math.abs(c.d + 1) < RUNWAY.hw;

type Cell = {s: number; d: number};
const cell = (x: number, y: number): Cell => {
  const dx = x + 0.5 - P0.x;
  const dy = y + 0.5 - P0.y;
  const s = (dx * U.x + dy * U.y) / LEN;
  return {s, d: dx * N.x + dy * N.y - centre(s)};
};

/** ground height on the strip in [0, 1]: higher on the ocean side (storm ridge), low hollows on the lagoon side */
const height = (c: Cell) => {
  const across = (c.d / half(c.s) + 1) / 2; // 0 lagoon edge → 1 ocean edge
  return 0.55 * across + 0.45 * vnoise(c.s * 40, 3) * (0.6 + 0.4 * hash2(Math.round(c.s * 90), Math.round(c.d), 9));
};

/** World point at the middle of the runway (the capital), where the beat 10 zoom aims. */
export const CAPITAL = {x: P0.x + U.x * 0.5 * LEN + N.x * centre(0.5), y: P0.y + U.y * 0.5 * LEN + N.y * centre(0.5)};
export type Zoom = {span: Span; to: number};

/**
 * `flood` (beat 10): the sea level rises during the span; strip cells lower than level×0.55 turn to water, with a
 * light foam edge, and the houses standing in it get a ripple ring. `zoom`: the view closes in on the capital
 * (the geometry is procedural, so it is resampled per screen pixel and stays crisp).
 */
export const drawFongafale = (ctx: Ctx, e: Env, flood?: Span, zoom?: Zoom) => {
  const level = flood ? prog(e.sec, flood) * 0.55 : 0;
  const z = zoom ? 1 + (zoom.to - 1) * easeInOut(prog(e.sec, zoom.span)) : 1;
  // screen → world, keeping the capital at the same screen place as it is at zoom 1
  const wx = (x: number) => CAPITAL.x + (x + 0.5 - CAPITAL.x) / z - 0.5;
  const wy = (y: number) => CAPITAL.y + (y + 0.5 - CAPITAL.y) / z - 0.5;
  const sx = (x: number) => Math.round(CAPITAL.x + (x - CAPITAL.x) * z);
  const sy = (y: number) => Math.round(CAPITAL.y + (y - CAPITAL.y) * z);
  const wet = (c: Cell) => level > 0 && Math.abs(c.d) <= half(c.s) && height(c) < level && !onRunway(c);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const X = wx(x);
      const Y = wy(y);
      const c = cell(X, Y);
      const hw = half(c.s);
      // texture lookups in world units so the pattern grows with the zoom instead of shimmering
      const tx = Math.floor(X * 1.5);
      const ty = Math.floor(Y * 1.5);
      let k: PalKey;
      if (c.d > hw) {
        // ocean side: reef flat, surf line, then deep water
        const o = c.d - hw;
        k = o < 3 ? 'lagoonLight' : o < 5 ? 'foam' : o < 8 ? 'sea1' : o < 18 ? 'sea2' : 'sea3';
        if (o >= 3 && o < 5 && hash2(tx, Math.floor(ambient(y, e.lt) * 4)) > 0.7) k = 'lagoonLight';
      } else if (c.d < -hw) {
        const o = -hw - c.d;
        k = o < 2 ? 'lagoonLight' : o < 10 ? 'lagoon1' : 'lagoon2';
      } else if (wet(c)) {
        // flood water: light rim where it meets dry ground, a few glints
        const step = 1.2 / z;
        const dry = [cell(X + step, Y), cell(X - step, Y), cell(X, Y + step), cell(X, Y - step)].some((n) => Math.abs(n.d) <= half(n.s) && !wet(n) && !onRunway(n));
        k = dry ? 'lagoonLight' : 'lagoon1';
        if (!dry && hash2(tx, ty, Math.floor(ambient(y, e.lt) * 3)) > 0.94) k = 'lagoonLight';
      } else {
        // land
        const edge = hw - Math.abs(c.d);
        if (edge < 1.5) k = 'sand';
        else if (onRunway(c)) {
          k = 'slate';
          if (Math.abs(c.d + 1) < 0.6 && Math.floor(c.s * 120) % 2 === 0) k = 'cream';
        } else {
          const n = hash2(tx, ty, 4);
          k = n > 0.82 ? 'palm1' : n > 0.45 ? 'palm2' : 'palm3';
          if (edge < 3 && n < 0.5) k = 'sandShade';
        }
      }
      px(ctx, k, x, y);
    }
  }
  // houses: small tin / painted roofs between the runway and the lagoon; flooded ones stand in a ripple ring
  const size = Math.max(2, Math.round(2 * z));
  for (let i = 0; i < 46; i++) {
    const s = 0.08 + hash2(i, 21) * 0.86;
    if (s > RUNWAY.s0 - 0.02 && s < RUNWAY.s1 + 0.02 && hash2(i, 25) > 0.25) continue;
    const hw = half(s);
    const d = -hw + 2.5 + hash2(i, 22) * (hw * 2 - 5);
    if (s > RUNWAY.s0 && s < RUNWAY.s1 && Math.abs(d + 1) < RUNWAY.hw + 1.5) continue;
    const X = P0.x + U.x * s * LEN + N.x * (d + centre(s));
    const Y = P0.y + U.y * s * LEN + N.y * (d + centre(s));
    const x = sx(X);
    const y = sy(Y);
    if (x < -size || y < -size || x > W || y > H) continue;
    const roof: PalKey = (['tin', 'tin', 'roofRed', 'roofBlue', 'tin', 'roofGreen'] as PalKey[])[i % 6];
    if (wet(cell(X, Y))) {
      const r = Math.floor(ambient(y, e.lt) * 2 + i) % 2;
      rect(ctx, 'lagoonLight', x - 1 - r, y - 1 - r, size + 2 + 2 * r, size + 2 + 2 * r);
      rect(ctx, 'lagoon1', x - r, y - r, size + 2 * r, size + 2 * r);
    } else {
      rect(ctx, 'r3', x + 1, y + 1, size, size); // shadow
    }
    rect(ctx, roof, x, y, size, size);
    if (size > 3) rect(ctx, 'cream', x, y, size, 1);
  }
};

/** Beat 10: vertical water gauge on the right edge of the action zone, filling during `flood`. */
export const drawGauge = (ctx: Ctx, e: Env, flood: Span) => {
  const x = 162;
  const y0 = 84;
  const h = 100;
  rect(ctx, 'ink', x - 1, y0 - 1, 9, h + 2);
  rect(ctx, 'cream', x, y0, 7, h);
  rect(ctx, 'r3', x + 1, y0 + 1, 5, h - 2);
  const f = Math.round(prog(e.sec, flood) * (h - 30));
  rect(ctx, 'lagoon1', x + 1, y0 + h - 1 - f - 10, 5, f + 10);
  rect(ctx, 'lagoonLight', x + 1, y0 + h - 1 - f - 10, 5, 1);
  for (let i = 1; i < 5; i++) rect(ctx, 'cream', x - 2, y0 + i * 20, 2, 1);
};
