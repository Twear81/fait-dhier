/** Scènes propres à cet épisode (le plateau-repas). Les temps sont en secondes absolues. */
import {Ctx, line, px, rect} from '../../../../engine/core/pixel/draw';
import type {Env, Scene} from '../../../../engine/core/types';
import {hallScene, ScreenRect} from '../../../../engine/themes/cinema';
import {drawCafeteria} from './cafeteria';
import {apple, jello, milk, sandwich, tray} from './food';
import './palette';
import './skin';

/** Flottement au ralenti (± 1 px), décalé par objet. */
const bob = (f: number, k: number) => Math.round(Math.sin(f / 18 + k * 1.7));

/** Dessine `draw` au zoom 2 autour de (x, y) (coordonnées de grille entières). */
const big = (ctx: Ctx, x: number, y: number, draw: (c: Ctx) => void) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(2, 2);
  draw(ctx);
  ctx.restore();
};

/** L'écran de l'accroche : la cantine, le plateau qui vole et les quatre aliments en l'air ; une main monte le rattraper. */
const hookScreen = (ctx: Ctx, e: Env, r: ScreenRect) => {
  drawCafeteria(ctx, r);
  const cx = r.x + r.w / 2;
  const ty = r.y + 54;
  big(ctx, cx, ty + bob(e.f, 0), (c) => tray(c, 0, 0, 48, -0.1));
  // bras et main (chemise bleue) qui montent du bas, sous le bord droit du plateau
  big(ctx, cx + 16, ty + 6 + bob(e.f, 0), (c) => {
    for (let d = 0; d < 5; d++) line(c, d < 1 || d > 3 ? 'skin2' : 'skin1', 8 + d, 14, 0 + d, 3); // avant-bras nu (t-shirt)
    rect(c, 'skin2', -2, 0, 9, 3);
    rect(c, 'skin1', -1, 0, 7, 1);
    for (const fx of [0, 2, 4]) px(c, 'skin2', fx, -1); // doigts qui agrippent le bord
  });
  const items: [number, number, (c: Ctx) => void][] = [
    [cx - 46, ty - 26, (c) => apple(c, 0, 0)],
    [cx - 16, ty - 40, (c) => sandwich(c, 0, 0)],
    [cx + 16, ty - 38, (c) => milk(c, 0, 0)],
    [cx + 46, ty - 26, (c) => jello(c, 0, 0, bob(e.f, 5))],
  ];
  items.forEach(([x, y, draw], k) => big(ctx, x, y + bob(e.f, k + 1), draw));
};

/** Beat 01 (accroche, image 0) : la salle de cinéma ; sur l'écran, le plateau et la nourriture en l'air dans la cantine. */
export const hookScene = (): Scene => hallScene({id: 'tray:hall', screen: hookScreen});
