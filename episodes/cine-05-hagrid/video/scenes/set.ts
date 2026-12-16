import {aRect, bayer, Ctx, ellipse, H, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';

/*
 * La cabane du demi-géant, de nuit, d'après les photos du décor des films (Studio Tour, plateau en Écosse) :
 * cabane ronde en grosses pierres grises irrégulières, haut toit conique d'ardoises terminé par une flèche,
 * cheminée de pierre accolée sur le côté, porte en planches. Évocation simplifiée, pas une copie du décor.
 */

/** Seuil de la porte (pieds du géant) : bas de la zone d'action. */
export const SILL_Y = 198;
/** Embrasure : bords intérieurs de la porte et dessous du linteau. */
export const DOOR = {x0: 60, x1: 120, top: 86};

const EAVE = 70; // bas du toit
const APEX = {x: 90, y: 8};
const CHIMNEY = {x0: 150, x1: 170, top: 24};

/** Moellons irréguliers (grosses pierres arrondies, joints de mortier épais et inégaux), comme le mur de la cabane des films. */
export const stones = (ctx: Ctx, x0: number, y0: number, x1: number, y1: number, seed: number) => {
  rect(ctx, 'r2', x0, y0, x1 - x0, y1 - y0);
  for (let row = 0, y = y0; y < y1; row++) {
    const h = 9 + Math.round(hash2(row, seed) * 7);
    for (let i = 0, x = x0 - Math.round(hash2(row, seed + 1) * 14); x < x1; i++) {
      const w = 10 + Math.round(hash2(i, row + seed * 7) * 14);
      const v = hash2(i, row, seed + 2);
      const c = v > 0.8 ? 'r5' : v > 0.5 ? 'r4' : v > 0.2 ? 'rockFar' : 'r1';
      // chaque pierre a sa propre hauteur et son décalage : les assises ne sont pas alignées
      const top = y + Math.round(hash2(i, row, seed + 4) * 2);
      const bot = Math.min(y + h - 2 - Math.round(hash2(row, i, seed + 5) * 2), y1);
      const l = Math.max(x + 1, x0), r = Math.min(x + w - 1, x1);
      for (let yy = top; yy < bot; yy++) {
        const edge = yy === top || yy === bot - 1 ? 2 : yy === top + 1 || yy === bot - 2 ? 1 : 0; // coins arrondis
        if (r - l - edge * 2 <= 0) continue;
        rect(ctx, c, l + edge, yy, r - l - edge * 2, 1);
      }
      if (r - l > 6 && bot - top > 4) {
        rect(ctx, 'r5', l + 2, top, Math.max(1, r - l - 5), 1); // arête éclairée
        rect(ctx, 'r1', l + 2, bot - 1, r - l - 4, 1); // dessous ombré
        if (hash2(i, row, seed + 3) > 0.5) px(ctx, 'r1', l + 2 + Math.round(hash2(i, row, 9) * (r - l - 5)), top + 2 + Math.round(hash2(row, i, 9) * (bot - top - 5)));
      }
      x += w;
    }
    y += h - 1;
  }
};

/** Toit conique d'ardoises : rangées qui s'élargissent vers le bas (pente `slope` px par ligne), côté droit dans l'ombre. */
export const slateCone = (ctx: Ctx, ax: number, ay: number, eave: number, slope: number) => {
  for (let y = ay; y < eave; y++) {
    const half = Math.round((y - ay) * slope + 2);
    const row = Math.floor((y - ay) / 4);
    for (let x = ax - half; x <= ax + half; x++) {
      if (x < 0 || x >= W) continue;
      const col = Math.floor((x - ax + (row % 2) * 3) / 6);
      const joint = (y - ay) % 4 === 3 || (x - ax + (row % 2) * 3 + 600) % 6 === 0;
      const v = hash2(col, row, 3);
      px(ctx, joint ? 'nightB' : v > 0.7 ? 'slate' : v > 0.3 ? 'nightC' : 'navy', x, y);
    }
    aRect(ctx, 'nightA', 0.35, ax + Math.round(half * 0.35), y, Math.max(0, half - Math.round(half * 0.35)) + 1, 1);
  }
};

/** Ciel, toit conique d'ardoises, cheminée de pierre, mur de pierres arrondi (bords plus sombres). */
export const drawCabinWall = (ctx: Ctx) => {
  rect(ctx, 'nightA', 0, 0, W, EAVE);
  for (let i = 0; i < 16; i++) px(ctx, 'sky3', Math.round(hash2(i, 9) * W), 2 + Math.round(hash2(i, 4) * 60));
  // cheminée (derrière le toit)
  stones(ctx, CHIMNEY.x0, CHIMNEY.top, CHIMNEY.x1, SILL_Y, 5);
  rect(ctx, 'r1', CHIMNEY.x0 - 2, CHIMNEY.top - 3, CHIMNEY.x1 - CHIMNEY.x0 + 4, 3); // couronnement
  rect(ctx, 'r4', CHIMNEY.x0 - 2, CHIMNEY.top - 3, CHIMNEY.x1 - CHIMNEY.x0 + 4, 1);
  // mur
  stones(ctx, 0, EAVE, CHIMNEY.x0, SILL_Y, 1);
  rect(ctx, 'r2', CHIMNEY.x0, EAVE, 1, SILL_Y - EAVE);
  // rondeur de la cabane : les bords tournent dans l'ombre
  for (let x = 0; x < CHIMNEY.x0; x++) {
    const d = Math.abs(x - 80) / 80;
    if (d > 0.55) aRect(ctx, 'nightA', (d - 0.55) * 1.1, x, EAVE, 1, SILL_Y - EAVE);
  }
  slateCone(ctx, APEX.x, APEX.y, EAVE + 4, 1.55);
  rect(ctx, 'nightA', 0, EAVE + 4, W, 2); // ombre du débord sur le mur
  // flèche au sommet
  rect(ctx, 'metal2', APEX.x, 0, 1, APEX.y + 2);
  px(ctx, 'metal1', APEX.x, 0);
  aRect(ctx, 'nightB', 0.5, 0, EAVE + 6, W, SILL_Y - EAVE - 6); // la nuit refroidit la pierre
};

/** Porte en planches, ouverte vers l'extérieur (vue presque de profil, à gauche de l'embrasure). */
export const drawDoorLeaf = (ctx: Ctx) => {
  const {x0, top} = DOOR;
  const xr = x0 - 8, xl = xr - 16;
  for (let x = xl; x < xr; x++) {
    const k = (x - xl) / (xr - xl);
    const y0 = top - 2 + Math.round((1 - k) * 6), y1 = SILL_Y - Math.round((1 - k) * 4);
    rect(ctx, Math.floor((x - xl) / 4) % 2 ? 'wood2' : 'wood1', x, y0, 1, y1 - y0);
    if ((x - xl) % 4 === 0) rect(ctx, 'wood3', x, y0, 1, y1 - y0);
    for (const yy of [y0 + 14, y1 - 18]) rect(ctx, 'metal2', x, yy, 1, 2); // pentures
  }
  aRect(ctx, 'nightB', 0.35, xl, top - 2, xr - xl, SILL_Y - top + 2);
};

/** Petite fenêtre éclairée (à droite), même lueur que l'âtre. */
export const drawWindow = (ctx: Ctx, x: number, y: number, flick: number) => {
  rect(ctx, 'wood3', x - 2, y - 2, 20, 20);
  rect(ctx, flick > 0.5 ? 'spot2' : 'dusk1', x, y, 16, 16);
  rect(ctx, 'wood3', x + 7, y, 2, 16);
  rect(ctx, 'wood3', x, y + 7, 16, 2);
  aRect(ctx, 'spot2', 0.12, x - 6, y - 6, 28, 28);
};

/** L'intérieur vu par la porte : lueur d'âtre (centre clair, bords plus sombres, tramés), qui vacille. */
export const drawHearthGlow = (ctx: Ctx, sec: number) => {
  const {x0, x1, top} = DOOR;
  const cx = (x0 + x1) / 2;
  const cy = 120;
  const r = 85 + Math.sin(sec * 7.3) * 3 + Math.sin(sec * 3.1) * 2;
  for (let y = top; y < SILL_Y; y++) {
    for (let x = x0; x < x1; x++) {
      const d = Math.hypot((x - cx) * 1.3, y - cy) / r;
      const v = 1 - d + (bayer(x, y) - 0.5) * 0.25;
      px(ctx, v > 0.55 ? 'spot1' : v > 0.35 ? 'spot2' : v > 0.15 ? 'dusk1' : v > 0 ? 'dusk2' : 'wood2', x, y);
    }
  }
};

/** Cadre de porte en rondins (montants, puis linteau dessiné après le géant pour lui couper le crâne). */
export const drawJambs = (ctx: Ctx) => {
  const {x0, x1, top} = DOOR;
  for (const x of [x0 - 7, x1]) {
    rect(ctx, 'wood2', x, top - 4, 7, SILL_Y - top + 4);
    rect(ctx, 'wood1', x + 1, top - 4, 1, SILL_Y - top + 4);
    rect(ctx, 'wood3', x + 6, top - 4, 1, SILL_Y - top + 4);
  }
  // reflet de l'âtre sur l'intérieur des montants
  rect(ctx, 'dusk2', x0 - 1, top, 1, SILL_Y - top);
  rect(ctx, 'dusk2', x1, top, 1, SILL_Y - top);
};
export const drawLintel = (ctx: Ctx) => {
  const {x0, x1, top} = DOOR;
  rect(ctx, 'wood2', x0 - 10, top - 9, x1 - x0 + 20, 9);
  rect(ctx, 'wood1', x0 - 10, top - 9, x1 - x0 + 20, 1);
  rect(ctx, 'wood3', x0 - 10, top - 1, x1 - x0 + 20, 1);
  for (const x of [x0 - 6, x1 + 4]) px(ctx, 'wood3', x, top - 5); // chevilles
};

/** Seuil de pierre, sol de terre, et la flaque de lumière qui sort de la porte avec l'ombre du géant (fixe : zone des sous-titres). */
export const drawGround = (ctx: Ctx) => {
  const {x0, x1} = DOOR;
  rect(ctx, 'r3', 0, SILL_Y, W, H - SILL_Y);
  rect(ctx, 'r1', x0 - 10, SILL_Y, x1 - x0 + 20, 5);
  rect(ctx, 'r4', x0 - 10, SILL_Y, x1 - x0 + 20, 1);
  for (let y = SILL_Y + 5; y < H; y++) {
    const k = (y - SILL_Y - 5) / (H - SILL_Y);
    const half = 30 + k * 60;
    aRect(ctx, 'spot2', 0.22 * (1 - k), 90 - half, y, half * 2, 1);
    aRect(ctx, 'stage1', 0.7 * (1 - k * 0.6), 90 - (18 + k * 30), y, (18 + k * 30) * 2, 1); // ombre du géant
  }
  for (let i = 0; i < 40; i++) px(ctx, 'r2', Math.round(hash2(i, 7) * W), SILL_Y + 6 + Math.round(hash2(i, 8) * (H - SILL_Y - 8)));
};

/* ---------------- La cabane en plan large (beat 03) ---------------- */

/** Sol du plan large (pied du mur). */
export const HUT_GROUND = 192;

/**
 * Toute la cabane, de nuit, porte fermée : mur rond de moellons, toit conique et flèche, cheminée qui fume (`sec`),
 * fenêtre allumée qui vacille ; sol d'herbe sombre jusqu'en bas (fixe sous les sous-titres).
 */
export const drawHutWide = (ctx: Ctx, sec: number) => {
  const g = HUT_GROUND;
  rect(ctx, 'nightA', 0, 0, W, g);
  for (let i = 0; i < 30; i++) px(ctx, 'sky3', Math.round(hash2(i, 19) * W), 4 + Math.round(hash2(i, 14) * 120));
  // collines au loin
  for (let x = 0; x < W; x++) rect(ctx, 'nightB', x, g - 30 + Math.round(Math.sin(x * 0.05) * 6 + Math.sin(x * 0.13) * 3), 1, 40);
  // cheminée et sa fumée
  const ch = {x0: 120, x1: 132, top: 86};
  stones(ctx, ch.x0, ch.top, ch.x1, g, 5);
  rect(ctx, 'r1', ch.x0 - 1, ch.top - 2, ch.x1 - ch.x0 + 2, 2);
  for (let i = 0; i < 6; i++) {
    const u = (sec * 0.35 + i / 6) % 1;
    const r = 2 + Math.round(u * 5);
    aRect(ctx, 'r4', 0.45 * (1 - u), Math.round(126 + Math.sin(u * 5 + i) * 3 + u * 10) - r, Math.round(ch.top - 4 - u * 34) - r, r * 2, r * 2);
  }
  // mur rond
  const wx0 = 46, wx1 = 134, wTop = 132;
  stones(ctx, wx0, wTop, wx1, g, 1);
  for (let x = wx0; x < wx1; x++) {
    const d = Math.abs(x - 90) / 44;
    if (d > 0.5) aRect(ctx, 'nightA', (d - 0.5) * 1.2, x, wTop, 1, g - wTop);
  }
  slateCone(ctx, 90, 66, wTop + 3, 0.95);
  rect(ctx, 'metal2', 90, 56, 1, 12); // flèche
  rect(ctx, 'nightA', wx0, wTop + 3, wx1 - wx0, 2);
  aRect(ctx, 'nightB', 0.5, wx0, wTop + 5, wx1 - wx0, g - wTop - 5);
  // porte fermée en planches
  rect(ctx, 'wood3', 80, 158, 21, g - 158);
  for (let x = 81; x < 100; x += 4) rect(ctx, 'wood2', x, 159, 3, g - 159);
  for (const y of [164, 182]) rect(ctx, 'metal2', 81, y, 19, 1);
  px(ctx, 'metal1', 97, 174);
  // fenêtre allumée
  const on = Math.sin(sec * 5) > -0.6;
  rect(ctx, 'wood3', 56, 150, 12, 12);
  rect(ctx, on ? 'spot2' : 'dusk1', 57, 151, 10, 10);
  rect(ctx, 'wood3', 61, 151, 2, 10);
  rect(ctx, 'wood3', 57, 155, 10, 2);
  aRect(ctx, 'spot2', 0.12, 52, 146, 20, 20);
  // sol
  rect(ctx, 'g4', 0, g, W, H - g);
  for (let i = 0; i < 60; i++) px(ctx, 'g3', Math.round(hash2(i, 27) * W), g + 1 + Math.round(hash2(i, 28) * (H - g - 2)));
  aRect(ctx, 'spot2', 0.1, 48, g, 24, 6); // lumière de la fenêtre sur l'herbe
};

/* ---------------- L'intérieur (beat 04) ---------------- */

/** Mur de moellons, étagère de cruches et plancher, à l'échelle `k` (1 = décor normal, 2 = décor géant), découpé dans [x0, x1]. */
export const drawInterior = (ctx: Ctx, x0: number, x1: number, y0: number, floor: number, k: number) => {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, x1 - x0, H - y0);
  ctx.clip();
  // les pierres grossissent avec le décor
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(k, k);
  stones(ctx, 0, 0, Math.ceil((x1 - x0) / k), Math.ceil((floor - y0) / k), 11);
  ctx.restore();
  aRect(ctx, 'spot2', 0.18, x0, y0, x1 - x0, floor - y0); // lueur chaude de l'âtre
  // étagère et cruches
  const sy = y0 + 22 * k;
  rect(ctx, 'wood2', x0, sy, x1 - x0, 2 * k);
  rect(ctx, 'wood3', x0, sy + 2 * k, x1 - x0, k);
  for (let i = 0, x = x0 + 4 * k; x < x1; i++, x += 13 * k) {
    const c = ['snow2', 'r5', 'wood1'][i % 3];
    ellipse(ctx, c, x + 3 * k, sy - 4 * k, 3 * k, 4 * k);
    rect(ctx, c, x + 2 * k, sy - 9 * k, 2 * k, 2 * k);
    rect(ctx, 'r1', x + 1 * k, sy - 1 * k, 4 * k, 1 * k);
  }
  // plancher
  rect(ctx, 'wood3', x0, floor, x1 - x0, H - floor);
  for (let y = floor + 3 * k; y < H; y += 5 * k) rect(ctx, 'r3', x0, y, x1 - x0, 1);
  ctx.restore();
};
