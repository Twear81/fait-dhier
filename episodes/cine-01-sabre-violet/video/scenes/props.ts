import {Ctx, ellipse, H, hash2, line, px, rect, W, aRect} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {drawBlade, drawHilt, drawLightsaber} from './workshop';
import {glyphs, glyphsWidth} from '../../../../engine/themes/cinema';

/* S4 nuancier, S6 coffre, S7 bouton gravé, S8 plateau télé. */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const pop = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : [0.5, 0.8, 1.1, 1.05, 1][Math.min(4, Math.floor(t * 5))]);

/** Fond de menu : plateau sombre, fine grille, bas de l'image fixe. */
const menuBack = (ctx: Ctx) => {
  rect(ctx, 'stage1', 0, 0, W, H);
  for (let y = 4; y < H; y += 8) rect(ctx, 'stage2', 0, y, W, 1);
  for (let x = 4; x < W; x += 8) rect(ctx, 'stage2', x, 0, 1, H);
};

/** Petite étoile scintillante 3x3. */
const twinkle = (ctx: Ctx, x: number, y: number, f: number, k: 'spot1' | 'spot2' = 'spot1') => {
  const on = (f + Math.round(x * 3 + y)) % 18;
  if (on > 12) return;
  px(ctx, k, x, y);
  if (on < 6) {
    px(ctx, k, x - 1, y);
    px(ctx, k, x + 1, y);
    px(ctx, k, x, y - 1);
    px(ctx, k, x, y + 1);
  }
};

/* ---------- S4 : le nuancier (beat 05) ---------- */
export const drawSwatchMenu = (ctx: Ctx, e: Env, fill: {start: number; end: number}) => {
  menuBack(ctx);
  rect(ctx, 'metal2', 22, 78, W - 44, 118);
  rect(ctx, 'stage2', 24, 80, W - 48, 114);
  const slots: ('saberBlue' | 'saberGreen' | 'roofRed' | null)[] = ['saberBlue', 'saberGreen', 'roofRed', null];
  slots.forEach((k, i) => {
    const x = 30 + (i % 2) * 62;
    const y = 86 + Math.floor(i / 2) * 54;
    rect(ctx, 'ink', x, y, 58, 50);
    rect(ctx, 'stage3', x + 1, y + 1, 56, 48);
    if (k) {
      drawBlade(ctx, x + 27, y + 34, 26, k, e.f);
      drawHilt(ctx, x + 27, y + 35);
      return;
    }
    const p = clamp01((e.sec - fill.start) / (fill.end - fill.start));
    if (p <= 0) {
      // case vide : contour en pointillés + « ? »
      for (let d = 0; d < 56; d += 4) {
        rect(ctx, 'metal2', x + 1 + d, y + 1, 2, 1);
        rect(ctx, 'metal2', x + 1 + d, y + 48, 2, 1);
      }
      for (let d = 0; d < 48; d += 4) {
        rect(ctx, 'metal2', x + 1, y + 1 + d, 1, 2);
        rect(ctx, 'metal2', x + 56, y + 1 + d, 1, 2);
      }
      glyphs(ctx, '?', x + 29 - glyphsWidth('?', 3) / 2, y + 17, 'metal1', 3);
      return;
    }
    aRect(ctx, 'saberVioletDeep', 0.5 * p, x + 1, y + 1, 56, 48);
    drawBlade(ctx, x + 27, y + 34, Math.max(2, Math.round(26 * p)), 'saberViolet', e.f);
    drawHilt(ctx, x + 27, y + 35);
    if (p >= 1) for (const [sx, sy] of [[x + 8, y + 8], [x + 48, y + 12], [x + 12, y + 40], [x + 46, y + 38]]) twinkle(ctx, sx, sy, e.f);
  });
};

/* ---------- S6 : le coffre (beat 09), posé devant l'établi ---------- */
const CHEST_X = 114;
const CHEST_BASE = 194;
export const drawChest = (ctx: Ctx, e: Env, o: {openAt: number; igniteAt: number; grow: number}) => {
  const open = e.sec >= o.openAt;
  const x0 = CHEST_X - 17;
  const top = CHEST_BASE - 18;
  const p = clamp01((e.sec - o.igniteAt) / o.grow);
  const rise = clamp01((e.sec - o.openAt) / 0.3);
  if (open) {
    // couvercle ouvert, vu de face, derrière ; rayons de lumière qui s'évasent vers le haut
    rect(ctx, 'wood3', x0 + 1, top - 12, 32, 12);
    rect(ctx, 'ply2', x0 + 2, top - 11, 30, 10);
    aRect(ctx, p > 0 ? 'saberViolet' : 'spot2', 0.25, x0 + 3, top - 4, 28, 4); // lueur qui sort du coffre
  }
  // le sabre sort du coffre, émetteur vers le haut, puis s'allume
  if (open) drawLightsaber(ctx, CHEST_X, top + 4 - Math.round(28 * rise), Math.round(40 * p), 'saberViolet', e.f);
  rect(ctx, 'wood3', x0, top, 34, 18);
  rect(ctx, 'ply2', x0 + 1, top + 1, 32, 16);
  rect(ctx, 'ply1', x0 + 1, top + 1, 32, 2);
  for (const bx of [x0 + 5, x0 + 26]) rect(ctx, 'metal1', bx, top, 3, 18);
  rect(ctx, 'spot2', CHEST_X - 2, top + 6, 4, 4); // serrure dorée
  rect(ctx, 'wood3', CHEST_X - 1, top + 8, 2, 1);
  if (p > 0) aRect(ctx, 'saberViolet', 0.18, x0, top, 34, 6); // reflet de la lame sur le coffre
  if (!open) {
    rect(ctx, 'wood3', x0 - 1, top - 5, 36, 5);
    rect(ctx, 'ply2', x0, top - 4, 34, 3);
  }
  if (p >= 1) for (let i = 0; i < 6; i++) twinkle(ctx, CHEST_X - 24 + Math.round(hash2(i, 4) * 48), top - 70 + Math.round(hash2(i, 5) * 50), e.f);
};

/** Petits écrans d'ordinateur rétro sur l'établi : ils s'affolent à partir de `at` (« Internet s'enflamme »). */
export const drawMonitors = (ctx: Ctx, e: Env, at: number) => {
  const on = e.sec >= at;
  [[18, 0], [40, 1], [140, 2], [162, 3]].forEach(([x, i]) => {
    const y = 136;
    rect(ctx, 'metal2', x - 8, y, 16, 13);
    rect(ctx, 'stage1', x - 2, y + 13, 4, 2);
    const blink = Math.floor((e.f + i * 4) / 5) % 2;
    rect(ctx, on ? (blink ? 'bw1' : 'roofRed') : 'stage2', x - 6, y + 2, 12, 9);
    if (on) glyphs(ctx, '!', x - 1, y + 4, blink ? 'roofRed' : 'bw1');
  });
};

/* ---------- S7 : le bouton gravé « BMF » (beat 12) ---------- */
export const drawButtonCloseUp = (ctx: Ctx, e: Env, o: {walletAt: number}) => {
  rect(ctx, 'velvetDark', 0, 0, W, H);
  for (let y = 0; y < H; y += 6) rect(ctx, 'velvetRed', 0, y, W, 2);
  aRect(ctx, 'stage1', 0.55, 0, 0, W, H);
  // cadre doré d'objet légendaire
  rect(ctx, 'spot2', 8, 86, W - 16, 2);
  rect(ctx, 'spot2', 8, 158, W - 16, 2);
  rect(ctx, 'spot2', 8, 86, 2, 74);
  rect(ctx, 'spot2', W - 10, 86, 2, 74);
  for (const [x, y] of [[9, 87], [W - 9, 87], [9, 159], [W - 9, 159]]) twinkle(ctx, x, y, e.f);
  // poignée horizontale au zoom ×4 (émetteur à droite)
  const y0 = 118;
  rect(ctx, 'metal2', 16, y0 - 2, 10, 26); // pommeau
  rect(ctx, 'metal1', 26, y0, 120, 22);
  rect(ctx, 'metal2', 26, y0 + 16, 120, 6);
  rect(ctx, 'bw1', 26, y0 + 2, 120, 2);
  for (let x = 34; x < 92; x += 7) rect(ctx, 'stage1', x, y0, 3, 22); // grip
  rect(ctx, 'metal2', 146, y0 - 4, 18, 30); // émetteur
  rect(ctx, 'metal1', 148, y0 - 2, 14, 2);
  // le bouton, avec la gravure
  const bx = 100;
  rect(ctx, 'ink', bx - 1, y0 - 13, 34, 15);
  rect(ctx, 'metal2', bx, y0 - 12, 32, 13);
  rect(ctx, 'metal1', bx, y0 - 12, 32, 2);
  glyphs(ctx, 'BMF', bx + 16 - glyphsWidth('BMF', 2) / 2, y0 - 10, 'stage1', 2);
  for (const [x, y] of [[bx - 4, y0 - 16], [bx + 36, y0 - 14], [bx + 30, y0 + 26]]) twinkle(ctx, x, y, e.f, 'spot2');
  // le portefeuille, qui arrive à côté
  const w = pop((e.sec - o.walletAt) / 0.27);
  if (w > 0) {
    const cx = 90;
    const cy = 180;
    const hw = Math.round(22 * w);
    const hh = Math.round(13 * w);
    rect(ctx, 'ink', cx - hw - 1, cy - hh - 1, hw * 2 + 2, hh * 2 + 2);
    rect(ctx, 'stage1', cx - hw, cy - hh, hw * 2, hh * 2);
    rect(ctx, 'stage2', cx - hw, cy - hh, hw * 2, 2);
    if (w >= 1) {
      for (let x = cx - hw + 2; x < cx + hw - 2; x += 3) {
        px(ctx, 'stage3', x, cy - hh + 3);
        px(ctx, 'stage3', x, cy + hh - 3);
      }
      glyphs(ctx, 'BMF', cx - glyphsWidth('BMF', 2) / 2, cy - 5, 'spot2', 2);
    }
  }
  // bas de l'image : velours fixe
  rect(ctx, 'velvetDark', 0, 200, W, H - 200);
  for (let x = 0; x < W; x += 12) rect(ctx, 'stage1', x, 200, 4, H - 200);
};

/* ---------- S8 : le plateau télé (beat 13) ---------- */
export const drawTalkShow = (ctx: Ctx, e: Env) => {
  void e;
  rect(ctx, 'stage2', 0, 0, W, H);
  // toile de fond peinte : ville de nuit
  rect(ctx, 'nightB', 18, 54, W - 36, 104);
  rect(ctx, 'nightC', 18, 120, W - 36, 38);
  for (let i = 0; i < 14; i++) {
    const x = 18 + i * 11;
    const h = 20 + Math.round(hash2(i, 7) * 40);
    rect(ctx, i % 2 ? 'stage3' : 'stage2', x, 158 - h, 10, h);
    for (let y = 158 - h + 3; y < 154; y += 5) for (let wx = x + 2; wx < x + 9; wx += 3) if (hash2(wx, y) < 0.45) px(ctx, 'spot2', wx, y);
  }
  ellipse(ctx, 'bw1', 136, 72, 5, 5);
  // rideaux de velours
  for (const [x0, w] of [[0, 24], [W - 24, 24]]) {
    rect(ctx, 'velvetRed', x0, 40, w, 158);
    for (let x = x0 + 3; x < x0 + w; x += 6) rect(ctx, 'velvetDark', x, 40, 2, 158);
  }
  rect(ctx, 'velvetDark', 0, 40, W, 8);
  // estrade + bureau de l'animateur (droite)
  rect(ctx, 'stage3', 0, 182, W, 16);
  rect(ctx, 'stage1', 0, 182, W, 1);
  rect(ctx, 'ply2', 112, 160, 60, 36);
  rect(ctx, 'ply1', 110, 158, 64, 3);
  rect(ctx, 'wood2', 116, 166, 52, 1);
  line(ctx, 'metal2', 124, 158, 128, 148); // micro
  rect(ctx, 'ink', 127, 145, 3, 4);
  rect(ctx, 'cream', 160, 152, 5, 6); // tasse
  rect(ctx, 'roofBlue', 160, 154, 5, 2);
  // fauteuil des invités (gauche), dossier derrière l'invité
  rect(ctx, 'velvetDark', 46, 150, 40, 30);
  rect(ctx, 'velvetRed', 48, 152, 36, 26);
  // sol
  rect(ctx, 'stage1', 0, 198, W, H - 198);
  for (let y = 204; y < H; y += 9) rect(ctx, 'stage2', 0, y, W, 1);
};
/** Accoudoirs et assise du fauteuil, devant les jambes de l'invité. */
export const talkChairFront = (ctx: Ctx) => {
  rect(ctx, 'velvetDark', 42, 176, 48, 10);
  rect(ctx, 'velvetRed', 44, 176, 44, 6);
  rect(ctx, 'velvetDark', 40, 164, 8, 22);
  rect(ctx, 'velvetDark', 84, 164, 8, 22);
  rect(ctx, 'velvetRed', 41, 164, 6, 4);
  rect(ctx, 'velvetRed', 85, 164, 6, 4);
};
