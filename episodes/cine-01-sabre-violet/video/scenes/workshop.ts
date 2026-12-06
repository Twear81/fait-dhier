import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, H, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, vignette} from '../../../../engine/core/scenes/shapes';
import type {Env} from '../../../../engine/core/types';

/* S1 : l'atelier d'accessoires (plateau sombre, établi, râteliers de sabres, lampe suspendue). */

export const FLOOR = 198;
const BENCH_TOP = 150;

/**
 * Lame de sabre verticale, vers le haut, depuis (x, y) : cœur blanc chaud + halo coloré d'1 px.
 * `ghost` : lame « imaginée » (trame clignotante), pour une couleur qui n'existe pas encore.
 */
export const drawBlade = (ctx: Ctx, x: number, y: number, len: number, halo: PalKey, f: number, ghost = false) => {
  if (ghost) {
    // pointillés de 3 px qui défilent vers le haut : la lame « imaginée »
    const off = Math.floor(f / 4) % 6;
    aRect(ctx, halo, 0.18, x - 2, y - len - 1, 7, len + 1);
    for (let i = 0; i < len; i++) if ((i + off) % 6 < 3) rect(ctx, halo, x - 1, y - i, 5, 1);
    return;
  }
  aRect(ctx, halo, 0.35, x - 2, y - len - 1, 6, len + 1);
  rect(ctx, halo, x - 1, y - len, 4, len);
  rect(ctx, 'spot1', x, y - len + 1, 2, len - 1);
};

/** Poignée de sabre verticale 3x11 (pommeau en haut = émetteur) : (x, y) = coin haut gauche. */
export const drawHilt = (ctx: Ctx, x: number, y: number, button: PalKey = 'roofRed') => {
  rect(ctx, 'metal2', x - 1, y, 5, 2); // émetteur
  rect(ctx, 'metal1', x, y + 2, 3, 9);
  rect(ctx, 'metal2', x + 2, y + 2, 1, 9);
  for (let i = 0; i < 3; i++) rect(ctx, 'stage1', x, y + 6 + i * 2, 3, 1); // grip
  px(ctx, button, x + 1, y + 3);
  rect(ctx, 'metal2', x, y + 11, 3, 1);
};

/**
 * Sabre laser « héros » (gros plan) : poignée chromée 5x18 dont l'émetteur est en (cx, y), lame de `len` px vers le haut
 * avec cœur blanc, couleur, halo en 2 couches qui palpite à peine, et pointe arrondie.
 */
export const drawLightsaber = (ctx: Ctx, cx: number, y: number, len: number, halo: PalKey, f: number) => {
  if (len > 0) {
    const top = y - len;
    const pulse = 0.04 * Math.sin(f * 0.9);
    aRect(ctx, halo, 0.14 + pulse, cx - 6, top - 3, 12, len + 3);
    aRect(ctx, halo, 0.28 + pulse, cx - 4, top - 1, 8, len + 1);
    rect(ctx, halo, cx - 2, top + 1, 4, len - 1);
    rect(ctx, halo, cx - 1, top, 2, 1);
    rect(ctx, 'spot1', cx - 1, top + 2, 2, len - 2);
  }
  // poignée
  rect(ctx, 'ink', cx - 4, y - 1, 8, 20);
  rect(ctx, 'metal2', cx - 3, y, 6, 3); // émetteur
  rect(ctx, 'metal1', cx - 3, y, 6, 1);
  rect(ctx, 'metal1', cx - 2, y + 3, 4, 13);
  rect(ctx, 'bw1', cx - 2, y + 3, 1, 13);
  rect(ctx, 'metal2', cx + 1, y + 3, 1, 13);
  for (let i = 0; i < 4; i++) rect(ctx, 'stage1', cx - 2, y + 9 + i * 2, 4, 1); // grip
  rect(ctx, 'roofRed', cx - 1, y + 5, 2, 2); // bouton
  rect(ctx, 'metal2', cx - 3, y + 16, 6, 2); // pommeau
};

/** Râtelier mural : `n` poignées allumées (bleu / vert en alternance), lames qui vibrent à peine. */
const rack = (ctx: Ctx, x0: number, y: number, n: number, f: number, seed: number, lit: (i: number) => number = () => 1) => {
  rect(ctx, 'ply2', x0 - 3, y + 8, n * 9 + 2, 3);
  rect(ctx, 'stage1', x0 - 3, y + 11, n * 9 + 2, 1);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 9;
    const len = 20 + Math.round(hash2(i, seed) * 6);
    const hum = Math.round(Math.sin(ambient(y, f / 30) * 9 + i * 2) * 0.6);
    const l = Math.round((len + hum) * lit(i));
    if (l > 1) drawBlade(ctx, x, y, l, i % 2 ? 'saberGreen' : 'saberBlue', f);
    drawHilt(ctx, x, y);
  }
};

const pegboard = (ctx: Ctx, x0: number, y0: number, w: number, h: number) => {
  rect(ctx, 'ply2', x0, y0, w, h);
  rect(ctx, 'stage1', x0, y0 + h, w, 1);
  for (let y = y0 + 3; y < y0 + h - 1; y += 4) for (let x = x0 + 3; x < x0 + w - 1; x += 4) px(ctx, 'wood3', x, y);
  // outils suspendus : clé, marteau, scie, pinces
  line(ctx, 'metal1', x0 + 8, y0 + 4, x0 + 8, y0 + 16);
  rect(ctx, 'metal1', x0 + 6, y0 + 3, 5, 2);
  rect(ctx, 'wood1', x0 + 18, y0 + 6, 2, 12);
  rect(ctx, 'metal2', x0 + 15, y0 + 4, 8, 3);
  rect(ctx, 'metal1', x0 + w - 24, y0 + 4, 12, 6);
  rect(ctx, 'wood2', x0 + w - 12, y0 + 4, 4, 6);
  line(ctx, 'metal2', x0 + w - 6, y0 + 4, x0 + w - 4, y0 + 15);
  line(ctx, 'metal2', x0 + w - 3, y0 + 4, x0 + w - 5, y0 + 15);
};

/** Établi du fond : plateau, façade, tiroirs ; quelques objets posés (étau, pots, poignée en cours). */
const bench = (ctx: Ctx, x0: number, x1: number) => {
  rect(ctx, 'ply1', x0, BENCH_TOP, x1 - x0, 3);
  rect(ctx, 'ply2', x0, BENCH_TOP + 3, x1 - x0, 24);
  rect(ctx, 'wood3', x0, BENCH_TOP + 3, x1 - x0, 1);
  for (let x = x0 + 6; x < x1 - 14; x += 24) {
    rect(ctx, 'wood2', x, BENCH_TOP + 8, 18, 8);
    rect(ctx, 'metal1', x + 7, BENCH_TOP + 11, 4, 1);
  }
  rect(ctx, 'metal2', x0 + 8, BENCH_TOP - 6, 9, 6); // étau
  rect(ctx, 'metal1', x0 + 9, BENCH_TOP - 8, 3, 2);
  rect(ctx, 'velvetRed', x1 - 22, BENCH_TOP - 5, 5, 5); // pots de peinture
  rect(ctx, 'chromaBlue', x1 - 15, BENCH_TOP - 4, 5, 4);
  rect(ctx, 'metal1', x1 - 36, BENCH_TOP - 2, 9, 2); // une poignée couchée
};

/** Lampe d'atelier suspendue + son cône de lumière chaude (tramé, translucide). */
const lamp = (ctx: Ctx, cx: number, top: number, bottom: number) => {
  line(ctx, 'stage1', cx, 0, cx, top - 4);
  rect(ctx, 'metal2', cx - 3, top - 4, 7, 2);
  rect(ctx, 'metal2', cx - 6, top - 2, 13, 2);
  rect(ctx, 'spot1', cx - 4, top, 9, 1);
  // cône en 3 bandes translucides (plus clair au centre), sans trame : on garde le décor lisible
  for (let y = top + 1; y < bottom; y++) {
    const k = (y - top) / (bottom - top);
    const hw = Math.round(5 + k * 30);
    aRect(ctx, 'spot2', 0.1, cx - hw, y, hw * 2 + 1, 1);
    aRect(ctx, 'spot1', 0.08, cx - Math.round(hw * 0.5), y, Math.round(hw * 0.5) * 2 + 1, 1);
  }
  ctx.globalAlpha = 0.12;
  ellipse(ctx, 'spot1', cx, bottom, 40, 6);
  ctx.globalAlpha = 1;
};

/** Plancher (fixe : tout ce qui est sous les sous-titres reste immobile). */
const floor = (ctx: Ctx) => {
  rect(ctx, 'stage3', 0, FLOOR - 8, W, H - FLOOR + 8);
  for (let y = FLOOR - 6; y < H; y += 7) rect(ctx, 'stage2', 0, y, W, 1);
  for (let i = 0; i < 26; i++) {
    const y = FLOOR - 6 + Math.floor(hash2(i, 5) * 18) * 7;
    rect(ctx, 'stage2', Math.round(hash2(i, 6) * W), y, 1, 7);
  }
  // caisses de matériel dans les coins du bas (décor seul)
  for (const [x, w, h] of [[-4, 40, 30], [150, 36, 24]] as const) {
    rect(ctx, 'ply2', x, H - h - 20, w, h);
    rect(ctx, 'ply1', x, H - h - 20, w, 2);
    rect(ctx, 'wood3', x + 2, H - h - 14, w - 4, 1);
    rect(ctx, 'stage1', x + w / 2 - 4, H - h - 10, 8, 3);
  }
};

export type WorkshopOpts = {
  /** abscisse de la lampe (et du cône de lumière) */
  lampX?: number;
  /** les 8 lames des râteliers s'allument une à une entre start et end (secondes absolues) ; sinon toutes allumées */
  ignite?: {start: number; end: number};
};

/** Durée d'allumage d'une lame (s). */
export const IGNITE = 0.15;

/** Décor complet de l'atelier, sans personnage. */
export const drawWorkshop = (ctx: Ctx, e: Env, o: WorkshopOpts = {}) => {
  rect(ctx, 'stage1', 0, 0, W, H);
  rect(ctx, 'stage2', 0, 40, W, FLOOR - 48);
  for (let x = 0; x < W; x += 30) rect(ctx, 'stage1', x, 40, 1, FLOOR - 48); // joints du mur
  pegboard(ctx, 62, 86, 56, 26);
  const ig = o.ignite;
  const lit = (k: number) => (ig ? Math.min(1, Math.max(0, (e.sec - (ig.start + ((ig.end - ig.start - IGNITE) * k) / 7)) / IGNITE)) : 1);
  rack(ctx, 12, 120, 4, e.f, 3, (i) => lit(i * 2));
  rack(ctx, 136, 120, 4, e.f, 9, (i) => lit(i * 2 + 1));
  bench(ctx, 4, W - 4);
  floor(ctx);
  lamp(ctx, o.lampX ?? 90, 80, FLOOR + 2);
};

export const finish = (ctx: Ctx) => vignette(ctx, 0.25);
