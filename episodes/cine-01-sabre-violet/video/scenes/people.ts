import {PalKey} from '../../../../engine/core/palette';
import {drawSprite, Ctx, Legend, rect} from '../../../../engine/core/pixel/draw';

/* Propres à cet épisode : une mini-police pour graver « BMF », et « le petit maître vert ». */

/** Mini-police 3x5 (lettres utiles seulement). */
const GLYPHS: Record<string, string[]> = {
  B: ['XX.', 'X.X', 'XX.', 'X.X', 'XX.'],
  M: ['X.X', 'XXX', 'XXX', 'X.X', 'X.X'],
  F: ['XXX', 'X..', 'XX.', 'X..', 'X..'],
  '?': ['XX.', '..X', '.X.', '...', '.X.'],
  '!': ['.X.', '.X.', '.X.', '...', '.X.'],
};

/** Écrit `txt` en mini-police, chaque pixel de glyphe = `s` px logiques ; (x, y) = coin haut gauche. */
export const glyphs = (ctx: Ctx, txt: string, x: number, y: number, k: PalKey, s = 1) => {
  [...txt].forEach((ch, n) => {
    const g = GLYPHS[ch];
    if (!g) return;
    g.forEach((row, j) => [...row].forEach((c, i) => c === 'X' && rect(ctx, k, x + n * 4 * s + i * s, y + j * s, s, s)));
  });
};
export const glyphsWidth = (txt: string, s = 1) => txt.length * 4 * s - s;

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
