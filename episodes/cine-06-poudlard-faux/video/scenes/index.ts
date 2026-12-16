/** Scènes propres à cet épisode (tout est faux à Poudlard). Les temps sont en secondes absolues. */
import {aRect, Ctx, ellipse, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, CAP_TOP, specks, vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import {bookShelf, DIR_H, floatingCandle, openDirectory, roundGlasses, snowOwl, wand} from './props';
import './palette';
import './skin';

/** Haut du bureau (sous les sous-titres : décor fixe). */
const DESK_Y = 184;

/** Dessine `fn` au double de la grille, origine (x, y) ; coordonnées entières. */
const x2 = (ctx: Ctx, x: number, y: number, fn: () => void) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(2, 2);
  fn();
  ctx.restore();
};
/** Haut des pages : la couverture finit vers y = 198, au-dessus des sous-titres. */
const BOOK_TOP = 118;

/**
 * Beat 01 (accroche, image 0) : un vieux livre relié en cuir, ouvert sur le bureau, dont les pages sont des colonnes de noms
 * et de numéros (le combiné en en-tête) ; derrière, une bibliothèque de livres anciens dans la pénombre, un halo chaud sur le livre.
 * La saga se reconnaît par ses objets, jamais par un personnage : bougies flottantes, chouette blanche, lunettes rondes, baguette.
 */
export const hookScene = (): Scene => ({
  id: 'pf:hook',
  draw: (ctx, e) => {
    rect(ctx, 'stage1', 0, 0, W, DESK_Y);
    bookShelf(ctx, 2, 40, 11);
    bookShelf(ctx, 44, 84, 23);
    bookShelf(ctx, 88, 128, 37);
    bookShelf(ctx, 132, DESK_Y - 2, 51);
    aRect(ctx, 'stage1', 0.55, 0, 0, W, DESK_Y); // la bibliothèque recule dans l'ombre
    // le bureau
    rect(ctx, 'wood2', 0, DESK_Y, W, 320 - DESK_Y);
    rect(ctx, 'wood1', 0, DESK_Y, W, 2);
    for (let y = DESK_Y + 6; y < 320; y += 7) aRect(ctx, 'wood3', 0.5, 0, y, W, 1);
    // halo chaud sur le livre
    for (let i = 0; i < 4; i++) {
      ctx.globalAlpha = 0.05;
      ellipse(ctx, 'spot2', W / 2, BOOK_TOP + DIR_H / 2, 66 + i * 8, 40 + i * 7);
    }
    ctx.globalAlpha = 1;
    // ce qui dit « Harry Potter » sans personnage : la chouette blanche, les bougies flottantes, les lunettes rondes, la baguette
    const ta = ambient(90, e.sec);
    [[14, 98, 0], [44, 84, 1], [78, 94, 2], [108, 82, 3], [163, 90, 4]].forEach(([x, y, k]) => floatingCandle(ctx, x, y, ta, k));
    openDirectory(ctx, W / 2, BOOK_TOP);
    // au double de la grille (un pixel = 2 cases) pour qu'ils se lisent sur la vignette
    x2(ctx, 132, BOOK_TOP - 28, () => snowOwl(ctx, 0, 15, Math.floor(e.sec * 2) % 7 === 3)); // perchée sur le coin du livre
    x2(ctx, 14, 200, () => roundGlasses(ctx, 0, 0));
    x2(ctx, 116, 210, () => wand(ctx, 0, 0, 22));
    // poussière dans la lumière (s'arrête aux sous-titres)
    specks(ctx, ambient(BOOK_TOP, e.f), 14, 'spot1', 74, CAP_TOP - 8, 1.5, -2, 3);
    vignette(ctx, 0.3);
  },
});
