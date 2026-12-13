/** Scènes propres à cet épisode (les bruits de Jurassic Park). Les temps sont en secondes absolues. */
import {Ctx} from '../../../../engine/core/pixel/draw';
import {vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import {DASH_Y, drawCar} from './car';
import {glass, raptor, shout, tortoise} from './props';
import './palette';
import './skin';

/** Dessine `draw` au zoom `z` autour de (x, y) (coordonnées de grille entières). */
const big = (ctx: Ctx, x: number, y: number, z: number, draw: (c: Ctx) => void) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(z, z);
  draw(ctx);
  ctx.restore();
};

/**
 * Beat 01 (accroche, image 0) : la voiture de nuit ; sur le tableau de bord, le verre d'eau qui tremble
 * et une tortue, bec ouvert, qui « crie » vers l'ombre du raptor dans la jungle. L'onde du verre bat toutes les 0,8 s.
 */
export const hookScene = (): Scene => ({
  id: 'jp:hook',
  draw: (ctx, e) => {
    drawCar(ctx, e.f);
    big(ctx, 112, 76, 2, (c) => raptor(c, 0, 0, e.f % 90 >= 84));
    const period = Math.round(e.fps * 0.8);
    const k = e.f % period;
    const jolt = k < 2 ? 1 : 0; // le choc d'un pas : le tableau de bord saute d'un pixel
    big(ctx, 24, DASH_Y + jolt, 2, (c) => glass(c, 0, 0, k / period));
    const open = Math.floor(e.f / 6) % 3 !== 2;
    big(ctx, 50, DASH_Y - 36 + jolt, 3, (c) => tortoise(c, 0, 0, open));
    if (open) shout(ctx, 50 + 33 * 3, DASH_Y - 36 + 4 * 3 + jolt, (e.f % 30) / 30);
    vignette(ctx, 0.25);
  },
});
