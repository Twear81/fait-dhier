import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, H, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import type {ActorSpec, Env} from '../../../../engine/core/types';
import {ambient, cloud, clouds, ridge, skyDay, specks} from '../../../../engine/core/scenes/shapes';
import {composePerson, OUTFITS} from '../../../../engine/core/sprites/uto';

/* S3: the village of 1790 (pandanus-thatch huts under a banyan, red earth). Variant `dusk` for beat 07. */

const GROUND = 168;

/** Pandanus-thatch hut: low wooden walls, a big steep thatch roof down to the ground, dark doorway. */
const hut = (ctx: Ctx, cx: number, base: number, w: number) => {
  const h = Math.round(w * 0.35);
  const rh = Math.round(w * 0.55);
  rect(ctx, 'wood2', cx - w / 2 + 2, base - h, w - 4, h);
  rect(ctx, 'wood3', cx + w / 2 - 6, base - h, 4, h);
  rect(ctx, 'r3', cx - 3, base - h + 2, 6, h - 2); // doorway
  for (let i = 0; i < rh; i++) {
    const rw = Math.round(6 + ((w + 8 - 6) * i) / rh);
    const x = Math.round(cx - rw / 2);
    rect(ctx, 'ochre', x, base - h - rh + i, rw, 1);
    rect(ctx, 'ochreShade', Math.round(cx), base - h - rh + i, Math.ceil(rw / 2), 1);
    if (i % 3 === 2) rect(ctx, 'wood1', x + 1, base - h - rh + i, rw - 2, 1); // thatch layers
  }
  rect(ctx, 'wood3', cx - (w + 8) / 2, base - h, w + 8, 1);
};

const palm = (ctx: Ctx, x: number, base: number, h: number, f: number, lean = 1) => {
  for (let i = 0; i < h; i++) {
    const xx = Math.round(x + lean * Math.pow(i / h, 2) * 8);
    rect(ctx, i % 4 === 0 ? 'wood3' : 'wood2', xx, base - i, 2, 1);
  }
  const tx = Math.round(x + lean * 8);
  const ty = base - h;
  const sw = Math.round(Math.sin(ambient(ty, f / 30) * 1.5) * 1);
  for (const [dx, dy] of [[-12, 4], [-8, 7], [12, 4], [9, 8], [0, -4], [-6, -2], [7, -2]]) {
    line(ctx, 'g3', tx, ty, tx + dx + sw, ty + dy);
    line(ctx, 'g2', tx, ty - 1, tx + Math.round(dx * 0.7) + sw, ty + Math.round(dy * 0.7) - 1);
  }
  ellipse(ctx, 'wood3', tx, ty + 1, 1, 1);
};

/** Banyan: thick trunk, hanging aerial roots, wide canopy (left side of the frame). */
const banyan = (ctx: Ctx, x: number, base: number, f: number) => {
  rect(ctx, 'wood2', x - 6, base - 46, 12, 46);
  rect(ctx, 'wood3', x + 2, base - 46, 4, 46);
  for (let i = 0; i < 7; i++) {
    const rx = x - 26 + i * 9;
    const sw = Math.round(Math.sin(ambient(base - 20, f / 30) + i) * 0.6);
    line(ctx, 'wood3', rx, base - 52, rx + sw, base - 4 - (i % 3) * 6);
  }
  const canopy: [number, number, number, number, PalKey][] = [
    [x - 20, base - 60, 26, 14, 'g4'], [x + 14, base - 64, 24, 13, 'g4'], [x - 4, base - 72, 28, 14, 'g3'],
    [x - 22, base - 66, 16, 9, 'g3'], [x + 18, base - 70, 14, 8, 'g2'], [x - 8, base - 78, 16, 7, 'g2'],
  ];
  canopy.forEach(([cx, cy, rx, ry, k]) => ellipse(ctx, k, cx, cy, rx, ry));
  for (let i = 0; i < 18; i++) px(ctx, 'g1', x - 30 + Math.round(hash2(i, 61) * 60), base - 84 + Math.round(hash2(i, 62) * 24));
};

export const drawVillage = (ctx: Ctx, e: Env, mood: 'day' | 'dusk') => {
  const hy = 120;
  if (mood === 'day') {
    skyDay(ctx, hy);
    clouds(ctx, e.lt, 80);
  } else {
    const k: PalKey[] = ['dusk4', 'dusk4', 'dusk3', 'dusk3', 'dusk2', 'dusk1'];
    k.forEach((c, i) => rect(ctx, c, 0, Math.round((i * hy) / 6), W, Math.round(hy / 6) + 1));
    cloud(ctx, 24, 88, 34, 0.35);
    cloud(ctx, 120, 100, 28, 0.3);
  }
  // inland slopes of the island (the peak behind), jungle bumps
  ridge(ctx, mood === 'day' ? 'hillFar' : 'dusk4', hy + 4, 46, 0.6, 0.03);
  rect(ctx, mood === 'day' ? 'hillFar' : 'dusk4', 0, hy, W, 24);
  ridge(ctx, 'g3', hy + 22, 34, 2.1, 0.05, 'g2');
  for (let i = 0; i < 40; i++) ellipse(ctx, i % 2 ? 'g4' : 'g3', Math.round(hash2(i, 71) * W), hy + 6 + Math.round(hash2(i, 72) * 30), 4, 3);
  rect(ctx, 'g3', 0, hy + 22, W, GROUND - hy - 22);
  for (let i = 0; i < 30; i++) ellipse(ctx, i % 3 ? 'g4' : 'g2', Math.round(hash2(i, 73) * W), hy + 24 + Math.round(hash2(i, 74) * 20), 5, 3);

  hut(ctx, 52, GROUND + 2, 30);
  hut(ctx, 146, GROUND + 4, 36);
  palm(ctx, 168, GROUND + 6, 54, e.f, -1);
  palm(ctx, 100, GROUND - 2, 40, e.f, 1);

  // red earth yard
  rect(ctx, 'lateriteShade', 0, GROUND, W, H - GROUND);
  rect(ctx, 'laterite', 0, GROUND + 3, W, 46);
  for (let i = 0; i < 40; i++) {
    const x = Math.round(hash2(i, 81) * W);
    const y = GROUND + 4 + Math.round(hash2(i, 82) * 44);
    px(ctx, i % 3 ? 'lateriteShade' : 'wood1', x, y);
  }
  for (let i = 0; i < 14; i++) {
    const x = Math.round(hash2(i, 83) * W);
    const y = GROUND + 2 + Math.round(hash2(i, 84) * 40);
    rect(ctx, 'g2', x, y, 1, 2);
    px(ctx, 'g1', x - 1, y);
    px(ctx, 'g1', x + 1, y);
  }
  banyan(ctx, 18, GROUND + 6, e.f);
  if (mood === 'day') specks(ctx, e.f, 10, 'sun', 90, 190, 2, -3, 31);
  else specks(ctx, e.f, 6, 'dusk1', 90, 190, 1, -2, 31);

  // foreground ferns under the captions (still)
  rect(ctx, 'g4', 0, 250, W, H - 250);
  for (let i = 0; i < 24; i++) {
    const x = Math.round(hash2(i, 91) * W);
    const y = 246 + Math.round(hash2(i, 92) * 64);
    ellipse(ctx, i % 2 ? 'g3' : 'g4', x, y, 9, 5);
    line(ctx, 'g2', x - 6, y - 2, x + 6, y - 4);
  }
  if (mood === 'dusk') aRect(ctx, 'dusk4', 0.3, 0, hy, W, H - hy);
};

/** Bench + the big open Bible between Uto and John Adams (beat 08). */
export const drawBibleBench = (ctx: Ctx, x0: number, x1: number, y: number) => {
  rect(ctx, 'wood3', x0, y - 6, x1 - x0, 3);
  rect(ctx, 'wood2', x0, y - 6, x1 - x0, 1);
  rect(ctx, 'wood3', x0 + 2, y - 3, 2, 3);
  rect(ctx, 'wood3', x1 - 4, y - 3, 2, 3);
};
export const drawBible = (ctx: Ctx, cx: number, y: number) => {
  rect(ctx, 'wood3', cx - 9, y, 18, 2);
  rect(ctx, 'cream', cx - 8, y - 4, 7, 4);
  rect(ctx, 'wall', cx + 1, y - 4, 7, 4);
  rect(ctx, 'wood3', cx, y - 4, 1, 5);
  for (let i = 0; i < 3; i++) {
    rect(ctx, 'r4', cx - 7, y - 3 + i, 5, 1);
    rect(ctx, 'r4', cx + 2, y - 3 + i, 5, 1);
  }
};

/** White beard on a full-rig `old` actor (the rig has none): follows the idle bob and the flip. */
export const drawBeard = (ctx: Ctx, a: ActorSpec, f: number) => {
  const look = {...OUTFITS[a.outfit], skin: a.skin, longHair: !!a.longHair};
  const t = f + (a.phase ?? 0);
  const rows = composePerson('old', look, {t, anim: 'idle'});
  const top = a.y - rows.length;
  const left = a.x - 10;
  const bob = Math.floor(Math.floor((t / 30) * 8) / 4) % 2;
  const hx = 2;
  const hy = top + 3 + bob;
  const cells: [number, number, number][] = [[9, 6, 8], [10, 5, 10], [11, 6, 8], [12, 7, 6], [13, 8, 4]];
  cells.forEach(([r, c0, n]) => {
    for (let i = 0; i < n; i++) {
      const gx = hx + c0 + i;
      const x = a.flip ? left + 19 - gx : left + gx;
      px(ctx, (i + r) % 4 === 0 ? 'snow2' : 'snow', x, hy + r);
    }
  });
};
