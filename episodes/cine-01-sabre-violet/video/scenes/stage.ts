import {PalKey} from '../../../../engine/core/palette';
import {aRect, Ctx, ellipse, H, hash2, line, rect, W} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {FLOOR} from './workshop';

/* S2 : le plateau de tournage, fond bleu (projecteurs sur pied, perche, rails de travelling, caméra) + fauteuil de réalisateur. */

const BACK_TOP = 56;

/** Projecteur sur pied : mât, tête orientable, cône chaud vers le centre (translucide, fixe). */
const standLight = (ctx: Ctx, x: number, dir: 1 | -1) => {
  line(ctx, 'metal2', x, FLOOR, x, 96);
  line(ctx, 'metal2', x - 6, FLOOR, x, FLOOR - 10);
  line(ctx, 'metal2', x + 6, FLOOR, x, FLOOR - 10);
  rect(ctx, 'metal2', x - 5, 86, 11, 9);
  rect(ctx, 'metal1', x - 4, 87, 9, 2);
  rect(ctx, 'spot1', dir > 0 ? x + 5 : x - 6, 88, 1, 6);
  for (let i = 0; i < 70; i++) {
    const hw = Math.round(3 + i * 0.45);
    aRect(ctx, 'spot2', 0.06, x + dir * (6 + i) - (dir > 0 ? 0 : 1), 91 - hw + Math.round(i * 0.9), 1, hw * 2);
  }
};

/** Fond bleu tendu (lés verticaux, gorge arrondie au sol). */
const blueScreen = (ctx: Ctx) => {
  rect(ctx, 'chromaBlue', 20, BACK_TOP, W - 40, FLOOR - BACK_TOP);
  for (let x = 44; x < W - 20; x += 24) rect(ctx, 'navy', x, BACK_TOP, 1, FLOOR - BACK_TOP - 10);
  rect(ctx, 'metal2', 18, BACK_TOP - 2, W - 36, 2); // barre de tension
  for (let i = 0; i < 6; i++) aRect(ctx, 'navy', 0.12 * (i + 1), 20, FLOOR - 6 + i, W - 40, 1); // gorge
};

/** Perche du preneur de son, depuis le coin haut droit. */
const boom = (ctx: Ctx) => {
  line(ctx, 'metal2', W, 64, 128, 74);
  line(ctx, 'metal1', W, 63, 128, 73);
  ellipse(ctx, 'stage3', 124, 76, 5, 3);
  rect(ctx, 'stage2', 121, 76, 7, 1);
};

/** Bas de l'image (fixe) : plancher, rails de travelling, caméra sur chariot. */
const floorAndCamera = (ctx: Ctx) => {
  rect(ctx, 'stage3', 0, FLOOR, W, H - FLOOR);
  for (let y = FLOOR + 4; y < H; y += 8) rect(ctx, 'stage2', 0, y, W, 1);
  for (let x = 4; x < W; x += 10) rect(ctx, 'wood3', x, 262, 4, 14); // traverses
  rect(ctx, 'metal1', 0, 264, W, 2);
  rect(ctx, 'metal1', 0, 272, W, 2);
  // chariot + caméra (coin bas gauche)
  rect(ctx, 'stage1', 10, 250, 36, 12);
  rect(ctx, 'metal2', 12, 252, 32, 2);
  rect(ctx, 'metal2', 26, 236, 4, 14);
  rect(ctx, 'stage1', 14, 222, 30, 15);
  rect(ctx, 'stage2', 16, 224, 26, 2);
  rect(ctx, 'metal2', 44, 226, 8, 7);
  rect(ctx, 'metal1', 51, 227, 2, 5);
  ellipse(ctx, 'stage1', 20, 216, 6, 6);
  ellipse(ctx, 'stage1', 36, 216, 6, 6);
  ellipse(ctx, 'metal2', 20, 216, 2, 2);
  ellipse(ctx, 'metal2', 36, 216, 2, 2);
};

export const drawStage = (ctx: Ctx, e: Env) => {
  void e;
  rect(ctx, 'stage1', 0, 0, W, H);
  for (let i = 0; i < 20; i++) rect(ctx, 'stage2', Math.round(hash2(i, 3) * W), 8 + Math.round(hash2(i, 4) * 40), 1, 1); // passerelles au plafond
  rect(ctx, 'stage2', 0, 44, W, 2);
  blueScreen(ctx);
  standLight(ctx, 10, 1);
  standLight(ctx, 170, -1);
  boom(ctx);
  floorAndCamera(ctx);
};

/** Fauteuil de réalisateur, en 2 passes : dossier, assise et pieds en X (derrière la personne assise), puis les accoudoirs (devant). */
export const CHAIR_SEAT = 18;
export const chairBack = (ctx: Ctx, cx: number, base: number) => {
  rect(ctx, 'ply2', cx - 17, base - 48, 2, 30);
  rect(ctx, 'ply2', cx + 15, base - 48, 2, 30);
  rect(ctx, 'velvetRed', cx - 16, base - 46, 32, 10);
  rect(ctx, 'velvetDark', cx - 16, base - 38, 32, 2);
  for (const d of [0, 1]) {
    line(ctx, 'ply2', cx - 15 + d, base - CHAIR_SEAT + 2, cx + 13 + d, base);
    line(ctx, 'ply2', cx + 13 + d, base - CHAIR_SEAT + 2, cx - 15 + d, base);
  }
  rect(ctx, 'velvetDark', cx - 16, base - CHAIR_SEAT, 32, 3);
  rect(ctx, 'velvetRed', cx - 16, base - CHAIR_SEAT, 32, 2);
};
export const chairFront = (ctx: Ctx, cx: number, base: number) => {
  for (const ax of [cx - 19, cx + 15]) {
    rect(ctx, 'ply2', ax + 1, base - 26, 2, 26);
    rect(ctx, 'ply1', ax, base - 27, 4, 2);
  }
};

/** Rangée de 4 pastilles de couleur (bleu, vert, rouge, violet), `crossed` = croix sur la violette (0..1 = pop). */
export const SWATCHES: PalKey[] = ['saberBlue', 'saberGreen', 'roofRed', 'saberViolet'];
export const swatchRow = (ctx: Ctx, y: number, crossed: number) => {
  const size = 16;
  const gap = 8;
  const x0 = Math.round((W - (4 * size + 3 * gap)) / 2);
  SWATCHES.forEach((k, i) => {
    const x = x0 + i * (size + gap);
    rect(ctx, 'ink', x - 1, y - 1, size + 2, size + 2);
    rect(ctx, k, x, y, size, size);
    rect(ctx, 'spot1', x + 2, y + 2, 3, 1);
  });
  if (crossed > 0) {
    const x = x0 + 3 * (size + gap) + size / 2;
    const r = Math.round(4 + crossed * 7);
    for (const d of [-1, 0, 1]) {
      line(ctx, 'ink', x - r + d, y + size / 2 - r, x + r + d, y + size / 2 + r);
      line(ctx, 'ink', x + r + d, y + size / 2 - r, x - r + d, y + size / 2 + r);
    }
    line(ctx, 'cream', x - r, y + size / 2 - r, x + r, y + size / 2 + r);
    line(ctx, 'cream', x + r, y + size / 2 - r, x - r, y + size / 2 + r);
  }
};
