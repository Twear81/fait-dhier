import type {PalKey} from '../../../core/palette';
import {Ctx, rect} from '../../../core/pixel/draw';

/*
 * Mini-police pixel 3x5 pour écrire DANS le décor (gravure, étiquettes, cotes), au pixel de grille près.
 * Montée de cine-01 (« BMF ») au thème quand cine-06 en a eu besoin (étiquettes FAUX, cotes de la maquette).
 * Le texte d'interface (bannière, sous-titres) reste en police d'UI, jamais avec celle-ci.
 */
const GLYPHS: Record<string, string[]> = {
  A: ['.X.', 'X.X', 'XXX', 'X.X', 'X.X'],
  B: ['XX.', 'X.X', 'XX.', 'X.X', 'XX.'],
  C: ['.XX', 'X..', 'X..', 'X..', '.XX'],
  D: ['XX.', 'X.X', 'X.X', 'X.X', 'XX.'],
  E: ['XXX', 'X..', 'XX.', 'X..', 'XXX'],
  F: ['XXX', 'X..', 'XX.', 'X..', 'X..'],
  G: ['.XX', 'X..', 'X.X', 'X.X', '.XX'],
  H: ['X.X', 'X.X', 'XXX', 'X.X', 'X.X'],
  I: ['XXX', '.X.', '.X.', '.X.', 'XXX'],
  J: ['..X', '..X', '..X', 'X.X', '.X.'],
  Y: ['X.X', 'X.X', '.X.', '.X.', '.X.'],
  L: ['X..', 'X..', 'X..', 'X..', 'XXX'],
  M: ['X.X', 'XXX', 'XXX', 'X.X', 'X.X'],
  N: ['XX.', 'X.X', 'X.X', 'X.X', 'X.X'],
  O: ['.X.', 'X.X', 'X.X', 'X.X', '.X.'],
  P: ['XX.', 'X.X', 'XX.', 'X..', 'X..'],
  R: ['XX.', 'X.X', 'XX.', 'X.X', 'X.X'],
  S: ['.XX', 'X..', '.X.', '..X', 'XX.'],
  T: ['XXX', '.X.', '.X.', '.X.', '.X.'],
  U: ['X.X', 'X.X', 'X.X', 'X.X', 'XXX'],
  X: ['X.X', 'X.X', '.X.', 'X.X', 'X.X'],
  À: ['X..', '.X.', 'X.X', 'XXX', 'X.X'],
  W: ['X...X', 'X...X', 'X.X.X', 'X.X.X', '.X.X.'],
  '.': ['...', '...', '...', '...', '.X.'],
  È: ['X..', 'XXX', 'X..', 'XX.', 'XXX'],
  0: ['XXX', 'X.X', 'X.X', 'X.X', 'XXX'],
  1: ['.X.', 'XX.', '.X.', '.X.', 'XXX'],
  2: ['XX.', '..X', '.X.', 'X..', 'XXX'],
  4: ['X.X', 'X.X', 'XXX', '..X', '..X'],
  5: ['XXX', 'X..', 'XX.', '..X', 'XX.'],
  '/': ['..X', '..X', '.X.', 'X..', 'X..'],
  '?': ['XX.', '..X', '.X.', '...', '.X.'],
  '!': ['.X.', '.X.', '.X.', '...', '.X.'],
  ' ': ['...', '...', '...', '...', '...'],
};

/** Chasse d'un caractère (largeur + 1 d'espace) : 4 px, 6 pour le W. */
const advance = (ch: string) => (GLYPHS[ch]?.[0].length ?? 3) + 1;

/** Écrit `txt` en mini-police, chaque pixel de glyphe = `s` px logiques ; (x, y) = coin haut gauche. Caractère inconnu : case vide. */
export const glyphs = (ctx: Ctx, txt: string, x: number, y: number, k: PalKey, s = 1) => {
  let cx = x;
  for (const ch of txt) {
    GLYPHS[ch]?.forEach((row, j) => [...row].forEach((c, i) => c === 'X' && rect(ctx, k, cx + i * s, y + j * s, s, s)));
    cx += advance(ch) * s;
  }
};

/** Largeur en px logiques de `txt` au zoom `s`. */
export const glyphsWidth = (txt: string, s = 1) => [...txt].reduce((w, ch) => w + advance(ch), -1) * s;
