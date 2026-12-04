/** Scenes unique to this episode (Tristan da Cunha). */
import {drawActors} from '../../../../engine/core/scenes/actors';
import type {Scene} from '../../../../engine/core/types';
import {drawGround} from './ground';
import {drawInterior} from './interior';
import {drawIsland} from './island';

export {drawIsland};

/** Volcano island seen from the sea; `inland` frames the village, actors stand in front of it. */
export const islandScene = (o: {inland?: boolean} = {}): Scene => ({
  id: 'tristan:island',
  draw: (ctx, e) => {
    drawIsland(ctx, e, !!o.inland, false);
    drawActors(ctx, e);
  },
});

/** Flashback: erupting island, then (at `switchAt`, absolute seconds) the rainy street in England. */
export const flashbackScene = (o: {switchAt: number}): Scene => ({
  id: 'tristan:flashback',
  draw: (ctx, e) => (e.sec < o.switchAt ? drawIsland(ctx, e, false, true) : drawGround(ctx, e, 'street')),
  cuts: () => [o.switchAt],
});

export const interiorScene = (): Scene => ({id: 'tristan:interior', draw: drawInterior});

export const groundScene = (kind: 'school' | 'street' | 'wedding' | 'potato'): Scene => ({
  id: `tristan:${kind}`,
  draw: (ctx, e) => drawGround(ctx, e, kind),
});
