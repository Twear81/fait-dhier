import {aRect, Ctx, ellipse, hash2, rect, W} from '../../../core/pixel/draw';
import {ambient, CAP_TOP, vignette} from '../../../core/scenes/shapes';
import type {Env} from '../../../core/types';

/*
 * La salle de cinéma, vue depuis les rangs : rideaux de velours, écran, faisceau du projecteur, rangées de fauteuils
 * et têtes des spectateurs en ombre chinoise. L'écran affiche ce que l'épisode y dessine (« l'écran dans l'écran ») :
 * l'image qui fait reconnaître le film dès l'image 0, sans jamais reproduire un plan.
 */

export type ScreenRect = {x: number; y: number; w: number; h: number};
/** Surface de l'écran (dans la zone d'action, au-dessus des sous-titres). */
export const HALL_SCREEN: ScreenRect = {x: 22, y: 84, w: 136, h: 78};

export type HallOpts = {
  /** contenu de l'écran : dessiné dans HALL_SCREEN (découpé au bord), coordonnées absolues de la grille */
  screen?: (ctx: Ctx, e: Env, r: ScreenRect) => void;
  /** lumière renvoyée par l'écran sur la salle, 0..1 (défaut 0.6) */
  glow?: number;
};

const S = HALL_SCREEN;

/** Rideaux de velours (plis verticaux) et lambrequin au-dessus de l'écran. */
const curtains = (ctx: Ctx) => {
  for (const [x0, x1] of [[0, S.x - 2], [S.x + S.w + 2, W]] as const) {
    rect(ctx, 'velvetDark', x0, S.y - 14, x1 - x0, S.h + 34);
    for (let x = x0 + 2; x < x1; x += 5) rect(ctx, 'velvetRed', x, S.y - 14, 2, S.h + 34);
  }
  rect(ctx, 'velvetDark', 0, S.y - 18, W, 12);
  for (let x = 0; x < W; x += 12) ellipse(ctx, 'velvetRed', x + 6, S.y - 7, 6, 3); // festons
  rect(ctx, 'velvetRed', 0, S.y - 18, W, 3);
  rect(ctx, 'spot2', 0, S.y - 19, W, 1); // tringle dorée
};

/** Faisceau du projecteur : part du haut de l'image (la cabine, derrière nous) et s'ouvre vers l'écran ; poussières lentes. */
const beam = (ctx: Ctx, f: number) => {
  const cx = W / 2;
  for (let y = 0; y < S.y; y++) {
    const hw = Math.round(1 + (y / S.y) * (S.w / 2 - 10));
    aRect(ctx, 'spot1', 0.025 + 0.02 * (y / S.y), cx - hw, y, hw * 2, 1);
  }
  for (let i = 0; i < 14; i++) {
    const y = Math.round((hash2(i, 1) * S.y + ambient(0, f) * 0.15 * (0.5 + hash2(i, 2))) % S.y);
    const hw = 2 + (y / S.y) * (S.w / 2 - 6);
    const x = Math.round(cx + (hash2(i, 3) * 2 - 1) * hw);
    if ((f + i * 7) % 40 < 30) aRect(ctx, 'spot1', 0.5, x, y, 1, 1);
  }
};

/** Une rangée de fauteuils vue de dos, dossier en haut à `top`, avec des têtes au-dessus de certains sièges. */
const row = (ctx: Ctx, top: number, seatW: number, h: number, seed: number, glow: number) => {
  const off = Math.round(hash2(seed, 9) * seatW);
  for (let x = -off; x < W; x += seatW) {
    const head = hash2(x, seed) > 0.3;
    if (head) {
      const r = Math.round(seatW * 0.32);
      const hx = x + Math.round(seatW / 2);
      const hy = top - r + 1;
      ellipse(ctx, 'stage2', hx, hy, r, r + 1);
      rect(ctx, 'stage2', hx - r + 1, hy + r, 2 * r - 1, 3); // épaules dans le dossier
      aRect(ctx, 'spot2', 0.35 * glow, hx - r + 1, hy - r - 1, 2 * r - 1, 1); // liseré de lumière de l'écran
    }
    rect(ctx, 'velvetDark', x + 1, top, seatW - 2, h);
    rect(ctx, 'velvetRed', x + 2, top, seatW - 4, 2);
    for (const cx of [x + 1, x + seatW - 2]) rect(ctx, 'stage1', cx, top, 1, 1); // dossier arrondi
    rect(ctx, 'stage1', x + seatW - 1, top + 2, 1, h - 2); // jour entre deux fauteuils
    aRect(ctx, 'spot2', 0.12 * glow, x + 2, top, seatW - 4, 1);
  }
};

/** La salle complète. Animations : le contenu de l'écran et les poussières du faisceau (au-dessus des sous-titres). */
export const drawCinemaHall = (ctx: Ctx, e: Env, o: HallOpts = {}) => {
  const glow = o.glow ?? 0.6;
  rect(ctx, 'stage1', 0, 0, W, 320);
  curtains(ctx);
  // écran : cadre noir, surface, contenu découpé
  rect(ctx, 'ink', S.x - 2, S.y - 2, S.w + 4, S.h + 4);
  rect(ctx, 'bw1', S.x, S.y, S.w, S.h);
  if (o.screen) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(S.x, S.y, S.w, S.h);
    ctx.clip();
    o.screen(ctx, e, S);
    ctx.restore();
  }
  beam(ctx, e.f);
  // lumière de l'écran sur le sol de la salle, puis les rangées (de la plus lointaine à la plus proche)
  aRect(ctx, 'spot2', 0.05 * glow, 0, S.y + S.h + 2, W, 30);
  row(ctx, 186, 18, 14, 1, glow);
  row(ctx, CAP_TOP + 12, 26, 22, 2, glow * 0.7);
  row(ctx, 262, 38, 60, 3, glow * 0.45);
  vignette(ctx, 0.3);
};
