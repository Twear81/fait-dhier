/** Petit avion à hélices (vue de profil), partagé par les épisodes du monde Géo (piste de Funafuti, Longyearbyen). */
import {aRect, Ctx, drawSprite, ellipse, rect} from '../../../core/pixel/draw';

/** Bimoteur générique (aile haute, train sorti, liseré bleu), tourné vers la gauche. */
const PLANE = [
  '......................................................bbbbb..',
  '.....................................................bbbbb...',
  '....................................................bbbbb....',
  '...................................................wwwwww....',
  '..................................................wwwwww.....',
  '.................................................wwwwwww.....',
  '....................tttttttttttttt..............wwwwwwww.....',
  '..................tttttttttttttttttt...........wwwwwwwwwsssss',
  '......wwwwwwwwweeeeeeeeeewwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.....',
  '....wwkkkkwwwweeeeeeeeeeeewkwwwkwwwkwwwkwwwkwwwkwwwwwwww.....',
  '...wkkggkwwwswetttttttttttwwwwwwwwwwwwwwwwwwwwwwwwwwwws......',
  '..wwwwwwwwwwswwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwss.......',
  '.wwbbbbbbbbsbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbss........',
  '.wwwwwwwwwwswwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwss..........',
  '..wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwss............',
  '...sssssssssssssssssssssssssssssssssssssssssss...............',
  '.....sssssssssssssssssssssssssssssssssssssss.................',
  '........l..................sssssss...........................',
  '........l....................l...............................',
  '.......ooo.................ooo.ooo...........................',
  '........o..................ooo.ooo...........................',
];
const LEGEND = {w: 'wall', s: 'wallShade', b: 'roofBlue', k: 'ink', g: 'navy', t: 'tin', e: 'tinShade', l: 'r2', o: 'ink'} as const;
export const PLANE_W = PLANE[0].length;
export const PLANE_H = PLANE.length;

/**
 * (x, y) = bout gauche du sprite, roues sur y. `flip`: tourné vers la droite. `shadow`: ombre au sol à `shadow` (y du sol).
 * `streaks`: traits de vitesse derrière la queue. L'hélice clignote toutes les 2 images.
 */
export const plane = (ctx: Ctx, x: number, y: number, f: number, o: {flip?: boolean; shadow?: number; shadowKey?: string; streaks?: boolean} = {}) => {
  x = Math.round(x);
  y = Math.round(y);
  const top = y - PLANE_H + 1;
  if (o.shadow !== undefined) ellipse(ctx, o.shadowKey ?? 'r2', x + PLANE_W / 2, o.shadow + 1, 26, 1);
  drawSprite(ctx, PLANE, LEGEND, x, top, {outline: 'ink', flip: o.flip});
  const px = o.flip ? x + PLANE_W - 13 : x + 12;
  aRect(ctx, 'cream', 0.45, px, top + 3, 1, 12);
  rect(ctx, 'ink', px, Math.floor(f / 2) % 2 ? top + 3 : top + 9, 1, 6);
  if (o.streaks ?? true)
    for (let i = 0; i < 3; i++) {
      const w = 6 + i * 2;
      rect(ctx, 'cream', o.flip ? x - 4 - i * 5 - w : x + PLANE_W + 4 + i * 5, top + 9 + i * 3, w, 1);
    }
};
