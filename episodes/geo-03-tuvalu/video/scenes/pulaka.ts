import {aRect, clamp, Ctx, easeInOut, hash2, lerp, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ACTION_BOTTOM, ambient} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';
import {palm} from '../../../../engine/themes/geographie/scenes/shapes';
import {prog, skyDusk, Span, tinHouse} from './common';

/*
 * S7 (beat 08): a king tide, seen as a cutaway. Left: the ocean, held back by the beach berm (it never spills over).
 * Under the island: porous coral rubble. The salt water table rises through it (`seep`, with arrows going up)
 * until it comes out in the pulaka pit and in the low spots between the houses. `tide` raises the ocean first.
 */
const SKY = 124; // interior ground level
const DEEP = 320; // the cut runs to the bottom of the frame (static below the water table's lowest level)
const TIDE_LOW = 136;
const TIDE_HIGH = 126;
const TABLE_LOW = 192;
const TABLE_HIGH = 127;
const PIT = {x0: 86, x1: 150, y: 142};

/** Ground surface height at column x (the beach slope on the left, the berm, the pit, two shallow dips). */
const surface = (x: number) => {
  if (x < 28) return DEEP + 10; // open ocean, no ground in the cut
  if (x < 52) return Math.round(lerp(176, 117, (x - 28) / 24)); // seaward slope up to the berm
  if (x < 58) return 117;
  if (x < 64) return Math.round(lerp(117, SKY, (x - 58) / 6));
  if (x >= 68 && x < 76) return SKY + 4; // dip between the houses
  if (x >= 160 && x < 170) return SKY + 4;
  if (x >= PIT.x0 && x < PIT.x1) {
    const k = Math.min(x - PIT.x0, PIT.x1 - 1 - x);
    return Math.min(PIT.y, SKY + Math.round(k * 1.6));
  }
  return SKY;
};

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

export const drawPulaka = (ctx: Ctx, e: Env, o: {tide: Span; seep: Span}) => {
  skyDusk(ctx, SKY, true);
  const tide = Math.round(lerp(TIDE_LOW, TIDE_HIGH, easeInOut(prog(e.sec, o.tide))));
  const table = Math.round(lerp(TABLE_LOW, TABLE_HIGH, easeInOut(prog(e.sec, o.seep))));
  const rising = e.sec > o.seep.start && e.sec < o.seep.end;

  // background: houses and palms standing on the interior ground
  palm(ctx, 64, SKY, 46, e.f, 1, ['palm3', 'palm3']);
  palm(ctx, 156, SKY, 40, e.f, -1, ['palm3', 'palm3']);
  tinHouse(ctx, 80, SKY, 'tin');
  tinHouse(ctx, 168, SKY, 'roofBlue');

  for (let x = 0; x < W; x++) {
    const sy = surface(x);
    // the ocean column on the seaward side, up to the tide level
    if (sy > tide) {
      for (let y = tide; y < Math.min(sy, DEEP); y++) px(ctx, y === tide ? 'seaLight' : y < tide + 6 ? 'sea1' : y < tide + 30 ? 'sea2' : 'sea3', x, y);
    }
    // the cut through the coral rubble
    for (let y = sy; y < DEEP; y++) {
      const top = y - sy;
      const h = hash2(x * 7 + (y >> 1), y * 3 + (x >> 1));
      let k: 'sand' | 'sandShade' | 'tinShade' | 'wall' = top < 2 ? 'sand' : 'sandShade';
      if (top >= 2) k = h > 0.96 ? 'wall' : h < 0.07 ? 'tinShade' : 'sandShade';
      px(ctx, k, x, y);
    }
    // salt water inside the rubble, below the water table (pores stay visible)
    const wTop = Math.max(table, sy);
    if (x >= 28 && wTop < DEEP) {
      aRect(ctx, 'lagoon2', 0.78, x, wTop, 1, DEEP - wTop);
      if (table >= sy) px(ctx, 'lagoonLight', x, table); // the water table line
    }
    // water above the ground wherever the table is higher than the surface: the pit and the dips flood
    if (x >= 58 && table < sy) {
      for (let y = table; y < sy; y++) px(ctx, y === table ? 'lagoonLight' : 'lagoon1', x, y);
    }
  }
  // dusk light over the whole land
  aRect(ctx, 'dusk4', 0.28, 0, SKY - 2, W, DEEP - SKY + 2);
  // the cut edge (a thin dark line just under the surface reads as a section)
  for (let x = 28; x < W; x++) px(ctx, 'r1', x, surface(x) + 1);

  // the ocean surface wobbles (it stops at the berm, no wave spills over)
  for (let i = 0; i < 4; i++) {
    const g = ambient(tide, e.lt);
    rect(ctx, 'foam', 2 + ((i * 11 + Math.floor(g * 4)) % 36), tide + (i % 2), 4, 1);
  }

  // arrows going up through the ground while the table rises
  if (rising) {
    [70, 104, 132, 164].forEach((x, i) => {
      const y = table + 8 + ((Math.floor(e.lt * 30) + i * 5) % 12);
      if (y > DEEP - 4 || y > ACTION_BOTTOM - 2) return;
      rect(ctx, 'cream', x, y, 1, 5);
      rect(ctx, 'cream', x - 1, y + 1, 3, 1);
      rect(ctx, 'cream', x - 2, y + 2, 1, 1);
      rect(ctx, 'cream', x + 2, y + 2, 1, 1);
    });
  }
  // bubbles where the water breaks the surface in the pit
  if (table < PIT.y) {
    for (let i = 0; i < 4; i++) {
      const bx = PIT.x0 + 10 + i * 13;
      if (Math.floor(ambient(table, e.lt) * 5 + i) % 2) px(ctx, 'foam', bx + Math.round(Math.sin(e.lt * 6 + i) * 2), table - 1);
    }
  }
  // giant taro in the pit (in front of the water)
  const LEAVES: [number, number, boolean][] = [[96, 30, false], [118, 36, true], [140, 28, false]];
  LEAVES.forEach(([x, h, fl]) => taro(ctx, x, clamp(surface(x), 0, PIT.y), h, e.lt, fl));
};
