/**
 * Cinéma scene kit: reusable scenes and drawing helpers for every episode of the world "Cinéma" (docs/da/theme-cinema.md).
 * Scenes take absolute seconds; drawing helpers take grid coordinates.
 */
import type {Ctx} from '../../../core/pixel/draw';
import {vignette} from '../../../core/scenes/shapes';
import type {Env, Scene} from '../../../core/types';
import {drawCinemaHall, HallOpts} from './hall';
import {drawStage, StageOpts} from './stage';
import './outfits';

export {drawCinemaHall, HALL_SCREEN} from './hall';
export type {HallOpts, ScreenRect} from './hall';
export {chairBack, chairFront, CHAIR_SEAT, drawStage, STAGE_FLOOR} from './stage';
export type {StageOpts} from './stage';
export {drawBig, drawSeated, handOf} from './people';
export {glyphs, glyphsWidth} from './glyphs';
export type {BigOpts} from './people';

/** The cinema hall, the episode draws on the screen (the « screen in the screen » of the hook). */
export const hallScene = (o: HallOpts & {id?: string} = {}): Scene => ({
  id: o.id ?? 'cine:hall',
  draw: (ctx, e) => drawCinemaHall(ctx, e, o),
});

/** The film set (blue or green backdrop), then `cast` draws the people on it (feet at STAGE_FLOOR - 2). */
export const stageScene = (o: StageOpts & {id?: string; cast?: (ctx: Ctx, e: Env) => void} = {}): Scene => ({
  id: o.id ?? 'cine:stage',
  draw: (ctx, e) => {
    drawStage(ctx, e, o);
    o.cast?.(ctx, e);
    vignette(ctx, 0.25);
  },
});
