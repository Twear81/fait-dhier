import {clamp, Ctx, easeInOut, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, clouds, house, skyDay} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';
import {fgSwell, palm} from '../../../../engine/themes/geographie/scenes/shapes';

/*
 * S1 (beat 01): the coral strip seen from the side, lagoon behind, tall coconut palms,
 * and a giant tide staff graduated from 0 to 5 m. Scale: a 24 px adult ≈ 1.65 m → 14.5 px per metre,
 * so the 4.6 m summit line sits at ~67 px above the sand: well under the palm crowns.
 */

export const GROUND = 197;
const HORIZON = 152;
export const PX_PER_M = 14.5;
export const RULER_X = 128;
export const SUMMIT_Y = Math.round(GROUND - 4.6 * PX_PER_M);

/** Corrugated tin-roof house + rainwater tank (side view, background). */
const tinHouse = (ctx: Ctx, cx: number, base: number) => {
  rect(ctx, 'wall', cx - 9, base - 8, 18, 8);
  rect(ctx, 'wallShade', cx + 3, base - 8, 6, 8);
  rect(ctx, 'r2', cx - 2, base - 6, 3, 6);
  for (let i = 0; i < 4; i++) rect(ctx, i % 2 ? 'tinShade' : 'tin', cx - 11 + i, base - 11 + i, 22 - 2 * i, 1);
  rect(ctx, 'tinShade', cx - 11, base - 8, 22, 1);
  // tank
  rect(ctx, 'wall', cx + 12, base - 7, 5, 7);
  rect(ctx, 'wallShade', cx + 15, base - 7, 2, 7);
};

/** Lagoon (turquoise, calm) between the far reef line and the sand. */
const lagoon = (ctx: Ctx, lt: number) => {
  rect(ctx, 'sea2', 0, HORIZON, W, 3);
  rect(ctx, 'foam', 0, HORIZON + 3, W, 1); // reef surf far away
  rect(ctx, 'lagoon2', 0, HORIZON + 4, W, 10);
  rect(ctx, 'lagoon1', 0, HORIZON + 14, W, GROUND - HORIZON - 22);
  rect(ctx, 'lagoonLight', 0, GROUND - 8, W, 8);
  for (let r = 0; r < 5; r++) {
    const y = HORIZON + 6 + r * 7;
    const off = (ambient(y, lt) * (3 + r) + r * 13) % 22;
    for (let x = -22 + off; x < W; x += 22) rect(ctx, r < 3 ? 'lagoon1' : 'lagoonLight', Math.round(x + hash2(r, x) * 5), y, 3 + (r >> 1), 1);
  }
};

/**
 * `rise`: absolute seconds of the water marker climbing the staff to 4.6 m; the summit line is drawn once it arrives.
 */
export const drawRuler = (ctx: Ctx, e: Env, rise: {start: number; end: number}) => {
  skyDay(ctx, HORIZON);
  clouds(ctx, e.lt, 96);
  lagoon(ctx, e.lt);

  // sand strip
  rect(ctx, 'sand', 0, GROUND - 6, W, 320 - GROUND + 6);
  rect(ctx, 'sandShade', 0, GROUND - 6, W, 1);
  for (let i = 0; i < 60; i++) px(ctx, i % 3 ? 'sandShade' : 'wall', Math.round(hash2(i, 41) * W), GROUND - 4 + Math.round(hash2(i, 42) * 50));

  tinHouse(ctx, 22, GROUND - 4);
  palm(ctx, 8, GROUND - 2, 92, e.f, 1, ['palm3', 'palm2']);
  palm(ctx, 160, GROUND - 1, 104, e.f, -1, ['palm3', 'palm2']);
  palm(ctx, 44, GROUND - 3, 78, e.f, 1, ['palm2', 'palm1']);

  // tide staff: red/white metre segments, dark post
  const top = Math.round(GROUND - 5 * PX_PER_M);
  rect(ctx, 'wood3', RULER_X + 4, top - 2, 1, GROUND - top + 2);
  for (let m = 0; m < 5; m++) {
    const y0 = Math.round(GROUND - (m + 1) * PX_PER_M);
    const y1 = Math.round(GROUND - m * PX_PER_M);
    rect(ctx, m % 2 ? 'wall' : 'roofRed', RULER_X, y0, 4, y1 - y0);
    rect(ctx, m % 2 ? 'wallShade' : 'redShade', RULER_X + 3, y0, 1, y1 - y0);
    rect(ctx, 'ink', RULER_X - 2, y0, 2, 1); // metre tick
  }

  // climbing marker, then the summit line across the frame
  const p = easeInOut(clamp((e.sec - rise.start) / (rise.end - rise.start)));
  const my = Math.round(GROUND - p * 4.6 * PX_PER_M);
  if (e.sec >= rise.start) {
    rect(ctx, 'accent', RULER_X - 4, my, 3, 1);
    rect(ctx, 'accent', RULER_X - 3, my - 1, 1, 3);
  }
  if (p >= 1) {
    for (let x = 2; x < W - 2; x += 4) {
      rect(ctx, 'cream', x, SUMMIT_Y, 2, 1);
      rect(ctx, 'ink', x, SUMMIT_Y + 1, 2, 1);
    }
    // summit flag on top of the staff mark
    rect(ctx, 'ink', RULER_X + 6, SUMMIT_Y - 8, 1, 9);
    rect(ctx, 'roofRed', RULER_X + 7, SUMMIT_Y - 8, 5, 3);
  }

  // foreground: still shallow lagoon water under the captions
  fgSwell(ctx, e.lt, 256, 'lagoon2', 'lagoon1');
};

export {house};
