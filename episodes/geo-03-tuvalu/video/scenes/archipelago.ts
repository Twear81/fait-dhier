import {PalKey} from '../../../../engine/core/palette';
import {clamp, Ctx, ellipse, H, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';
import {prog, Span} from './common';

/*
 * S3: the 9 islands of Tuvalu seen from above, roughly at their real relative positions
 * (x = 90 + (lon - 178) * 24, y = 78 + (|lat| - 5.5) * 21), atolls enlarged to stay readable.
 * Order NW → SE; index 6 = Funafuti, index 8 = Niulakita (uninhabited when the name « huit ensemble » was given).
 */
type Isle = {name: string; x: number; y: number; r: number; atoll: boolean};
export const ISLES: Isle[] = [
  {name: 'Nanumea', x: 42, y: 84, r: 6, atoll: true},
  {name: 'Nanumanga', x: 50, y: 99, r: 3, atoll: false},
  {name: 'Niutao', x: 76, y: 92, r: 3, atoll: false},
  {name: 'Nui', x: 70, y: 116, r: 6, atoll: true},
  {name: 'Vaitupu', x: 109, y: 118, r: 4, atoll: false},
  {name: 'Nukufetau', x: 99, y: 136, r: 7, atoll: true},
  {name: 'Funafuti', x: 124, y: 150, r: 10, atoll: true},
  {name: 'Nukulaelae', x: 142, y: 170, r: 6, atoll: true},
  {name: 'Niulakita', x: 130, y: 190, r: 2, atoll: false},
];
export const FUNAFUTI = ISLES[6];
export const NIULAKITA = ISLES[8];

/** Deep ocean seen from above, with drifting wave dashes (still under the captions). */
export const oceanTop = (ctx: Ctx, lt: number) => {
  rect(ctx, 'sea3', 0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    const y = Math.round(hash2(i, 5) * H);
    const x = Math.round(((hash2(i, 6) * (W + 20) + ambient(y, lt) * 2.5) % (W + 20)) - 10);
    rect(ctx, i % 3 ? 'sea2' : 'sea1', x, y, 3 + (i % 4), 1);
  }
};

/** One island from above: reef foam, sand / palm ring around a turquoise lagoon (atoll) or a solid islet. */
export const drawIsle = (ctx: Ctx, s: Isle, o: {scale?: number; glow?: boolean; land?: PalKey} = {}) => {
  const r = Math.max(1, Math.round(s.r * (o.scale ?? 1)));
  ellipse(ctx, o.glow ? 'cream' : 'sea1', s.x, s.y, r + 2, r + 2);
  ellipse(ctx, 'foam', s.x, s.y, r + 1, r + 1);
  ellipse(ctx, 'sand', s.x, s.y, r, r);
  if (s.atoll && r >= 4) {
    ellipse(ctx, 'lagoon1', s.x, s.y, r - 2, r - 2);
    ellipse(ctx, 'lagoonLight', s.x - 1, s.y - 1, Math.max(1, r - 4), Math.max(1, r - 4));
    // green motu (islets) on the ring
    for (let i = 0; i < 10; i++) {
      const a = hash2(i, s.x) * Math.PI * 2;
      px(ctx, o.land ?? 'palm2', Math.round(s.x + Math.cos(a) * (r - 1)), Math.round(s.y + Math.sin(a) * (r - 1)));
    }
  } else ellipse(ctx, o.land ?? 'palm2', s.x, s.y, Math.max(1, r - 1), Math.max(1, r - 1));
};

/** Beat 02 (after the map zoom): islands appear one by one during `appear` (absolute seconds). */
export const drawArchipelago = (ctx: Ctx, e: Env, appear: Span) => {
  oceanTop(ctx, e.lt);
  const p = prog(e.sec, appear);
  ISLES.forEach((s, i) => {
    const t = p * ISLES.length - i;
    if (t <= 0) return;
    drawIsle(ctx, s, {scale: t < 1 ? 0.5 + 0.7 * t : 1}); // small overshoot as each one pops
  });
};

/** Beat 03: the 8 historically inhabited islands blink once at `eightAt`, Niulakita blinks alone at `nineAt`. */
export const drawEight = (ctx: Ctx, e: Env, eightAt: number, nineAt: number) => {
  oceanTop(ctx, e.lt);
  ISLES.forEach((s, i) => {
    const nine = i === 8;
    const t0 = nine ? nineAt : eightAt;
    const blink = e.sec >= t0 && e.sec < t0 + 0.5 && Math.floor((e.sec - t0) * 8) % 2 === 0;
    const dim = !nine && e.sec >= nineAt; // the eight step back when the ninth is counted
    drawIsle(ctx, s, {glow: blink, land: dim ? 'palm3' : 'palm2'});
  });
};

/**
 * Beat 12: digital copy, island by island. Each island turns into a glowing pixel grid during `copy`;
 * a faint grid spreads over the ocean.
 */
export const drawDigital = (ctx: Ctx, e: Env, copy: Span) => {
  oceanTop(ctx, e.lt);
  const p = prog(e.sec, copy);
  // grid over the ocean, revealed from the top
  const gy = Math.round(73 + p * 130);
  for (let y = 74; y < Math.min(gy, 204); y += 6) for (let x = 3; x < W; x += 6) px(ctx, 'sea1', x, y);
  ISLES.forEach((s, i) => {
    const t = clamp(p * (ISLES.length + 1) - i);
    drawIsle(ctx, s);
    if (t <= 0) return;
    const r = s.r + 2;
    for (let y = -r; y <= r; y += 2)
      for (let x = -r; x <= r; x += 2) {
        if (x * x + y * y > r * r) continue;
        if (hash2(x + s.x, y + s.y) > t) continue;
        px(ctx, (x + y) % 4 === 0 ? 'cream' : 'lagoonLight', s.x + x, s.y + y);
      }
    if (t >= 1) {
      // saved: thin cream frame around the island
      rect(ctx, 'cream', s.x - r - 1, s.y - r - 1, 2 * r + 3, 1);
      rect(ctx, 'cream', s.x - r - 1, s.y + r + 1, 2 * r + 3, 1);
      rect(ctx, 'cream', s.x - r - 1, s.y - r - 1, 1, 2 * r + 3);
      rect(ctx, 'cream', s.x + r + 1, s.y - r - 1, 1, 2 * r + 3);
    }
  });
};
