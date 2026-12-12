import {PalKey} from '../../../../engine/core/palette';
import {Ctx, line, rect, W} from '../../../../engine/core/pixel/draw';

/* Propre à cet épisode : le nuancier des couleurs de lames. */

/** Rangée de 4 pastilles de couleur (bleu, vert, rouge, violet), `crossed` = croix sur la violette (0..1 = pop). */
export const SWATCHES: PalKey[] = ['saberBlue', 'saberGreen', 'roofRed', 'saberViolet'];
export const swatchRow = (ctx: Ctx, y: number, crossed: number) => {
  const size = 16;
  const gap = 8;
  const x0 = Math.round((W - (4 * size + 3 * gap)) / 2);
  SWATCHES.forEach((k, i) => {
    const x = x0 + i * (size + gap);
    rect(ctx, 'ink', x - 1, y - 1, size + 2, size + 2);
    rect(ctx, k, x, y, size, size);
    rect(ctx, 'spot1', x + 2, y + 2, 3, 1);
  });
  if (crossed > 0) {
    const x = x0 + 3 * (size + gap) + size / 2;
    const r = Math.round(4 + crossed * 7);
    for (const d of [-1, 0, 1]) {
      line(ctx, 'ink', x - r + d, y + size / 2 - r, x + r + d, y + size / 2 + r);
      line(ctx, 'ink', x + r + d, y + size / 2 - r, x - r + d, y + size / 2 + r);
    }
    line(ctx, 'cream', x - r, y + size / 2 - r, x + r, y + size / 2 + r);
    line(ctx, 'cream', x + r, y + size / 2 - r, x - r, y + size / 2 + r);
  }
};
