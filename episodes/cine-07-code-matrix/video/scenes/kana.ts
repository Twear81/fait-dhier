import {Ctx, rect} from '../../../../engine/core/pixel/draw';
import type {PalKey} from '../../../../engine/core/palette';

/*
 * Katakana en 5×5, relevés d'après le tableau des cinquante sons (références de direction.md) :
 * ce sont les caractères que le graphiste a gardés pour leurs traits simples.
 */
const KANA = [
  'XXXXX|..X.X|..XX.|..X..|.X...', // a
  '...XX|.XX..|X.X..|..X..|..X..', // i
  '..X..|XXXXX|X...X|...X.|..X..', // u
  '.XXX.|..X..|..X..|..X..|XXXXX', // e
  '...X.|XXXXX|..XX.|.X.X.|X..X.', // o
  '.X...|XXXXX|.X..X|.X..X|X..X.', // ka
  '.X...|XXXXX|..X..|XXXXX|...X.', // ki
  '.XXXX|.X..X|X...X|...X.|..X..', // ku
  'XXXX.|...X.|...X.|...X.|XXXX.', // ko
  '.X.X.|XXXXX|.X.X.|...X.|..X..', // sa
  'X....|.X..X|X..X.|..X..|XX...', // shi
  'X.X.X|X.X.X|....X|...X.|.XX..', // tsu
  '.XXX.|XXXXX|..X..|..X..|.X...', // te
  '..X..|XXXXX|..X..|.X...|X....', // na
  'XXXX.|...X.|.X.X.|..X..|XX.X.', // nu
  '..X..|XXXX.|..X..|.XXX.|X.X.X', // ne
  '.....|.X.X.|.X..X|X...X|X...X', // ha
  'X....|X..XX|XXX..|X....|.XXXX', // hi
  'XXXXX|....X|...X.|..X..|XX...', // fu
  '..X..|XXXXX|..X..|X.X.X|..X..', // ho
  'XXXXX|....X|.X.X.|..X..|...X.', // ma
  '....X|.X.X.|..X..|.X.X.|X....', // me
  '.XXX.|..X..|XXXXX|..X..|...XX', // mo
  '.XXX.|XXXXX|....X|...X.|.XX..', // ra
  'X..X.|X..X.|X..X.|...X.|..X..', // ri
  '.X.X.|.X.X.|.X.X.|.X.XX|X..X.', // ru
  'XXXXX|X...X|....X|...X.|..X..', // wa
  'X....|.X..X|....X|...X.|XXX..', // n
].map((g) => g.split('|'));

export const KANA_N = KANA.length;
/** « ni » (ニ) et « ho » (ホ), pour écrire « ニホン » (le Japon) sur le tampon. */
export const NIHON = ['.XXX.|.....|.....|.....|XXXXX', KANA[19].join('|'), KANA[27].join('|')].map((g) => g.split('|'));
/** « su » (ス), absent du jeu de la pluie, et « shi » (シ) : l'en-tête de la page. */
export const SUSHI = ['XXXX.|...X.|..X..|.X.X.|X...X', KANA[10].join('|')].map((g) => g.split('|'));

const draw = (ctx: Ctx, g: string[], x: number, y: number, k: PalKey, s: number, mirror: boolean) =>
  g.forEach((row, j) => [...row].forEach((c, i) => c === 'X' && rect(ctx, k, x + (mirror ? 4 - i : i) * s, y + j * s, s, s)));

/** Le katakana n° `n` (modulo), coin haut gauche (x, y), pixel de glyphe = `s` px logiques ; `mirror` : écrit à l'envers. */
export const kana = (ctx: Ctx, n: number, x: number, y: number, k: PalKey, s = 1, mirror = false) => draw(ctx, KANA[((n % KANA_N) + KANA_N) % KANA_N], x, y, k, s, mirror);

/** « スシ » (sushi), l'en-tête de la page de recettes. */
export const sushiWord = (ctx: Ctx, x: number, y: number, k: PalKey, s = 1) => SUSHI.forEach((g, n) => draw(ctx, g, x + n * 7 * s, y, k, s, false));

/** « ニホン » (Japon), écrit de gauche à droite. */
export const nihonWord = (ctx: Ctx, x: number, y: number, k: PalKey, s = 1) => NIHON.forEach((g, n) => draw(ctx, g, x + n * 6 * s, y, k, s, false));
