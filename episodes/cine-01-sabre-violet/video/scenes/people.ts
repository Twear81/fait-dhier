import {PalKey, SKINS} from '../../../../engine/core/palette';
import {Ctx, drawSprite, ellipse, Legend, px, rect} from '../../../../engine/core/pixel/draw';
import {composePerson, drawPerson, OUTFITS} from '../../../../engine/core/sprites/uto';

/* Personnages au double de la taille (plans « héros ») + accessoires de visage, et une mini-police pour graver « BMF ». */

export type BigOpts = Parameters<typeof drawPerson>[3] & {
  /** barbe : grise taillée, blanche fournie (« le réalisateur »), ou bouc gris (« l'acteur », en 2022) */
  beard?: boolean | 'white' | 'goatee';
  /** lunettes de protection baissées sur les yeux (Uto qui grave) */
  goggles?: boolean;
  /** lunettes de vue à grosse monture */
  glasses?: boolean;
  /** houppe de cheveux au-dessus du front */
  quiff?: boolean;
  /** chemise à carreaux (lignes rouges sur la veste) */
  plaid?: boolean;
  /** robe de Jedi brune ouverte sur la tunique, ceinture */
  robe?: boolean;
  /** chemise blanche et cravate (costume) */
  tie?: boolean;
};

/** Hauteur du rig (en px logiques, avant zoom) pour la frame courante. */
const rigRows = (p: BigOpts) => composePerson(p.age, {...OUTFITS[p.outfit], skin: p.skin, longHair: !!p.longHair}, {t: p.t, anim: p.anim ?? 'idle'});

/** Ordonnée locale (pieds = 0) de la ligne `r` de la tête, en tenant compte de la respiration. */
const headRow = (p: BigOpts, r: number) => {
  const rows = rigRows(p);
  const bob = (p.anim ?? 'idle') === 'idle' ? Math.floor(Math.floor((p.t / 30) * 8) / 4) % 2 : Math.floor((p.t / 30) * 8) % 2;
  return -rows.length + 2 + bob + r;
};

/** Cellule (colonne gx du rig de 20 px de large) → x local, avec le miroir. */
const colX = (p: BigOpts, gx: number) => (p.flip ? 9 - gx : gx - 10);
const cells = (ctx: Ctx, p: BigOpts, k: PalKey, y: number, c0: number, c1: number) => {
  for (let c = c0; c <= c1; c++) px(ctx, k, colX(p, c), y);
};

/** Détails dessinés par-dessus le rig, pieds en (0, fy) dans le repère local (avant zoom). */
const extras = (ctx: Ctx, p: BigOpts, fy: number) => {
  const hr = (r: number) => fy + headRow(p, r);
  const body = (r: number) => fy - 9 + r; // 5 lignes de buste (r = 0..4), sans respiration
  if (p.robe) {
    for (let r = 0; r < 5; r++) {
      cells(ctx, p, 'wood3', body(r), r === 0 || r === 4 ? 4 : 3, 5);
      cells(ctx, p, 'wood3', body(r), 14, r === 0 || r === 4 ? 15 : 16);
    }
    cells(ctx, p, 'wood2', body(3), 6, 13); // ceinture
  }
  if (p.plaid) {
    for (let r = 0; r < 5; r++) for (const c of [6, 10, 14]) px(ctx, 'navy', colX(p, c), body(r));
    for (const r of [1, 3]) for (let c = 4; c <= 15; c++) px(ctx, c % 4 === 2 ? 'roofRed' : 'navy', colX(p, c), body(r));
    cells(ctx, p, 'cream', body(0), 8, 11); // col de chemise
  }
  if (p.tie) {
    cells(ctx, p, 'cream', body(0), 8, 11);
    cells(ctx, p, 'cream', body(1), 9, 10);
    for (let r = 0; r < 4; r++) cells(ctx, p, 'roofRed', body(r), 9, 10);
    px(ctx, 'redShade', colX(p, 10), body(2));
  }
  if (p.quiff) {
    cells(ctx, p, OUTFITS[p.outfit].hair[0], hr(0), 7, 13);
    cells(ctx, p, OUTFITS[p.outfit].hair[0], hr(-1), 8, 12);
    cells(ctx, p, OUTFITS[p.outfit].hair[1], hr(0), 12, 13);
  }
  if (p.beard === 'white') {
    cells(ctx, p, SKINS[p.skin][0], hr(5), 6, 13); // front dégagé

    for (const c of [4, 15]) for (let r = 6; r <= 9; r++) px(ctx, 'snow2', colX(p, c), hr(r)); // favoris
    cells(ctx, p, 'snow', hr(9), 4, 8);
    cells(ctx, p, 'snow', hr(9), 11, 15);
    cells(ctx, p, 'snow', hr(10), 5, 14);
    cells(ctx, p, 'snow2', hr(11), 6, 13);
    cells(ctx, p, 'snow2', hr(12), 7, 12);
    cells(ctx, p, 'skin2', hr(10), 9, 10); // bouche
  } else if (p.beard === 'goatee') {
    px(ctx, 'snow2', colX(p, 8), hr(9));
    px(ctx, 'snow2', colX(p, 11), hr(9));
    cells(ctx, p, 'snow2', hr(10), 8, 11);
    cells(ctx, p, 'r4', hr(11), 9, 10);
  } else if (p.beard) {
    const bc: [number, number, number][] = [[9, 4, 5], [9, 11, 5], [10, 5, 10], [11, 6, 8]];
    bc.forEach(([r, c0, n]) => {
      for (let i = 0; i < n; i++) px(ctx, (i + r) % 3 === 0 ? 'r1' : 'r4', colX(p, c0 + i), hr(r));
    });
  }
  if (p.glasses) {
    // monture fine : barre du haut + montants, les yeux (colonnes 7 et 12) et la peau restent visibles
    for (const c0 of [5, 10]) {
      cells(ctx, p, 'ink', hr(6), c0, c0 + 4);
      px(ctx, 'ink', colX(p, c0), hr(7));
      px(ctx, 'ink', colX(p, c0 + 4), hr(7));
    }
  }
  if (p.goggles) {
    const y0 = hr(7);
    for (let c = 4; c < 16; c++) px(ctx, 'metal2', colX(p, c), y0);
    for (const c0 of [5, 10]) for (let c = c0; c < c0 + 4; c++) {
      px(ctx, 'chromaBlue', colX(p, c), y0 + 1);
      px(ctx, 'metal2', colX(p, c), y0 + 2);
    }
    px(ctx, 'spot1', colX(p, 6), y0 + 1);
    px(ctx, 'spot1', colX(p, 11), y0 + 1);
  }
};

/** Dessine un personnage debout au zoom `s` (2 par défaut) : (x, y) = pieds. */
export const drawBig = (ctx: Ctx, x: number, y: number, p: BigOpts, s = 2) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ellipse(ctx, 'stage1', 0, 0, 7, 1);
  drawPerson(ctx, 0, 0, p);
  extras(ctx, p, 0);
  ctx.restore();
};

/**
 * Personnage assis, vu de face, au zoom `s` : le haut du rig jusqu'aux hanches, posé sur l'assise (y = seatY),
 * puis les cuisses en raccourci et les tibias jusqu'au sol (y = floorY). Le siège se dessine avant, les accoudoirs après.
 */
export const drawSeated = (ctx: Ctx, x: number, seatY: number, floorY: number, p: BigOpts, s = 2) => {
  const look = OUTFITS[p.outfit];
  const fl = Math.round((floorY - seatY) / s);
  ctx.save();
  ctx.translate(x, seatY);
  ctx.scale(s, s);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-12, -40, 24, 40);
  ctx.clip();
  drawPerson(ctx, 0, 3, p); // la 1re ligne des jambes (les hanches) tombe juste au-dessus de l'assise
  ctx.restore();
  extras(ctx, p, 3);
  // cuisses en raccourci (genoux vers nous), tibias, chaussures ; contour r3 comme le rig
  rect(ctx, 'r3', -6, 0, 12, 3);
  rect(ctx, look.pants, -5, 0, 10, 2);
  for (const lx of [-5, 1]) {
    rect(ctx, 'r3', lx, 2, 5, fl - 1);
    rect(ctx, look.pants, lx + 1, 2, 3, fl - 3);
    rect(ctx, look.boots, lx, fl - 1, 5, 1);
  }
  ctx.restore();
};

/** Point de la main droite (côté écran droit) d'un personnage au zoom 2, pour y accrocher un objet. */
export const handOf = (x: number, feet: number) => ({x: x + 14, y: feet - 14});

/** Mini-police 3x5 (lettres utiles seulement). */
const GLYPHS: Record<string, string[]> = {
  B: ['XX.', 'X.X', 'XX.', 'X.X', 'XX.'],
  M: ['X.X', 'XXX', 'XXX', 'X.X', 'X.X'],
  F: ['XXX', 'X..', 'XX.', 'X..', 'X..'],
  '?': ['XX.', '..X', '.X.', '...', '.X.'],
  '!': ['.X.', '.X.', '.X.', '...', '.X.'],
};

/** Écrit `txt` en mini-police, chaque pixel de glyphe = `s` px logiques ; (x, y) = coin haut gauche. */
export const glyphs = (ctx: Ctx, txt: string, x: number, y: number, k: PalKey, s = 1) => {
  [...txt].forEach((ch, n) => {
    const g = GLYPHS[ch];
    if (!g) return;
    g.forEach((row, j) => [...row].forEach((c, i) => c === 'X' && rect(ctx, k, x + n * 4 * s + i * s, y + j * s, s, s)));
  });
};
export const glyphsWidth = (txt: string, s = 1) => txt.length * 4 * s - s;

/** « Le petit maître vert » (évocation, 10x10) : grandes oreilles, robe. Jamais détaillé. */
const GREEN_MASTER = [
  'g........g',
  'gg.GGGG.gg',
  '.gGGGGGGg.',
  '..GeGGeG..',
  '..GGGGGG..',
  '...RRRR...',
  '..RRRRRR..',
  '..RrRRrR..',
  '..RRRRRR..',
  '..R....R..',
];
const GREEN_LEGEND: Legend = {g: 'g2', G: 'g1', e: 'ink', R: 'ply2', r: 'wood2'};
export const drawGreenMaster = (ctx: Ctx, x: number, y: number) => drawSprite(ctx, GREEN_MASTER, GREEN_LEGEND, x - 5, y - 10);
