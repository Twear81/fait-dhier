/** Scènes propres à cet épisode (tout est faux à Poudlard). Les temps sont en secondes absolues. */
import {aRect, Ctx, easeInOut, ellipse, hash2, lerp, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, CAP_TOP, specks, vignette} from '../../../../engine/core/scenes/shapes';
import type {Env, Scene, SceneSpan, SfxName} from '../../../../engine/core/types';
import {drawBig, glyphs, glyphsWidth} from '../../../../engine/themes/cinema';
import {
  bead,
  bone,
  BOOK_W,
  butcherTag,
  castle,
  directoryStack,
  fauxLabel,
  glueGun,
  hand,
  hourglass,
  inventory,
  prog,
  shelfJar,
  SLAP,
  SLOT_POP,
  standingBook,
  TOP_TOWER,
} from './fakes';
import {bookShelf, DIR_H, floatingCandle, openDirectory, roundGlasses, snowOwl, wand} from './props';
import './palette';
import './skin';

type Span = {start: number; end: number};
/** Les 6 instants où les cases de l'inventaire se remplissent (annuaire, perles, bougie, os, collants, château). */
export type Fills = number[];

/** Haut du bureau (sous les sous-titres : décor fixe). */
const DESK_Y = 184;
/** Pieds d'Uto au zoom 2. */
const FEET = 196;
/** Haut de l'établi de l'atelier. */
const BENCH_Y = 176;

/** Dessine `fn` au zoom `s` (2 par défaut), origine (x, y) ; coordonnées entières. */
const x2 = (ctx: Ctx, x: number, y: number, fn: () => void, s = 2) => {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  fn();
  ctx.restore();
};

/** Le sol sous la zone d'action : décor fixe, jamais animé (sous-titres). */
const floor = (ctx: Ctx, k: 'stage1' | 'r3' = 'stage1') => rect(ctx, k, 0, 199, W, 320 - 199);

/** Les pops de l'inventaire qui tombent dans ce beat. */
const fillSpans = (fills: Fills, b: {start: number; end: number}): SceneSpan[] =>
  fills.filter((at) => at >= b.start && at < b.end).map((at) => ({what: 'case d’inventaire', start: at, end: at + SLOT_POP}));

/* ---------------- Uto, « Faussaire de Poudlard » ---------------- */

/**
 * Uto au zoom `s` (2 par défaut), pieds en (x, feet) : tablier de cuir (tenue `pfFaker`), lunettes de protection relevées
 * sur le front, crayon derrière l'oreille. `hold` : pistolet à colle ou os à la main. L'écharpe brille quand un fait se débloque.
 */
const uto = (ctx: Ctx, e: Env, x: number, feet: number, o: {hold?: 'gun' | 'bone'; flip?: boolean; s?: number} = {}) => {
  const s = o.s ?? 2;
  const flip = !!o.flip;
  drawBig(ctx, x, feet, {outfit: 'pfFaker', skin: 1, age: 'adult', t: e.f, glow: e.glow, flip}, s);
  x2(
    ctx,
    x,
    feet,
    () => {
      rect(ctx, 'metal2', -5, -21, 10, 1); // lunettes relevées
      rect(ctx, 'chromaBlue', -4, -22, 3, 1);
      rect(ctx, 'chromaBlue', 1, -22, 3, 1);
      const ear = flip ? -7 : 6;
      rect(ctx, 'blond', ear, -18, 1, 3); // crayon
      px(ctx, 'ink', ear, -15);
    },
    s,
  );
  const hx = x + (flip ? -7 : 7) * s;
  const hy = feet - 7 * s;
  if (o.hold === 'gun') glueGun(ctx, hx, hy);
  if (o.hold === 'bone') bone(ctx, hx, hy - 4);
};

/* ---------------- S1 : l'annuaire ouvert (beat 01) ---------------- */

/** Haut des pages : la couverture finit vers y = 198, au-dessus des sous-titres. */
const BOOK_TOP = 118;

/**
 * Beat 01 (accroche, image 0) : un vieux livre relié en cuir, ouvert sur le bureau, dont les pages sont des colonnes de noms
 * et de numéros (le combiné en en-tête) ; derrière, une bibliothèque de livres anciens dans la pénombre, un halo chaud sur le livre.
 * La saga se reconnaît par ses objets, jamais par un personnage : bougies flottantes, chouette blanche, lunettes rondes, baguette.
 */
export const hookScene = (): Scene => ({
  id: 'pf:hook',
  draw: (ctx, e) => {
    rect(ctx, 'stage1', 0, 0, W, DESK_Y);
    bookShelf(ctx, 2, 40, 11);
    bookShelf(ctx, 44, 84, 23);
    bookShelf(ctx, 88, 128, 37);
    bookShelf(ctx, 132, DESK_Y - 2, 51);
    aRect(ctx, 'stage1', 0.55, 0, 0, W, DESK_Y); // la bibliothèque recule dans l'ombre
    // le bureau
    rect(ctx, 'wood2', 0, DESK_Y, W, 320 - DESK_Y);
    rect(ctx, 'wood1', 0, DESK_Y, W, 2);
    for (let y = DESK_Y + 6; y < 320; y += 7) aRect(ctx, 'wood3', 0.5, 0, y, W, 1);
    // halo chaud sur le livre
    for (let i = 0; i < 4; i++) {
      ctx.globalAlpha = 0.05;
      ellipse(ctx, 'spot2', W / 2, BOOK_TOP + DIR_H / 2, 66 + i * 8, 40 + i * 7);
    }
    ctx.globalAlpha = 1;
    // ce qui dit « Harry Potter » sans personnage : la chouette blanche, les bougies flottantes, les lunettes rondes, la baguette
    const ta = ambient(90, e.sec);
    [[14, 98, 0], [44, 84, 1], [78, 94, 2], [108, 82, 3], [163, 90, 4]].forEach(([x, y, k]) => floatingCandle(ctx, x, y, ta, k));
    openDirectory(ctx, W / 2, BOOK_TOP);
    // au double de la grille (un pixel = 2 cases) pour qu'ils se lisent sur la vignette
    x2(ctx, 132, BOOK_TOP - 28, () => snowOwl(ctx, 0, 15, Math.floor(e.sec * 2) % 7 === 3)); // perchée sur le coin du livre
    x2(ctx, 14, 200, () => roundGlasses(ctx, 0, 0));
    x2(ctx, 116, 210, () => wand(ctx, 0, 0, 22));
    // poussière dans la lumière (s'arrête aux sous-titres)
    specks(ctx, ambient(BOOK_TOP, e.f), 14, 'spot1', 74, CAP_TOP - 8, 1.5, -2, 3);
    vignette(ctx, 0.3);
  },
});

/* ---------------- L'atelier du studio (S2, et S6 après la coupe) ---------------- */

/** L'atelier sous un néon : mur froid à panneau perforé, établi. Lumière « vraie » : plate et froide. */
const drawWorkshop = (ctx: Ctx) => {
  rect(ctx, 'stage2', 0, 0, W, 199);
  for (let x = 6; x < W; x += 12) for (let y = 98; y < BENCH_Y - 4; y += 10) px(ctx, 'stage3', x, y); // panneau perforé
  // le néon et sa lumière froide
  aRect(ctx, 'sky1', 0.06, 0, 92, W, BENCH_Y - 92);
  rect(ctx, 'metal2', 38, 93, 104, 2);
  rect(ctx, 'bw1', 40, 95, 100, 2);
  aRect(ctx, 'sky1', 0.12, 30, 97, 120, 6);
  // l'établi (le plateau finit au ras de la zone d'action)
  rect(ctx, 'ply2', 0, BENCH_Y, W, 199 - BENCH_Y);
  rect(ctx, 'wood2', 0, BENCH_Y, W, 2);
  rect(ctx, 'ply1', 0, BENCH_Y, W, 1);
  for (let x = 20; x < W; x += 40) rect(ctx, 'wood3', x, BENCH_Y + 4, 1, 199 - BENCH_Y - 4);
};

/** Une étoile de scintillement (5 px) en (x, y). */
const star = (ctx: Ctx, x: number, y: number) => {
  px(ctx, 'spot1', x, y);
  px(ctx, 'spot1', x - 1, y);
  px(ctx, 'spot1', x + 1, y);
  px(ctx, 'spot1', x, y - 1);
  px(ctx, 'spot1', x, y + 1);
};

/* ---------------- S2 : l'atelier, l'annuaire relié (beat 02) ---------------- */

const BOOK_X = 106;

/**
 * Beat 02 : Uto, pistolet à colle en main, à côté d'un grimoire relié de cuir posé debout sur l'établi ; derrière lui, une pile d'annuaires blancs.
 * À `reveal` (« annuaires »), la couverture s'ouvre : dessous, un annuaire blanc au combiné ; l'étiquette FAUX s'y colle.
 * À `bind` (« relie »), la couverture se referme (collée), un scintillement, et le livre entre dans la 1ʳᵉ case.
 */
export const workshopScene = (o: {reveal: number; bind: number; fills: Fills}): Scene => ({
  id: 'pf:workshop',
  draw: (ctx, e) => {
    drawWorkshop(ctx);
    directoryStack(ctx, 140, BENCH_Y, 5, 3);
    const open = prog(e.sec, o.reveal, 0.35) - prog(e.sec, o.bind, 0.25);
    standingBook(ctx, BOOK_X, BENCH_Y, open);
    fauxLabel(ctx, BOOK_X + BOOK_W - 6, BENCH_Y - 26, e.sec, o.reveal + 0.35);
    const sp = prog(e.sec, o.bind + 0.25, 0.2);
    if (sp > 0 && sp < 1) for (const [dx, dy] of [[-4, 6], [BOOK_W + 3, 12], [8, -6], [BOOK_W - 2, 28]]) star(ctx, BOOK_X + dx, BENCH_Y - 34 + dy);
    uto(ctx, e, 72, FEET, {hold: 'gun'});
    inventory(ctx, e.sec, o.fills);
    floor(ctx);
    vignette(ctx, 0.2);
  },
  spans: (b) => [
    {what: 'couverture ouverte', start: o.reveal, end: o.reveal + 0.35 + SLAP},
    {what: 'couverture collée', start: o.bind, end: o.bind + 0.45},
    ...fillSpans(o.fills, b),
  ],
  sfx: () => [{at: o.reveal + 0.35, name: 'pop' as SfxName}],
});

/* ---------------- S3 : le sablier (beat 03) ---------------- */

/** Mur de pierre de la Grande Salle, dans la pénombre, avec des bougies floues. */
const drawStoneHall = (ctx: Ctx, sec: number) => {
  rect(ctx, 'r2', 0, 0, W, 199);
  for (let y = 0; y < 199; y += 8) {
    rect(ctx, 'r3', 0, y, W, 1);
    for (let x = (y / 8) % 2 ? 0 : 8; x < W; x += 16) rect(ctx, 'r3', x, y, 1, 8);
  }
  aRect(ctx, 'nightA', 0.45, 0, 0, W, 199);
  const ta = ambient(100, sec);
  [[14, 104, 0], [34, 126, 1], [146, 100, 2], [164, 124, 3]].forEach(([x, y, k]) => floatingCandle(ctx, x, y, ta, k));
};

/** La loupe : centre et rayon de verre (le cercle reste entre la barre d'inventaire et le rebord de pierre). */
const LENS = {x: 90, y: 140, r: 40};

/** Remplit `fn` dans le disque de centre (cx, cy) et de rayon r, découpé ligne par ligne (bord net, sur la grille). */
const inDisc = (ctx: Ctx, cx: number, cy: number, r: number, fn: () => void) => {
  ctx.save();
  ctx.beginPath();
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.round(Math.sqrt(r * r - dy * dy));
    ctx.rect(cx - half, cy + dy, half * 2 + 1, 1);
  }
  ctx.clip();
  fn();
  ctx.restore();
};

type Lens = {start: number; reveal: number; slap: number; inde: number};

/**
 * La loupe posée sur le verre du sablier (beat 04) : elle grossit depuis le centre à `start` ; dedans, les « rubis » en très gros plan.
 * À `reveal` (« verre »), un balayage les change en perles rondes percées ; à `slap` (« perles »), l'étiquette FAUX ;
 * à `inde` (« venues »), une étiquette de sac « INDE ».
 */
const drawLens = (ctx: Ctx, sec: number, o: Lens) => {
  const r = Math.round(LENS.r * easeInOut(prog(sec, o.start, 0.35)));
  if (r < 2) return;
  const {x: cx, y: cy} = LENS;
  // le manche, puis la monture en laiton
  for (let k = 0; k < 4; k++) line(ctx, k < 2 ? 'wood3' : 'wood2', cx + Math.round(r * 0.7) + k, cy + Math.round(r * 0.7), cx + Math.round(r * 0.7) + 22 + k, cy + Math.round(r * 0.7) + 22);
  ellipse(ctx, 'wood1', cx, cy, r + 3, r + 3);
  ellipse(ctx, 'blond', cx, cy, r + 2, r + 2);
  const sweep = prog(sec, o.reveal, 0.4);
  inDisc(ctx, cx, cy, r, () => {
    rect(ctx, 'stage1', cx - r, cy - r, r * 2 + 1, r * 2 + 1);
    const s = r / LENS.r; // les perles grossissent avec la loupe
    for (let row = -4; row <= 4; row++) {
      const y = Math.round(cy + row * 13 * s);
      const ruby = sweep < (row + 5) / 9;
      for (let col = -4; col <= 4; col++) {
        const x = Math.round(cx + (col * 14 + (row % 2 ? 7 : 0)) * s);
        if (s > 0.6) bead(ctx, x, y, ruby);
        else px(ctx, 'roofRed', x, y);
      }
    }
    if (sweep > 0 && sweep < 1) rect(ctx, 'spot1', cx - r, Math.round(cy - r + sweep * 2 * r), 2 * r + 1, 1); // la ligne de balayage
    aRect(ctx, 'sky1', 0.1, cx - r, cy - r, 2 * r + 1, 2 * r + 1);
    aRect(ctx, 'snow', 0.3, cx - r + 10, cy - r, 3, 2 * r + 1); // reflet du verre
  });
  fauxLabel(ctx, cx, cy, sec, o.slap);
  // l'étiquette de sac « INDE », qui glisse depuis la droite
  const ip = prog(sec, o.inde, 0.3);
  if (ip > 0) {
    const tw = glyphsWidth('INDE') + 6;
    const x = Math.round(lerp(W + 2, 150 - tw / 2, easeInOut(ip)));
    rect(ctx, 'wood3', x, 100, tw, 11);
    rect(ctx, 'ply1', x + 1, 101, tw - 2, 9);
    glyphs(ctx, 'INDE', x + 3, 103, 'wood3');
    line(ctx, 'sep2', x - 5, 96, x, 102); // la ficelle
  }
};

/**
 * Beats 03 et 04 : le grand sablier en laiton rempli de « rubis » qui coulent et scintillent, seul au centre (cible unique).
 * Avec `lens` (beat 04, enchaîné sans fondu), une loupe se pose sur le verre et montre les perles.
 */
export const hourglassScene = (o: {fills: Fills; lens?: Lens}): Scene => ({
  id: 'pf:hourglass',
  draw: (ctx, e) => {
    drawStoneHall(ctx, e.sec);
    for (let i = 0; i < 3; i++) {
      ctx.globalAlpha = 0.05;
      ellipse(ctx, 'spot2', 90, 142, 40 + i * 8, 56 + i * 6);
    }
    ctx.globalAlpha = 1;
    hourglass(ctx, ambient(140, e.sec));
    if (o.lens) drawLens(ctx, e.sec, o.lens);
    rect(ctx, 'r3', 0, 192, W, 7); // le rebord de pierre
    rect(ctx, 'r1', 0, 192, W, 1);
    inventory(ctx, e.sec, o.fills);
    floor(ctx, 'r3');
    vignette(ctx, 0.3);
  },
  spans: (b) => [
    ...(o.lens
      ? [
          {what: 'loupe', start: o.lens.start, end: o.lens.start + 0.35},
          {what: 'rubis → perles', start: o.lens.reveal, end: o.lens.reveal + 0.4},
          {what: 'étiquette FAUX', start: o.lens.slap, end: o.lens.slap + SLAP},
          {what: 'étiquette INDE', start: o.lens.inde, end: o.lens.inde + 0.3},
        ]
      : []),
    ...fillSpans(o.fills, b),
  ],
  sfx: () => (o.lens ? [{at: o.lens.slap, name: 'pop' as SfxName}] : []),
});

/* ---------------- S4 : les bougies flottantes (beat 05) ---------------- */

const CANDLES: [number, number][] = [
  [20, 112],
  [44, 130],
  [66, 104],
  [88, 126],
  [112, 102],
  [134, 130],
  [158, 110],
];
/** La bougie dont le fil brûle. */
const FALLER = 3;
const TABLE_Y = 186;
const WIRE_TOP = 91;
const bobOf = (t: number, seed: number) => Math.round(Math.sin(t * 1.6 + seed) * 1.2);

/**
 * Beat 05 : sous un plafond étoilé, des bougies flottent au-dessus d'une longue table. À `wires` (« fils »), les fils qui les tiennent
 * apparaissent ; à `burn` (« jusqu'à »), le feu remonte un fil, le fil casse et la bougie tombe sur la table (petit éclat).
 */
export const candlesScene = (o: {wires: number; burn: number; fills: Fills}): Scene => ({
  id: 'pf:candles',
  draw: (ctx, e) => {
    rect(ctx, 'nightA', 0, 0, W, 199);
    rect(ctx, 'nightB', 0, 150, W, 49);
    for (let i = 0; i < 40; i++) {
      const sx = Math.floor(hash2(i, 1) * W);
      const sy = 90 + Math.floor(hash2(i, 2) * 60);
      if ((Math.floor(ambient(sy, e.sec) * 3) + i) % 9 !== 0) px(ctx, i % 3 ? 'sky2' : 'snow2', sx, sy);
    }
    rect(ctx, 'r1', 0, 90, 8, 109); // piliers de pierre
    rect(ctx, 'r1', W - 8, 90, 8, 109);
    rect(ctx, 'r2', 7, 90, 1, 109);
    rect(ctx, 'r2', W - 8, 90, 1, 109);
    const ta = ambient(100, e.sec);
    const wa = prog(e.sec, o.wires, 0.4);
    const bp = prog(e.sec, o.burn, 0.2); // le feu remonte le fil
    const fp = prog(e.sec, o.burn + 0.2, 0.22); // la chute
    CANDLES.forEach(([x, y], k) => {
      const yy = y + bobOf(ta, k);
      if (k === FALLER && fp > 0) {
        // le bout de fil resté accroché
        line(ctx, 'metal2', x + 1, WIRE_TOP, x + 1, WIRE_TOP + 6);
        const fy = Math.round(lerp(yy, TABLE_Y - 8, fp * fp));
        if (fp < 1) floatingCandle(ctx, x, fy, ta, k);
        else {
          rect(ctx, 'snow', x - 3, TABLE_Y - 3, 9, 3); // couchée sur la table
          rect(ctx, 'snow2', x - 3, TABLE_Y - 1, 9, 1);
        }
        return;
      }
      if (wa > 0) {
        ctx.globalAlpha = wa;
        line(ctx, 'metal1', x + 1, WIRE_TOP, x + 1, yy - 6);
        ctx.globalAlpha = 1;
      }
      if (k === FALLER && bp > 0) {
        const top = Math.round(lerp(yy - 6, WIRE_TOP, bp));
        line(ctx, 'roofRed', x + 1, top, x + 1, yy - 6);
        px(ctx, 'spot1', x + 1, top);
      }
      floatingCandle(ctx, x, yy, ta, k);
    });
    // la longue table, ses assiettes dorées
    rect(ctx, 'wood2', 0, TABLE_Y, W, 3);
    rect(ctx, 'wood3', 0, TABLE_Y + 3, W, 199 - TABLE_Y - 3);
    for (let x = 14; x < W; x += 30) ellipse(ctx, 'blond', x, TABLE_Y, 5, 1);
    // l'éclat à l'impact
    const ip = prog(e.sec, o.burn + 0.42, 0.12);
    if (ip > 0 && ip < 1) {
      const [x] = CANDLES[FALLER];
      for (const [dx, dy] of [[-6, -4], [8, -5], [-3, -8], [5, -9], [10, -2], [-8, -1]]) px(ctx, ip < 0.5 ? 'spot1' : 'spot2', x + dx, TABLE_Y + dy);
    }
    inventory(ctx, e.sec, o.fills);
    floor(ctx);
    vignette(ctx, 0.3);
  },
  spans: (b) => [
    {what: 'fils visibles', start: o.wires, end: o.wires + 0.4},
    {what: 'fil brûlé, chute', start: o.burn, end: o.burn + 0.54},
    ...fillSpans(o.fills, b),
  ],
});

/* ---------------- S5 : les bocaux du cachot (beat 06) ---------------- */

const JAR = {x: 36, base: 184, w: 32, h: 48};

/**
 * Beat 06 : des étagères de bocaux dans un cachot (d'après les photos du Studio Tour) ; au premier plan, un grand bocal trouble.
 * À `clear` (« os »), le liquide s'éclaircit : dedans, des os ; Uto en brandit un. À `slap` (« boucher »), l'étiquette de boucherie et FAUX.
 */
export const jarsScene = (o: {clear: number; slap: number; fills: Fills}): Scene => ({
  id: 'pf:jars',
  draw: (ctx, e) => {
    rect(ctx, 'r3', 0, 0, W, 199);
    for (let y = 2; y < 199; y += 9) {
      rect(ctx, 'r2', 0, y, W, 1);
      for (let x = (y % 2) * 9; x < W; x += 18) rect(ctx, 'r2', x, y, 1, 9);
    }
    // deux étagères de bocaux
    for (const [shelf, hMax, seed] of [[124, 26, 3], [162, 30, 9]]) {
      let x = 3;
      let i = 0;
      while (x < W - 8) {
        const w = 6 + Math.floor(hash2(i, seed) * 5);
        const h = hMax - 8 + Math.floor(hash2(i, seed + 1) * 8);
        shelfJar(ctx, x, shelf, w, h, i * 13 + seed);
        x += w + 2;
        i++;
      }
      rect(ctx, 'wood3', 0, shelf, W, 3);
      rect(ctx, 'wood2', 0, shelf, W, 1);
    }
    aRect(ctx, 'nightA', 0.4, 0, 0, W, 199);
    // la table au premier plan
    rect(ctx, 'wood2', 0, JAR.base, 118, 199 - JAR.base);
    rect(ctx, 'wood1', 0, JAR.base, 118, 1);
    // le grand bocal : liquide ambré, os, trouble qui se dissipe
    const {x, base, w, h} = JAR;
    const y = base - h;
    aRect(ctx, 'sky3', 0.4, x, y, w, h);
    aRect(ctx, 'spot2', 0.35, x + 2, y + 8, w - 4, h - 9);
    bone(ctx, x + 16, base - 8);
    bone(ctx, x + 14, base - 17, 'snow2');
    bone(ctx, x + 18, base - 26);
    const murk = 1 - prog(e.sec, o.clear, 0.35);
    if (murk > 0) aRect(ctx, 'g4', 0.92 * murk, x + 2, y + 8, w - 4, h - 9);
    rect(ctx, 'sky3', x, y, 1, h);
    rect(ctx, 'sky3', x + w - 1, y, 1, h);
    rect(ctx, 'sky3', x, base - 1, w, 1);
    rect(ctx, 'snow', x + 3, y + 4, 1, h - 10); // reflet
    rect(ctx, 'sky3', x + 6, y - 3, w - 12, 3); // le col
    for (let r = 0; r < 8; r++) {
      const hw = Math.round(((8 - r) / 8) * 8);
      rect(ctx, 'sky3', x + w / 2 - hw, y - 4 - r, hw * 2, 1); // bouchon en pointe
    }
    rect(ctx, 'pfPage', x + 4, y + 12, w - 8, 6); // étiquette
    rect(ctx, 'sep2', x + 7, y + 14, w - 14, 1);
    if (e.sec >= o.slap) butcherTag(ctx, x + w - 6, y - 2);
    fauxLabel(ctx, x + w / 2, y + 30, e.sec, o.slap);
    uto(ctx, e, 140, FEET, {hold: e.sec >= o.clear ? 'bone' : undefined, flip: true});
    inventory(ctx, e.sec, o.fills);
    floor(ctx);
    vignette(ctx, 0.3);
  },
  spans: (b) => [
    {what: 'trouble dissipé', start: o.clear, end: o.clear + 0.35},
    {what: 'étiquette FAUX', start: o.slap, end: o.slap + SLAP},
    ...fillSpans(o.fills, b),
  ],
  sfx: () => [{at: o.slap, name: 'pop' as SfxName}],
});

/* ---------------- S6 : le lac, puis l'établi (beat 07) ---------------- */

/**
 * Beat 07 : sous l'eau, une main générique aux doigts palmés (au zoom 2), bulles et rayons de lumière.
 * À `cut` (« collants »), coupe sur l'établi : des collants beiges se tirent sur une main en bois, la palmure est leur maille ;
 * à `slap` (« tendus »), l'étiquette FAUX.
 */
export const lakeScene = (o: {cut: number; slap: number; fills: Fills}): Scene => ({
  id: 'pf:lake',
  draw: (ctx, e) => {
    const HX = 90;
    const HY = 128;
    if (e.sec < o.cut) {
      rect(ctx, 'navy', 0, 0, W, 199);
      for (let y = 120; y < 199; y++) for (let x = (y % 2) * 1; x < W; x += 2) if (y > 160 || (x + y) % 4 === 0) px(ctx, 'nightC', x, y);
      const ta = ambient(120, e.sec);
      for (let i = 0; i < 3; i++) {
        const rx = Math.round(20 + i * 60 + Math.sin(ta * 0.6 + i) * 6);
        for (let y = 90; y < 199; y++) aRect(ctx, 'sky2', 0.07, rx + Math.round((y - 90) * 0.3), y, 8, 1);
      }
      const sway = Math.round(Math.sin(ta * 1.4));
      x2(ctx, HX + sway, HY + 6, () => hand(ctx, 0, 0, 'water', 'skin2', 'skin3', 26));
      aRect(ctx, 'navy', 0.25, 0, 90, W, 109); // teinte de l'eau sur la main
      specks(ctx, ambient(120, e.f), 12, 'sky2', 92, CAP_TOP - 8, 0, -1.5, 5);
      for (let i = 0; i < 9; i++) rect(ctx, i % 2 ? 'g4' : 'g3', i * 21 + 4, 188 - (i % 3) * 4, 3, 11 + (i % 3) * 4); // herbes
    } else {
      drawWorkshop(ctx);
      const p = prog(e.sec, o.cut, 0.5);
      // la main en bois, puis les collants tirés du bout des doigts vers le poignet
      x2(ctx, HX + 20, HY + 10, () => hand(ctx, 0, 0, null, 'ply1', 'ply2', 26));
      const clipY = Math.round(lerp(HY - 34, HY + 76, p));
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, clipY);
      ctx.clip();
      x2(ctx, HX + 20, HY + 10, () => hand(ctx, 0, 0, 'tights', 'dusk1', 'dusk2', 26));
      ctx.restore();
      // le reste de la jambe des collants, qui pend de l'établi
      rect(ctx, 'ply2', 0, BENCH_Y, W, 199 - BENCH_Y);
      rect(ctx, 'wood2', 0, BENCH_Y, W, 2);
      rect(ctx, 'ply1', 0, BENCH_Y, W, 1);
      if (p >= 1) {
        rect(ctx, 'dusk2', 140, BENCH_Y - 2, 26, 3);
        rect(ctx, 'dusk1', 160, BENCH_Y, 5, 18);
        rect(ctx, 'dusk2', 158, BENCH_Y + 16, 8, 4);
      }
      fauxLabel(ctx, HX + 20, HY + 20, e.sec, o.slap);
      uto(ctx, e, 40, FEET);
    }
    inventory(ctx, e.sec, o.fills);
    floor(ctx);
    vignette(ctx, 0.3);
  },
  cuts: () => [o.cut],
  spans: (b) => [
    {what: 'collants tirés', start: o.cut, end: o.cut + 0.5},
    {what: 'étiquette FAUX', start: o.slap, end: o.slap + SLAP},
    ...fillSpans(o.fills, b),
  ],
  sfx: () => [{at: o.slap, name: 'pop' as SfxName}],
});

/* ---------------- S7 : le château, puis la maquette (beats 08 et 09) ---------------- */

/** Zooms : château de nuit qui remplit l'image (08), début du recul, maquette dans le hangar (09). */
const Z0 = 0.6;
const Z1 = 0.53;
const Z2 = 0.34;
/** Ancre (pied de la falaise) en début et fin de recul : la maquette se pose sur son plateau, décalée à gauche pour l'escabeau. */
const ANCHOR0 = {x: 90, y: 198};
const ANCHOR2 = {x: 72, y: 174};
const BACKDROP = {x0: -200, x1: 200, y0: -330};
const LADDER_X = 140;
const LADDER_TOP = 140;

/**
 * Beats 08 et 09 : un château gothique générique sur sa falaise, de nuit, fenêtres allumées. Pendant `pull1` (08) puis `pull2` (09),
 * la caméra recule : le ciel n'est qu'une toile peinte, la falaise repose sur un plateau à tréteaux, dans un hangar sous les projecteurs.
 * À `utoAt` (coupe), Uto apparaît sur un escabeau et colle FAUX sur la plus haute tour à `slap` ; `dims` : cotes 1/24 et 15 M ;
 * `lights` : les fenêtres scintillent et « 2 500 LUMIÈRES » s'écrit dans le ciel peint.
 */
export const castleScene = (o: {pull1?: Span; pull2?: Span; utoAt?: number; slap?: number; dims?: number; lights?: number; fills: Fills}): Scene => ({
  id: 'pf:castle',
  draw: (ctx, e) => {
    const z = o.pull2
      ? lerp(Z1, Z2, easeInOut(prog(e.sec, o.pull2.start, o.pull2.end - o.pull2.start)))
      : o.pull1
        ? lerp(Z0, Z1, easeInOut(prog(e.sec, o.pull1.start, o.pull1.end - o.pull1.start)))
        : Z0;
    const k = (Z0 - z) / (Z0 - Z2);
    const ax = Math.round(lerp(ANCHOR0.x, ANCHOR2.x, k));
    const ay = Math.round(lerp(ANCHOR0.y, ANCHOR2.y, k));
    const S = (lx: number, ly: number) => ({x: Math.round(ax + lx * z), y: Math.round(ay + ly * z)});
    // le hangar
    rect(ctx, 'stage2', 0, 0, W, 199);
    for (let x = -10; x < W; x += 30) line(ctx, 'metal2', x, 60, x + 30, 74); // la charpente
    rect(ctx, 'metal2', 0, 74, W, 1);
    // un projecteur de travail sur pied, à droite
    line(ctx, 'metal2', 168, 198, 168, 112);
    rect(ctx, 'metal1', 162, 106, 12, 7);
    rect(ctx, 'spot1', 163, 112, 10, 1);
    for (let y = 113; y < 199; y++) aRect(ctx, 'spot1', 0.05, 168 - Math.round((y - 113) * 0.5), y, Math.round((y - 113) * 1), 1);
    // la toile peinte : un ciel de nuit étoilé, bordé d'un cadre
    const b0 = S(BACKDROP.x0, BACKDROP.y0);
    const b1 = S(BACKDROP.x1, 0);
    rect(ctx, 'metal2', b0.x - 2, b0.y - 2, b1.x - b0.x + 4, b1.y - b0.y + 2);
    rect(ctx, 'nightA', b0.x, b0.y, b1.x - b0.x, b1.y - b0.y);
    const mid = S(0, -120);
    rect(ctx, 'nightB', b0.x, mid.y, b1.x - b0.x, b1.y - mid.y);
    for (let i = 0; i < 60; i++) {
      const s = S(BACKDROP.x0 + hash2(i, 7) * 400, BACKDROP.y0 + hash2(i, 8) * 200);
      px(ctx, i % 4 ? 'sky2' : 'snow2', s.x, s.y);
    }
    // le plateau à tréteaux sous la falaise (seulement quand on a reculé)
    const p0 = S(-140, 0);
    const p1 = S(140, 0);
    rect(ctx, 'ply2', p0.x, ay, p1.x - p0.x, 4);
    rect(ctx, 'ply1', p0.x, ay, p1.x - p0.x, 1);
    for (const lx of [-120, -40, 40, 120]) {
      const l = S(lx, 0);
      line(ctx, 'wood3', l.x - 4, 198, l.x, ay + 4);
      line(ctx, 'wood3', l.x + 4, 198, l.x, ay + 4);
    }
    const sparkle = o.lights !== undefined && e.sec >= o.lights ? 1 : 0;
    castle(ctx, ax, ay, z, ambient(120, e.sec), sparkle);
    // les cotes : 1/24 et 15 M
    if (o.dims !== undefined && e.sec >= o.dims) {
      const pop = prog(e.sec, o.dims, 0.2) < 1 ? 1 : 0;
      const c0 = S(-120, 0);
      const c1 = S(120, 0);
      const dy = 190;
      line(ctx, 'spot1', c0.x, dy, c1.x, dy);
      rect(ctx, 'spot1', c0.x, dy - 2, 1, 5);
      rect(ctx, 'spot1', c1.x, dy - 2, 1, 5);
      const m = '15 M';
      const mw = glyphsWidth(m);
      const mx = Math.round((c0.x + c1.x) / 2 - mw / 2);
      rect(ctx, 'stage2', mx - 2, dy - 3, mw + 4, 7);
      glyphs(ctx, m, mx, dy - 2 - pop, 'spot1');
      const t = '1/24';
      const tw = glyphsWidth(t);
      rect(ctx, 'roofRed', 8, 178 - pop, tw + 6, 9);
      rect(ctx, 'cream', 9, 179 - pop, tw + 4, 7);
      glyphs(ctx, t, 11, 180 - pop, 'roofRed');
    }
    if (sparkle) {
      const txt = '2 500 LUMIÈRES';
      const pop = prog(e.sec, o.lights!, 0.2) < 1 ? 1 : 0;
      glyphs(ctx, txt, Math.round(W / 2 - glyphsWidth(txt) / 2) - 18, 96 - pop, 'spot2');
    }
    // Uto sur l'escabeau, à l'échelle de la maquette
    if (o.utoAt !== undefined && e.sec >= o.utoAt) {
      for (const [x0, x1] of [[LADDER_X - 8, LADDER_X - 2], [LADDER_X + 8, LADDER_X + 2]]) line(ctx, 'metal1', x0, 198, x1, LADDER_TOP + 2);
      for (let y = LADDER_TOP + 10; y < 198; y += 10) {
        const hw = Math.round(2 + ((y - LADDER_TOP) / (198 - LADDER_TOP)) * 6);
        rect(ctx, 'metal2', LADDER_X - hw, y, hw * 2, 1);
      }
      rect(ctx, 'metal1', LADDER_X - 4, LADDER_TOP, 8, 2);
      uto(ctx, e, LADDER_X, LADDER_TOP, {flip: true, s: 1});
    }
    if (o.slap !== undefined) {
      const tt = S(TOP_TOWER.x, TOP_TOWER.y);
      fauxLabel(ctx, tt.x, tt.y + 16, e.sec, o.slap);
    }
    inventory(ctx, e.sec, o.fills);
    floor(ctx);
    vignette(ctx, 0.3);
  },
  cuts: () => (o.utoAt !== undefined ? [o.utoAt] : []),
  spans: (b) => [
    ...(o.pull1 ? [{what: 'recul', ...o.pull1}] : []),
    ...(o.pull2 ? [{what: 'recul', ...o.pull2}] : []),
    ...(o.slap !== undefined ? [{what: 'étiquette FAUX', start: o.slap, end: o.slap + SLAP}] : []),
    ...(o.dims !== undefined ? [{what: 'cotes', start: o.dims, end: o.dims + 0.2}] : []),
    ...(o.lights !== undefined ? [{what: 'lumières', start: o.lights, end: o.lights + 0.2}] : []),
    ...fillSpans(o.fills, b),
  ],
  sfx: () => (o.slap !== undefined ? [{at: o.slap, name: 'pop' as SfxName}] : []),
});
