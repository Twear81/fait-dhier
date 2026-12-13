import {aRect, Ctx, ellipse, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient} from '../../../../engine/core/scenes/shapes';

/*
 * Le studio de bruitage (1992) : pénombre, panneaux acoustiques, deux magnétos à bobines, un écran,
 * une console à faders avec ses VU-mètres. Les bobines tournent ; tout le reste est fixe.
 */

export const DESK_Y = 176; // le plateau de la console
export const SCREEN = {x: 92, y: 80, w: 78, h: 56};

/** Panneaux acoustiques en damier. */
const panels = (ctx: Ctx) => {
  rect(ctx, 'stage1', 0, 0, W, DESK_Y);
  for (let y = 18; y < DESK_Y - 10; y += 12)
    for (let x = 0; x < W; x += 12) rect(ctx, (x / 12 + y / 12) % 2 ? 'stage2' : 'stage1', x + 1, y + 1, 10, 10);
};

/** Une bobine de bande, rayons qui tournent. */
const reel = (ctx: Ctx, cx: number, cy: number, f: number, dir = 1) => {
  ellipse(ctx, 'metal2', cx, cy, 11, 11);
  ellipse(ctx, 'stage3', cx, cy, 9, 9);
  ellipse(ctx, 'wood3', cx, cy, 6, 6); // la bande enroulée
  const a = (ambient(0, f) / 8) * dir;
  for (let k = 0; k < 3; k++) {
    const t = a + (k * 2 * Math.PI) / 3;
    line(ctx, 'metal1', cx, cy, Math.round(cx + Math.cos(t) * 5), Math.round(cy + Math.sin(t) * 5));
  }
  px(ctx, 'metal1', cx, cy);
};

/** Le magnéto à bobines, posé sur une étagère (en haut à gauche). */
const deck = (ctx: Ctx, f: number) => {
  rect(ctx, 'stage3', 10, 70, 74, 44);
  rect(ctx, 'metal2', 12, 72, 70, 40);
  reel(ctx, 30, 88, f);
  reel(ctx, 64, 88, f);
  line(ctx, 'wood3', 30, 99, 47, 104);
  line(ctx, 'wood3', 64, 99, 47, 104); // la bande qui passe sur la tête
  rect(ctx, 'metal1', 44, 103, 6, 3);
  for (let i = 0; i < 4; i++) rect(ctx, i === 1 ? 'roofRed' : 'stage2', 18 + i * 8, 108, 5, 2); // touches
  rect(ctx, 'stage3', 6, 114, 82, 2); // étagère
};

/** L'écran (fond vert-noir) ; l'épisode dessine dedans via `inner`. */
const screen = (ctx: Ctx, e: {f: number}, inner?: (ctx: Ctx) => void) => {
  const s = SCREEN;
  rect(ctx, 'stage3', s.x - 3, s.y - 3, s.w + 6, s.h + 6);
  rect(ctx, 'jungle1', s.x, s.y, s.w, s.h);
  if (inner) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(s.x, s.y, s.w, s.h);
    ctx.clip();
    inner(ctx);
    ctx.restore();
  }
  for (let y = s.y; y < s.y + s.h; y += 2) aRect(ctx, 'ink', 0.15, s.x, y, s.w, 1); // lignes de balayage
  void e;
};

/** La console : plateau, faders, VU-mètres (aiguille `vu` 0..1), façade fixe jusqu'en bas. */
const desk = (ctx: Ctx, vu: number) => {
  rect(ctx, 'stage3', 0, DESK_Y - 12, W, 12);
  rect(ctx, 'metal2', 0, DESK_Y - 12, W, 1);
  for (const cx of [118, 148]) {
    rect(ctx, 'bw1', cx - 10, DESK_Y - 11, 20, 9);
    aRect(ctx, 'chromaGreen', 0.35, cx - 10, DESK_Y - 11, 20, 9);
    const t = Math.PI * (1.15 - 0.3 - vu * 0.4);
    line(ctx, 'ink', cx, DESK_Y - 3, Math.round(cx + Math.cos(t) * 8), Math.round(DESK_Y - 3 - Math.sin(t) * 7));
  }
  rect(ctx, 'stage2', 0, DESK_Y, W, 320 - DESK_Y);
  rect(ctx, 'stage3', 0, DESK_Y, W, 1);
  for (let x = 8; x < W; x += 10) {
    rect(ctx, 'stage1', x + 2, DESK_Y + 4, 1, 22); // rail du fader
    rect(ctx, 'metal1', x, DESK_Y + 6 + Math.round(hash2(x, 3) * 14), 5, 3);
  }
};

export type StudioOpts = {inner?: (ctx: Ctx) => void; vu?: number; cast?: (ctx: Ctx) => void};

/** Le studio complet ; `cast` dessine Uto (et le reste) entre le décor et la console. */
export const drawStudio = (ctx: Ctx, e: {f: number}, o: StudioOpts = {}) => {
  panels(ctx);
  deck(ctx, e.f);
  screen(ctx, e, o.inner);
  o.cast?.(ctx);
  desk(ctx, o.vu ?? 0.1);
};
