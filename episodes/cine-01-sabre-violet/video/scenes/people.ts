import {drawSprite, Ctx, Legend} from '../../../../engine/core/pixel/draw';

/* Propre à cet épisode : « le petit maître vert ». (La mini-police est montée dans le thème Cinéma.) */


/** « Le petit maître vert » (évocation, 10x10) : grandes oreilles, robe. Jamais détaillé. */
const GREEN_MASTER = [
  'g........g',
  'gg.GGGG.gg',
  '.gGGGGGGg.',
  '..GeGGeG..',
  '..GGGGGG..',
  '...RRRR...',
  '..RRRRRR..',
  '..RrRRrR..',
  '..RRRRRR..',
  '..R....R..',
];
const GREEN_LEGEND: Legend = {g: 'g2', G: 'g1', e: 'ink', R: 'ply2', r: 'wood2'};
export const drawGreenMaster = (ctx: Ctx, x: number, y: number) => drawSprite(ctx, GREEN_MASTER, GREEN_LEGEND, x - 5, y - 10);
