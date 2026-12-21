/** Scènes propres à cet épisode (les coulisses de Game of Thrones). Les temps sont en secondes absolues. */
import {PalKey} from '../../../../engine/core/palette';
import {Ctx, ellipse, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, specks, vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import '../../../../engine/themes/cinema';

const WALL_Y = 184;

/**
 * Profil gauche d'une tête, ligne par ligne (tous les 2 px) : distance entre l'axe et le bord du visage.
 * Front, arcade, nez, lèvres, menton, puis la mâchoire qui rentre vers le cou.
 */
const FACE = [9, 14, 17, 19, 20, 21, 21, 22, 22, 20, 19, 21, 23, 25, 27, 29, 27, 22, 21, 23, 20, 22, 19, 20, 22, 21, 17, 12, 8, 6];
/** Bord arrière de la perruque (longue et en bataille), sur la même échelle mais plus bas que le visage. */
const HAIR = [10, 17, 21, 24, 26, 27, 29, 29, 30, 31, 31, 32, 31, 33, 33, 34, 33, 35, 34, 35, 36, 35, 37, 36, 37, 36, 38, 36, 37, 35, 36, 33, 34, 31, 32, 28, 29, 24, 22, 17];

/** La tête d'accessoire de profil, comme dans le plan de la série : perruque brune, yeux clos, aucun sang. `z` = taille des lignes. */
const headProfile = (ctx: Ctx, cx: number, top: number, z: number) => {
  const u = (n: number) => Math.round((n * z) / 2);
  const row = (k: PalKey, x0: number, x1: number, i: number) => rect(ctx, k, cx + u(x0), top + i * z, u(x1) - u(x0), z);
  // cou
  for (let i = 26; i < 34; i++) row('ink', -8, 12, i);
  for (let i = 26; i < 33; i++) {
    row('skin2', -7, 11, i);
    row('skin3', 3, 11, i);
  }
  // visage
  FACE.forEach((w, i) => row('ink', -w - 1, 6, i));
  FACE.forEach((w, i) => {
    row('skin2', -w, 6, i);
    row('skin1', -w, -w + 3, i);
  });
  // perruque : du front à la nuque, mèches qui retombent bas derrière
  HAIR.forEach((w, i) => {
    const front = i < 4 ? -FACE[i] - 1 : i < 8 ? -9 + (i - 4) : i < 24 ? -3 + (i % 3) : 4 + (i - 24) + (i % 2) * 3;
    if (front >= w) return;
    row('ink', front - 1, w + 1, i);
    row('wood3', front, w, i);
    if (i < 32) row('wood2', front, Math.min(w - 8, front + 18), i);
  });
  // mèches claires et pointes effilochées
  for (const [x, y, l] of [[2, 3, 10], [10, 6, 14], [4, 10, 12], [18, 12, 12], [8, 17, 14], [20, 21, 10], [14, 27, 8], [27, 24, 9]])
    for (let k = 0; k < l; k++) row('wood1', x + Math.round(k / 2), x + Math.round(k / 2) + 2, y + k);
  for (const [x, i] of [[14, 40], [22, 39], [29, 36], [34, 31], [8, 32]]) for (let k = 0; k < 3; k++) row('wood3', x + k, x + k + 2, i + k);
  // sourcil, œil clos, narine, bouche, oreille cachée
  row('wood3', -20, -9, 8);
  row('skin3', -18, -10, 10);
  row('ink', -18, -11, 11);
  row('skin3', -23, -19, 16);
  row('ink', -20, -12, 20);
  row('skin3', -18, -12, 21);
  for (let i = 13; i < 24; i++) row('skin3', -6, -3, i);
};

/** La voisine de droite : un vieil homme de profil, turban de toile noué, pans qui tombent sur la nuque. */
const turbanHead = (ctx: Ctx, cx: number, top: number) => {
  const span = (k: PalKey, y: number, x0: number, x1: number) => rect(ctx, k, cx + x0, top + y, x1 - x0, 1);
  // cou et visage
  const face = [11, 11, 12, 12, 13, 14, 13, 12, 13, 14, 15, 16, 14, 12, 13, 12, 12, 13, 13, 11, 8, 5];
  for (let y = 30; y < 36; y++) {
    span('ink', y, -5, 7);
    span('skin3', y, -4, 6);
  }
  face.forEach((w, i) => span('ink', 10 + i, -w - 1, 4));
  face.forEach((w, i) => {
    span('skin2', 10 + i, -w, 4);
    span('skin1', 10 + i, -w, -w + 2);
  });
  // sourcil, œil clos, rides, bouche
  span('r2', 13, -12, -5);
  span('ink', 15, -11, -6);
  span('skin3', 17, -10, -6);
  span('skin3', 21, -10, -7);
  span('ink', 25, -12, -7);
  for (let y = 19; y < 26; y++) span('skin3', y, -4, -2);
  // tempe : cheveux gris
  for (let y = 12; y < 26; y++) span('r4', y, -1 + (y % 2), 6);
  // pans de toile : longs, déchirés, plus sombres vers le bas
  for (let y = 10; y < 58; y++) {
    const x0 = y < 30 ? 3 + Math.floor((y - 10) / 6) : 5 + Math.floor((y - 30) / 4);
    const x1 = y < 40 ? 12 + Math.floor((y - 10) / 4) : 19 - Math.floor((y - 40) / 6);
    const k: PalKey = y < 36 ? 'r5' : y < 46 ? 'wood2' : 'brickShade';
    span('ink', y, x0 - 1, x1 + 1);
    span(k, y, x0, x1);
    span(y < 36 ? 'r4' : 'wood3', y, x0 + 4, x0 + 6);
  }
  for (const [x, l] of [[9, 7], [14, 4], [17, 6]]) for (let y = 58; y < 58 + l; y++) span('brickShade', y, x, x + 2);
  // turban : calotte serrée sur le front, avec ses plis
  const cap = [[-5, 6], [-9, 9], [-11, 11], [-12, 12], [-13, 13], [-13, 13], [-14, 13], [-14, 14], [-14, 14], [-14, 14], [-14, 14]];
  cap.forEach(([x0, x1], y) => {
    span('ink', y + 1, x0 - 1, x1 + 1);
    span('wallShade', y + 1, x0, x1);
  });
  span('ink', 0, -5, 6);
  for (let x = -13; x < 12; x++) {
    const y = 9 - Math.floor((x + 13) / 6);
    span('wall', y, x, x + 1);
    span('r5', y + 3, x, x + 1);
  }
};

/** Une pique rouillée, fine, qui monte sous le cou. */
const pike = (ctx: Ctx, x0: number, y0: number, x1: number, y1: number, w: number) => {
  for (let y = y0; y < y1; y++) {
    const x = x0 + ((x1 - x0) * (y - y0)) / (y1 - y0);
    rect(ctx, 'ink', x - 1, y, w + 2, 1);
    rect(ctx, 'wood2', x, y, w, 1);
    rect(ctx, 'brickShade', x, y, 2, 1);
  }
};

/**
 * Beat 01 (accroche, image 0) : la tête sur sa pique, de profil et en très grand, sur le ciel pâle, au milieu d'autres piques.
 */
export const hookScene = (): Scene => ({
  id: 'gt:hook',
  draw: (ctx, e) => {
    const sky: PalKey[] = ['sky4', 'sky3', 'sky2', 'sky1', 'snow2'];
    sky.forEach((k, i) => rect(ctx, k, 0, i * 38, W, 39));
    // les piques voisines, plus pâles ; celle de droite porte le turban de toile aux pans pendants, comme dans le plan
    ctx.globalAlpha = 0.9;
    pike(ctx, 148, 118, 160, WALL_Y, 3);
    turbanHead(ctx, 148, 84);
    ctx.globalAlpha = 0.8;
    pike(ctx, 23, 146, 19, WALL_Y, 3);
    headProfile(ctx, 23, 114, 1);
    ctx.globalAlpha = 1;
    pike(ctx, 88, 148, 92, WALL_Y, 5);
    headProfile(ctx, 88, 84, 2);
    // le rempart : décor fixe (sous les sous-titres)
    rect(ctx, 'r1', 0, WALL_Y, W, 320 - WALL_Y);
    for (let x = -6; x < W; x += 44) {
      rect(ctx, 'r1', x, WALL_Y - 12, 24, 12);
      rect(ctx, 'r4', x, WALL_Y - 12, 24, 2);
    }
    rect(ctx, 'r4', 0, WALL_Y, W, 2);
    for (let row = 0, y = WALL_Y + 12; y < 320; y += 12, row++) {
      rect(ctx, 'r2', 0, y, W, 1);
      for (let x = (row % 2) * 16; x < W; x += 32) rect(ctx, 'r2', x, y - 11, 1, 11);
    }
    specks(ctx, ambient(100, e.sec) * 30 + 90, 25, 'snow', 40, 200, -3, 9, 3);
    vignette(ctx, 0.18);
  },
});
