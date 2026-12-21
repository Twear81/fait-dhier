/** Scènes propres à cet épisode (le code de Matrix). Les temps sont en secondes absolues. */
import {aRect, ellipse, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import '../../../../engine/themes/cinema';
import {kana} from './kana';
import './palette';
import {BOOK, codeRain, cookbook, maki} from './props';

/* ---------------- S1 : le livre de recettes (beat 01, image 0) ---------------- */

const BOOK_TOP = 118;
const TABLE_Y = 172;

/** Les caractères qui quittent la page, du plus proche au plus lointain : [x, y, zoom, numéro de katakana]. */
const RISING: [number, number, number, number][] = [
  [100, 111, 1, 2],
  [117, 108, 1, 13],
  [146, 110, 1, 25],
  [128, 97, 2, 5],
  [103, 85, 2, 21],
  [146, 78, 3, 10],
  [120, 66, 2, 17],
];

/**
 * Beat 01 (accroche, image 0) : un livre de cuisine japonais ouvert sur la table, des maki sur la page de gauche ;
 * les caractères de la recette quittent la page de droite et rejoignent la pluie verte du fond. Aucun personnage.
 */
export const hookScene = (): Scene => ({
  id: 'mx:hook',
  draw: (ctx, e) => {
    codeRain(ctx, ambient(100, e.sec) + 3, TABLE_Y, 82);
    // la table : décor fixe (sous les sous-titres)
    rect(ctx, 'wood2', 0, TABLE_Y, W, 320 - TABLE_Y);
    rect(ctx, 'wood1', 0, TABLE_Y, W, 2);
    for (let y = TABLE_Y + 8; y < 320; y += 9) aRect(ctx, 'wood3', 0.5, 0, y, W, 1);
    // le fond s'assombrit au-dessus de la page : les caractères envolés se détachent de la pluie
    for (let i = 0; i < 3; i++) {
      ctx.globalAlpha = 0.4;
      ellipse(ctx, 'mxNight', 128, 92, 46 - i * 8, 38 - i * 7);
    }
    ctx.globalAlpha = 1;
    cookbook(ctx, BOOK_TOP);
    maki(ctx, BOOK.x + 23, BOOK_TOP + 17, 15);
    maki(ctx, BOOK.x + 55, BOOK_TOP + 14, 14);
    maki(ctx, BOOK.x + 39, BOOK_TOP + 33, 18);
    // les caractères qui s'envolent : une traînée qui remonte à la page, la tête claire
    const ta = ambient(100, e.sec);
    RISING.forEach(([x, y, z, n], i) => {
      const yy = y - Math.round((Math.sin(ta * 1.5 + i) + 1) * 1.5);
      const w = 5 * z;
      for (let k = 1; k <= 3; k++) aRect(ctx, 'mxGreen', 0.4 / k, x + Math.floor(w / 2) - 1, yy + w + 1 + (k - 1) * 4, z, 3);
      kana(ctx, n, x, yy, z === 1 ? 'mxGreen' : 'mxGlow', z, true);
    });
    vignette(ctx, 0.25);
  },
});

export {chefScene, closingScene, hallEndScene} from './finale';
export {mirrorScene, turnScene} from './code';
export {choiceScene, drawingScene, pileScene, studioScene} from './studio';
