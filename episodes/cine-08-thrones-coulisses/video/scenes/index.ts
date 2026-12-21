/** Scènes propres à cet épisode (les coulisses de Game of Thrones). Les temps sont en secondes absolues. */
import {PalKey} from '../../../../engine/core/palette';
import {rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, specks, vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import '../../../../engine/themes/cinema';
import {headProfile, pike, turbanHead} from './heads';

export {atelierScene, capeScene} from './westeros';
export {reelScene, shelfScene} from './coulisses';
export {auditionScene, screeningScene, templeScene, toiletScene} from './serie';

export const WALL_Y = 184;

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
