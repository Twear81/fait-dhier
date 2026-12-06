import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, H, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, vignette} from '../../../../engine/core/scenes/shapes';
import {drawPerson} from '../../../../engine/core/sprites/uto';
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

/** Râtelier mural : `n` poignées allumées (bleu / vert en alternance), lames qui vibrent à peine. */
const rack = (ctx: Ctx, x0: number, y: number, n: number, f: number, seed: number) => {
  rect(ctx, 'ply2', x0 - 3, y + 8, n * 9 + 2, 3);
  rect(ctx, 'stage1', x0 - 3, y + 11, n * 9 + 2, 1);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 9;
    const len = 20 + Math.round(hash2(i, seed) * 6);
    const hum = Math.round(Math.sin(ambient(y, f / 30) * 9 + i * 2) * 0.6);
    drawBlade(ctx, x, y, len + hum, i % 2 ? 'saberGreen' : 'saberBlue', f);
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
};

/** Décor complet de l'atelier, sans personnage. */
export const drawWorkshop = (ctx: Ctx, e: Env, o: WorkshopOpts = {}) => {
  rect(ctx, 'stage1', 0, 0, W, H);
  rect(ctx, 'stage2', 0, 40, W, FLOOR - 48);
  for (let x = 0; x < W; x += 30) rect(ctx, 'stage1', x, 40, 1, FLOOR - 48); // joints du mur
  pegboard(ctx, 62, 86, 56, 26);
  rack(ctx, 12, 120, 4, e.f, 3);
  rack(ctx, 136, 120, 4, e.f, 9);
  bench(ctx, 4, W - 4);
  floor(ctx);
  lamp(ctx, o.lampX ?? 90, 80, FLOOR + 2);
};

/** Personnage au double de la taille (plans « héros ») : (x, y) = pieds. */
export const drawBig = (ctx: Ctx, x: number, y: number, p: Parameters<typeof drawPerson>[3]) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(2, 2);
  ellipse(ctx, 'stage1', 0, 0, 7, 1);
  drawPerson(ctx, 0, 0, p);
  ctx.restore();
};

export const finish = (ctx: Ctx) => vignette(ctx, 0.25);
