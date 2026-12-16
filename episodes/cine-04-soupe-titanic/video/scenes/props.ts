import {aRect, Ctx, ellipse, hash2, line, px, rect} from '../../../../engine/core/pixel/draw';

/* Objets de l'épisode : la marmite de soupe et sa louche, la vapeur violette en spirale, les silhouettes d'équipe qui vacillent. */

/** Ordonnée du bord de la marmite (surface de la soupe). */
export const POT_RIM = 140;

/** La grande marmite de cantine, centrée en cx, bord en POT_RIM, fond posé sur `base`. Soupe crème avec morceaux (crevettes, moules). */
export const pot = (ctx: Ctx, cx: number, base: number, f: number) => {
  const hw = 42;
  const top = POT_RIM;
  // anses
  for (const s of [-1, 1]) {
    rect(ctx, 'metal2', cx + s * (hw + 1) - (s < 0 ? 6 : 0), top + 8, 6, 3);
    rect(ctx, 'metal2', cx + s * (hw + 5) - (s < 0 ? 2 : 0), top + 8, 2, 9);
  }
  // corps : métal, reflet vertical, ombre à droite, cerclages
  rect(ctx, 'metal2', cx - hw, top, hw * 2, base - top);
  rect(ctx, 'metal1', cx - hw + 6, top + 4, 5, base - top - 8);
  rect(ctx, 'metal1', cx - hw + 14, top + 4, 2, base - top - 8);
  rect(ctx, 'stage3', cx + hw - 10, top + 2, 10, base - top - 2);
  rect(ctx, 'stage2', cx - hw, top + 12, hw * 2, 1);
  rect(ctx, 'stage2', cx - hw, base - 6, hw * 2, 1);
  // bord (ellipse) puis soupe
  ellipse(ctx, 'metal1', cx, top, hw + 1, 7);
  ellipse(ctx, 'stage2', cx, top, hw - 2, 5);
  ellipse(ctx, 'soup2', cx, top + 1, hw - 3, 4);
  ellipse(ctx, 'soup1', cx, top, hw - 6, 3);
  // morceaux (crevettes, moules) et bulles qui éclatent
  const bits: [number, number, string][] = [[-24, 0, 'roofRed'], [-8, 1, 'ink'], [10, -1, 'roofRed'], [22, 1, 'ink'], [-30, 1, 'soup2'], [2, 2, 'soup2']];
  for (const [dx, dy, k] of bits) rect(ctx, k, cx + dx, top + dy, 2, 1);
  for (let i = 0; i < 4; i++) {
    const ph = (f + i * 11) % 44;
    if (ph < 6) px(ctx, ph < 3 ? 'soup1' : 'haze1', cx - 26 + Math.round(hash2(i, 9) * 52), top - 1 + (ph % 2));
  }
  // reflet violet sur la soupe
  aRect(ctx, 'haze1', 0.35, cx - 14, top - 1, 28, 2);
};

/** La louche plantée dans la soupe : manche jusqu'à (hx, hy). */
export const ladle = (ctx: Ctx, cx: number, hx: number, hy: number) => {
  line(ctx, 'metal1', cx + 12, POT_RIM - 1, hx, hy);
  line(ctx, 'metal2', cx + 13, POT_RIM - 1, hx + 1, hy);
  rect(ctx, 'metal2', hx - 1, hy - 3, 3, 4);
};

/**
 * La vapeur droguée : deux rubans violets qui montent du bord en s'enroulant en spirale jusqu'à `topY`, qui tourne lentement.
 * `t` en secondes (ambiance au-dessus des sous-titres).
 */
export const spiralSteam = (ctx: Ctx, cx: number, baseY: number, topY: number, t: number, grow = 1) => {
  const h = baseY - topY;
  for (const [k, ph] of [['haze2', Math.PI], ['haze1', 0]] as const) {
    for (let i = 0; i < 160; i++) {
      const u = i / 160;
      const r = (4 + u * 26) * grow;
      const a = u * Math.PI * 5 + ph - t * 2.2 * grow;
      const x = Math.round(cx + Math.cos(a) * r);
      const y = Math.round(baseY - u * h + Math.sin(a) * r * 0.25);
      const s = Math.round((u < 0.3 ? 3 : u < 0.85 ? 2 : 1) * Math.min(grow, 1.5));
      aRect(ctx, k, 0.9 - u * 0.4, x, y, s, s);
    }
  }
  // petits tourbillons isolés qui s'échappent
  for (let i = 0; i < 5; i++) {
    const u = ((t * 0.25 + i / 5) % 1);
    const x = Math.round(cx + Math.sin(i * 2.1 + t * 2) * (20 + i * 4));
    const y = Math.round(baseY - u * h);
    aRect(ctx, 'haze1', 0.6 * (1 - u), x, y, 2, 1);
    aRect(ctx, 'haze1', 0.6 * (1 - u), x + 1, y - 1, 1, 1);
  }
};

/**
 * Silhouette d'un membre de l'équipe (ombre chinoise, liseré de projecteur à gauche), pieds en (x, feet), hauteur ≈ 38 px.
 * `tilt` = décalage horizontal de la tête par rapport aux pieds (le corps penche, ligne par ligne) ; `arm` : 'up' (main sur la tête), 'out' (bras écartés).
 */
export const crewSilhouette = (ctx: Ctx, x: number, feet: number, tilt: number, arm: 'up' | 'out' | 'down', cap = false) => {
  const H = 38;
  const off = (y: number) => Math.round(((feet - y) / H) * tilt);
  const row = (y: number, x0: number, w: number) => rect(ctx, 'stage1', x + off(y) + x0, y, w, 1);
  for (let y = feet - 15; y < feet; y++) {
    row(y, -5, 4); // jambes
    row(y, 1, 4);
  }
  for (let y = feet - 30; y < feet - 15; y++) row(y, -6, 12); // buste
  for (let y = feet - 31; y < feet - 29; y++) row(y, -4, 8); // épaules
  // liseré : un seul trait sur le bord gauche du buste et de la tête (la lumière vient de la gauche)
  for (let y = feet - 30; y < feet - 15; y++) px(ctx, 'spot2', x + off(y) - 6, y);
  // tête
  const hx = x + off(feet - 35);
  ellipse(ctx, 'stage1', hx, feet - 35, 4, 4);
  for (const dy of [-2, -1, 0, 1]) px(ctx, 'spot2', hx - 4 + (dy === -2 ? 1 : 0), feet - 35 + dy);
  if (cap) rect(ctx, 'stage1', hx - 5, feet - 39, 11, 2);
  // bras
  const sy = feet - 28;
  const sx = x + off(sy);
  if (arm === 'up') {
    line(ctx, 'stage1', sx - 6, sy, sx - 8, sy - 10);
    line(ctx, 'stage1', sx - 8, sy - 10, hx - 3, feet - 40);
    line(ctx, 'stage1', sx + 6, sy, sx + 8, sy + 12);
  } else if (arm === 'out') {
    line(ctx, 'stage1', sx - 6, sy, sx - 15, sy + 4);
    line(ctx, 'stage1', sx + 6, sy, sx + 15, sy - 4);
  } else {
    line(ctx, 'stage1', sx - 6, sy, sx - 8, sy + 13);
    line(ctx, 'stage1', sx + 6, sy, sx + 8, sy + 13);
  }
};

/** Un bol de soupe (crème, vapeur violette discrète), bord en (x, y). */
export const bowl = (ctx: Ctx, x: number, y: number, f: number, full = true) => {
  rect(ctx, 'snow2', x - 6, y, 13, 1);
  rect(ctx, 'snow', x - 5, y + 1, 11, 3);
  rect(ctx, 'snow2', x - 4, y + 4, 9, 1);
  if (full) {
    rect(ctx, 'soup1', x - 5, y, 11, 1);
    px(ctx, 'roofRed', x - 2, y);
    const k = Math.floor(f / 8) % 3;
    px(ctx, 'haze1', x - 1 + k, y - 2);
    px(ctx, 'haze1', x + 1 - k, y - 4);
  }
};

/** Des étoiles qui tournent au-dessus d'une tête (centre (x, y)), `n` étoiles, temps `t` en s. */
export const dizzy = (ctx: Ctx, x: number, y: number, t: number, n = 3) => {
  for (let i = 0; i < n; i++) {
    const a = t * 5 + (i * Math.PI * 2) / n;
    const sx = Math.round(x + Math.cos(a) * 9);
    const sy = Math.round(y + Math.sin(a) * 3);
    const k = i % 2 ? 'haze1' : 'spot1';
    px(ctx, k, sx, sy);
    px(ctx, k, sx - 1, sy);
    px(ctx, k, sx + 1, sy);
    px(ctx, k, sx, sy - 1);
    px(ctx, k, sx, sy + 1);
  }
};
