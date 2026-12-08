/** Géographie scene kit: reusable scenes for every episode of the world "Géographie". */
import React from 'react';
import {pixelate, SCALE} from '../../../core/pixel/draw';
import {drawActors} from '../../../core/scenes/actors';
import {FPS, text} from '../../../core/typography';
import type {Scene} from '../../../core/types';
import {drawMap, MapOptions, MapTarget} from './map';
import {drawOcean} from './ocean';
import {drawFishing, drawHarbour, drawShip} from './sea';

export type {MapOptions, MapTarget};
export {plane, PLANE_H, PLANE_W} from './plane';

/** pixelation block sizes of the map -> scene swap, one per frame */
const SWAP_SIZES = [2, 3, 5, 8, 12, 12, 8, 5, 3, 2];

/**
 * World map: fast zoom from `from` (default: Atlantic) to `target`, then a quick pixelation swap to the scene drawn by `then`.
 * `zoom.start/end` are seconds relative to the beat start.
 */
export const mapScene = (o: {zoom: {start: number; end: number}; target: MapTarget; then: Scene['draw']} & MapOptions): Scene => ({
  id: 'geo:map',
  draw: (ctx, e) => {
    // one block size per frame, the scene swap happens in the middle of the ramp
    // counted in whole frames: a float product like (lt - end) * fps lands on 4.9999 instead of 5
    const i = Math.round(e.lt * e.fps) - Math.round(o.zoom.end * e.fps);
    if (i < SWAP_SIZES.length / 2) drawMap(ctx, e, o.zoom.start, o.zoom.end, o.target, {from: o.from, snow: o.snow, marker: o.marker, snowAbove: o.snowAbove, maxScale: o.maxScale});
    else o.then(ctx, e);
    if (i >= 0 && i < SWAP_SIZES.length) pixelate(ctx, SWAP_SIZES[i]);
  },
  // the ramp lasts SWAP_SIZES.length frames (FPS is fixed by the bible, see layout.ts)
  spans: (b) => [{what: 'map-zoom', start: b.start, end: b.start + o.zoom.end + SWAP_SIZES.length / FPS}],
});

/** Distance view: a sea with a dashed circle growing around the destination. `circle` in seconds relative to the beat. */
export const oceanScene = (o: {circle: {start: number; end: number}}): Scene => ({
  id: 'geo:ocean',
  draw: (ctx, e) => {
    drawOcean(ctx, e, o.circle.start, o.circle.end);
    drawActors(ctx, e, 'g2');
  },
  spans: (b) => [{what: 'ocean-circle', start: b.start + o.circle.start, end: b.start + o.circle.end}],
});

export const shipScene = (): Scene => ({
  id: 'geo:ship',
  draw: drawShip,
  sfx: (b) => [{at: b.start + 0.1, name: 'ship'}],
});

export const fishingScene = (): Scene => ({id: 'geo:fishing', draw: drawFishing});

/** Harbour pier with a sign (two lines) painted on the board; the text is drawn as a DOM overlay. */
export const harbourScene = (o: {sign: {top: string; bottom: string}}): Scene => ({
  id: 'geo:harbour',
  draw: drawHarbour,
  sfx: (b) => [{at: b.start + 0.1, name: 'ship'}],
  overlay: () => (
    <div style={{position: 'absolute', left: SCALE * 105, width: SCALE * 66, top: SCALE * 121, height: SCALE * 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{...text(80, 'ink'), lineHeight: 0.9}}>{o.sign.top}</div>
      <div style={{...text(64, 'roofBlue'), lineHeight: 0.9}}>{o.sign.bottom}</div>
    </div>
  ),
});
