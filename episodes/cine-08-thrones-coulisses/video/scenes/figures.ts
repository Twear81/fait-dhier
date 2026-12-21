/** Dessin des personnages en plan rapproché : polygones cernés + visage commun. Tous des dessins originaux (types), jamais des sosies. */
import type {PalKey} from '../../../../engine/core/palette';
import {Ctx, ellipse, rect} from '../../../../engine/core/pixel/draw';

export type Pt = [number, number];

/** Remplit un polygone ligne par ligne, en pixels entiers. */
export const poly = (ctx: Ctx, k: PalKey, pts: Pt[]) => {
  const ys = pts.map((p) => p[1]);
  for (let y = Math.floor(Math.min(...ys)); y < Math.ceil(Math.max(...ys)); y++) {
    const cy = y + 0.5;
    const xs: number[] = [];
    pts.forEach(([ax, ay], i) => {
      const [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= cy && by > cy) || (by <= cy && ay > cy)) xs.push(ax + ((cy - ay) / (by - ay)) * (bx - ax));
    });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.round(xs[i]);
      const b = Math.round(xs[i + 1]);
      if (b > a) rect(ctx, k, a, y, b - a, 1);
    }
  }
};

/** Polygone avec son contour d'un pixel. */
export const shape = (ctx: Ctx, k: PalKey, pts: Pt[], edge: PalKey = 'ink') => {
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) poly(ctx, edge, pts.map(([x, y]) => [x + dx, y + dy]));
  poly(ctx, k, pts);
};

/** Repère local d'un personnage : (cx, top) = sommet du crâne, `s` = échelle. */
export const local = (cx: number, top: number, s: number) => (pts: Pt[]): Pt[] => pts.map(([x, y]) => [cx + Math.round(x * s), top + Math.round(y * s)]);

export type FaceOpts = {
  iris?: PalKey;
  brow?: PalKey;
  mood?: 'calm' | 'annoyed';
  blink?: boolean;
  /** coquard sur l'œil de droite (0 à 1) */
  bruise?: number;
};

/** Visage de face, 22 × 28 à l'échelle 1, avec le cou. */
export const face = (ctx: Ctx, cx: number, top: number, s: number, o: FaceOpts = {}) => {
  const P = local(cx, top, s);
  const box = (k: PalKey, x: number, y: number, w: number, h: number) =>
    rect(ctx, k, cx + Math.round(x * s), top + Math.round(y * s), Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)));
  shape(ctx, 'skin2', P([[-5, 22], [5, 22], [6, 34], [-6, 34]]));
  poly(ctx, 'skin3', P([[-5, 24], [5, 24], [3, 30], [-2, 29]]));
  for (const d of [-1, 1]) shape(ctx, 'skin2', P([[d * 10, 12], [d * 13, 13], [d * 12, 18], [d * 10, 19]]));
  shape(ctx, 'skin1', P([[-10, 6], [-7, 1], [0, 0], [7, 1], [10, 6], [11, 14], [9, 21], [5, 26], [1, 28], [-1, 28], [-5, 26], [-9, 21], [-11, 14]]));
  poly(ctx, 'skin2', P([[7, 3], [10, 6], [11, 14], [9, 21], [5, 26], [1, 28], [6, 21], [8, 14], [8, 7]]));
  const annoyed = o.mood === 'annoyed';
  // l'hématome, posé sur la peau avant les traits : un cerne arrondi en deux tons
  const b = o.bruise ?? 0;
  if (b > 0) {
    const bx = cx + Math.round(5 * s);
    const by = top + Math.round(15 * s);
    ctx.globalAlpha = 0.5 * b;
    ellipse(ctx, 'dusk3', bx, by, Math.round(5 * s), Math.round(5 * s));
    ctx.globalAlpha = 0.55 * b;
    ellipse(ctx, 'velvetDark', bx, by + 1, Math.round(4 * s), Math.round(3 * s));
    ctx.globalAlpha = 1;
  }
  for (const d of [-1, 1]) {
    const x = d < 0 ? -8 : 2;
    box(o.brow ?? 'wood3', x, annoyed && d < 0 ? 9 : 10, 3, 1.4);
    box(o.brow ?? 'wood3', x + 3, annoyed && d > 0 ? 9 : 10, 3, 1.4);
    // l'œil au beurre noir se ferme
    const shut = d > 0 && b > 0.5;
    box('ink', x + 0.5, shut ? 15 : 13, 5, 1);
    if (!o.blink && !shut) {
      box('snow', x + 1, 14, 4, 2);
      box(o.iris ?? 'wood3', x + 2, 14, 2, 2);
    }
  }
  box('skin2', 0, 15, 1, 5);
  box('skin3', -1, 20, 3, 1);
  if (annoyed) {
    box('redShade', -3, 24, 6, 1);
    box('redShade', -4, 25, 1, 1);
    box('redShade', 3, 25, 1, 1);
  } else {
    box('redShade', -3, 23, 7, 1);
    box('skin3', -2, 24, 5, 1);
  }
};
