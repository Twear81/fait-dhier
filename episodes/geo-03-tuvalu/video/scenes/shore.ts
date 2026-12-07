import {Ctx, ellipse, H, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, clouds, skyDay} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';
import {palm} from '../../../../engine/themes/geographie/scenes/shapes';
import {prog, Span, tinHouse} from './common';

/*
 * S9 (beat 11): the shore, side view. The beach slopes down to the right; the sea level climbs up the beach (`rise`),
 * then everything freezes at `pauseAt` (PAUSE icon, waves stop). A parchment unrolls above Uto during `unroll`.
 */
const HORIZON = 138;
const sandTop = (x: number) => Math.round(180 + Math.pow(x / W, 1.4) * 34);
export const UTO_X = 42;
export const UTO_Y = sandTop(UTO_X);
export const SCROLL = {x: 90, y: 82, w: 76, h: 46};

export const drawShore = (ctx: Ctx, e: Env, o: {rise: Span; pauseAt: number; unroll: Span}) => {
  const frozen = e.sec >= o.pauseAt;
  const lt = Math.min(e.sec, o.pauseAt) - e.beat.start; // waves stop at the pause
  skyDay(ctx, HORIZON);
  clouds(ctx, lt, 92);
  rect(ctx, 'sea2', 0, HORIZON, W, 4);
  rect(ctx, 'sea1', 0, HORIZON + 4, W, H - HORIZON - 4);
  // rising level (in frame y): from the low tide line to the houses' feet
  const level = Math.round(206 - prog(e.sec, o.rise) * 20);
  // beach
  for (let x = 0; x < W; x++) {
    const top = sandTop(x);
    rect(ctx, 'sand', x, top, 1, H - top);
    px(ctx, 'sandShade', x, top);
  }
  tinHouse(ctx, 18, sandTop(18) - 1, 'tin', false);
  palm(ctx, 4, sandTop(4) - 1, 70, frozen ? 0 : e.f, 1, ['palm3', 'palm2']);
  palm(ctx, 70, sandTop(70) - 1, 82, frozen ? 0 : e.f, -1, ['palm3', 'palm2']);
  // the sea over the beach, up to `level`
  for (let x = 0; x < W; x++) {
    const top = sandTop(x);
    if (top <= level) continue;
    rect(ctx, 'lagoon2', x, level, 1, H - level);
    const crest = Math.floor(ambient(level, lt) * 3 + hash2(Math.floor(x / 4), 2) * 5) % 4 === 0;
    px(ctx, crest ? 'foam' : 'lagoon1', x, level);
  }
  for (let i = 0; i < 12; i++) {
    const y = level + 4 + i * 8;
    const x = Math.round((hash2(i, 7) * W + ambient(y, lt) * 4) % W);
    if (sandTop(x) > y) rect(ctx, 'lagoon1', x, y, 4, 1);
  }

  if (frozen) {
    // PAUSE icon over the sea (right side)
    const px0 = 140;
    const py0 = 150;
    rect(ctx, 'ink', px0 - 1, py0 - 1, 16, 18);
    rect(ctx, 'cream', px0 + 2, py0 + 2, 4, 12);
    rect(ctx, 'cream', px0 + 8, py0 + 2, 4, 12);
  }

  // parchment
  const p = prog(e.sec, o.unroll);
  if (p > 0) {
    const h = Math.max(2, Math.round(SCROLL.h * p));
    const x0 = SCROLL.x - SCROLL.w / 2;
    rect(ctx, 'ink', x0 - 1, SCROLL.y - 1, SCROLL.w + 2, h + 2);
    rect(ctx, 'sep4', x0, SCROLL.y, SCROLL.w, h);
    rect(ctx, 'sep3', x0 + SCROLL.w - 4, SCROLL.y, 4, h);
    // rolls at both ends
    rect(ctx, 'sep2', x0 - 3, SCROLL.y - 2, SCROLL.w + 6, 3);
    rect(ctx, 'sep2', x0 - 3, SCROLL.y + h - 1, SCROLL.w + 6, 3);
    if (p >= 1) {
      for (let i = 0; i < 3; i++) rect(ctx, 'sep2', x0 + 8, SCROLL.y + 26 + i * 4, SCROLL.w - 16 - (i === 2 ? 20 : 0), 1);
      ellipse(ctx, 'roofRed', x0 + SCROLL.w - 12, SCROLL.y + h - 9, 5, 5); // seal
      ellipse(ctx, 'redShade', x0 + SCROLL.w - 11, SCROLL.y + h - 8, 2, 2);
    }
  }
};
