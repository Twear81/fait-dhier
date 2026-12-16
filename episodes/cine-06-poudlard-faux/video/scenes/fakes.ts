import type {PalKey} from '../../../../engine/core/palette';
import {aRect, clamp, Ctx, ellipse, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {glyphs, glyphsWidth} from '../../../../engine/themes/cinema';
import {phoneIcon} from './props';

/*
 * Les « faux » de l'épisode (S2 à S7) et l'interface dessinée dans le décor : étiquette FAUX, barre d'inventaire.
 * Tout est générique, d'après les photos du Studio Tour (voir direction.md §8) : aucun blason, aucun plan des films.
 */

/** Avancement 0..1 de `sec` dans [a, a + d]. */
export const prog = (sec: number, a: number, d: number) => clamp((sec - a) / d);

/* ---------------- L'étiquette FAUX ---------------- */

export const LABEL_W = 19;
export const LABEL_H = 9;
/** Durée de la pose de l'étiquette (chute + rebond). */
export const SLAP = 0.25;

/**
 * L'étiquette FAUX (19×9, crème bordée de rouge), centrée en (cx, cy), collée à `at` : elle tombe de 6 px,
 * s'écrase d'une ligne puis se pose (dans les 0,25 s). Rien avant `at`.
 */
export const fauxLabel = (ctx: Ctx, cx: number, cy: number, sec: number, at: number) => {
  if (sec < at) return;
  const p = prog(sec, at, SLAP);
  const drop = p < 0.6 ? Math.round((1 - p / 0.6) * 6) : 0;
  const squash = p >= 0.6 && p < 0.8 ? 1 : 0;
  const x = Math.round(cx - LABEL_W / 2);
  const y = Math.round(cy - LABEL_H / 2) - drop + squash;
  aRect(ctx, 'ink', 0.35, x + 1, y + 1, LABEL_W, LABEL_H - squash); // ombre portée
  rect(ctx, 'roofRed', x, y, LABEL_W, LABEL_H - squash);
  rect(ctx, 'cream', x + 1, y + 1, LABEL_W - 2, LABEL_H - 2 - squash);
  if (!squash) glyphs(ctx, 'FAUX', x + 2, y + 2, 'roofRed');
};

/* ---------------- La barre d'inventaire (y 75–89, sous la bannière) ---------------- */

const SLOT = 14;
const GAP = 4;
const INV_Y = 75;
const INV_X = Math.round((W - (6 * SLOT + 5 * GAP)) / 2);
/** Durée du pop d'une case qui se remplit. */
export const SLOT_POP = 0.2;

/** Icônes 10×10 des 6 faux, dans l'ordre de la barre. */
const ICONS: ((ctx: Ctx, x: number, y: number) => void)[] = [
  // l'annuaire relié en cuir
  (c, x, y) => {
    rect(c, 'pfLeather1', x + 1, y, 8, 10);
    rect(c, 'pfLeather2', x + 1, y, 2, 10);
    rect(c, 'pfPage', x + 8, y + 1, 1, 8);
    rect(c, 'blond', x + 4, y + 2, 3, 1);
    rect(c, 'blond', x + 4, y + 7, 3, 1);
  },
  // les perles de verre
  (c, x, y) => {
    for (const [dx, dy] of [[2, 3], [7, 3], [4, 7]]) {
      ellipse(c, 'roofRed', x + dx, y + dy, 2, 2);
      px(c, 'stage1', x + dx, y + dy);
      px(c, 'snow', x + dx - 1, y + dy - 1);
    }
  },
  // la bougie et son fil
  (c, x, y) => {
    rect(c, 'metal1', x + 5, y, 1, 3);
    rect(c, 'spot1', x + 4, y + 2, 2, 2);
    rect(c, 'snow', x + 3, y + 4, 4, 6);
    rect(c, 'snow2', x + 6, y + 4, 1, 6);
  },
  // l'os
  (c, x, y) => {
    line(c, 'cream', x + 2, y + 7, x + 7, y + 2);
    line(c, 'cream', x + 3, y + 7, x + 8, y + 2);
    for (const [dx, dy] of [[1, 7], [2, 8], [7, 1], [8, 2]]) rect(c, 'snow', x + dx, y + dy, 2, 2);
  },
  // les collants
  (c, x, y) => {
    rect(c, 'dusk1', x + 2, y, 6, 3);
    rect(c, 'dusk1', x + 2, y + 3, 2, 6);
    rect(c, 'dusk1', x + 6, y + 3, 2, 6);
    rect(c, 'dusk2', x + 1, y + 8, 3, 2);
    rect(c, 'dusk2', x + 6, y + 8, 3, 2);
  },
  // le château
  (c, x, y) => {
    rect(c, 'slate', x + 1, y + 5, 8, 5);
    rect(c, 'slate', x + 2, y + 2, 2, 3);
    rect(c, 'slate', x + 6, y + 1, 2, 4);
    px(c, 'navy', x + 2, y + 1);
    px(c, 'navy', x + 6, y);
    px(c, 'spot2', x + 4, y + 7);
    px(c, 'spot2', x + 7, y + 6);
  },
];

/** Bas de la barre d'inventaire : les scènes gardent leur cible en dessous. */
export const INV_BOTTOM = INV_Y + SLOT;

/**
 * La barre d'inventaire : 6 cases, la case `i` se remplit à `fills[i]` (pop de 0,2 s : la case s'éclaire et l'icône saute).
 * Une petite marque rouge dans le coin rappelle l'étiquette FAUX.
 */
export const inventory = (ctx: Ctx, sec: number, fills: number[]) => {
  aRect(ctx, 'ink', 0.45, INV_X - 3, INV_Y - 2, W - 2 * INV_X + 6, SLOT + 4);
  fills.forEach((at, i) => {
    const x = INV_X + i * (SLOT + GAP);
    const on = sec >= at;
    const p = prog(sec, at, SLOT_POP);
    const lift = on && p < 1 ? (p < 0.5 ? 2 : 1) : 0;
    rect(ctx, on ? 'stage3' : 'stage2', x, INV_Y, SLOT, SLOT);
    rect(ctx, 'stage1', x + 1, INV_Y + 1, SLOT - 2, SLOT - 2);
    if (!on) return;
    if (p < 1) aRect(ctx, 'spot1', 0.4 * (1 - p), x + 1, INV_Y + 1, SLOT - 2, SLOT - 2);
    ICONS[i](ctx, x + 2, INV_Y + 2 - lift);
    rect(ctx, 'roofRed', x + SLOT - 3, INV_Y + SLOT - 3, 2, 2);
  });
};

/* ---------------- S2 : l'atelier ---------------- */

/** Le pistolet à colle (9×6), bec vers la droite, poignée sous (x, y) = la main. */
export const glueGun = (ctx: Ctx, x: number, y: number) => {
  rect(ctx, 'metal2', x - 3, y - 4, 8, 3);
  rect(ctx, 'metal1', x - 3, y - 4, 8, 1);
  rect(ctx, 'metal2', x - 2, y - 1, 2, 3); // poignée
  rect(ctx, 'metal1', x + 5, y - 3, 2, 1); // bec
  rect(ctx, 'snow', x - 5, y - 3, 2, 1); // bâton de colle
};

/**
 * Un livre debout, vu de face (26×34), en bas (x, base) = coin bas gauche.
 * Dessous, l'annuaire blanc (combiné et lignes) ; dessus, la couverture de cuir à dorures, ouverte de `open` (0 = fermée, 1 = rabattue à gauche).
 */
export const BOOK_W = 26;
export const BOOK_H = 34;
export const standingBook = (ctx: Ctx, x: number, base: number, open: number) => {
  const y = base - BOOK_H;
  // l'annuaire
  rect(ctx, 'pfPage', x, y, BOOK_W, BOOK_H);
  rect(ctx, 'pfPageShade', x + BOOK_W - 2, y, 2, BOOK_H);
  phoneIcon(ctx, x + 6, y + 4);
  for (let r = 0; r < 6; r++) {
    const ly = y + 15 + r * 3;
    rect(ctx, 'sep2', x + 3, ly, 8 + Math.floor(hash2(r, 3) * 5), 1);
    rect(ctx, 'sep2', x + 18, ly, 4, 1);
  }
  // la couverture de cuir : elle rétrécit vers la gauche en s'ouvrant (vue de face, elle tourne sur le dos)
  const w = Math.round((BOOK_W + 1) * (1 - open));
  if (w <= 0) {
    rect(ctx, 'pfLeather2', x - 3, y - 1, 3, BOOK_H + 2); // la couverture rabattue, vue par la tranche
    return;
  }
  const cx = x - 1;
  rect(ctx, 'pfLeather1', cx, y - 1, w, BOOK_H + 2);
  rect(ctx, 'pfLeather2', cx, y - 1, Math.min(3, w), BOOK_H + 2); // le dos
  if (w > 10) {
    // cadre doré et fleuron central
    rect(ctx, 'blond', cx + 4, y + 2, w - 7, 1);
    rect(ctx, 'blond', cx + 4, y + BOOK_H - 3, w - 7, 1);
    rect(ctx, 'blond', cx + 4, y + 2, 1, BOOK_H - 4);
    rect(ctx, 'blond', cx + w - 4, y + 2, 1, BOOK_H - 4);
    const mx = cx + Math.round(w / 2);
    rect(ctx, 'blond', mx - 2, y + 15, 4, 4);
    px(ctx, 'pfLeather2', mx - 1, y + 16);
    px(ctx, 'blond', mx - 1, y + 13);
    px(ctx, 'blond', mx - 1, y + 20);
  }
};

/** Une pile d'annuaires blancs couchés (tranches visibles), bas en (x, base). */
export const directoryStack = (ctx: Ctx, x: number, base: number, n: number, seed: number) => {
  for (let i = 0; i < n; i++) {
    const dx = Math.round((hash2(i, seed) - 0.5) * 4);
    const y = base - (i + 1) * 6;
    rect(ctx, 'pfPage', x + dx, y, 28, 6);
    rect(ctx, 'pfPageShade', x + dx, y + 5, 28, 1);
    for (let k = 1; k < 5; k += 2) rect(ctx, 'sep2', x + dx + 2, y + k, 24, 1);
  }
};

/* ---------------- S3 : le sablier aux « rubis » ---------------- */

const HG_CX = 90;
const HG_TOP = 96;
const HG_NECK = 141;
const HG_BOT = 188;
/** Demi-largeur intérieure du verre à la ligne y (deux bulbes, col de 2 px). */
const hgHalf = (y: number) => {
  if (y <= HG_NECK) return Math.max(1, Math.round(2 + 18 * Math.sqrt(clamp((HG_NECK - y) / (HG_NECK - HG_TOP - 4)))));
  return Math.max(1, Math.round(2 + 18 * Math.sqrt(clamp((y - HG_NECK) / (HG_BOT - HG_NECK - 4)))));
};

/** Un « rubis » : un pixel rouge, plus foncé ou plus clair selon la case (facettes). */
const gemPx = (ctx: Ctx, x: number, y: number) => {
  const h = hash2(x, y, 9);
  px(ctx, h < 0.25 ? 'redShade' : h > 0.92 ? 'velvet' : 'roofRed', x, y);
};

/**
 * Le grand sablier en laiton rempli de pierres rouges (générique, sans blason) : `t` = temps d'ambiance (filet qui coule, scintillements).
 * Hauts de remplissage : le bulbe du haut est plein sous y 118, celui du bas sous y 160 (avec un petit tas).
 */
export const hourglass = (ctx: Ctx, t: number) => {
  // le verre
  for (let y = HG_TOP + 2; y < HG_BOT - 2; y++) {
    const h = hgHalf(y);
    aRect(ctx, 'sky1', 0.16, HG_CX - h, y, h * 2, 1);
    px(ctx, 'sky3', HG_CX - h - 1, y);
    px(ctx, 'sky3', HG_CX + h, y);
    if (y < HG_NECK - 6 || y > HG_NECK + 6) px(ctx, 'snow', HG_CX - h + 2, y); // reflet
  }
  // les pierres : haut (sous y 118), bas (tas de 6 px au centre au-dessus de y 160)
  for (let y = 118; y < HG_NECK; y++) {
    const h = hgHalf(y);
    for (let x = HG_CX - h; x < HG_CX + h; x++) gemPx(ctx, x, y);
  }
  for (let y = 154; y < HG_BOT - 2; y++) {
    const h = hgHalf(y);
    for (let x = HG_CX - h; x < HG_CX + h; x++) {
      const top = 160 - Math.max(0, 6 - Math.round(Math.abs(x - HG_CX) / 2)); // un petit tas sous le col
      if (y >= top) gemPx(ctx, x, y);
    }
  }
  // le filet qui coule par le col
  for (let k = 0; k < 4; k++) {
    const y = HG_NECK + ((Math.floor(t * 30) * 2 + k * 5) % 16);
    px(ctx, k % 2 ? 'roofRed' : 'redShade', HG_CX - 1 + (k % 2), y);
  }
  // scintillements
  for (let i = 0; i < 6; i++) {
    const on = (Math.floor(t * 6) + i * 5) % 11 === 0;
    if (!on) continue;
    const gy = i < 3 ? 124 + i * 5 : 166 + (i - 3) * 6;
    const gx = HG_CX - 8 + ((i * 7) % 16);
    px(ctx, 'snow', gx, gy);
    px(ctx, 'snow', gx - 1, gy);
    px(ctx, 'snow', gx + 1, gy);
    px(ctx, 'snow', gx, gy - 1);
    px(ctx, 'snow', gx, gy + 1);
  }
  // la monture de laiton : chapeaux haut et bas, quatre colonnes torsadées
  for (const y of [HG_TOP - 4, HG_BOT - 2]) {
    rect(ctx, 'wood1', HG_CX - 26, y, 52, 6);
    rect(ctx, 'blond', HG_CX - 26, y, 52, 2);
    rect(ctx, 'spot2', HG_CX - 20, y, 6, 1);
  }
  for (const x of [HG_CX - 25, HG_CX + 23]) {
    for (let y = HG_TOP + 2; y < HG_BOT - 2; y++) px(ctx, (y >> 1) % 2 ? 'blond' : 'wood1', x, y);
    for (let y = HG_TOP + 2; y < HG_BOT - 2; y++) px(ctx, (y >> 1) % 2 ? 'wood1' : 'blond', x + 1, y);
  }
};

/* ---------------- S3 bis : les perles, en très gros plan ---------------- */

/**
 * Une perle de verre (rayon 6) vue de face, centrée en (x, y) : ronde, percée d'un trou, un reflet.
 * `ruby` = 1 : encore une pierre taillée en losange ; 0 : la perle.
 */
export const bead = (ctx: Ctx, x: number, y: number, ruby: boolean) => {
  if (ruby) {
    for (let dy = -6; dy <= 6; dy++) {
      const h = 6 - Math.abs(dy);
      rect(ctx, dy < 0 ? 'roofRed' : 'redShade', x - h, y + dy, h * 2 + 1, 1);
    }
    line(ctx, 'velvet', x - 3, y - 3, x, y - 6);
    px(ctx, 'snow', x - 1, y - 3);
    return;
  }
  ellipse(ctx, 'redShade', x, y, 6, 6);
  ellipse(ctx, 'roofRed', x - 1, y - 1, 5, 5);
  ellipse(ctx, 'stage1', x, y, 1.5, 1.5); // le trou
  rect(ctx, 'snow', x - 4, y - 3, 2, 1);
  px(ctx, 'snow', x - 3, y - 4);
};

/* ---------------- S5 : les bocaux ---------------- */

const JAR_FILL: PalKey[] = ['g3', 'wood1', 'roofRed', 'r1', 'g2', 'pfLeather1', 'sep2'];

/**
 * Un bocal de cachot (d'après les photos du Studio Tour : haut cylindre de verre, bouchon en pointe, étiquette crème),
 * bas en (x, base), largeur w, hauteur h ; le contenu trouble vient de `seed`.
 */
export const shelfJar = (ctx: Ctx, x: number, base: number, w: number, h: number, seed: number) => {
  const y = base - h;
  const fill = JAR_FILL[Math.floor(hash2(seed, 1) * JAR_FILL.length)];
  const lvl = Math.round(h * (0.45 + hash2(seed, 2) * 0.35));
  aRect(ctx, 'sky3', 0.35, x, y, w, h);
  rect(ctx, fill, x + 1, base - lvl, w - 2, lvl - 1);
  aRect(ctx, 'stage1', 0.35, x + 1, base - lvl, w - 2, 2);
  px(ctx, 'snow', x + 1, y + 2);
  rect(ctx, 'sky3', x, base - 1, w, 1);
  // bouchon en pointe
  const sh = 3 + Math.floor(hash2(seed, 3) * 3);
  for (let r = 0; r < sh; r++) {
    const hw = Math.max(0, Math.round(((sh - r) / sh) * (w / 2 - 1)));
    rect(ctx, 'sky3', x + Math.round(w / 2) - hw, y - r - 1, hw * 2, 1);
  }
  // étiquette
  if (w >= 6) rect(ctx, 'pfPage', x + 1, y + Math.round(h * 0.3), w - 2, 3);
};

/** Un os de boucher couché (≈ 14×5), centre (x, y), légèrement incliné. */
export const bone = (ctx: Ctx, x: number, y: number, k: PalKey = 'cream') => {
  rect(ctx, k, x - 5, y - 1, 10, 3);
  for (const sx of [-7, 5]) {
    rect(ctx, 'snow', sx + x, y - 3, 3, 3);
    rect(ctx, k, sx + x, y + 1, 3, 3);
  }
  rect(ctx, 'snow2', x - 5, y + 1, 10, 1);
};

/** L'étiquette de boucherie à rayures rouges et blanches (8×6), pendue par une ficelle au col du bocal en (x, y). */
export const butcherTag = (ctx: Ctx, x: number, y: number) => {
  line(ctx, 'sep2', x, y, x + 3, y + 5);
  for (let c = 0; c < 8; c++) rect(ctx, c % 2 ? 'snow' : 'roofRed', x + 2 + c, y + 5, 1, 6);
};

/* ---------------- S6 : la main palmée et les collants ---------------- */

/** Les doigts d'une main ouverte, doigts écartés vers le haut : [base x, longueur, inclinaison en px par 4 lignes]. */
const FINGERS: [number, number, number][] = [
  [-9, 9, -3],
  [-4, 13, -1],
  [1, 14, 0],
  [6, 13, 1],
  [10, 10, 3],
];

/**
 * Une main générique ouverte (paume ≈ 22×16, doigts écartés), poignet vers le bas, au zoom 1 ; centre de paume (cx, cy).
 * `web` : les palmures entre les doigts (vert translucide sous l'eau, ou maille beige des collants).
 */
export const hand = (ctx: Ctx, cx: number, cy: number, web: 'water' | 'tights' | null, skin: PalKey = 'skin2', shade: PalKey = 'skin3', wrist = 26) => {
  // poignet
  rect(ctx, shade, cx - 7, cy + 8, 14, wrist);
  rect(ctx, skin, cx - 6, cy + 8, 11, wrist);
  // paume
  ellipse(ctx, skin, cx, cy + 1, 11, 8);
  // les doigts
  FINGERS.forEach(([bx, len, lean], i) => {
    const thumb = i === 0;
    for (let r = 0; r < len; r++) {
      const x = cx + bx + Math.round((lean * r) / 4) + (thumb ? -Math.round(r / 2) : 0);
      const y = cy - 5 - r + (thumb ? 7 : 0);
      rect(ctx, skin, x, y, 3, 1);
      px(ctx, shade, x + 2, y);
    }
  });
  if (!web) return;
  // les palmures : de la base des doigts jusqu'aux deux tiers
  for (let i = 0; i < FINGERS.length - 1; i++) {
    const [ax, alen, alean] = FINGERS[i];
    const [bx, blen, blean] = FINGERS[i + 1];
    const depth = Math.round(Math.min(alen, blen) * 0.66);
    for (let r = 0; r < depth; r++) {
      const thumb = i === 0;
      const xa = cx + ax + Math.round((alean * r) / 4) + 3 + (thumb ? -Math.round(r / 2) : 0);
      const xb = cx + bx + Math.round((blean * r) / 4);
      const y = cy - 5 - r + (thumb ? Math.max(0, 7 - r) : 0);
      if (xb <= xa) continue;
      if (web === 'water') aRect(ctx, 'g1', 0.8, xa, y, xb - xa, 1);
      else for (let x = xa; x < xb; x++) px(ctx, (x + y) % 2 ? 'dusk1' : 'dusk2', x, y);
    }
  }
};

/* ---------------- S7 : le château, puis la maquette ---------------- */

/** Une tour du château (coordonnées locales, pieds = y 0, vers le haut négatif) : x centre, largeur, hauteur du fût, hauteur de la flèche. */
type Tower = {x: number; w: number; h: number; spire: number};
const TOWERS: Tower[] = [
  {x: -74, w: 10, h: 54, spire: 22},
  {x: -54, w: 16, h: 80, spire: 30},
  {x: -34, w: 8, h: 62, spire: 20},
  {x: -16, w: 12, h: 92, spire: 26},
  {x: 4, w: 10, h: 70, spire: 22},
  {x: 22, w: 14, h: 84, spire: 24},
  {x: 40, w: 8, h: 66, spire: 18},
  {x: 56, w: 12, h: 112, spire: 34},
  {x: 74, w: 9, h: 60, spire: 20},
];
/** La plus haute tour (où Uto colle l'étiquette) : son sommet en coordonnées locales. */
export const TOP_TOWER = {x: 56, y: -(112 + 34) - 60};

/**
 * Le château gothique générique sur sa falaise, au zoom z autour de l'ancre (ax, ay) = pied de la falaise :
 * chaque forme est arrondie à la grille, donc l'image reste nette pendant le recul.
 * La falaise fait 40 de haut ; les bâtiments se posent dessus. `t` fait scintiller les fenêtres (`sparkle`).
 */
export const castle = (ctx: Ctx, ax: number, ay: number, z: number, t: number, sparkle = 0) => {
  const R = (k: PalKey, x: number, y: number, w: number, h: number) => {
    const x0 = Math.round(ax + x * z);
    const y0 = Math.round(ay + y * z);
    rect(ctx, k, x0, y0, Math.max(1, Math.round(ax + (x + w) * z) - x0), Math.max(1, Math.round(ay + (y + h) * z) - y0));
  };
  const P = (k: PalKey, x: number, y: number) => R(k, x, y, 1, 1);
  const CLIFF = -40;
  // la falaise : roche découpée, plus large en bas
  for (let y = CLIFF; y < 0; y += 2) {
    const spread = 84 + Math.round((y - CLIFF) * 0.9);
    const jag = Math.round(Math.sin(y * 0.7) * 3);
    R('r1', -spread + jag, y, spread * 2 - jag, 2);
    R('r2', -spread + jag, y, 6, 2);
    R('r4', spread - 8 + jag, y, 4, 1);
  }
  for (let i = 0; i < 9; i++) R('r2', -70 + i * 17, CLIFF + 8 + ((i * 7) % 20), 6, 2);
  // le viaduc à arches, à gauche
  R('r5', -112, CLIFF - 2, 34, 4);
  for (let i = 0; i < 4; i++) R('r5', -110 + i * 9, CLIFF + 2, 3, 22);
  // le corps de logis entre les tours
  R('mist2', -70, CLIFF - 34, 144, 34);
  R('slate', -70, CLIFF - 34, 144, 3);
  R('nightC', -66, CLIFF - 44, 60, 10); // grand toit de la grande salle
  R('nightC', 4, CLIFF - 40, 60, 6);
  // les tours
  TOWERS.forEach((tw, i) => {
    const base = CLIFF - 20;
    R('mist2', tw.x - tw.w / 2, base - tw.h, tw.w, tw.h);
    R('slate', tw.x + tw.w / 2 - 2, base - tw.h, 2, tw.h);
    // la flèche conique, en ardoise
    for (let r = 0; r < tw.spire; r += 1) {
      const hw = Math.max(0.5, ((tw.spire - r) / tw.spire) * (tw.w / 2 + 1));
      R(r % 5 === 4 ? 'nightC' : 'navy', tw.x - hw, base - tw.h - r - 1, hw * 2, 1);
    }
    // fenêtres allumées
    for (let k = 0; k < Math.floor(tw.h / 12); k++) {
      const wy = base - tw.h + 6 + k * 12;
      const lit = sparkle > 0 && (Math.floor(t * 8) + i * 3 + k) % 5 === 0 ? 'spot1' : 'spot2';
      R(lit, tw.x - 1, wy, 2, 3);
    }
  });
  // fenêtres du logis
  for (let i = 0; i < 16; i++) {
    const lit = sparkle > 0 && (Math.floor(t * 8) + i) % 6 === 0 ? 'spot1' : 'spot2';
    P(lit, -64 + i * 9, CLIFF - 24 + (i % 2) * 8);
    P(lit, -64 + i * 9, CLIFF - 23 + (i % 2) * 8);
  }
};
