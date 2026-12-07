import {Ctx, drawSprite, easeInOut, ellipse, line, rect} from '../pixel/draw';
import {PalKey} from '../palette';
import {drawMini, drawPerson} from '../sprites/uto';
import {BABY3, BABY3_LEGEND, HEART, HEART_LEGEND} from '../sprites/props';
import type {ActorSpec, Env} from '../types';

/** Height in grid px of each rig (used for tags and the Uto marker). */
export const RIG_H = {full: 24, mini: 12};

export const actorPos = (a: ActorSpec, sec: number): number => {
  if (!a.walk) return a.x;
  const t = easeInOut((sec - a.walk.start) / (a.walk.end - a.walk.start));
  return a.x + (a.walk.to - a.x) * t;
};

/** Actors live in grid coordinates: x = centre, y = feet. */
export const drawActor = (ctx: Ctx, a: ActorSpec, frame: number, sec: number, fps: number, shade: PalKey = 'g3', glow = false) => {
  const sx = Math.round(actorPos(a, sec));
  const sy = a.y;
  const moving = !!a.walk && sec >= a.walk.start && sec <= a.walk.end;
  const flip = a.walk && a.walk.to < a.x ? true : a.flip;
  const t = frame + (a.phase ?? 0);
  const full = (a.rig ?? 'full') === 'full';
  ellipse(ctx, shade, sx, sy, full ? 7 : 5, 1);
  if (full) {
    drawPerson(ctx, sx, sy, {
      outfit: a.outfit, skin: a.skin, age: a.age, t, anim: a.anim === 'walk' || moving ? 'walk' : 'idle',
      flip, longHair: a.longHair, glow: !!a.mascot && glow,
    });
  } else {
    drawMini(ctx, sx, sy, {outfit: a.outfit, skin: a.skin, t, flip, kid: a.kid, bride: a.bride, walk: a.anim === 'walk' || moving});
  }
  if (a.prop === 'hoe') {
    const dir = flip ? -1 : 1;
    line(ctx, 'wood3', sx + dir * 9, sy - 15, sx + dir * 9, sy);
    line(ctx, 'wood2', sx + dir * 10, sy - 15, sx + dir * 10, sy);
    rect(ctx, 'r4', sx + dir * 9 - (dir > 0 ? 0 : 3), sy - 17, 5, 2);
    rect(ctx, 'r1', sx + dir * 9 - (dir > 0 ? 0 : 3), sy - 15, 3, 1);
  }
  if (a.prop === 'suitcase') {
    const dir = flip ? -1 : 1;
    rect(ctx, 'r3', sx + dir * 6 - 1, sy - 7, 8, 7);
    rect(ctx, 'oilskinShade', sx + dir * 6, sy - 6, 6, 5);
    rect(ctx, 'r2', sx + dir * 6 + 1, sy - 8, 4, 1);
  }
  if (a.holdBaby) {
    // swaddled baby cradled against the chest (face visible), a small heart pulsing above
    const bob = Math.floor(((frame + (a.phase ?? 0)) / fps) * 2) % 2;
    const dir = flip ? -1 : 1;
    const bx = sx - 6 - dir * 6;
    const by = sy - 11 + bob;
    ctx.globalAlpha = 0.3;
    ellipse(ctx, 'cream', bx + 6, by + 6, 10, 9);
    ctx.globalAlpha = 1;
    const legend = {...BABY3_LEGEND, ...a.babyColors};
    drawSprite(ctx, BABY3, glow ? {...legend, S: 'accentLight'} : legend, bx, by, {flip});

    const hp = ((frame + (a.phase ?? 0)) / fps) % 1.6;
    if (hp < 1.1) drawSprite(ctx, HEART, HEART_LEGEND, bx + 4 + dir * 9, by - 7 - Math.floor(hp * 5), {outline: null});
  }
};

/** Draws the actors of the current beat, sorted back to front. */
export const drawActors = (
  ctx: Ctx,
  e: Env,
  shade: PalKey = 'g3',
  mapper?: (a: ActorSpec) => ActorSpec,
) =>
  [...(e.beat.actors ?? [])]
    .map((a) => (mapper ? mapper(a) : a))
    .sort((a, b) => a.y - b.y)
    .forEach((a) => drawActor(ctx, a, e.f, e.sec, e.fps, shade, e.glow));
