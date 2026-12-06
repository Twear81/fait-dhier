import {PalKey} from '../../../../engine/core/palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {ambient, bands, cloud, clouds, gable, gull, house, ridge, rock, skyDay} from '../../../../engine/core/scenes/shapes';
import {fgSwell, sea} from '../../../../engine/themes/geographie/scenes/shapes';
import {longboat, ship} from './ship';

/* S7-S10: 1814 frigates, canoe, the 1831 departure, Adamstown today. */

/** S7 (beat 10): clifftop over the sea, two frigates sailing in (`sail` in absolute seconds). */
export const CLIFF_TOP = 186;
export const drawCliff = (ctx: Ctx, e: Env, sail: {start: number; end: number}) => {
  const hy = 126;
  skyDay(ctx, hy);
  clouds(ctx, e.lt, 82);
  sea(ctx, hy, e.lt, 140);
  const p = easeOut(clamp((e.sec - sail.start) / (sail.end - sail.start)));
  const fl = {sail: 'wall', sailShade: 'wallShade', hull: 'r3', hullShade: 'ink', stripe: 'ochre', gunports: true, flag: 'roofRed'} as const;
  ship(ctx, Math.round(lerp(200, 124, p)), hy + 9, {...fl, len: 26});
  ship(ctx, Math.round(lerp(236, 158, p)), hy + 7, {...fl, len: 20});
  // cliff: grassy top on the left, laterite face dropping to the sea
  for (let x = 0; x < W; x++) {
    const edge = 118 + Math.round(Math.sin(x * 0.3) * 1);
    if (x > edge + 30) continue;
    const top = CLIFF_TOP - 4 + Math.round(Math.sin(x * 0.05) * 2) + (x > edge ? Math.round((x - edge) * 2.2) : 0);
    for (let y = top; y < H; y++) {
      let k: PalKey;
      if (x <= edge && y < top + 4) k = y === top ? 'g1' : 'g2';
      else if (x <= edge && y < top + 7) k = 'g3';
      else {
        const s = (y + Math.round(hash2(x >> 2, 6) * 2)) % 6;
        k = s === 0 ? 'lateriteShade' : s === 3 && hash2(x >> 1, y, 5) > 0.6 ? 'r1' : 'laterite';
        if (x > edge - 6) k = s % 2 ? 'lateriteShade' : 'r1';
      }
      px(ctx, k, x, y);
    }
  }
  // pandanus clump at the far left
  for (const [dx, dy] of [[-10, -12], [-4, -16], [4, -14], [10, -9], [-12, -4], [12, -3]]) {
    line(ctx, 'g3', 14, CLIFF_TOP - 6, 14 + dx, CLIFF_TOP - 6 + dy);
    line(ctx, 'g2', 15, CLIFF_TOP - 7, 15 + dx, CLIFF_TOP - 7 + dy);
  }
  rect(ctx, 'wood2', 13, CLIFF_TOP - 6, 2, 4);
  gull(ctx, ((e.lt * 10) % 220) - 20, 104 + Math.sin(e.lt * 2) * 3, e.f);
};

/** S8 (beat 11): a frigate hull in close-up on the right; Uto's canoe paddles in from the left. */
export const FRIGATE = {cx: 172, wy: 196, len: 150};
export const frigateDeck = () => FRIGATE.wy - Math.round(FRIGATE.len * 0.15);
export const drawFrigateBody = (ctx: Ctx, e: Env) => {
  const hy = 112;
  skyDay(ctx, hy);
  clouds(ctx, e.lt, 78);
  sea(ctx, hy, e.lt, 60);
  // Pitcairn far behind on the left
  ridge(ctx, 'farBlue', hy, 16, 0.4, 0.04);
  rect(ctx, 'farBlue', 0, hy - 8, 60, 8);
  ship(ctx, FRIGATE.cx, FRIGATE.wy, {len: FRIGATE.len, bowRight: false, hull: 'r3', hullShade: 'ink', stripe: 'ochre', gunports: true, sail: 'wall', sailShade: 'wallShade', furled: true, flag: 'roofRed'});
  aRect(ctx, 'sea3', 0.5, FRIGATE.cx - FRIGATE.len / 2, FRIGATE.wy, FRIGATE.len, 3);
};
/** drawn over the actors: the rail in front of the officers, then the canoe over Uto's legs */
/** Gunwale height above the canoe waterline: everything of the paddler below it is hidden (seated in the canoe). */
export const CANOE_GUNWALE = 4;
/**
 * Front layer of beat 11: the frigate's rail, then the outrigger canoe with its paddle.
 * `paddling`: stroke cycle (catch, pull, lift, swing forward) with splashes; otherwise the paddle rests across the canoe.
 */
export const drawFrigateFront = (ctx: Ctx, e: Env, cx: number, wy: number, paddling: boolean) => {
  const deck = frigateDeck();
  rect(ctx, 'r3', FRIGATE.cx - FRIGATE.len / 2 + 6, deck - 4, FRIGATE.len, 1);
  for (let x = FRIGATE.cx - FRIGATE.len / 2 + 8; x < W; x += 6) rect(ctx, 'r3', x, deck - 4, 1, 4);

  const period = 0.9;
  const p = (e.lt / period) % 1;
  // dugout hull: 5 planks tapering, upturned pointed ends
  const L = 38;
  for (let i = 0; i < 5; i++) {
    const inset = Math.round(Math.pow(i / 4, 1.3) * 6);
    rect(ctx, i === 0 ? 'wood1' : i < 3 ? 'wood2' : 'wood3', cx - L / 2 + inset, wy - CANOE_GUNWALE + i, L - 2 * inset, 1);
  }
  px(ctx, 'wood2', cx + L / 2, wy - CANOE_GUNWALE - 1);
  px(ctx, 'wood2', cx - L / 2 - 1, wy - CANOE_GUNWALE - 1);
  // outrigger (near side): two booms down to a float
  line(ctx, 'wood3', cx - 10, wy - CANOE_GUNWALE, cx - 12, wy + 3);
  line(ctx, 'wood3', cx + 8, wy - CANOE_GUNWALE, cx + 6, wy + 3);
  rect(ctx, 'wood3', cx - 18, wy + 3, 30, 2);
  rect(ctx, 'wood2', cx - 17, wy + 3, 28, 1);

  // paddle
  const gripX = cx + 4;
  const gripY = wy - 9; // hands at chest height, in front of the body (never across the face)
  if (paddling) {
    let bx: number;
    let by: number;
    if (p < 0.55) {
      const q = p / 0.55;
      bx = Math.round(cx + 19 - q * 12);
      by = wy + 2;
    } else {
      const q = (p - 0.55) / 0.45;
      bx = Math.round(cx + 7 + q * 12);
      by = Math.round(wy - 2 - Math.sin(q * Math.PI) * 4);
    }
    const hx = Math.round(gripX + (bx - cx - 13) * 0.3);
    line(ctx, 'r3', hx, gripY, bx, by - 2);
    line(ctx, 'r3', hx + 1, gripY, bx + 1, by - 2);
    rect(ctx, 'wood3', hx - 1, gripY, 3, 1); // T-grip
    if (p < 0.55) {
      rect(ctx, 'wood2', bx - 1, wy - 1, 4, 3); // blade going into the water
      rect(ctx, 'foam', bx - 2, wy, 6, 1);
    } else {
      rect(ctx, 'wood2', bx - 1, by - 3, 4, 6);
      rect(ctx, 'r3', bx - 1, by + 2, 4, 1);
      if (by > wy - 4) px(ctx, 'foam', bx, by + 4); // drip
    }
    // splash at the catch, swirl where the blade leaves the water
    if (p < 0.16) for (let i = 0; i < 4; i++) px(ctx, 'foam', cx + 18 + i - Math.round(p * 10), wy - 2 - ((i * 3 + Math.floor(p * 30)) % 4));
    if (p > 0.5 && p < 0.8) ellipse(ctx, 'foam', cx + 5, wy + 1, 2, 1);
    // wake behind the canoe
    for (let i = 0; i < 7; i++) rect(ctx, 'foam', cx - L / 2 - 3 - i * 5 + (e.f % 3), wy + (i % 2), 3, 1);
    rect(ctx, 'foam', cx + L / 2 - 2, wy, 4, 1); // bow wave
  } else {
    line(ctx, 'wood1', cx - 10, wy - CANOE_GUNWALE - 2, cx + 12, wy - CANOE_GUNWALE - 2);
    rect(ctx, 'wood2', cx + 12, wy - CANOE_GUNWALE - 3, 5, 3);
  }
};

/** S9 (beat 12): grey Bounty Bay, the ship taking everyone to Tahiti; Uto's hat left on the rocks. */
export const drawDeparture = (ctx: Ctx, e: Env, leave: {start: number; end: number}) => {
  const hy = 140;
  bands(ctx, [['slate', 0, 40], ['mist2', 40, 80], ['mist1', 80, 116], ['snow2', 116, hy]]);
  cloud(ctx, Math.round(((10 + e.lt * 1.5) % 240) - 30), 86, 50, 0.5);
  cloud(ctx, Math.round(((120 + e.lt) % 240) - 30), 104, 40, 0.4);
  // grey sea
  rect(ctx, 'seaFar', 0, hy, W, H - hy);
  rect(ctx, 'sea1', 0, hy + 30, W, H - hy - 30);
  rect(ctx, 'sea2', 0, hy + 70, W, H - hy - 70);
  for (let r = 0; r < 12; r++) {
    const y = hy + 3 + Math.round(Math.pow(r / 11, 1.5) * 90);
    const off = (ambient(y, e.lt) * (2 + r * 0.6) + r * 11) % 20;
    for (let x = -20 + off; x < W; x += 20) rect(ctx, r < 4 ? 'mist1' : 'seaFar', x, y, 3 + (r >> 2), 1);
  }
  // the cliffs of the island on the left
  for (let x = 0; x < 52; x++) {
    const h = Math.round(80 * Math.pow(1 - x / 52, 0.6)) + Math.round(hash2(x >> 1, 4) * 3);
    for (let y = hy - h; y <= hy; y++) {
      const s = (y + Math.round(hash2(x >> 2, 6) * 2)) % 5;
      px(ctx, y < hy - h + 4 ? 'g3' : s === 0 ? 'r1' : 'lateriteShade', x, y);
    }
  }
  // the ship sails away to the right
  const p = easeInOut(clamp((e.sec - leave.start) / (leave.end - leave.start)));
  ship(ctx, Math.round(lerp(96, 150, p)), hy + 6, {len: Math.round(lerp(34, 24, p)), sail: 'wall', sailShade: 'wallShade', hull: 'r2', bowRight: true, flag: null});
  // basalt rocks in front, the white hat with black feathers on top
  rock(ctx, 92, 204, 70, 22, 'r1', 'r2', 'r3');
  rock(ctx, 36, 210, 54, 26, 'r1', 'r2', 'r3');
  rock(ctx, 152, 212, 50, 24, 'r1', 'r2', 'r3');
  const hx = 92;
  const hb = 184;
  rect(ctx, 'wall', hx - 7, hb - 1, 14, 2); // brim
  rect(ctx, 'wall', hx - 4, hb - 10, 8, 9);
  rect(ctx, 'wallShade', hx + 2, hb - 10, 2, 9);
  rect(ctx, 'ink', hx - 4, hb - 5, 8, 2); // band
  line(ctx, 'ink', hx + 3, hb - 6, hx + 7, hb - 13); // feathers
  line(ctx, 'ink', hx + 2, hb - 6, hx + 4, hb - 14);
  px(ctx, 'r2', hx - 6, hb + 1);
  rect(ctx, 'r2', hx - 6, hb + 1, 13, 1);
  // still dark sea under the captions
  rect(ctx, 'sea3', 0, 246, W, H - 246);
  rock(ctx, 14, H + 2, 54, 40, 'r1', 'r2', 'r3');
  rock(ctx, 168, H + 2, 50, 32, 'r1', 'r2', 'r3');
};

/** S10 (beat 13): Adamstown today at ground level: tin roofs, a parked quad bike, an empty school, a still swing. */
export const drawAdamstown = (ctx: Ctx, e: Env) => {
  const hy = 112;
  bands(ctx, [['sky3', 0, 40], ['sky2', 40, 80], ['sky1', 80, hy]]);
  cloud(ctx, Math.round(((40 + e.lt * 1.6) % 240) - 30), 82, 40, 0.8);
  // the ocean far below, then the green slope
  rect(ctx, 'seaFar', 0, hy, W, 10);
  rect(ctx, 'sea1', 0, hy + 4, W, 6);
  rect(ctx, 'g3', 0, hy + 10, W, 14);
  ridge(ctx, 'g2', hy + 22, 16, 1.1, 0.04, 'g1');
  rect(ctx, 'g2', 0, hy + 22, W, 60);
  for (let i = 0; i < 26; i++) ellipse(ctx, i % 2 ? 'g3' : 'g4', Math.round(hash2(i, 101) * W), hy + 14 + Math.round(hash2(i, 102) * 20), 5, 4);
  house(ctx, 30, 140, 22, 12, 'roofRed');
  house(ctx, 150, 136, 18, 10, 'roofGreen');
  house(ctx, 112, 128, 14, 8, 'roofBlue');
  // the school: long white building, teal roof, closed door
  const sx = 70;
  const sb = 170;
  rect(ctx, 'wall', sx - 26, sb - 18, 52, 18);
  rect(ctx, 'wallShade', sx + 18, sb - 18, 8, 18);
  gable(ctx, sx, sb - 18, 58, 8, 'roofBlue');
  for (let i = 0; i < 3; i++) rect(ctx, 'sky3', sx - 22 + i * 12, sb - 13, 6, 5);
  rect(ctx, 'r2', sx + 12, sb - 11, 5, 11);
  rect(ctx, 'r3', sx - 26, sb - 1, 52, 1);
  // red dirt road
  rect(ctx, 'g2', 0, sb, W, 80);
  for (let y = sb + 4; y < 246; y++) {
    const w = Math.round(20 + (y - sb) * 0.9);
    const cx = 128 + Math.round((y - sb) * 0.25);
    rect(ctx, 'laterite', cx - w / 2, y, w, 1);
    if (y % 5 === 0) rect(ctx, 'lateriteShade', cx - w / 4, y, 3, 1);
  }
  // parked quad bike on the road
  const qx = 136;
  const qy = 198;
  ellipse(ctx, 'ink', qx - 8, qy, 4, 4);
  ellipse(ctx, 'ink', qx + 8, qy, 4, 4);
  ellipse(ctx, 'r1', qx - 8, qy, 2, 2);
  ellipse(ctx, 'r1', qx + 8, qy, 2, 2);
  rect(ctx, 'roofRed', qx - 11, qy - 7, 22, 4);
  rect(ctx, 'redShade', qx - 11, qy - 4, 22, 1);
  rect(ctx, 'r3', qx - 3, qy - 10, 8, 3);
  line(ctx, 'r3', qx + 7, qy - 7, qx + 9, qy - 12);
  rect(ctx, 'r3', qx + 6, qy - 13, 6, 1);
  // swing set in front of the school: still, empty
  const wx = 40;
  const wb = 200;
  line(ctx, 'r4', wx - 14, wb, wx - 10, wb - 26);
  line(ctx, 'r4', wx - 6, wb, wx - 10, wb - 26);
  line(ctx, 'r4', wx + 14, wb, wx + 10, wb - 26);
  line(ctx, 'r4', wx + 6, wb, wx + 10, wb - 26);
  rect(ctx, 'r1', wx - 11, wb - 27, 22, 2);
  rect(ctx, 'r2', wx - 3, wb - 25, 1, 15);
  rect(ctx, 'r2', wx + 3, wb - 25, 1, 15);
  rect(ctx, 'wood2', wx - 4, wb - 10, 9, 2);
  // grass tufts and still foreground hedge
  for (let i = 0; i < 20; i++) {
    const x = Math.round(hash2(i, 111) * W);
    const y = sb + 4 + Math.round(hash2(i, 112) * 30);
    rect(ctx, 'g3', x, y, 1, 2);
    px(ctx, 'g1', x, y - 1);
  }
  rect(ctx, 'g4', 0, 250, W, H - 250);
  for (let i = 0; i < 20; i++) ellipse(ctx, i % 2 ? 'g3' : 'g4', Math.round(hash2(i, 121) * W), 250 + Math.round(hash2(i, 122) * 60), 10, 6);
};
