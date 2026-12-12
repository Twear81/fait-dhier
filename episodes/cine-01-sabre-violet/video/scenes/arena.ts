import {PalKey} from '../../../../engine/core/palette';
import {Ctx, drawSprite, easeInOut, ellipse, H, hash2, line, px, rect, vnoise, W} from '../../../../engine/core/pixel/draw';
import {ambient} from '../../../../engine/core/scenes/shapes';
import {ARROW, ARROW_LEGEND} from '../../../../engine/core/sprites/props';
import type {Env} from '../../../../engine/core/types';

/* S3 : l'arène vue de haut, une marée de Jedi miniatures aux lames bleues et vertes (et, plus tard, une seule violette). */

const CX = 90;
const CY = 138;
const RX = 78;
const RY = 50;
const N = 64;

/** Jedi n°k : position fixe dans l'arène (graine), teinte de peau, couleur de lame. */
const jedi = (k: number) => {
  const a = hash2(k, 1) * Math.PI * 2;
  const r = Math.sqrt(hash2(k, 2)) * 0.86;
  return {
    x: Math.round(CX + Math.cos(a) * RX * r),
    y: Math.round(CY + Math.sin(a) * RY * r),
    skin: (['skin1', 'skin2', 'skin3', 'skin4'] as PalKey[])[Math.floor(hash2(k, 3) * 4)],
    blade: (hash2(k, 4) < 0.5 ? 'saberBlue' : 'saberGreen') as PalKey,
  };
};

/** Le Jedi violet : le plus proche de ce point, loin du bord. */
const VIOLET_AT = {x: 118, y: 126};
export const violetIndex = (() => {
  let best = 0;
  let d = Infinity;
  for (let k = 0; k < N; k++) {
    const j = jedi(k);
    const dd = (j.x - VIOLET_AT.x) ** 2 + (j.y - VIOLET_AT.y) ** 2;
    if (dd < d) {
      d = dd;
      best = k;
    }
  }
  return best;
})();
export const violetPos = () => {
  const j = jedi(violetIndex);
  return {x: j.x, y: j.y};
};

const stands = (ctx: Ctx) => {
  // ciel de crépuscule ocre, puis gradins en terrasses (rangées de spectateurs), comme une arène creusée dans la roche
  const sky: PalKey[] = ['dusk3', 'dusk2', 'dusk1', 'sun'];
  sky.forEach((k, i) => rect(ctx, k, 0, i * 16, W, 17));
  // silhouette de flèches rocheuses à l'horizon
  for (let x = 0; x < W; x += 2) {
    const h = Math.round(4 + vnoise(x / 14, 3) * 10 + (hash2(x >> 3, 1) > 0.85 ? 8 : 0));
    rect(ctx, 'brickShade', x, 64 - h, 2, h);
  }
  rect(ctx, 'brick', 0, 60, W, 138);
  for (let y = 64; y < 198; y += 6) {
    rect(ctx, 'brickShade', 0, y + 4, W, 2); // marche
    for (let x = (y % 4) + 1; x < W; x += 3) if (hash2(x, y) < 0.6) {
      const k = (['wood3', 'brickShade', 'dusk4', 'wood2'] as PalKey[])[Math.floor(hash2(x, y, 2) * 4)];
      rect(ctx, k, x, y + 1, 2, 2); // spectateur
      px(ctx, 'dusk1', x, y);
    }
  }
};

const floor = (ctx: Ctx) => {
  // mur d'enceinte de l'arène, percé d'arcades (côté opposé, en haut)
  ellipse(ctx, 'brickShade', CX, CY - 6, RX + 9, RY + 12);
  ellipse(ctx, 'wood3', CX, CY + 2, RX + 6, RY + 6);
  for (let k = 0; k < 15; k++) {
    const a = Math.PI + (k + 0.5) * (Math.PI / 15);
    const x = Math.round(CX + Math.cos(a) * (RX + 5));
    const y = Math.round(CY - 6 + Math.sin(a) * (RY + 8));
    rect(ctx, 'wood3', x - 1, y + 1, 4, 5);
    px(ctx, 'wood3', x, y);
    px(ctx, 'wood3', x + 1, y);
  }
  ellipse(ctx, 'ply2', CX, CY, RX + 3, RY + 3);
  ellipse(ctx, 'ply1', CX, CY, RX, RY);
  for (let i = 0; i < 90; i++) {
    const a = hash2(i, 9) * Math.PI * 2;
    const r = Math.sqrt(hash2(i, 10));
    px(ctx, i % 3 ? 'ply2' : 'dusk1', CX + Math.cos(a) * RX * r, CY + Math.sin(a) * RY * r);
  }
  // traces de pas et de combats dans le sable
  for (let i = 0; i < 12; i++) {
    const x = Math.round(CX - 50 + hash2(i, 21) * 100);
    const y = Math.round(CY - 25 + hash2(i, 22) * 50);
    rect(ctx, 'ply2', x, y, 3 + Math.round(hash2(i, 23) * 5), 1);
  }
};

/** Les trois grands piliers au fond de l'arène (colonnes de pierre, ombre portée sur le sable). */
const PILLARS = [62, 90, 118];
const pillars = (ctx: Ctx) => {
  PILLARS.forEach((x, i) => {
    const base = CY - RY + 18 + (i === 1 ? -3 : 0);
    ellipse(ctx, 'ply2', x + 3, base + 1, 5, 2);
    rect(ctx, 'wood3', x - 3, base - 26, 7, 27);
    rect(ctx, 'brick', x - 2, base - 26, 4, 26);
    rect(ctx, 'dusk2', x - 2, base - 26, 1, 26);
    rect(ctx, 'wood3', x - 4, base - 28, 9, 3);
    rect(ctx, 'wood3', x - 4, base - 1, 9, 2);
  });
};

/** Un Jedi vu de haut : tête, épaules, lame qui balaie (ambiance). `violet` = lame violette, plus longue et plus vive. */
const drawJedi = (ctx: Ctx, k: number, f: number, violet: boolean) => {
  const j = jedi(k);
  ellipse(ctx, 'wood3', j.x, j.y + 2, 3, 1);
  rect(ctx, 'wood2', j.x - 2, j.y - 1, 5, 3);
  rect(ctx, j.skin, j.x - 1, j.y - 3, 3, 3);
  const a = -Math.PI / 2 + Math.sin(ambient(j.y, f / 30) * 3 + k * 1.7) * 0.9;
  const len = violet ? 9 : 6;
  const hx = j.x + 2;
  const hy = j.y;
  const ex = Math.round(hx + Math.cos(a) * len);
  const ey = Math.round(hy + Math.sin(a) * len);
  if (violet) {
    line(ctx, 'saberVioletDeep', hx + 1, hy, ex + 1, ey);
    line(ctx, 'saberVioletDeep', hx - 1, hy, ex - 1, ey);
  }
  line(ctx, violet ? 'saberViolet' : j.blade, hx, hy, ex, ey);
  if (violet) px(ctx, 'spot1', ex, ey);
};

/** L'arène recadrée dans l'écran de la salle (accroche) : centrée sur le Jedi violet, sans gradins de premier plan ni curseur. */
export const drawArenaScreen = (ctx: Ctx, e: Env, r: {x: number; y: number; w: number; h: number}) => {
  const v = violetPos();
  ctx.save();
  // décalage limité pour que l'arène (large de W) couvre tout l'écran
  const dx = Math.max(r.x + r.w - W, Math.min(r.x, Math.round(r.x + r.w / 2 - v.x)));
  ctx.translate(dx, Math.round(r.y + r.h / 2 + 6 - v.y));
  stands(ctx);
  floor(ctx);
  pillars(ctx);
  const order = Array.from({length: N}, (_, k) => k).sort((a, b) => jedi(a).y - jedi(b).y);
  order.forEach((k) => drawJedi(ctx, k, e.f, k === violetIndex));
  brackets(ctx, v.x + 2, v.y - 4, e.f);
  ctx.restore();
};

export type CursorPath = {start: number; end: number; from: {x: number; y: number}; to?: {x: number; y: number}};

/** Position du curseur : errance (pas de `to`) ou trajet amorti vers `to`, figé après `end`. */
const cursorAt = (c: CursorPath, sec: number) => {
  const t = Math.min(1, Math.max(0, (sec - c.start) / (c.end - c.start)));
  if (c.to) {
    const k = easeInOut(t);
    return {x: Math.round(c.from.x + (c.to.x - c.from.x) * k), y: Math.round(c.from.y + (c.to.y - c.from.y) * k)};
  }
  const u = t * 5.2;
  return {x: Math.round(c.from.x + Math.sin(u) * 46), y: Math.round(c.from.y + Math.sin(u * 1.6) * 26)};
};

/** Crochets clignotants autour d'une cible. */
const brackets = (ctx: Ctx, x: number, y: number, f: number) => {
  if (Math.floor(f / 5) % 3 === 2) return;
  const r = 8;
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    rect(ctx, 'cream', x + sx * r - (sx > 0 ? 2 : 0), y + sy * r - (sy > 0 ? 0 : 0), 3, 1);
    rect(ctx, 'cream', x + sx * r - (sx > 0 ? 0 : 0), y + sy * r - (sy > 0 ? 2 : 0), 1, 3);
  }
};

export const drawArena = (ctx: Ctx, e: Env, o: {violet: boolean; cursor: CursorPath; lockAt?: number}) => {
  stands(ctx);
  floor(ctx);
  pillars(ctx);
  const order = Array.from({length: N}, (_, k) => k).sort((a, b) => jedi(a).y - jedi(b).y);
  order.forEach((k) => drawJedi(ctx, k, e.f, o.violet && k === violetIndex));
  // premier plan (fixe) : balustrade de pierre des gradins, têtes de spectateurs de dos
  rect(ctx, 'brickShade', 0, 198, W, H - 198);
  rect(ctx, 'wood3', 0, 198, W, 2);
  rect(ctx, 'dusk2', 0, 200, W, 3);
  rect(ctx, 'brick', 0, 203, W, 8);
  for (let x = 4; x < W; x += 12) rect(ctx, 'brickShade', x, 203, 2, 8);
  rect(ctx, 'wood3', 0, 211, W, 2);
  for (let row = 0; row < 3; row++) {
    for (let x = (row % 2) * 7 - 4; x < W; x += 14) {
      const y = 216 + row * 14;
      ellipse(ctx, row % 2 ? 'wood3' : 'stage1', x + 6, y + 4, 5, 5);
      rect(ctx, row % 2 ? 'wood3' : 'stage1', x - 1, y + 7, 14, 10);
    }
  }
  const c = cursorAt(o.cursor, e.sec);
  if (o.lockAt !== undefined && e.sec >= o.lockAt) brackets(ctx, c.x, c.y - 2, e.f);
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.scale(2, 2);
  drawSprite(ctx, ARROW, ARROW_LEGEND, 0, 0, {outline: null});
  ctx.restore();
};
