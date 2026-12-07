import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, H, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, specks} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';
import {palm} from '../../../../engine/themes/geographie/scenes/shapes';
import {prog, skyDusk, Span, tinHouse} from './common';

/*
 * S7 (beat 08): a pulaka pit at dusk during a king tide. Giant swamp taro (arrow-shaped leaves on long stalks)
 * grow in a pit dug into the coral; low houses behind. No wave anywhere: the water seeps up from the ground
 * in puddles that spread (`seep`), in the pit first, then between the houses.
 */
const HORIZON = 132;
const GROUND = 168;
const PIT = {x0: 34, x1: 146, y: 178, depth: 18};

/** Giant taro leaf: thick short stalk, big arrow-shaped blade hanging point down (two lobes at the top). */
const taro = (ctx: Ctx, x: number, base: number, h: number, lt: number, flip: boolean) => {
  const sway = Math.round(Math.sin(ambient(base - h, lt) * 0.8 + x) * 1);
  const d = flip ? -1 : 1;
  const tx = x + sway + d * 3;
  const top = base - h;
  line(ctx, 'palm3', x, base, tx, top);
  line(ctx, 'palm3', x + 1, base, tx + 1, top);
  // blade: widest just under the lobes, tapering to a point; centred a little outwards from the stalk tip
  const cx = tx + d * 4;
  const ROWS = 17;
  for (let i = 0; i < ROWS; i++) {
    const w = i < 4 ? 8 + i * 2 : Math.max(1, Math.round(16 - (i - 3) * 1.15));
    const y = top - 3 + i;
    rect(ctx, i < 6 ? 'palm1' : 'palm2', cx - Math.floor(w / 2), y, w, 1);
    // shaded half
    rect(ctx, 'palm2', cx + (d > 0 ? 0 : -Math.floor(w / 2)), y, Math.ceil(w / 2), 1);
  }
  // notch between the two lobes, then the midrib
  rect(ctx, 'dusk4', cx - 1, top - 3, 2, 2);
  line(ctx, 'palm3', cx, top - 1, cx + d, top + ROWS - 5);
};

export const drawPulaka = (ctx: Ctx, e: Env, seep: Span) => {
  skyDusk(ctx, HORIZON, true);
  rect(ctx, 'dusk4', 0, HORIZON, W, 6);
  rect(ctx, 'sandShade', 0, HORIZON + 6, W, GROUND - HORIZON - 6);
  aRect(ctx, 'dusk4', 0.35, 0, HORIZON + 6, W, GROUND - HORIZON - 6);
  tinHouse(ctx, 22, GROUND - 2, 'tin');
  tinHouse(ctx, 156, GROUND - 1, 'roofBlue');
  palm(ctx, 62, GROUND - 4, 72, e.f, 1, ['palm3', 'palm3']);
  palm(ctx, 128, GROUND - 3, 62, e.f, -1, ['palm3', 'palm3']);
  // ground
  rect(ctx, 'sandShade', 0, GROUND, W, H - GROUND);
  aRect(ctx, 'dusk4', 0.3, 0, GROUND, W, H - GROUND);
  for (let i = 0; i < 50; i++) px(ctx, i % 3 ? 'tinShade' : 'wall', Math.round(hash2(i, 61) * W), GROUND + 2 + Math.round(hash2(i, 62) * 120));
  // the pit: dark soil, sloped sides
  for (let i = 0; i < PIT.depth; i++) {
    const inset = Math.round(i * 1.2);
    rect(ctx, i < 2 ? 'r1' : 'r2', PIT.x0 + inset, PIT.y - PIT.depth / 2 + i, PIT.x1 - PIT.x0 - inset * 2, 1);
  }

  const p = prog(e.sec, seep);
  // puddles in the pit (spread from three springs), drawn before the taro so the stalks stand in the water
  const springs: [number, number, number][] = [[62, 182, 0], [96, 184, 0.15], [124, 181, 0.3]];
  springs.forEach(([x, y, d]) => {
    const t = Math.max(0, Math.min(1, (p - d) / (1 - d)));
    if (t <= 0) return;
    const rx = Math.round(4 + t * 22);
    const ry = Math.max(1, Math.round(1 + t * 4));
    ellipse(ctx, 'lagoon2', x, y, rx, ry);
    ellipse(ctx, 'dusk3', x - 2, y - 1, Math.max(1, rx - 6), Math.max(1, ry - 2)); // sky reflection
    // bubbles where the water comes up
    if (Math.floor(ambient(y, e.lt) * 6 + x) % 3 === 0) px(ctx, 'foam', x + Math.round(Math.sin(e.lt * 7 + x) * 2), y - 1);
  });
  // puddles between the houses (later)
  ([[30, 172, 0.45], [150, 173, 0.6]] as [number, number, number][]).forEach(([x, y, d]) => {
    const t = Math.max(0, (p - d) / (1 - d));
    if (t <= 0) return;
    ellipse(ctx, 'lagoon2', x, y, Math.round(3 + t * 9), Math.max(1, Math.round(t * 2)));
  });
  // giant taro in the pit
  const LEAVES: [number, number, boolean][] = [[46, 28, false], [60, 38, true], [76, 32, false], [90, 42, true], [106, 34, false], [120, 40, true], [134, 27, false]];
  LEAVES.forEach(([x, h, fl]) => taro(ctx, x, PIT.y + 4, h, e.lt, fl));
  specks(ctx, e.f, 6, 'dusk2', 90, 190, 1, -2, 41);
  void ([] as PalKey[]);
};
