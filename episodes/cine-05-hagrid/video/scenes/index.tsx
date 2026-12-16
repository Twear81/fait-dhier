/** Scènes propres à cet épisode (les deux Hagrid de Harry Potter). Les temps sont en secondes absolues. */
import {vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import {giant} from './props';
import {DOOR, drawCabinWall, drawDoorLeaf, drawGround, drawHearthGlow, drawJambs, drawLintel, drawWindow, SILL_Y} from './set';
import './skin';

/**
 * Beat 01 (accroche, image 0) : le demi-géant dans la porte de sa cabane de pierre (toit conique d'ardoises), trop grand pour elle :
 * la crinière s'écrase sous le linteau, les épaules débordent des montants. Lueur d'âtre derrière lui.
 */
export const hookScene = (): Scene => ({
  id: 'hg:hook',
  draw: (ctx, e) => {
    drawCabinWall(ctx);
    drawWindow(ctx, 18, 112, Math.sin(e.sec * 5) * 0.5 + 0.5);
    drawHearthGlow(ctx, e.sec);
    drawJambs(ctx);
    drawDoorLeaf(ctx);
    giant(ctx, 90, SILL_Y, DOOR.top - 3, e.sec);
    drawLintel(ctx); // le linteau écrase le haut de la crinière
    drawGround(ctx);
    vignette(ctx, 0.3);
  },
});
