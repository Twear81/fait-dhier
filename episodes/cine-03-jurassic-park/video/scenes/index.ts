/** Scènes propres à cet épisode (les bruits de Jurassic Park). Les temps sont en secondes absolues. */
import {aRect, clamp, Ctx, drawSprite, easeOut, ellipse, line, rect, W} from '../../../../engine/core/pixel/draw';
import {vignette} from '../../../../engine/core/scenes/shapes';
import type {Env, Scene} from '../../../../engine/core/types';
import {drawBig} from '../../../../engine/themes/cinema';
import {calf, dog, goose, heart, rumble, trex} from './animals';
import {DASH_Y, drawCar, drawJungle} from './car';
import {glass, raptor, shout, tortoise} from './props';
import {drawStudio, DESK_Y, SCREEN} from './studio';
import './palette';
import './skin';

type Span = {start: number; end: number};
type Draw = (c: Ctx) => void;

/** Dessine `draw` au zoom `z` autour de (x, y) (coordonnées de grille entières). */
const big = (ctx: Ctx, x: number, y: number, z: number, draw: Draw) => {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(z, z);
  draw(ctx);
  ctx.restore();
};

/** Avancement 0..1 de `sec` dans [a, a + d]. */
const prog = (sec: number, a: number, d: number) => clamp((sec - a) / d);

/* ---------------- Uto, « Chasseur de sons » ---------------- */

/**
 * Uto au zoom 2, pieds en (x, feet) : casque audio sur les oreilles ; avec `boom`, la perche part de ses mains
 * vers (bx, by) et finit par la bonnette poilue grise. L'écharpe brille quand un fait se débloque.
 */
const uto = (ctx: Ctx, e: Env, x: number, feet: number, boom?: {x: number; y: number}) => {
  drawBig(ctx, x, feet, {outfit: 'soundman', skin: 1, age: 'adult', t: e.f, glow: e.glow});
  big(ctx, x, feet, 2, (c) => {
    rect(c, 'ink', -6, -23, 12, 1); // arceau du casque
    rect(c, 'ink', -7, -22, 1, 2);
    rect(c, 'ink', 6, -22, 1, 2);
    rect(c, 'stage3', -8, -19, 2, 4); // écouteurs
    rect(c, 'stage3', 6, -19, 2, 4);
    rect(c, 'ink', -3, -9, 6, 3); // enregistreur en bandoulière
    rect(c, 'roofRed', 1, -8, 1, 1);
  });
  if (boom) {
    const hx = x + 12;
    const hy = feet - 16;
    line(ctx, 'metal2', hx, hy, boom.x, boom.y);
    line(ctx, 'metal1', hx, hy - 1, boom.x, boom.y - 1);
    ellipse(ctx, 'bw3', boom.x + 3, boom.y, 7, 4); // bonnette poilue
    ellipse(ctx, 'bw2', boom.x + 3, boom.y - 1, 6, 3);
    for (let i = -5; i <= 7; i += 3) rect(ctx, 'bw3', boom.x + 3 + i, boom.y - 4 - (i % 2 ? 1 : 0), 1, 1);
  }
};

/* ---------------- S1 : l'accroche ---------------- */

/**
 * Beat 01 (accroche, image 0) : la voiture de nuit ; sur le tableau de bord, le verre d'eau qui tremble
 * et une tortue, bec ouvert, qui « crie » vers l'ombre du raptor dans la jungle. L'onde du verre bat toutes les 0,8 s.
 */
export const hookScene = (): Scene => ({
  id: 'jp:hook',
  draw: (ctx, e) => {
    drawCar(ctx, e.f);
    big(ctx, 112, 76, 2, (c) => raptor(c, 0, 0, e.f % 90 >= 84));
    const period = Math.round(e.fps * 0.8);
    const k = e.f % period;
    const jolt = k < 2 ? 1 : 0; // le choc d'un pas : le tableau de bord saute d'un pixel
    big(ctx, 24, DASH_Y + jolt, 2, (c) => glass(c, 0, 0, k / period));
    const open = Math.floor(e.f / 6) % 3 !== 2;
    big(ctx, 50, DASH_Y - 36 + jolt, 3, (c) => tortoise(c, 0, 0, open));
    if (open) shout(ctx, 50 + 33 * 3, DASH_Y - 36 + 4 * 3 + jolt, (e.f % 30) / 30);
    vignette(ctx, 0.25);
  },
});

/* ---------------- S2 : le studio (beats 02, 05, 08) ---------------- */

const QUESTION = ['.qqq.', 'q...q', '...q.', '..q..', '.....', '..q..'];

/** Le petit écran du studio : la jungle, la tête du raptor muette, une ligne d'onde plate. */
const silentScreen = (ctx: Ctx, e: Env, askAt: number) => {
  const s = SCREEN;
  rect(ctx, 'jungle2', s.x, s.y + s.h - 10, s.w, 10);
  raptor(ctx, s.x + 30, s.y + 14, e.f % 70 >= 66);
  rect(ctx, 'chromaGreen', s.x + 4, s.y + s.h - 5, s.w - 8, 1); // onde plate : aucun son
  if (e.sec >= askAt) big(ctx, s.x + 10, s.y + 12, 3, (c) => drawSprite(c, QUESTION, {q: 'spot2'}, 0, 0, {outline: null}));
};

/** Beat 02 : Uto au casque devant la console ; à l'écran, un raptor qui ouvre la gueule sans un bruit, puis « ? ». */
export const studioScene = (o: {askAt: number}): Scene => ({
  id: 'jp:studio',
  draw: (ctx, e) => {
    drawStudio(ctx, e, {inner: (c) => silentScreen(c, e, o.askAt), vu: 0, cast: (c) => uto(c, e, 48, DESK_Y - 4)});
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'question', start: o.askAt, end: o.askAt + 0.1}],
});

/** Une forme d'onde (cri) en barres, `n` barres, hauteur max `h`, centrée sur y. */
const wave = (ctx: Ctx, x: number, y: number, n: number, h: number, seed: number) => {
  for (let i = 0; i < n; i++) {
    const a = Math.round(h * Math.abs(Math.sin(i * 1.7 + seed)) * (1 - Math.abs(i - n / 2) / (n / 2 + 1)));
    rect(ctx, 'chromaGreen', x + i, y - a, 1, 2 * a + 1);
  }
};

/** Carte « ingrédient » 22 × 26 : cadre en bois, fond crème, animal en pixels. */
const CARD_ICONS: Record<'elephant' | 'tiger' | 'gator', {rows: string[]; legend: Record<string, 'r4' | 'r5' | 'ink' | 'oilskin' | 'oilskinShade' | 'g2' | 'g3' | 'snow'>}> = {
  elephant: {rows: ['..kkkk..', '.kkkkkk.', 'kkekkkkk', 'kkkkkKKk', '.k.kkKK.', '.k..kk..', '.k......', '..k.....'], legend: {k: 'r4', K: 'r5', e: 'ink'}},
  tiger: {rows: ['t......t', 'tt.tt.tt', 'tTttttTt', 'teTttTet', 'tttttttt', '.tTsstT.', '..tsst..', '...tt...'], legend: {t: 'oilskin', T: 'ink', e: 'ink', s: 'snow'}},
  gator: {rows: ['........', '.....gg.', '..ggggeg', 'gggggggg', 'GwGwGwgg', 'gggggggg', '..g...g.', '........'], legend: {g: 'g2', G: 'g3', e: 'ink', w: 'snow'}},
};
const card = (ctx: Ctx, x: number, y: number, kind: keyof typeof CARD_ICONS) => {
  rect(ctx, 'ply2', x, y, 22, 26);
  rect(ctx, 'ply1', x + 1, y + 1, 20, 24);
  rect(ctx, 'cream', x + 3, y + 3, 16, 20);
  big(ctx, x + 3, y + 5, 2, (c) => drawSprite(c, CARD_ICONS[kind].rows, CARD_ICONS[kind].legend, 0, 0, {outline: null}));
};

/**
 * Beat 05 : un seul cri, copié partout. À l'écran, la bande : le cri de l'éléphanteau, puis ses copies qui s'alignent ;
 * les trois cartes « ingrédients » tombent devant le magnéto, l'une après l'autre.
 */
export const loopScene = (o: {copy: Span; cards: number[]; fall: number}): Scene => ({
  id: 'jp:loop',
  draw: (ctx, e) => {
    const s = SCREEN;
    const copies = Math.floor(prog(e.sec, o.copy.start, o.copy.end - o.copy.start) * 8);
    drawStudio(ctx, e, {
      vu: 0.4 + 0.3 * Math.abs(Math.sin(e.f / 4)),
      inner: (c) => {
        for (let row = 0; row < 3; row++) rect(c, 'jungle2', s.x + 2, s.y + 8 + row * 16, s.w - 4, 1);
        wave(c, s.x + 4, s.y + 8, 16, 5, 1);
        for (let k = 0; k < copies; k++) {
          const slot = k + 1;
          wave(c, s.x + 4 + (slot % 3) * 24, s.y + 8 + Math.floor(slot / 3) * 16, 16, 5, 1);
        }
      },
    });
    (['elephant', 'tiger', 'gator'] as const).forEach((kind, i) => {
      const p = prog(e.sec, o.cards[i], o.fall);
      if (p <= 0) return;
      const ty = 132;
      card(ctx, 10 + i * 26, Math.round(60 + (ty - 60) * easeOut(p)), kind);
    });
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'copies', ...o.copy}, ...o.cards.map((a, i) => ({what: `card${i}`, start: a, end: a + o.fall}))],
});

/** Statuette dorée générique (pas la forme officielle) : personnage bras croisés sur un socle à bobine, 11 × 23, (x, y) = haut. */
const STATUE = [
  '...hgs...',
  '..hggss..',
  '...ggs...',
  '....g....',
  '.hggggss.',
  'hgggggsss',
  'hgHHHHsss',
  'hgggggsss',
  '.hggDgss.',
  '.hggDgs..',
  '..hgDs...',
  '..hgDs...',
  '..hgDs...',
  '..hgDs...',
  '..hggs...',
  '..hgss...',
  '..hgss...',
  '.hgggss..',
  '.kkkkkkk.',
  'kdkdkdkdk',
  'kkkkkkkkk',
  '.kkkkkkk.',
  '.kHHHHHk.',
  '.kkkkkkk.',
  'kkkkkkkkk',
];
/** Statuette dorée (figure générique bras croisés sur une épée, socle noir à bobine et plaque), 9 × 25. */
const statue = (ctx: Ctx, x: number, y: number) =>
  drawSprite(ctx, STATUE, {h: 'accentLight', g: 'oilskin', s: 'oilskinShade', H: 'sun', D: 'accentShade', k: 'ink', d: 'metal2'}, x, y, {outline: 'r3'});

/** Étoile scintillante en croix (4 branches), taille `n`. */
const sparkle = (ctx: Ctx, x: number, y: number, n: number) => {
  rect(ctx, 'spot1', x - n, y, 2 * n + 1, 1);
  rect(ctx, 'spot1', x, y - n, 1, 2 * n + 1);
};

/**
 * Beat 08 : retour au studio ; un projecteur s'allume au-dessus de la console et deux statuettes dorées y tombent
 * l'une après l'autre (zoom 2), avec des éclats ; l'écharpe d'Uto brille.
 */
export const oscarsScene = (o: {lands: number[]; fall: number}): Scene => ({
  id: 'jp:oscars',
  draw: (ctx, e) => {
    const s = SCREEN;
    drawStudio(ctx, e, {
      vu: 0.8,
      inner: (c) => {
        rect(c, 'jungle2', s.x, s.y + s.h - 10, s.w, 10);
        raptor(c, s.x + 30, s.y + 14, false);
      },
      cast: (c) => {
        uto(c, {...e, glow: e.sec >= o.lands[1]}, 40, DESK_Y - 4);
        for (let i = 0; i < 70; i++) aRect(c, 'spot1', 0.05, 118 - Math.round(i * 0.5), 94 + i, 30 + i, 1); // cône du projecteur
      },
    });
    o.lands.forEach((at, i) => {
      const p = prog(e.sec, at - o.fall, o.fall);
      if (p <= 0) return;
      const x = 98 + i * 34;
      const y = Math.round(-50 + (DESK_Y - 12 - 50 + 50) * p * p);
      if (p >= 1) for (let r = 0; r < 3; r++) aRect(ctx, 'accentLight', 0.08, x - 4 - r * 3, y - 2 - r * 3, 26 + r * 6, 54 + r * 3); // halo
      big(ctx, x, y, 2, (c) => statue(c, 0, 0));
      if (p >= 1) {
        const g = Math.round(((e.sec - at) * 40) % 60); // reflet qui descend le long de la figure
        if (g < 34) rect(ctx, 'cream', x + 4, y + g, 2, 2);
      }
      if (p >= 1 && e.sec - at < 0.3) {
        sparkle(ctx, x - 4, y + 6, 3);
        sparkle(ctx, x + 22, y + 2, 2);
      }
    });
    vignette(ctx, 0.2);
  },
  spans: () => o.lands.map((at, i) => ({what: `oscar${i}`, start: at - o.fall, end: at + 0.3})),
  sfx: () => o.lands.map((at) => ({at, name: 'pop' as const})),
});

/* ---------------- S3 : le terrain (beat 03) ---------------- */

const GROUND = 186;

/** Parc animalier en plein jour : ciel, collines, clôture en bois, herbe (fixe sous les sous-titres). */
const park = (ctx: Ctx) => {
  rect(ctx, 'sky1', 0, 0, W, 120);
  rect(ctx, 'sky2', 0, 0, W, 50);
  ellipse(ctx, 'hillFar', 40, 140, 70, 26);
  ellipse(ctx, 'hillFar', 150, 146, 60, 22);
  rect(ctx, 'g1', 0, 140, W, 320 - 140);
  rect(ctx, 'g0', 0, 140, W, 3);
  for (let x = 4; x < W; x += 22) rect(ctx, 'ply2', x, 126, 3, 22); // poteaux
  rect(ctx, 'ply1', 0, 130, W, 2);
  rect(ctx, 'ply1', 0, 140, W, 2);
  rect(ctx, 'g2', 0, GROUND + 14, W, 320 - GROUND - 14);
};

/**
 * Beat 03 : Uto tend la perche vers deux tortues (un cœur au-dessus) ; leurs cris montent et deviennent, sur
 * « raptors », la tête d'un raptor en ombre. Sur « sifflement », coupe : une oie, ailes ouvertes, qui siffle sur « oie ».
 */
export const fieldScene = (o: {raptorAt: number; gooseAt: number; hissAt: number}): Scene => ({
  id: 'jp:field',
  draw: (ctx, e) => {
    park(ctx);
    if (e.sec < o.gooseAt) {
      uto(ctx, e, 30, GROUND, {x: 100, y: 118});
      const open = Math.floor(e.f / 7) % 2 === 0;
      big(ctx, 84, GROUND - 30, 2, (c) => tortoise(c, 0, 0, !open, true));
      big(ctx, 62, GROUND - 24, 2, (c) => tortoise(c, 0, 0, open));
      heart(ctx, 98, 136 + (Math.floor(e.f / 10) % 2));
      shout(ctx, 132, GROUND - 22, (e.f % 30) / 30);
      if (e.sec >= o.raptorAt) big(ctx, 112, 60, 2, (c) => raptor(c, 0, 0, false));
    } else {
      uto(ctx, e, 30, GROUND, {x: 112, y: 96});
      const open = e.sec >= o.hissAt;
      big(ctx, 64, GROUND - 72, 3, (c) => goose(c, 0, 0, open));
      if (open) shout(ctx, 64 + 27 * 3, GROUND - 72 + 3 * 3, (e.f % 20) / 20);
    }
    vignette(ctx, 0.15);
  },
  cuts: () => [o.gooseAt],
  spans: () => [{what: 'raptor', start: o.raptorAt, end: o.raptorAt + 0.1}, {what: 'hiss', start: o.hissAt, end: o.hissAt + 0.1}],
});

/* ---------------- S4 : le quiz et l'éléphanteau (beat 04) ---------------- */

/**
 * Beat 04 : pendant le quiz, l'ombre du T-rex rugit dans la jungle (mais avec quelle voix ?) ;
 * sur « bébé », coupe au parc : l'éléphanteau lève la trompe et barrit vers la perche d'Uto.
 */
export const calfScene = (o: {revealAt: number; trumpetAt: number}): Scene => ({
  id: 'jp:calf',
  draw: (ctx, e) => {
    if (e.sec < o.revealAt) {
      drawJungle(ctx, e.f, 200);
      rect(ctx, 'jungle1', 0, 200, W, 120);
      big(ctx, 20, 100, 2, (c) => trex(c, 0, 0, {drop: 9 + Math.round(Math.sin(e.f / 3)), neck: 40}));
      vignette(ctx, 0.3);
      return;
    }
    park(ctx);
    const up = e.sec >= o.trumpetAt;
    uto(ctx, e, 30, GROUND, {x: 80, y: 112});
    big(ctx, 84, GROUND - 57, 3, (c) => calf(c, 0, 0, up));
    if (up) shout(ctx, 88, GROUND - 60, (e.f % 20) / 20);
    vignette(ctx, 0.15);
  },
  cuts: () => [o.revealAt],
  spans: () => [{what: 'trumpet', start: o.trumpetAt, end: o.trumpetAt + 0.1}],
});

/* ---------------- S5 : le petit chien (beat 06) ---------------- */

/**
 * Beat 06 : sur le mur du studio, l'ombre géante du T-rex secoue sa proie ; sur « chien », la lampe s'allume
 * et révèle le minuscule chien qui secoue une corde, exactement au même rythme.
 */
export const dogScene = (o: {lightAt: number}): Scene => ({
  id: 'jp:dog',
  draw: (ctx, e) => {
    rect(ctx, 'stage2', 0, 0, W, 200);
    for (let y = 18; y < 196; y += 12) for (let x = 0; x < W; x += 12) rect(ctx, (x / 12 + y / 12) % 2 ? 'stage3' : 'stage2', x + 1, y + 1, 10, 10);
    rect(ctx, 'wood3', 0, 200, W, 120); // plancher (fixe)
    rect(ctx, 'wood2', 0, 200, W, 2);
    const shake = Math.sin(e.f / 2.5);
    // l'ombre du T-rex sur le mur : la tête secoue la proie au rythme du chien (décalage vertical, pixels entiers)
    const dy = Math.round(shake * 2);
    big(ctx, 6, 60 + dy * 2, 2, (c) => {
      trex(c, 0, 0, {drop: 3, shadow: true, neck: 60});
      for (let i = 0; i < 18; i++) rect(c, 'ink', i - 14, 20 + Math.round(i * 0.3 + Math.sin(i / 2.5) * 2 * shake), 1, 3); // la proie
    });
    const lit = e.sec >= o.lightAt;
    if (lit) {
      for (let i = 0; i < 46; i++) aRect(ctx, 'spot1', 0.06, 80 - i, 154 + i, 2 * i + 40, 1); // cône de la lampe
    }
    if (lit) big(ctx, 40, 152, 3, (c) => dog(c, 0, 0, shake)); // le chien reste dans le noir jusqu'à « chien »
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'light', start: o.lightAt, end: o.lightAt + 0.1}],
});

/* ---------------- S6 : le vrai T-rex (beat 07) ---------------- */

/**
 * Beat 07 : la jungle de nuit, la tête du T-rex en ombre. Sur « rugissait », il ouvre la gueule… rien ne sort ;
 * sur « grondait », il la referme, la gorge gonfle et des ondes basses font vibrer l'image.
 */
export const realScene = (o: {open: Span; close: Span; swell: Span}): Scene => ({
  id: 'jp:real',
  draw: (ctx, e) => {
    const swell = prog(e.sec, o.swell.start, o.swell.end - o.swell.start);
    const jit = swell > 0 && e.f % 4 < 2 ? 1 : 0;
    drawJungle(ctx, e.f, 200);
    rect(ctx, 'jungle1', 0, 200, W, 120);
    const drop = Math.round(12 * easeOut(prog(e.sec, o.open.start, o.open.end - o.open.start)) * (1 - easeOut(prog(e.sec, o.close.start, o.close.end - o.close.start))));
    big(ctx, 14 + jit * 2, 96, 2, (c) => trex(c, 0, 0, {drop, throat: swell, neck: 50}));
    if (drop > 8) for (let i = 0; i < 3; i++) rect(ctx, 'bw2', 8 - i * 3, 142, 2, 2); // « … » : rien ne sort
    if (swell > 0) rumble(ctx, 90, 164, (e.f % 40) / 40, swell);
    vignette(ctx, 0.3);
  },
  spans: () => [
    {what: 'open', ...o.open},
    {what: 'close', ...o.close},
    {what: 'swell', ...o.swell},
  ],
});
