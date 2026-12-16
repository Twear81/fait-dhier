/** Scènes propres à cet épisode (la soupe droguée de Titanic). Les temps sont en secondes absolues. */
import {vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import {crewSilhouette, ladle, pot, POT_RIM, spiralSteam} from './props';
import {drawNightSet, drawTable, QUAY_Y, TABLE_Y} from './set';
import './palette';
import './skin';

/**
 * Beat 01 (accroche, image 0) : la marmite de soupe au premier plan, sa vapeur violette qui monte en spirale ;
 * derrière, sur le quai, trois membres de l'équipe qui vacillent dans le cône du projecteur.
 */
export const hookScene = (): Scene => ({
  id: 'ti:hook',
  draw: (ctx, e) => {
    drawNightSet(ctx);
    const sway = (k: number) => Math.round(Math.sin(e.sec * 2.4 + k) * 2);
    crewSilhouette(ctx, 40, QUAY_Y, -6 + sway(4), 'down');
    crewSilhouette(ctx, 140, QUAY_Y, 7 + sway(0), 'up');
    crewSilhouette(ctx, 164, QUAY_Y + 1, -8 + sway(2), 'out', true);
    drawTable(ctx);
    spiralSteam(ctx, 84, POT_RIM - 2, 78, e.sec);
    pot(ctx, 84, TABLE_Y, e.f);
    ladle(ctx, 84, 128, 112);
    vignette(ctx, 0.25);
  },
});
