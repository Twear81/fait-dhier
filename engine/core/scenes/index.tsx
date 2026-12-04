import React from 'react';
import {Ctx, pixelate, sepia} from '../pixel/draw';
import {PixelCanvas} from '../pixel/PixelCanvas';
import type {Beat, Camera, Env, Scene} from '../types';
import {drawActors} from './actors';
import {drawEnd} from './endNight';

/** Night end scene (last beat): Uto looks at the stars until `hideUtoAt`. */
export const endScene = (o: {hideUtoAt: number}): Scene => ({
  id: 'core:end',
  draw: (ctx: Ctx, e: Env) => drawEnd(ctx, e, o.hideUtoAt),
});

/** Canvas of the current beat + sepia (flashbacks) + pixel dissolve around cuts. */
export const SceneView: React.FC<{beat: Beat; sec: number; cam: Camera; glow: boolean; trans?: number}> = ({beat, sec, cam, glow, trans = 0}) => (
  <PixelCanvas
    draw={(ctx, f) => {
      beat.scene.draw(ctx, {f, sec, lt: sec - beat.start, beat, cam, glow});
      if (beat.sepia) sepia(ctx);
      if (trans > 1) pixelate(ctx, trans);
    }}
  />
);
void drawActors;
