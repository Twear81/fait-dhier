import {Ctx, ellipse, hash2, px, rect} from '../../../../engine/core/pixel/draw';

/*
 * Le demi-géant (évoqué, jamais un portrait) : crinière grise et brune qui tombe sur les épaules, barbe brune très fournie jusqu'au ventre,
 * long manteau brun avec des fourrures pâles au col, silhouette ronde et massive, grosses mains, bottes.
 * Du visage, on ne voit qu'une bande de peau entre la crinière et la barbe : deux yeux en points, un nez.
 */

/** Rangée de mèches : couleur de base + mèches plus claires et plus sombres, ondulées. */
const strands = (ctx: Ctx, y: number, x0: number, x1: number, base: string, light: string, dark: string, seed: number, wave: number) => {
  for (let x = Math.round(x0); x <= Math.round(x1); x++) {
    // mèches verticales ondulées, irrégulières (pas de motif régulier)
    const lane = Math.floor((x + Math.sin(y * 0.16) * wave) / 2);
    const v = hash2(lane, Math.floor((y + lane * 3) / 14), seed);
    px(ctx, v > 0.72 ? light : v < 0.2 ? dark : base, x, y);
  }
};

/** Le géant, pieds en (cx, sillY) ; `top` = haut de la crinière (sous le linteau). `sec` anime la respiration et le clignement. */
export const giant = (ctx: Ctx, cx: number, sillY: number, top: number, sec: number) => {
  const b = Math.floor(sec * 1.2) % 2; // respiration lente (1 px)
  const hem = sillY - 12;
  const shoulder = top + 26 + b;
  // bottes
  for (const dx of [-16, 5]) {
    rect(ctx, 'r3', cx + dx, hem, 11, 12);
    rect(ctx, 'r2', cx + dx, hem, 11, 2);
  }
  // manteau : épaules larges, ventre rond, ourlet
  for (let y = shoulder; y < hem; y++) {
    const k = (y - shoulder) / (hem - shoulder);
    const half = Math.round(29 + Math.sin(Math.min(1, k * 1.3) * Math.PI) * 5 - (k > 0.9 ? (k - 0.9) * 20 : 0));
    rect(ctx, 'wood3', cx - half, y, half * 2 + 1, 1);
    rect(ctx, 'wood2', cx - half, y, 4, 1); // côté éclairé par la porte… et par l'âtre du dehors
    rect(ctx, 'r3', cx + half - 2, y, 3, 1);
    px(ctx, 'r2', cx - half, y);
    px(ctx, 'r2', cx + half, y);
  }
  // pans du manteau (ouverture centrale), boutons, poches
  for (let y = shoulder + 30; y < hem; y++) px(ctx, 'r2', cx + 2, y);
  for (const y of [shoulder + 34, shoulder + 44]) rect(ctx, 'r1', cx + 4, y, 2, 2);
  for (const dx of [-24, 13]) {
    rect(ctx, 'r2', cx + dx, hem - 28, 11, 1);
    rect(ctx, 'wood2', cx + dx, hem - 27, 11, 1);
  }
  // manches le long du corps et grosses mains
  for (const s of [-1, 1]) {
    for (let y = shoulder + 8; y < shoulder + 58; y++) px(ctx, 'r2', cx + s * 26, y);
    ellipse(ctx, 'skin3', cx + s * 31, shoulder + 61, 4, 4);
    ellipse(ctx, 'skin2', cx + s * 31 - 1, shoulder + 60, 3, 3);
  }
  // fourrures pâles en travers des épaules (col)
  for (let y = shoulder - 3; y < shoulder + 10; y++) {
    const half = 30 - Math.max(0, y - shoulder - 4) * 2;
    for (let x = cx - half; x <= cx + half; x++) {
      const v = hash2(x >> 1, y >> 1, 4);
      if (v > 0.22) px(ctx, v > 0.75 ? 'snow2' : v > 0.5 ? 'r5' : 'r4', x, y);
    }
  }
  giantHead(ctx, cx, top + b, sec);
};

/**
 * La tête du géant (crinière, bande de visage, barbe), `top` = haut de la crinière ; elle descend jusqu'à top + 66.
 * Sert au géant entier et à la fausse tête sur son support. `closed` force les yeux fermés (clignement commandé).
 */
export const giantHead = (ctx: Ctx, cx: number, top: number, sec: number, closed?: boolean) => {
  const shoulder = top + 26;
  const eyesOpen = closed === undefined ? sec % 3.4 < 3.25 : !closed;
  // crinière : grosse masse arrondie, écrasée sous le linteau, qui retombe en longues mèches sur les épaules et la poitrine
  const hy = top + 14; // centre de la tête
  for (let y = top; y < shoulder + 34; y++) {
    const dy = y - hy;
    const half = dy < 0 ? Math.round(21 * Math.sqrt(Math.max(0, 1 - (dy * dy) / 300))) : Math.round(22 + Math.min(dy, 12) * 0.2 - Math.max(0, dy - 24) * 0.25);
    if (half <= 0) continue;
    strands(ctx, y, cx - half, cx + half, 'r4', 'r5', 'wood3', 1, 2);
    if (dy > 22) { // bas des mèches effilé, irrégulier
      for (let x = cx - half; x <= cx + half; x++) if (hash2(x >> 1, y, 9) < (dy - 22) / 20) px(ctx, 'wood3', x, y);
    }
  }
  // visage : une bande de peau entre crinière et barbe (pas un portrait)
  rect(ctx, 'skin2', cx - 8, hy - 3, 17, 8);
  rect(ctx, 'skin1', cx - 7, hy - 3, 15, 3);
  rect(ctx, 'r1', cx - 7, hy - 3, 6, 1); // sourcils broussailleux
  rect(ctx, 'r1', cx + 2, hy - 3, 6, 1);
  if (eyesOpen) {
    rect(ctx, 'ink', cx - 5, hy - 1, 2, 2); // yeux noirs, ronds
    rect(ctx, 'ink', cx + 4, hy - 1, 2, 2);
  } else {
    rect(ctx, 'skin3', cx - 5, hy, 2, 1);
    rect(ctx, 'skin3', cx + 4, hy, 2, 1);
  }
  rect(ctx, 'skin3', cx - 1, hy, 3, 3); // nez
  px(ctx, 'skin1', cx, hy);
  // barbe brune, très fournie, jusqu'au ventre
  for (let y = hy + 3; y < shoulder + 40; y++) {
    const k = (y - hy - 3) / (shoulder + 40 - hy - 3);
    const half = Math.round(10 + Math.sin(Math.min(1, k * 1.8) * Math.PI * 0.5) * 6 - (k > 0.7 ? (k - 0.7) * 40 : 0));
    if (half > 0) strands(ctx, y, cx - half, cx + half, 'wood2', 'wood1', 'wood3', 7, 1.5);
  }
  rect(ctx, 'wood3', cx - 4, hy + 4, 9, 1); // bouche dans la barbe
};
