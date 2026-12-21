import {aRect, Ctx, ellipse, hash2, px, rect, W} from '../../../../engine/core/pixel/draw';
import {glyphs} from '../../../../engine/themes/cinema';
import {kana, KANA_N, sushiWord} from './kana';

/**
 * La pluie de code, de y = 0 à `bottom` : colonnes de katakana et de chiffres (en miroir une fois sur deux), tête claire, traîne qui s'éteint.
 * `t` = temps d'ambiance (figé sous les sous-titres par l'appelant) ; `dimTo` : hauteur jusqu'à laquelle la pluie reste discrète (bannière).
 */
export const codeRain = (ctx: Ctx, t: number, bottom: number, dimTo = 0) => {
  rect(ctx, 'mxNight', 0, 0, W, bottom);
  const STEP = 7;
  const rows = Math.ceil(bottom / STEP);
  for (let c = 0; c < 23; c++) {
    const x = c * 8;
    const speed = 5 + hash2(c, 1) * 6; // lignes par seconde
    const len = 7 + Math.floor(hash2(c, 2) * 12);
    const loop = rows + len + Math.floor(hash2(c, 3) * 10);
    for (let drop = 0; drop < 2; drop++) {
      const head = Math.floor(hash2(c, 4) * loop + drop * (loop / 2) + t * speed) % loop;
      for (let i = 0; i < len; i++) {
        const r = head - i;
        const y = r * STEP;
        if (r < 0 || y + 5 > bottom) continue;
        const h = hash2(c * 31 + r, 5 + Math.floor(t * 2 + r * 0.3) * (hash2(c, r) > 0.8 ? 1 : 0));
        ctx.globalAlpha = (i === 0 ? 1 : Math.max(0.15, 1 - i / len)) * (y < dimTo ? 0.35 : 1);
        const k = i === 0 ? 'mxGlow' : i < len / 2 ? 'mxGreen' : 'mxDim';
        const flip = hash2(c, r + 9) > 0.5;
        if (h > 0.84) glyphs(ctx, '01245'[Math.floor(hash2(r, c) * 5)], x + 1, y, k);
        else kana(ctx, Math.floor(h * 1.19 * KANA_N), x, y, k, 1, flip);
        ctx.globalAlpha = 1;
      }
    }
  }
};

/** Un maki vu de trois quarts : rouleau de nori, tranche de riz, thon et concombre au centre. (cx, cy) = centre de la tranche. */
export const maki = (ctx: Ctx, cx: number, cy: number, rx = 14) => {
  const ry = Math.round(rx * 0.55);
  const h = Math.round(rx * 0.85);
  aRect(ctx, 'vig', 0.3, cx - rx + 3, cy + h + ry - 2, rx * 2, 3); // ombre sur la page
  // le flanc de nori
  ellipse(ctx, 'r3', cx, cy + h, rx, ry);
  rect(ctx, 'r3', cx - rx, cy, rx * 2 + 1, h);
  rect(ctx, 'g4', cx - rx + 3, cy + ry - 2, 3, h); // reflet de l'algue
  rect(ctx, 'ink', cx + rx - 3, cy + 2, 3, h);
  // la tranche : nori, riz, garniture
  ellipse(ctx, 'r3', cx, cy, rx, ry);
  ellipse(ctx, 'snow', cx, cy, rx - 2, ry - 1);
  for (let i = 0; i < rx * 2; i++) {
    const x = cx - rx + 3 + Math.floor(hash2(i, 41) * (rx * 2 - 5));
    const y = cy - ry + 3 + Math.floor(hash2(i, 42) * (ry * 2 - 5));
    px(ctx, 'snow2', x, y);
  }
  const s = Math.max(2, Math.round(rx / 3));
  rect(ctx, 'roofRed', cx - s - 1, cy - Math.floor(s / 2), s + 1, s);
  rect(ctx, 'redShade', cx - s - 1, cy - Math.floor(s / 2) + s - 1, s + 1, 1);
  rect(ctx, 'roofGreen', cx + 1, cy - Math.floor(s / 2) - 1, s, s);
  rect(ctx, 'g1', cx + 1, cy - Math.floor(s / 2) - 1, s, 1);
};

export const BOOK = {x: 12, w: 156, h: 74};

/**
 * Le livre de cuisine japonais ouvert, haut des pages à `top` : couverture de toile rouge, deux pages bombées ;
 * à gauche la photo du plat (les maki), à droite l'en-tête « スシ » et la recette en colonnes verticales, qui virent au vert vers le haut.
 */
export const cookbook = (ctx: Ctx, top: number) => {
  const {x: x0, w, h} = BOOK;
  const half = w / 2;
  aRect(ctx, 'vig', 0.45, x0 - 2, top + h + 6, w + 8, 5);
  rect(ctx, 'velvetDark', x0 - 4, top + 2, w + 8, h + 6);
  rect(ctx, 'velvetRed', x0 - 4, top + 2, w + 8, 2);
  for (let i = 0; i < 4; i++) rect(ctx, i % 2 ? 'wallShade' : 'wall', x0, top + h + i, w, 1); // tranche des pages
  for (let x = 0; x < w; x++) {
    const d = Math.abs(x - half + 0.5) / half;
    rect(ctx, 'wall', x0 + x, top + Math.round(Math.pow(1 - d, 2) * 4), 1, h - Math.round(Math.pow(1 - d, 2) * 4));
  }
  rect(ctx, 'wallShade', x0 + half - 3, top + 3, 6, h - 3); // pli
  rect(ctx, 'sep2', x0 + half - 1, top + 4, 2, h - 4);
  // page de gauche : le cadre de la photo et la légende
  rect(ctx, 'ply1', x0 + 5, top + 5, half - 12, h - 18);
  rect(ctx, 'ply2', x0 + 5, top + 5, half - 12, 1);
  for (let i = 0; i < 2; i++) {
    for (let x = x0 + 6; x < x0 + half - 12; x += 7) if (hash2(x, i + 31) > 0.12) kana(ctx, Math.floor(hash2(x, i + 17) * KANA_N), x, top + h - 11 + i * 6, 'r2');
  }
  // page de droite : l'en-tête puis la recette en colonnes, de droite à gauche
  const rx0 = x0 + half + 6;
  sushiWord(ctx, x0 + w - 33, top + 5, 'velvetRed', 2);
  rect(ctx, 'velvetRed', x0 + w - 33, top + 17, 27, 1);
  for (let c = 0; c < 8; c++) {
    const x = x0 + w - 12 - c * 8;
    const n = 6 + Math.floor(hash2(c, 21) * 2);
    const y0 = c < 4 ? top + 21 : top + 7; // les quatre colonnes de droite passent sous l'en-tête
    for (let r = 0; r < n && y0 + r * 7 + 5 < top + h - 3; r++) {
      if (x >= rx0) kana(ctx, c * 13 + r * 5, x, y0 + r * 7, c >= 3 && r < (c < 4 ? 1 : 2) ? 'mxDim' : 'ink');
    }
  }
};
