/** Décors de Longyearbyen : ciels polaires, rue principale sur pilotis, piste, coupe du sol gelé, cimetière. */
import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, H, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, ridge} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';
import {cross} from './props';

export const GROUND = 196;
/** Nuit polaire (enfance), soleil de minuit (jeunesse), pénombre bleue (vieillesse, fin). */
export type Mood = 'night' | 'midnight' | 'blue';

const SKY: Record<Mood, PalKey[]> = {
  night: ['nightA', 'nightA', 'nightB', 'nightB', 'nightC', 'nightC'],
  midnight: ['sky4', 'sky3', 'sky2', 'dusk1', 'sun', 'hazeWarm'],
  blue: ['nightB', 'nightC', 'dusk4', 'dusk4', 'sky4', 'sky3'],
};
/** [neige éclairée, neige à l'ombre] */
const SNOW: Record<Mood, [PalKey, PalKey]> = {night: ['polarIce', 'polarIceDeep'], midnight: ['snow', 'polarIce'], blue: ['polarIce', 'polarIceDeep']};

export const sky = (ctx: Ctx, e: Env, mood: Mood, hy = 180) => {
  const k = SKY[mood];
  const h = hy / k.length;
  k.forEach((c, i) => rect(ctx, c, 0, Math.round(i * h), W, Math.round((i + 1) * h) - Math.round(i * h) + 1));
  if (mood !== 'midnight') {
    const n = mood === 'night' ? 60 : 24;
    for (let i = 0; i < n; i++) {
      const tw = Math.floor(e.f / 16 + i * 3) % 6;
      if (tw) px(ctx, tw === 1 ? 'sky4' : 'sky2', Math.round(hash2(i, 5) * W), Math.round(hash2(i, 6) * (mood === 'night' ? 150 : 70)));
    }
  } else {
    // soleil de minuit : bas sur l'horizon, il ne se couche pas
    ellipse(ctx, 'hazeWarm', 132, 150, 16, 16);
    ellipse(ctx, 'sun', 132, 150, 11, 11);
    ellipse(ctx, 'snow', 131, 149, 7, 7);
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

/** Montagnes enneigées de la vallée (2 plans), pied en `base`. */
export const mountains = (ctx: Ctx, mood: Mood, base = 184) => {
  const [lit, shade] = SNOW[mood];
  ridge(ctx, mood === 'midnight' ? 'polarIce' : 'polarIceDeep', base - 8, 46, 1.2, 0.03, lit);
  ridge(ctx, mood === 'midnight' ? 'polarIceDeep' : 'nightC', base, 24, 4.1, 0.06, shade);
};

const SHADE: Record<string, PalKey> = {roofRed: 'redShade', oilskin: 'oilskinShade', roofGreen: 'g3', roofBlue: 'navy', wall: 'wallShade'};

/** Maison de Longyearbyen : murs colorés en bardage, toit sombre enneigé, posée sur des pilotis. (cx, base) = sol. */
export const stiltHouse = (ctx: Ctx, cx: number, base: number, w: number, h: number, wall: PalKey, lit = true, legs = 4) => {
  const x0 = Math.round(cx - w / 2);
  const top = base - legs - h;
  for (let x = x0 + 1; x < x0 + w - 1; x += 4) rect(ctx, 'r3', x, base - legs, 1, legs);
  const sh = Math.max(2, Math.round(w / 4));
  rect(ctx, wall, x0, top, w - sh, h);
  rect(ctx, SHADE[wall] ?? 'r2', x0 + w - sh, top, sh, h);
  for (let y = top + 2; y < top + h; y += 3) rect(ctx, SHADE[wall] ?? 'r2', x0, y, w - sh, 1);
  rect(ctx, 'r2', x0 - 1, top - 3, w + 2, 3);
  rect(ctx, 'snow', x0 - 1, top - 4, w + 2, 2);
  rect(ctx, 'snow2', x0 + Math.round(w * 0.6), top - 3, Math.round(w * 0.4) + 1, 1);
  windows(ctx, cx, w, top, lit);
};
const windows = (ctx: Ctx, cx: number, w: number, top: number, lit: boolean) => {
  const x0 = Math.round(cx - w / 2);
  for (let i = 0; i < Math.floor((w - Math.max(2, Math.round(w / 4))) / 6); i++) {
    const wx = x0 + 2 + i * 6;
    if (!lit) continue;
    rect(ctx, 'ink', wx, top + 3, 3, 3);
    if (hash2(cx, i) > 0.3) rect(ctx, 'oilskin', wx, top + 3, 3, 2);
  }
};

type HouseSpec = [number, number, number, PalKey];
export const STREET: HouseSpec[] = [
  [14, 22, 14, 'roofRed'], [40, 20, 12, 'oilskin'], [64, 18, 15, 'roofGreen'], [88, 22, 13, 'roofBlue'],
  [113, 20, 16, 'roofRed'], [138, 22, 12, 'wall'], [164, 22, 14, 'oilskin'],
];

/** Sol enneigé de `y` jusqu'en bas, avec des traces et des congères au premier plan (fixe sous les sous-titres). */
export const snowGround = (ctx: Ctx, mood: Mood, y = GROUND) => {
  const [lit, shade] = SNOW[mood];
  rect(ctx, lit, 0, y, W, H - y);
  rect(ctx, 'snow2', 0, y, W, 2);
  for (let i = 0; i < 40; i++) {
    const x = Math.round(hash2(i, 31) * W);
    const yy = y + 6 + Math.round(hash2(i, 32) * (H - y - 10));
    rect(ctx, i % 3 ? 'snow2' : shade, x, yy, 4 + Math.round(hash2(i, 33) * 8), 1);
  }
  for (const [cx, cy, rx, ry] of [[20, 300, 46, 22], [96, 312, 60, 18], [168, 296, 40, 24]] as const) {
    ellipse(ctx, shade, cx, cy, rx, ry);
    ellipse(ctx, lit, cx - 4, cy - 3, rx - 6, ry - 6);
    ellipse(ctx, 'snow2', cx - 10, cy - ry + 6, Math.round(rx * 0.5), 2);
  }
};

const nightTint = (ctx: Ctx, mood: Mood, y0: number, y1: number) => {
  if (mood === 'night') aRect(ctx, 'nightB', 0.35, 0, y0, W, y1 - y0);
  if (mood === 'blue') aRect(ctx, 'nightC', 0.25, 0, y0, W, y1 - y0);
};

/**
 * Zoom entier (bible : jamais de zoom non entier sur l'art) : `fn` est dessiné agrandi `z` fois autour du point de grille
 * (cx, cy), qui reste en place à l'écran. Écran = z·p − (z−1)·c.
 */
export const zoomAt = (ctx: Ctx, z: number, cx: number, cy: number, fn: () => void) => {
  if (z === 1) return fn();
  ctx.save();
  ctx.translate(cx * (1 - z), cy * (1 - z));
  ctx.scale(z, z);
  fn();
  ctx.restore();
};
/** Point de grille local → écran, pour placer l'overlay DOM sur un décor zoomé autour de (90, GROUND). */
export const onScreen = (z: number, x: number, y: number) => ({x: z * x - (z - 1) * 90, y: z * y - (z - 1) * GROUND});

/**
 * La rue principale. `houses`: maisons à dessiner (par défaut toute la rue). `dim` assombrit tout (menus).
 * `zoom` (entier) agrandit le premier plan (maisons, sol, `fg`) autour de (90, GROUND) ; ciel, aurore et montagnes restent à ×1.
 * `fg` : dessiné dans le premier plan (accessoires, acteurs), aux coordonnées locales.
 */
export const drawTown = (ctx: Ctx, e: Env, o: {mood?: Mood; dim?: number; houses?: HouseSpec[]; aurora?: boolean; zoom?: number} = {}, fg?: () => void) => {
  const mood = o.mood ?? 'night';
  sky(ctx, e, mood);
  if (o.aurora ?? mood === 'night') aurora(ctx, e);
  mountains(ctx, mood);
  zoomAt(ctx, o.zoom ?? 1, 90, GROUND, () => {
    rect(ctx, SNOW[mood][1], 0, 184, W, GROUND - 184);
    const houses = o.houses ?? STREET;
    for (const [cx, w, h, wall] of houses) stiltHouse(ctx, cx, GROUND, w, h, wall, false);
    nightTint(ctx, mood, 100, GROUND);
    for (const [cx, w, h] of houses) windows(ctx, cx, w, GROUND - 4 - h, mood !== 'midnight');
    snowGround(ctx, mood);
    fg?.();
  });
  if (o.dim) aRect(ctx, 'nightA', o.dim, 0, 0, W, H);
};

/** La piste de l'aéroport au pied des montagnes : bitume sombre, balises. `zoom` et `fg` comme `drawTown`. */
export const drawAirstrip = (ctx: Ctx, e: Env, mood: Mood, o: {zoom?: number} = {}, fg?: () => void) => {
  sky(ctx, e, mood);
  if (mood === 'night') aurora(ctx, e, 50, 0.8);
  mountains(ctx, mood, 182);
  zoomAt(ctx, o.zoom ?? 1, 90, GROUND, () => {
    rect(ctx, SNOW[mood][1], 0, 182, W, 10);
    snowGround(ctx, mood, 192);
    rect(ctx, 'r2', 0, 186, W, 8);
    rect(ctx, 'r1', 0, 186, W, 1);
    for (let x = 4; x < W; x += 14) rect(ctx, 'snow2', x, 190, 6, 1);
    for (let x = 2; x < W; x += 20) {
      const on = Math.floor(ambient(185, e.sec) * 2 + x / 20) % 2 === 0;
      rect(ctx, on ? 'oilskin' : 'oilskinShade', x, 185, 1, 1);
    }
    fg?.();
  });
};

/* ------------------------------------------------------------------ coupe du sol gelé */
export const SECTION_Y = 160; // surface du sol dans les vues en coupe
export const ACTIVE_BOTTOM = 170; // bas de la couche qui dégèle chaque été

/**
 * Vue en coupe façon jeu de plateforme : ciel et surface en haut, puis la couche active (terre), puis les blocs de
 * pergélisol incassables jusqu'en bas de l'écran (fixes).
 */
export const drawSection = (ctx: Ctx, e: Env, mood: Mood) => {
  sky(ctx, e, mood, SECTION_Y);
  mountains(ctx, mood, SECTION_Y - 4);
  const [lit] = SNOW[mood];
  rect(ctx, lit, 0, SECTION_Y - 4, W, 4);
  rect(ctx, 'snow', 0, SECTION_Y - 4, W, 1);
  // couche active : terre et cailloux
  rect(ctx, 'wood3', 0, SECTION_Y, W, ACTIVE_BOTTOM - SECTION_Y);
  for (let i = 0; i < 50; i++) px(ctx, i % 2 ? 'r1' : 'wood2', Math.round(hash2(i, 61) * W), SECTION_Y + 1 + Math.round(hash2(i, 62) * (ACTIVE_BOTTOM - SECTION_Y - 2)));
  // blocs de pergélisol (briques de glace 12x8, bord clair, coin brillant)
  for (let y = ACTIVE_BOTTOM; y < H; y += 8) {
    const off = ((y - ACTIVE_BOTTOM) / 8) % 2 ? 6 : 0;
    for (let x = -off; x < W; x += 12) {
      rect(ctx, 'polarIceDeep', x, y, 12, 8);
      rect(ctx, 'polarIce', x + 1, y + 1, 10, 6);
      rect(ctx, 'snow2', x + 1, y + 1, 3, 1);
      rect(ctx, 'nightC', x, y + 7, 12, 1);
      rect(ctx, 'nightC', x + 11, y, 1, 8);
    }
  }
  rect(ctx, 'nightC', 0, ACTIVE_BOTTOM, W, 1);
};

/* ------------------------------------------------------------------ cimetière */
/** Pente du cimetière : hauteur du sol à l'abscisse x (monte vers la gauche). */
export const slopeY = (x: number) => Math.round(150 + x * 0.22);

/** centre du zoom du cimetière (le premier plan est agrandi autour de ce point) */
export const CEMETERY_C = {x: 100, y: 175};

/**
 * Le petit cimetière en pente : croix blanches en rangs, vieux chevalement de mine en bois sur la montagne.
 * La pente, les croix et `fg` sont agrandis `zoom` fois autour de CEMETERY_C ; ciel, montagnes et chevalement restent à ×1.
 */
export const drawCemetery = (ctx: Ctx, e: Env, o: {zoom?: number} = {}, fg?: () => void) => {
  sky(ctx, e, 'blue');
  mountains(ctx, 'blue', 160);
  rect(ctx, 'polarIceDeep', 0, 160, W, H - 160);
  // chevalement de mine (bois) sur la pente du fond
  for (const [x0, x1] of [[38, 44], [44, 38]] as const) {
    for (let i = 0; i <= 26; i++) px(ctx, 'wood3', Math.round(x0 + ((x1 - x0) * i) / 26), 118 + i);
  }
  rect(ctx, 'wood3', 37, 117, 9, 2);
  rect(ctx, 'wood3', 40, 110, 3, 7);
  zoomAt(ctx, o.zoom ?? 1, CEMETERY_C.x, CEMETERY_C.y, () => {
    for (let x = 0; x < W; x++) {
      const y = slopeY(x);
      rect(ctx, 'polarIce', x, y, 1, H - y);
      px(ctx, 'snow2', x, y);
    }
    // clôture basse en bas de la pente
    for (let x = 4; x < W; x += 6) rect(ctx, 'wood2', x, slopeY(x) + 22, 1, 4);
    for (let x = 0; x < W; x++) px(ctx, 'wood2', x, slopeY(x) + 23);
    // croix en rangs, du haut de la pente vers le bas
    for (let row = 0; row < 3; row++)
      for (let i = 0; i < 4; i++) {
        const x = 52 + i * 14 + row * 5;
        cross(ctx, x, slopeY(x) + 4 + row * 6);
      }
    fg?.();
  });
  snowGround(ctx, 'blue', 236);
};
