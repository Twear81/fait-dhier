/** Longyearbyen : la rue principale (maisons colorées sur pilotis, montagnes enneigées) et le ciel polaire. */
import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, H, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, ridge} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';

export const GROUND = 196;

/** Nuit polaire : dégradé de nuit, étoiles qui scintillent (au-dessus des sous-titres seulement). */
export const skyPolar = (ctx: Ctx, e: Env) => {
  const k: PalKey[] = ['nightA', 'nightA', 'nightB', 'nightB', 'nightC', 'nightC'];
  k.forEach((c, i) => rect(ctx, c, 0, i * 30, W, 31));
  for (let i = 0; i < 60; i++) {
    const tw = Math.floor(e.f / 16 + i * 3) % 6;
    if (tw) px(ctx, tw === 1 ? 'sky4' : 'sky2', Math.round(hash2(i, 5) * W), Math.round(hash2(i, 6) * 150));
  }
};

/** Aurore : un rideau vert qui ondule lentement dans le haut du ciel. */
export const aurora = (ctx: Ctx, e: Env, y0 = 44, a = 1) => {
  const t = ambient(y0, e.sec);
  for (let x = 0; x < W; x++) {
    const y = Math.round(y0 + 9 * Math.sin(x * 0.035 + t * 0.5) + 5 * Math.sin(x * 0.11 - t * 0.35));
    const len = Math.round(16 + 10 * (0.5 + 0.5 * Math.sin(x * 0.07 + t * 0.8)));
    aRect(ctx, 'aurora1', 0.55 * a, x, y, 1, 3);
    aRect(ctx, 'aurora1', 0.3 * a, x, y + 3, 1, Math.round(len * 0.4));
    aRect(ctx, 'aurora2', 0.22 * a, x, y + 3 + Math.round(len * 0.4), 1, Math.round(len * 0.6));
  }
};

const SHADE: Record<string, PalKey> = {roofRed: 'redShade', oilskin: 'oilskinShade', roofGreen: 'g3', roofBlue: 'navy', wall: 'wallShade'};

/** Maison de Longyearbyen : murs colorés, toit sombre enneigé, posée sur des pilotis au-dessus de la neige. (cx, base) = sol. */
export const stiltHouse = (ctx: Ctx, cx: number, base: number, w: number, h: number, wall: PalKey, lit = true) => {
  const x0 = Math.round(cx - w / 2);
  const legs = 4;
  const top = base - legs - h;
  for (let x = x0 + 1; x < x0 + w - 1; x += 4) rect(ctx, 'r3', x, base - legs, 1, legs);
  const sh = Math.max(2, Math.round(w / 4));
  rect(ctx, wall, x0, top, w - sh, h);
  rect(ctx, SHADE[wall] ?? 'r2', x0 + w - sh, top, sh, h);
  for (let y = top + 2; y < top + h; y += 3) rect(ctx, SHADE[wall] ?? 'r2', x0, y, w - sh, 1); // bardage
  // toit à faible pente, couvert de neige
  rect(ctx, 'r2', x0 - 1, top - 3, w + 2, 3);
  rect(ctx, 'snow', x0 - 1, top - 4, w + 2, 2);
  rect(ctx, 'snow2', x0 + Math.round(w * 0.6), top - 3, Math.round(w * 0.4) + 1, 1);
  // fenêtres
  for (let i = 0; i < Math.floor((w - sh) / 6); i++) {
    const wx = x0 + 2 + i * 6;
    rect(ctx, 'ink', wx, top + 3, 3, 3);
    if (lit && hash2(cx, i) > 0.3) rect(ctx, 'oilskin', wx, top + 3, 3, 2);
  }
};

/** La rue principale dans la nuit polaire : montagnes, rangée de maisons, neige. `dim` assombrit le décor (menus). */
export const drawTown = (ctx: Ctx, e: Env, o: {dim?: number} = {}) => {
  skyPolar(ctx, e);
  aurora(ctx, e);
  ridge(ctx, 'polarIceDeep', 176, 46, 1.2, 0.03, 'polarIce');
  ridge(ctx, 'nightC', 184, 24, 4.1, 0.06, 'polarIceDeep');
  rect(ctx, 'polarIceDeep', 0, 184, W, GROUND - 184);
  const houses: [number, number, number, PalKey][] = [
    [14, 22, 14, 'roofRed'], [40, 20, 12, 'oilskin'], [64, 18, 15, 'roofGreen'], [88, 22, 13, 'roofBlue'],
    [113, 20, 16, 'roofRed'], [138, 22, 12, 'wall'], [164, 22, 14, 'oilskin'],
  ];
  for (const [cx, w, h, wall] of houses) stiltHouse(ctx, cx, GROUND, w, h, wall, false);
  aRect(ctx, 'nightB', 0.35, 0, 100, W, GROUND - 100); // teinte de nuit sur les murs
  for (const [cx, w, h] of houses) {
    const x0 = Math.round(cx - w / 2);
    for (let i = 0; i < Math.floor((w - Math.max(2, Math.round(w / 4))) / 6); i++)
      if (hash2(cx, i) > 0.3) rect(ctx, 'oilskin', x0 + 2 + i * 6, GROUND - 4 - h + 3, 3, 2);
  }
  // neige au sol (fixe sous les sous-titres)
  rect(ctx, 'polarIce', 0, GROUND, W, H - GROUND);
  rect(ctx, 'snow2', 0, GROUND, W, 2);
  for (let i = 0; i < 40; i++) {
    const x = Math.round(hash2(i, 31) * W);
    const y = GROUND + 6 + Math.round(hash2(i, 32) * (H - GROUND - 10));
    rect(ctx, i % 3 ? 'snow2' : 'polarIceDeep', x, y, 4 + Math.round(hash2(i, 33) * 8), 1);
  }
  // congères au premier plan (bas de l'écran = décor seul, fixe)
  for (const [cx, cy, rx, ry] of [[20, 300, 46, 22], [96, 312, 60, 18], [168, 296, 40, 24]] as const) {
    ellipse(ctx, 'polarIceDeep', cx, cy, rx, ry);
    ellipse(ctx, 'polarIce', cx - 4, cy - 3, rx - 6, ry - 6);
    ellipse(ctx, 'snow2', cx - 10, cy - ry + 6, Math.round(rx * 0.5), 2);
  }
  if (o.dim) aRect(ctx, 'nightA', o.dim, 0, 0, W, H);
};
