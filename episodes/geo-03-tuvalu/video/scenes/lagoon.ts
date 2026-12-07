import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, H, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {actorPos, drawActors} from '../../../../engine/core/scenes/actors';
import {ambient, clouds, skyDay} from '../../../../engine/core/scenes/shapes';
import type {ActorSpec, Env} from '../../../../engine/core/types';
import {palm} from '../../../../engine/themes/geographie/scenes/shapes';
import {skyDusk} from './common';

/*
 * S6: the lagoon from the water. Far reef line on the horizon, a sandy motu with palms on the left,
 * calm turquoise water. Day (beat 07, Uto paddling his outrigger canoe) or sunset (beat 13, old Uto fishing knee-deep).
 */
const HORIZON = 142;
export const WATER = 196; // canoe / wading waterline of the actors

const water = (ctx: Ctx, lt: number, sunset: boolean) => {
  const k: PalKey[] = sunset ? ['dusk3', 'dusk2', 'lagoon2', 'lagoon2'] : ['sea2', 'lagoon2', 'lagoon1', 'lagoonLight'];
  rect(ctx, k[0], 0, HORIZON, W, 3);
  rect(ctx, 'foam', 0, HORIZON + 3, W, 1);
  rect(ctx, k[1], 0, HORIZON + 4, W, 14);
  rect(ctx, k[2], 0, HORIZON + 18, W, H - HORIZON - 18);
  for (let r = 0; r < 9; r++) {
    const y = HORIZON + 7 + r * 6;
    const off = (ambient(y, lt) * (3 + r) + r * 13) % 24;
    for (let x = -24 + off; x < W; x += 24) rect(ctx, sunset ? 'dusk1' : k[3], Math.round(x + hash2(r, x) * 5), y, 3 + (r >> 1), 1);
  }
  if (sunset) {
    // sun on the horizon and its glitter column
    ellipse(ctx, 'sun', 120, HORIZON - 2, 9, 9);
    rect(ctx, k[0], 100, HORIZON, 40, 3);
    for (let i = 0; i < 10; i++) {
      const y = HORIZON + 5 + i * 6;
      const g = ambient(y, lt);
      if (Math.floor(g * 2.5 + i) % 3) rect(ctx, 'sun', 120 - 3 - (i % 3) * 2 + Math.round(Math.sin(g + i) * 2), y, 6 + (i % 3) * 4, 1);
    }
  }
};

const motu = (ctx: Ctx, f: number, sunset: boolean) => {
  for (let i = 0; i < 14; i++) rect(ctx, i < 3 ? 'sandShade' : 'sand', 0, HORIZON + 10 - Math.round(i / 3), 54 - i * 3, 1);
  const fr: [PalKey, PalKey] = sunset ? ['palm3', 'palm3'] : ['palm3', 'palm2'];
  palm(ctx, 10, HORIZON + 9, 48, f, 1, fr);
  palm(ctx, 30, HORIZON + 9, 38, f, 1, fr);
};

/** Outrigger canoe (paopao), side view: dark hull, float (ama) behind, two booms. (cx, wy) = waterline centre. */
export const CANOE_GUNWALE = 4;
const canoe = (ctx: Ctx, cx: number, wy: number) => {
  rect(ctx, 'wood3', cx - 18, wy - 6, 36, 1); // ama (behind, higher in the frame)
  line(ctx, 'wood2', cx - 8, wy - 6, cx - 8, wy - 3);
  line(ctx, 'wood2', cx + 8, wy - 6, cx + 8, wy - 3);
  for (let i = 0; i < CANOE_GUNWALE; i++) rect(ctx, i === 0 ? 'wood1' : 'wood2', cx - 14 + i, wy - CANOE_GUNWALE + i, 28 - 2 * i, 1);
  rect(ctx, 'wood3', cx - 16, wy - CANOE_GUNWALE, 2, 1);
  rect(ctx, 'wood3', cx + 14, wy - CANOE_GUNWALE, 2, 1);
};

/** Paddle held by a seated / standing Uto: a stroke every 1.2 s (ambient loop). */
const paddle = (ctx: Ctx, x: number, wy: number, lt: number) => {
  const a = Math.sin(((lt / 1.2) % 1) * Math.PI * 2);
  const tx = x + 4 + Math.round(a * 3);
  line(ctx, 'wood2', tx, wy - 16, tx + 4 - Math.round(a * 2), wy + 1);
  rect(ctx, 'wood1', tx + 3 - Math.round(a * 2), wy - 1, 2, 4);
};

/** Draws the actor cut at `clipY` (in a canoe or standing in water), then a translucent water band over the legs. */
const clipped = (ctx: Ctx, e: Env, a: ActorSpec, clipY: number) => {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, clipY);
  ctx.clip();
  drawActors(ctx, {...e, beat: {...e.beat, actors: [a]}}, 'lagoon2');
  ctx.restore();
};

/** Beat 07: Uto (actor id 'uto', teen) paddling his canoe in the lagoon. */
export const drawLagoonDay = (ctx: Ctx, e: Env) => {
  skyDay(ctx, HORIZON);
  clouds(ctx, e.lt, 90);
  water(ctx, e.lt, false);
  motu(ctx, e.f, false);
  const uto = e.beat.actors?.find((a) => a.id === 'uto');
  if (!uto) return;
  const bob = Math.round(Math.sin(ambient(WATER, e.lt) * 2.2) * 0.8);
  const cx = Math.round(actorPos(uto, e.sec));
  const wy = WATER + bob;
  // seated: the actor sits high in the hull (torso and scarf above the gunwale), cut at the gunwale
  clipped(ctx, e, {...uto, x: cx, y: wy - 3, walk: undefined}, wy - CANOE_GUNWALE + 1);
  canoe(ctx, cx, wy);
  paddle(ctx, cx, wy, e.lt);
  // ripples
  for (let i = 0; i < 3; i++) rect(ctx, 'lagoonLight', cx - 20 - i * 6, wy + 1 + (i % 2), 4, 1);
};

/** Beat 13: sunset; old Uto (actor id 'uto') stands knee-deep with a fishing line. */
export const drawLagoonSunset = (ctx: Ctx, e: Env) => {
  skyDusk(ctx, HORIZON);
  water(ctx, e.lt, true);
  motu(ctx, e.f, true);
  const uto = e.beat.actors?.find((a) => a.id === 'uto');
  if (!uto) return;
  const knee = uto.y - 6;
  clipped(ctx, e, uto, knee + 1);
  // fishing rod and line
  const dir = uto.flip ? -1 : 1;
  const hx = uto.x + dir * 5;
  const hy = uto.y - 12;
  line(ctx, 'wood2', hx, hy, hx + dir * 16, hy - 12);
  const sway = Math.round(Math.sin(ambient(hy, e.lt) * 1.5));
  line(ctx, 'wallShade', hx + dir * 16, hy - 12, hx + dir * 22 + sway, knee + 2);
  // rings in the water around the legs and the line
  const r = 3 + (Math.floor(ambient(knee, e.lt) * 2) % 3);
  aRect(ctx, 'sun', 0.6, uto.x - r - 2, knee + 1, 2 * r + 4, 1);
  aRect(ctx, 'sun', 0.6, hx + dir * 22 - 2, knee + 2, 5, 1);
};
