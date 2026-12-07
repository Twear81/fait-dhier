import {aRect, clamp, Ctx, drawSprite, ellipse, H, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, clouds, skyDay} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';
import {palm} from '../../../../engine/themes/geographie/scenes/shapes';
import {prog, skyDusk, Span, tinHouse} from './common';

/*
 * S5: the airstrip at ground level. Far ocean on the horizon, a row of tin-roof houses and palms behind the strip,
 * grey asphalt with white edge lines in front, windsock on the right. No fence: the strip is the town's playground.
 */
const HORIZON = 140;
export const STRIP_TOP = 170;
const STRIP_BOT = 212;

/** Twin turboprop (side view, generic, no livery but a blue cheat line), facing left: high wing, T-less tail, gear down. */
const PLANE = [
  '......................................................bbbbb..',
  '.....................................................bbbbb...',
  '....................................................bbbbb....',
  '...................................................wwwwww....',
  '..................................................wwwwww.....',
  '.................................................wwwwwww.....',
  '....................tttttttttttttt..............wwwwwwww.....',
  '..................tttttttttttttttttt...........wwwwwwwwwsssss',
  '......wwwwwwwwweeeeeeeeeewwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.....',
  '....wwkkkkwwwweeeeeeeeeeeewkwwwkwwwkwwwkwwwkwwwkwwwwwwww.....',
  '...wkkggkwwwswetttttttttttwwwwwwwwwwwwwwwwwwwwwwwwwwwws......',
  '..wwwwwwwwwwswwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwss.......',
  '.wwbbbbbbbbsbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbss........',
  '.wwwwwwwwwwswwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwss..........',
  '..wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwss............',
  '...sssssssssssssssssssssssssssssssssssssssssss...............',
  '.....sssssssssssssssssssssssssssssssssssssss.................',
  '........l..................sssssss...........................',
  '........l....................l...............................',
  '.......ooo.................ooo.ooo...........................',
  '........o..................ooo.ooo...........................',
];
const PLANE_LEGEND = {w: 'wall', s: 'wallShade', b: 'roofBlue', k: 'ink', g: 'navy', t: 'tin', e: 'tinShade', l: 'r2', o: 'ink'} as const;
export const PLANE_W = PLANE[0].length;
/** (x, y) = left end of the sprite, wheels on y. */
const plane = (ctx: Ctx, x: number, y: number, f: number) => {
  x = Math.round(x);
  const top = y - PLANE.length + 1;
  ellipse(ctx, 'r2', x + 30, y + 1, 26, 1); // shadow on the asphalt
  drawSprite(ctx, PLANE, PLANE_LEGEND, x, top, {outline: 'ink'});
  // propeller disc in front of the nacelle: a blur and one blade that flips every 2 frames
  aRect(ctx, 'cream', 0.45, x + 12, top + 3, 1, 12);
  const up = Math.floor(f / 2) % 2;
  rect(ctx, 'ink', x + 12, up ? top + 3 : top + 9, 1, 6);
  // speed streaks behind the tail
  for (let i = 0; i < 3; i++) rect(ctx, 'cream', x + PLANE_W + 4 + i * 5, top + 9 + i * 3, 6 + i * 2, 1);
};

/** Windsock on a pole. */
const windsock = (ctx: Ctx, x: number, base: number, lt: number) => {
  rect(ctx, 'r1', x, base - 22, 1, 22);
  const sway = Math.round(Math.sin(ambient(base - 22, lt) * 2) * 1);
  for (let i = 0; i < 4; i++) rect(ctx, i % 2 ? 'wall' : 'roofRed', x - 3 - i * 3, base - 22 + Math.round((i * sway) / 2), 3, 3 - (i > 2 ? 1 : 0));
};

/** Volleyball net across the strip. */
const net = (ctx: Ctx, x0: number, x1: number, base: number) => {
  rect(ctx, 'r2', x0, base - 14, 1, 14);
  rect(ctx, 'r2', x1, base - 14, 1, 14);
  rect(ctx, 'cream', x0, base - 14, x1 - x0, 1);
  for (let x = x0 + 2; x < x1; x += 3) rect(ctx, 'wallShade', x, base - 13, 1, 5);
  rect(ctx, 'cream', x0, base - 8, x1 - x0, 1);
};

/**
 * `mood`: 'day' (beat 05) or 'dusk' (beat 06). `ball`: two actor x positions the ball bounces between (beat 05).
 * `plane` (beat 06): the plane takes off from right to left during the span. `netAt`: the volleyball net is up after it.
 */
export const drawRunway = (ctx: Ctx, e: Env, o: {mood: 'day' | 'dusk'; ball?: [number, number]; plane?: Span; netAt?: number}) => {
  if (o.mood === 'day') {
    skyDay(ctx, HORIZON);
    clouds(ctx, e.lt, 88);
  } else skyDusk(ctx, HORIZON);
  // far ocean
  rect(ctx, o.mood === 'day' ? 'seaFar' : 'dusk3', 0, HORIZON, W, 6);
  rect(ctx, 'foam', 0, HORIZON + 6, W, 1);
  // houses and palms behind the strip
  rect(ctx, 'sand', 0, HORIZON + 7, W, STRIP_TOP - HORIZON - 7);
  tinHouse(ctx, 24, STRIP_TOP - 6, 'tin');
  tinHouse(ctx, 70, STRIP_TOP - 7, 'roofRed', false);
  tinHouse(ctx, 118, STRIP_TOP - 6, 'roofBlue');
  palm(ctx, 46, STRIP_TOP - 5, 64, e.f, 1, ['palm3', 'palm2']);
  palm(ctx, 98, STRIP_TOP - 6, 76, e.f, -1, ['palm3', 'palm2']);
  palm(ctx, 150, STRIP_TOP - 5, 58, e.f, 1, ['palm3', 'palm2']);
  rect(ctx, 'sandShade', 0, STRIP_TOP - 3, W, 3);
  // asphalt
  rect(ctx, 'slate', 0, STRIP_TOP, W, STRIP_BOT - STRIP_TOP);
  rect(ctx, 'cream', 0, STRIP_TOP + 2, W, 1);
  rect(ctx, 'r1', 0, STRIP_TOP + 3, W, 1);
  for (let x = 4; x < W; x += 18) rect(ctx, 'cream', x, STRIP_TOP + 19, 9, 1); // centreline
  for (let i = 0; i < 30; i++) px(ctx, 'r4', Math.round(hash2(i, 3) * W), STRIP_TOP + 5 + Math.round(hash2(i, 4) * 34));
  // foreground: sand and low grass, still under the captions
  rect(ctx, 'sand', 0, STRIP_BOT, W, H - STRIP_BOT);
  rect(ctx, 'sandShade', 0, STRIP_BOT, W, 1);
  for (let i = 0; i < 40; i++) {
    const x = Math.round(hash2(i, 51) * W);
    const y = STRIP_BOT + 40 + Math.round(hash2(i, 52) * 60);
    rect(ctx, 'palm2', x, y, 1, 2);
    px(ctx, 'palm1', x - 1, y);
  }
  windsock(ctx, 168, STRIP_TOP - 2, e.lt);
  if (o.mood === 'dusk') ctx.globalAlpha = 1;

  if (o.netAt !== undefined && e.sec >= o.netAt) net(ctx, 120, 150, 196);

  if (o.plane && e.sec >= o.plane.start && e.sec <= o.plane.end) {
    // landing roll on the strip, right to left, slowing a little
    const p = prog(e.sec, o.plane);
    plane(ctx, W + 6 - (W + PLANE_W + 12) * (1.25 * p - 0.25 * p * p), 194, e.f);
  }

  if (o.ball) {
    // ball passed back and forth between the two players (looped, ambient motion)
    const [a, b] = o.ball;
    const cyc = ((e.lt / 0.9) % 2 + 2) % 2;
    const t = cyc < 1 ? cyc : 2 - cyc;
    const bx = Math.round(a + 6 + (b - a - 12) * t);
    const hop = Math.round(Math.sin(t * Math.PI) * 6);
    ellipse(ctx, 'r2', bx, 197, 2, 1);
    rect(ctx, 'wall', bx - 1, 193 - hop, 3, 3);
    px(ctx, 'ink', bx, 194 - hop);
  }
  void line;
  void clamp;
};
