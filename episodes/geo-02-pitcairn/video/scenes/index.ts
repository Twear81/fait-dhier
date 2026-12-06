/** Scenes unique to this episode (Pitcairn). */
import {drawActors} from '../../../../engine/core/scenes/actors';
import type {Scene} from '../../../../engine/core/types';
import {drawPitcairn, Era} from './island';
import './skin';

export {drawPitcairn};

/** Pitcairn seen from the sea, in 1790 (thatch huts) or today (tin roofs, jetty). */
export const islandScene = (o: {era: Era}): Scene => ({
  id: `pitcairn:island-${o.era}`,
  draw: (ctx, e) => {
    drawPitcairn(ctx, e, o.era);
    drawActors(ctx, e);
  },
});
