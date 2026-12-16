import {aRect, Ctx, H, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';

/*
 * Le plateau de nuit sur un quai (Dartmouth, 1996) : ciel de nuit, eau du port avec reflets, le paquebot en fond, un grand projecteur sur pied
 * qui découpe un cône chaud, puis, au premier plan, la table de la cantine (fixe sous les sous-titres).
 */

/** Haut du plateau de la table de cantine. */
export const TABLE_Y = 198;
/** Ligne du quai (pieds de l'équipe en arrière-plan). */
export const QUAY_Y = 150;

export const drawNightSet = (ctx: Ctx) => {
  rect(ctx, 'nightA', 0, 0, W, 70);
  rect(ctx, 'nightB', 0, 70, W, 42);
  for (let i = 0; i < 16; i++) rect(ctx, 'sky3', Math.round(hash2(i, 2) * W), 6 + Math.round(hash2(i, 3) * 60), 1, 1); // étoiles
  // l'autre rive : collines et quelques lumières
  rect(ctx, 'nightC', 0, 106, W, 6);
  for (let i = 0; i < 9; i++) rect(ctx, 'spot2', 6 + Math.round(hash2(i, 5) * (W - 12)), 108, 1, 1);
  // l'eau du port
  rect(ctx, 'nightB', 0, 112, W, QUAY_Y - 112);
  for (let i = 0; i < 14; i++) aRect(ctx, 'nightC', 0.8, Math.round(hash2(i, 6) * W), 116 + Math.round(hash2(i, 7) * 28), 6, 1);
  liner(ctx, 12, 128);
  // le quai
  rect(ctx, 'stage2', 0, QUAY_Y, W, TABLE_Y - QUAY_Y);
  rect(ctx, 'stage3', 0, QUAY_Y, W, 1);
  // projecteur sur pied (gauche) et son cône chaud vers l'équipe, à droite
  line(ctx, 'metal2', 20, QUAY_Y, 20, 92);
  line(ctx, 'metal2', 14, QUAY_Y, 20, QUAY_Y - 8);
  line(ctx, 'metal2', 26, QUAY_Y, 20, QUAY_Y - 8);
  rect(ctx, 'metal2', 14, 82, 13, 10);
  rect(ctx, 'metal1', 15, 83, 11, 2);
  rect(ctx, 'spot1', 27, 84, 1, 7);
  for (let i = 0; i < 150; i++) {
    const hw = Math.round(4 + i * 0.3);
    aRect(ctx, 'spot2', 0.07, 28 + i, 87 - hw + Math.round(i * 0.42), 1, hw * 2);
  }
  aRect(ctx, 'spot2', 0.12, 90, QUAY_Y - 2, 90, 3); // la flaque de lumière sur le quai
};

/**
 * Le paquebot à quatre cheminées en arrière-plan (évocation du film, sans reprise d'une image du film) : coque sombre,
 * superstructure claire, hublots allumés, cheminées chamois à coiffe noire, mâts ; proue vers la droite, ligne de flottaison en `wl`.
 */
const liner = (ctx: Ctx, x0: number, wl: number) => {
  const L = 132;
  // coque : poupe arrondie à gauche, proue effilée à droite
  for (let y = wl - 11; y < wl; y++) {
    const k = wl - y;
    rect(ctx, 'stage1', x0 + Math.max(0, 3 - k), y, L - Math.round((11 - k) * 0.6), 1);
  }
  rect(ctx, 'bw3', x0 + 2, wl - 12, L - 8, 1); // liston clair
  for (let i = 0; i < 18; i++) px(ctx, 'spot2', x0 + 8 + i * 6, wl - 8); // hublots
  for (let i = 0; i < 12; i++) px(ctx, 'spot2', x0 + 14 + i * 8, wl - 5);
  // superstructure
  rect(ctx, 'bw3', x0 + 22, wl - 17, 88, 5);
  rect(ctx, 'bw2', x0 + 22, wl - 17, 88, 1);
  for (let i = 0; i < 14; i++) px(ctx, 'spot1', x0 + 25 + i * 6, wl - 15);
  // quatre cheminées, légèrement inclinées vers l'arrière
  for (let i = 0; i < 4; i++) {
    const fx = x0 + 34 + i * 19;
    for (let y = wl - 32; y < wl - 17; y++) {
      const dx = Math.round((wl - 17 - y) * -0.15);
      rect(ctx, y < wl - 28 ? 'ink' : 'ply2', fx + dx, y, 6, 1);
    }
  }
  // mâts et étai
  line(ctx, 'metal2', x0 + 14, wl - 12, x0 + 12, wl - 40);
  line(ctx, 'metal2', x0 + L - 18, wl - 12, x0 + L - 16, wl - 40);
  for (let x = x0 + 13; x < x0 + L - 17; x += 3) px(ctx, 'metal2', x, wl - 40 + Math.round(Math.abs(x - (x0 + L / 2)) * 0.02));
  // reflet des hublots dans l'eau
  for (let i = 0; i < 10; i++) aRect(ctx, 'spot2', 0.35, x0 + 10 + i * 12, wl + 2 + (i % 3), 3, 1);
};

/** Table de la cantine au premier plan (planches), fixe. */
export const drawTable = (ctx: Ctx) => {
  rect(ctx, 'ply1', 0, TABLE_Y, W, 3);
  rect(ctx, 'ply2', 0, TABLE_Y + 3, W, H - TABLE_Y - 3);
  for (let y = TABLE_Y + 12; y < H; y += 14) rect(ctx, 'wood2', 0, y, W, 1);
};

/** Le devant du quai (sous les sous-titres : fixe) : dalles de béton et bord en bois. */
export const drawQuayFront = (ctx: Ctx) => {
  rect(ctx, 'stage2', 0, TABLE_Y, W, H - TABLE_Y);
  for (let y = TABLE_Y + 10; y < H; y += 16) rect(ctx, 'stage1', 0, y, W, 1);
  for (let x = 0; x < W; x += 30) rect(ctx, 'stage1', x, TABLE_Y, 1, H - TABLE_Y);
};

/** Caméra de cinéma sur trépied, pieds au sol en (x, floor). */
export const tripodCamera = (ctx: Ctx, x: number, floor: number) => {
  line(ctx, 'metal2', x, floor - 30, x - 9, floor);
  line(ctx, 'metal2', x, floor - 30, x + 9, floor);
  line(ctx, 'metal2', x, floor - 30, x, floor);
  rect(ctx, 'stage1', x - 12, floor - 44, 22, 14);
  rect(ctx, 'stage3', x - 11, floor - 43, 20, 2);
  rect(ctx, 'metal2', x - 18, floor - 41, 6, 8); // objectif
  rect(ctx, 'metal1', x - 18, floor - 40, 1, 6);
  for (const dx of [-6, 4]) {
    rect(ctx, 'stage1', x + dx - 4, floor - 54, 9, 9); // bobines
    rect(ctx, 'metal2', x + dx, floor - 50, 1, 1);
  }
};
