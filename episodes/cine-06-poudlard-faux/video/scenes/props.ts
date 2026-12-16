import {aRect, Ctx, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import type {PalKey} from '../../../../engine/core/palette';

/*
 * Les accessoires de l'épisode : la bibliothèque de livres anciens (fond) et l'annuaire relié en cuir, ouvert (image 0).
 * Évocation générique : aucune reprise d'un plan ou d'un décor du film.
 */

const SPINES: [PalKey, PalKey][] = [
  ['pfLeather1', 'pfLeather2'],
  ['velvetDark', 'stage1'],
  ['wood2', 'wood3'],
  ['navy', 'nightA'],
  ['g4', 'r3'],
  ['brickShade', 'pfLeather2'],
];

/** Une étagère de livres anciens entre y0 (haut) et la planche à `shelfY`. Dos de hauteurs variées, nervures dorées. */
export const bookShelf = (ctx: Ctx, y0: number, shelfY: number, seed: number) => {
  rect(ctx, 'wood3', 0, y0, W, shelfY - y0);
  let x = 1;
  let i = 0;
  while (x < W) {
    const w = 5 + Math.floor(hash2(i, seed) * 5);
    const h = shelfY - y0 - 2 - Math.floor(hash2(i, seed + 1) * 9);
    const [lit, shade] = SPINES[Math.floor(hash2(i, seed + 2) * SPINES.length)];
    const top = shelfY - h;
    rect(ctx, lit, x, top, w, h);
    rect(ctx, shade, x + w - 1, top, 1, h);
    // nervures et dorure
    rect(ctx, 'blond', x + 1, top + 3, w - 2, 1);
    rect(ctx, 'blond', x + 1, shelfY - 5, w - 2, 1);
    if (hash2(i, seed + 3) > 0.5) rect(ctx, 'sep2', x + 1, top + Math.floor(h / 2) - 2, w - 2, 4); // étiquette
    x += w + (hash2(i, seed + 4) > 0.85 ? 2 : 0);
    i++;
  }
  rect(ctx, 'wood2', 0, shelfY, W, 3);
  rect(ctx, 'wood1', 0, shelfY, W, 1);
  rect(ctx, 'r3', 0, shelfY + 3, W, 1);
};

/** Combiné téléphonique à l'ancienne (13×7), en-tête d'une page d'annuaire : c'est lui qui dit « annuaire » d'un coup d'œil. */
export const phoneIcon = (ctx: Ctx, x: number, y: number) => {
  rect(ctx, 'ink', x + 2, y, 9, 2); // la poignée
  rect(ctx, 'ink', x, y + 1, 4, 3); // écouteur
  rect(ctx, 'ink', x + 9, y + 1, 4, 3); // micro
  rect(ctx, 'ink', x + 3, y + 4, 7, 3); // le socle
  rect(ctx, 'pfPage', x + 5, y + 5, 3, 1);
};

/** Une page d'annuaire : 2 colonnes de lignes « NOM ......... 0123 », en-tête avec le combiné. */
const directoryPage = (ctx: Ctx, x0: number, y0: number, w: number, h: number, seed: number) => {
  phoneIcon(ctx, x0 + Math.floor(w / 2) - 6, y0 + 2);
  rect(ctx, 'sep2', x0 + 3, y0 + 11, w - 6, 1);
  const colW = Math.floor((w - 9) / 2);
  for (let c = 0; c < 2; c++) {
    const cx = x0 + 3 + c * (colW + 3);
    for (let r = 0; r < Math.floor((h - 17) / 3); r++) {
      const y = y0 + 14 + r * 3;
      const name = 4 + Math.floor(hash2(r, seed + c) * 6);
      rect(ctx, 'sep1', cx, y, name, 1); // le nom
      for (let d = cx + name + 1; d < cx + colW - 5; d += 2) px(ctx, 'pfPageShade', d, y); // les points de suite
      rect(ctx, 'ink', cx + colW - 4, y, 4, 1); // le numéro
    }
  }
};

/**
 * L'annuaire relié en cuir, ouvert, vu de face et légèrement de haut : couverture de cuir qui déborde, deux pages bombées,
 * pli central ombré, et l'épaisseur des pages (un annuaire est épais) sous la couverture. `cx` centre, `top` haut des pages.
 */
export const DIR_W = 140;
export const DIR_H = 74;
export const openDirectory = (ctx: Ctx, cx: number, top: number) => {
  const x0 = cx - DIR_W / 2;
  // ombre portée sur le bureau, couverture en cuir
  aRect(ctx, 'vig', 0.45, x0 - 2, top + DIR_H + 6, DIR_W + 8, 5);
  rect(ctx, 'pfLeather2', x0 - 4, top + 2, DIR_W + 8, DIR_H + 6);
  rect(ctx, 'pfLeather1', x0 - 4, top + 2, DIR_W + 8, 2);
  // dorure du bord de couverture
  for (let x = x0 - 2; x < x0 + DIR_W + 2; x += 3) px(ctx, 'blond', x, top + DIR_H + 6);
  // épaisseur des pages : tranche rayée sous chaque page
  for (let i = 0; i < 4; i++) {
    rect(ctx, i % 2 ? 'pfPageShade' : 'pfPage', x0, top + DIR_H + i, DIR_W, 1);
  }
  // les deux pages, bombées vers le pli (le haut descend de 2 px vers le centre)
  const half = DIR_W / 2;
  for (let x = 0; x < DIR_W; x++) {
    const d = Math.abs(x - half + 0.5) / half; // 1 au bord, 0 au pli
    const dip = Math.round(Math.pow(1 - d, 2) * 4);
    rect(ctx, 'pfPage', x0 + x, top + dip, 1, DIR_H - dip);
  }
  directoryPage(ctx, x0 + 2, top + 3, half - 6, DIR_H - 6, 1);
  directoryPage(ctx, x0 + half + 4, top + 3, half - 6, DIR_H - 6, 7);
  // pli central : ombre dégradée
  rect(ctx, 'pfPageShade', cx - 3, top + 2, 6, DIR_H - 2);
  rect(ctx, 'sep2', cx - 1, top + 3, 2, DIR_H - 3);
  line(ctx, 'pfPageShade', x0, top, x0, top + DIR_H);
  line(ctx, 'pfPageShade', x0 + DIR_W - 1, top, x0 + DIR_W - 1, top + DIR_H);
  // signet de soie qui pend du pli
  rect(ctx, 'velvetRed', cx + 1, top + DIR_H - 2, 2, 12);
  px(ctx, 'velvetDark', cx + 1, top + DIR_H + 9);
};

/** Une bougie flottante (3×8) et sa flamme qui vacille ; `t` = temps d'ambiance (figé sous les sous-titres). */
export const floatingCandle = (ctx: Ctx, x: number, y: number, t: number, seed: number) => {
  const bob = Math.round(Math.sin(t * 1.6 + seed) * 1.2);
  const yy = y + bob;
  aRect(ctx, 'spot2', 0.12, x - 3, yy - 8, 9, 9); // halo
  rect(ctx, 'snow', x, yy, 3, 8);
  rect(ctx, 'snow2', x + 2, yy, 1, 8);
  px(ctx, 'snow2', x, yy + 2); // coulure
  rect(ctx, 'r3', x + 1, yy - 1, 1, 1); // mèche
  const tall = Math.sin(t * 9 + seed * 3) > 0;
  rect(ctx, 'spot2', x, yy - (tall ? 4 : 3), 3, tall ? 3 : 2);
  rect(ctx, 'spot1', x + 1, yy - (tall ? 5 : 4), 1, tall ? 4 : 3);
};

/** Une chouette blanche perchée (12×15), vue de face : tête ronde, ailes repliées, plumes mouchetées ; `blink` ferme les yeux. */
export const snowOwl = (ctx: Ctx, x: number, feet: number, blink: boolean) => {
  const y = feet - 15;
  // silhouette ronde, ligne par ligne : [début, largeur]
  const rows: [number, number][] = [[3, 6], [2, 8], [1, 10], [1, 10], [1, 10], [2, 8], [1, 10], [1, 10], [1, 10], [1, 10], [1, 10], [1, 10], [2, 8], [3, 6]];
  rows.forEach(([dx, w], r) => rect(ctx, 'snow', x + dx, y + r, w, 1));
  // ailes repliées (ombre et bord)
  for (let r = 6; r < 13; r++) {
    px(ctx, 'snow2', x + 1 + (r > 11 ? 1 : 0), y + r);
    px(ctx, 'snow2', x + 10 - (r > 11 ? 1 : 0), y + r);
    if (r > 7) {
      px(ctx, 'bw2', x + 3, y + r);
      px(ctx, 'bw2', x + 8, y + r);
    }
  }
  for (const [dx, dy] of [[5, 8], [6, 10], [5, 12], [2, 9], [9, 10]]) px(ctx, 'bw3', x + dx, y + dy);
  if (blink) {
    rect(ctx, 'bw2', x + 2, y + 3, 3, 1);
    rect(ctx, 'bw2', x + 7, y + 3, 3, 1);
  } else {
    rect(ctx, 'spot2', x + 2, y + 2, 3, 3);
    rect(ctx, 'spot2', x + 7, y + 2, 3, 3);
    px(ctx, 'ink', x + 3, y + 3);
    px(ctx, 'ink', x + 8, y + 3);
  }
  rect(ctx, 'bw3', x + 5, y + 4, 2, 2); // bec
  rect(ctx, 'bw3', x + 3, feet - 1, 2, 1); // serres
  rect(ctx, 'bw3', x + 7, feet - 1, 2, 1);
};

/** Des lunettes rondes cerclées de métal, posées à plat (21×7). */
export const roundGlasses = (ctx: Ctx, x: number, y: number) => {
  for (const ox of [0, 12]) {
    rect(ctx, 'metal1', x + ox + 2, y, 5, 1);
    rect(ctx, 'metal1', x + ox + 2, y + 6, 5, 1);
    rect(ctx, 'metal1', x + ox, y + 2, 1, 3);
    rect(ctx, 'metal1', x + ox + 8, y + 2, 1, 3);
    px(ctx, 'metal1', x + ox + 1, y + 1);
    px(ctx, 'metal1', x + ox + 7, y + 1);
    px(ctx, 'metal1', x + ox + 1, y + 5);
    px(ctx, 'metal1', x + ox + 7, y + 5);
    aRect(ctx, 'sky1', 0.25, x + ox + 1, y + 1, 7, 5);
    px(ctx, 'snow', x + ox + 3, y + 2); // reflet
  }
  rect(ctx, 'metal1', x + 9, y + 2, 3, 1); // le pont
  line(ctx, 'metal2', x, y + 3, x - 5, y + 7); // branches
  line(ctx, 'metal2', x + 20, y + 3, x + 25, y + 7);
};

/** Une baguette de bois posée en diagonale, poignée sculptée : de (x0, y0) vers la pointe (x0 + len, y0 - len / 4). */
export const wand = (ctx: Ctx, x0: number, y0: number, len: number) => {
  for (let i = 0; i <= len; i++) {
    const x = x0 + i;
    const y = Math.round(y0 - i / 4);
    const handle = i < 10;
    rect(ctx, handle ? 'wood3' : 'wood1', x, y, 1, handle ? 2 : 1);
    if (handle && i % 3 === 0) px(ctx, 'blond', x, y);
  }
  px(ctx, 'r3', x0 + len, Math.round(y0 - len / 4) + 1);
};
