import {PalKey} from '../../../../engine/core/palette';
import {aRect, clamp, Ctx, ellipse, H, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, CAP_TOP, ridge, specks, vignette} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';

/* S1 : la rue principale d'Oïmiakon en hiver (maisons de rondins, fumées verticales, brouillard glacé, soleil rasant). */

export const GROUND = 158;

/** Ciel d'hiver de midi : soleil très bas, rose pâle à l'horizon. */
const sky = (ctx: Ctx) => {
  const bands: [PalKey, number, number][] = [['sky3', 0, 42], ['sky2', 42, 78], ['sky1', 78, 102], ['hazeWarm', 102, 118], ['dusk1', 118, 132]];
  bands.forEach(([k, y0, y1]) => rect(ctx, k, 0, y0, W, y1 - y0));
  // soleil rasant, à moitié noyé dans le brouillard
  aRect(ctx, 'sun', 0.35, 22, 108, 34, 20);
  ellipse(ctx, 'sun', 39, 122, 7, 7);
  ellipse(ctx, 'cream', 39, 122, 4, 4);
};

/** Collines de la vallée + mélèzes nus sur les pentes. */
const hills = (ctx: Ctx) => {
  ridge(ctx, 'frost3', 134, 26, 1.3, 0.035);
  for (let i = 0; i < 40; i++) {
    const x = Math.round(hash2(i, 3) * W);
    const y = 116 + Math.round(hash2(i, 4) * 16);
    rect(ctx, 'larch1', x, y, 1, 2);
  }
  ridge(ctx, 'frost2', 142, 12, 4.1, 0.06, 'frost1');
};

/** Mélèze d'hiver : tronc fin, branches courtes sans aiguilles. */
export const larch = (ctx: Ctx, x: number, base: number, h: number) => {
  line(ctx, 'larch2', x, base - h, x, base);
  for (let y = base - h + 2; y < base - 2; y += 3) {
    const w = Math.round(((y - (base - h)) / h) * 4) + 1;
    rect(ctx, 'larch1', x - w, y, w, 1);
    rect(ctx, 'larch1', x + 1, y + 1, w, 1);
  }
};

/** Fumée de cheminée qui monte tout droit (air immobile du grand froid). */
const smoke = (ctx: Ctx, x: number, top: number, t: number, seed: number) => {
  for (let i = 0; i < 7; i++) {
    const age = (t * 0.22 + i / 7 + hash2(seed, i) * 0.05) % 1;
    const y = Math.round(top - age * 46);
    const w = 2 + Math.round(age * 4);
    aRect(ctx, age < 0.5 ? 'frost1' : 'iceFog', 0.85 - age * 0.55, Math.round(x - w / 2 + Math.sin(i + seed) * 0.6), y, w, 3);
  }
};

/** Maison de rondins basse, toit chargé de neige, fenêtres chaudes ; cheminée qui fume. */
export const logHouse = (ctx: Ctx, cx: number, base: number, w: number, h: number, t: number, seed = 0) => {
  const x0 = Math.round(cx - w / 2);
  rect(ctx, 'wood2', x0, base - h, w, h);
  for (let y = base - h + 1; y < base; y += 2) rect(ctx, 'wood3', x0, y, w, 1);
  rect(ctx, 'wood1', x0, base - h, 1, h);
  rect(ctx, 'wood1', x0 + w - 1, base - h, 1, h);
  // fenêtres : cadre clair, lumière chaude
  for (const fx of [x0 + 4, x0 + w - 10]) {
    rect(ctx, 'wall', fx - 1, base - h + 3, 8, 7);
    rect(ctx, 'sun', fx, base - h + 4, 6, 5);
    rect(ctx, 'wallShade', fx + 3, base - h + 4, 1, 5);
  }
  // toit à deux pentes, épais de neige
  const rh = Math.round(w / 3);
  for (let i = 0; i < rh; i++) {
    const rw = Math.round(((w + 6) * (i + 1)) / rh);
    const x = Math.round(cx - rw / 2);
    rect(ctx, 'frost1', x, base - h - rh + i, rw, 1);
    rect(ctx, 'frost2', Math.round(cx) + 1, base - h - rh + i, Math.max(0, x + rw - Math.round(cx) - 1), 1);
  }
  rect(ctx, 'wood3', x0 - 3, base - h, w + 6, 1);
  rect(ctx, 'frost2', x0 - 3, base - h - 1, w + 6, 1);
  // cheminée + fumée
  const chx = Math.round(cx + w / 4);
  const chy = base - h - Math.round(rh * 0.6);
  rect(ctx, 'r1', chx, chy - 4, 3, 5);
  rect(ctx, 'frost1', chx, chy - 5, 3, 1);
  smoke(ctx, chx + 1, chy - 6, ambient(chy - 6, t), seed);
  // congère au pied du mur
  rect(ctx, 'frost1', x0 - 2, base - 2, w + 4, 2);
};

/** Poteaux électriques en bois et câble qui pend. */
const poles = (ctx: Ctx) => {
  const xs = [8, 62, 118, 172];
  xs.forEach((x) => {
    rect(ctx, 'wood3', x, 104, 2, GROUND - 104);
    rect(ctx, 'wood3', x - 3, 107, 8, 1);
  });
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i] + 1;
    const b = xs[i + 1] + 1;
    for (let x = a; x <= b; x++) {
      const k = (x - a) / (b - a);
      px(ctx, 'larch2', x, 107 + Math.round(Math.sin(k * Math.PI) * 5));
    }
  }
};

/** Sol enneigé : traces de pas et de pneus ; la bande du bas reste fixe (décor seul). */
const ground = (ctx: Ctx) => {
  rect(ctx, 'frost1', 0, GROUND - 6, W, H - GROUND + 6);
  rect(ctx, 'frost2', 0, GROUND - 6, W, 1);
  // la route tassée
  rect(ctx, 'frost2', 0, 200, W, 22);
  for (let x = 0; x < W; x += 2) {
    px(ctx, 'frost3', x, 205 + (x % 6 === 0 ? 1 : 0));
    px(ctx, 'frost3', x + 1, 215 + (x % 8 === 0 ? 1 : 0));
  }
  // grains de neige du premier plan (fixes)
  for (let i = 0; i < 90; i++) {
    const y = 226 + Math.round(hash2(i, 21) * (H - 230));
    px(ctx, i % 3 ? 'frost2' : 'snow', Math.round(hash2(i, 22) * W), y);
  }
  // palissade de bois enfoncée dans la neige, en bas (fixe)
  for (let x = 2; x < W; x += 7) {
    rect(ctx, 'wood3', x, 262, 3, 20);
    rect(ctx, 'frost1', x, 261, 3, 2);
  }
  rect(ctx, 'wood2', 0, 268, W, 2);
  rect(ctx, 'frost1', 0, 278, W, H - 278);
};

/** Poussière de diamant : cristaux de glace qui scintillent dans l'air immobile. */
const diamondDust = (ctx: Ctx, f: number) => {
  specks(ctx, f, 26, 'frost1', 60, CAP_TOP, 1.5, 2, 11);
  const tw = Math.floor(f / 4);
  for (let i = 0; i < 6; i++) {
    const x = Math.round(hash2(i, tw % 13) * W);
    const y = 80 + Math.round(hash2(i + 9, tw % 13) * 100);
    px(ctx, 'snow', x, y);
    px(ctx, 'snow', x - 1, y);
    px(ctx, 'snow', x + 1, y);
    px(ctx, 'snow', x, y - 1);
    px(ctx, 'snow', x, y + 1);
  }
};

export type StreetOpts = {houses?: boolean};

/** Décor complet de la rue, sans personnage. */
export const drawStreet = (ctx: Ctx, e: Env, o: StreetOpts = {}) => {
  sky(ctx);
  hills(ctx);
  aRect(ctx, 'iceFog', 0.55, 0, 126, W, 26);
  for (const [x, h] of [[30, 26], [44, 20], [136, 24], [150, 30], [104, 18]] as const) larch(ctx, x, GROUND - 8, h);
  poles(ctx);
  if (o.houses ?? true) {
    logHouse(ctx, 22, GROUND, 34, 20, e.sec, 1);
    logHouse(ctx, 92, GROUND - 4, 28, 16, e.sec, 2);
    logHouse(ctx, 160, GROUND, 36, 22, e.sec, 3);
  }
  ground(ctx);
  aRect(ctx, 'iceFog', 0.25, 0, 150, W, 12);
  diamondDust(ctx, e.f);
};

/**
 * Thermomètre de village (planche + tube) : (x, top) = coin haut gauche, hauteur `h`.
 * Graduations tous les 10 °C de +40 à −70 ; le zéro en rouge.
 */
export const T_MIN = -70;
export const T_MAX = 40;
export const drawThermometer = (ctx: Ctx, x: number, top: number, h: number, value: number) => {
  const w = 13;
  rect(ctx, 'wood3', x - 1, top - 1, w + 2, h + 2);
  rect(ctx, 'wall', x, top, w, h);
  rect(ctx, 'wallShade', x + w - 2, top, 2, h);
  rect(ctx, 'frost1', x - 1, top - 2, w + 2, 2); // neige sur la planche
  const tubeX = x + 5;
  const tTop = top + 3;
  const tBot = top + h - 9;
  const yOf = (v: number) => Math.round(tBot - ((clamp(v, T_MIN, T_MAX) - T_MIN) / (T_MAX - T_MIN)) * (tBot - tTop));
  for (let v = T_MIN; v <= T_MAX; v += 10) {
    const y = yOf(v);
    rect(ctx, v === 0 ? 'roofRed' : 'ink', x + 1, y, v % 50 === 0 ? 3 : 2, 1);
    rect(ctx, v === 0 ? 'roofRed' : 'ink', x + w - 4, y, v % 50 === 0 ? 2 : 1, 1);
  }
  rect(ctx, 'frost2', tubeX, tTop, 3, tBot - tTop + 1);
  const my = yOf(value);
  rect(ctx, 'roofRed', tubeX + 1, my, 1, tBot - my + 1);
  ellipse(ctx, 'roofRed', tubeX + 1, tBot + 3, 2, 2);
  px(ctx, 'redShade', tubeX + 2, tBot + 4);
  // pied planté dans la neige
  rect(ctx, 'wood3', x + 5, top + h + 1, 3, 200 - top - h);
};

export const finish = (ctx: Ctx) => vignette(ctx, 0.2);
