/** Scènes propres à cet épisode (le sabre violet). */
import type {Scene} from '../../../../engine/core/types';
import {line, rect} from '../../../../engine/core/pixel/draw';
import {drawBig, drawBlade, drawHilt, drawWorkshop, finish, FLOOR} from './workshop';
import './palette';
import './skin';

/**
 * S1 (beat 01, accroche) : Uto à l'atelier lève une poignée de sabre ; « l'acteur » (robe brune) se penche vers lui.
 * Au-dessus de la poignée, la lame violette n'existe encore qu'en pointillés.
 */
export const requestScene = (): Scene => ({
  id: 'sabre:request',
  draw: (ctx, e) => {
    drawWorkshop(ctx, e, {lampX: 70});
    const feet = FLOOR - 2;
    drawBig(ctx, 124, feet, {outfit: 'jediRobe', skin: 4, age: 'adult', t: e.f + 11, flip: true});
    drawBig(ctx, 66, feet, {outfit: 'propmaker', skin: 1, age: 'adult', t: e.f, glow: e.glow});
    // la poignée tenue à bout de bras, émetteur vers le haut
    const hx = 86;
    const hy = feet - 34;
    drawBlade(ctx, hx, hy - 1, 34, 'saberViolet', e.f, true);
    // bras levé (manche du tablier) jusqu'à la main qui serre la poignée
    for (const d of [0, 1]) {
      line(ctx, 'wood2', 79 + d, feet - 11, hx + d, hy + 9);
      line(ctx, 'wood1', 79 + d, feet - 13, hx + d, hy + 7);
    }
    drawHilt(ctx, hx, hy);
    rect(ctx, 'skin1', hx - 1, hy + 7, 5, 3);
    rect(ctx, 'skin2', hx - 1, hy + 9, 5, 1);
    finish(ctx);
  },
});
