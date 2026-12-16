/** Scènes propres à cet épisode (les deux Hagrid de Harry Potter). Les temps sont en secondes absolues. */
import React from 'react';
import {aRect, clamp, Ctx, easeOut, ellipse, H, line, px, rect, SCALE, W} from '../../../../engine/core/pixel/draw';
import {vignette} from '../../../../engine/core/scenes/shapes';
import {drawPerson} from '../../../../engine/core/sprites/uto';
import {outline, text} from '../../../../engine/core/typography';
import type {Env, Scene} from '../../../../engine/core/types';
import {drawBig, drawCinemaHall, drawStage, HALL_SCREEN} from '../../../../engine/themes/cinema';
import {giant, giantHead} from './props';
import {DOOR, drawCabinWall, drawDoorLeaf, drawGround, drawHearthGlow, drawHutWide, drawInterior, drawJambs, drawLintel, drawWindow, SILL_Y, stones} from './set';
import './skin';

type Span = {start: number; end: number};

/** Avancement 0..1 de `sec` dans [a, a + d]. */
const prog = (sec: number, a: number, d: number) => clamp((sec - a) / d);

/** Pieds des personnages au zoom 2. */
const FEET = 196;

/** Uto, doublure de taille, au zoom `s` (2 par défaut) ; l'écharpe brille quand un fait se débloque. */
const uto = (ctx: Ctx, e: Env, x: number, feet: number, s = 2, age: 'adult' | 'teen' = 'adult') =>
  drawBig(ctx, x, feet, {outfit: 'sizeDouble', skin: 1, age, t: e.f, glow: e.glow}, s);

/** Un enfant (rig de base, zoom 1 ou 2). */
const kid = (ctx: Ctx, e: Env, x: number, feet: number, i: number, s = 1) => {
  ctx.save();
  ctx.translate(x, feet);
  ctx.scale(s, s);
  drawPerson(ctx, 0, 0, {outfit: ['kidA', 'kidB', 'kidC'][i % 3], skin: [1, 3, 2][i % 3], age: 'child', t: e.f + i * 7});
  ctx.restore();
};

/** Étiquette de texte posée sur la grille (x, y en px logiques, centrée sur x). */
const Tag: React.FC<{x: number; y: number; w?: number; size?: number; color?: 'cream' | 'accent'; children: React.ReactNode}> = ({x, y, w = 60, size = 34, color = 'cream', children}) => (
  <div style={{...text(size, color), position: 'absolute', left: (x - w / 2) * SCALE, width: w * SCALE, top: y * SCALE, textAlign: 'center', textShadow: outline('ink', 4)}}>{children}</div>
);

/* ---------------- S1 : la porte (beat 01) ---------------- */

/**
 * Beat 01 (accroche, image 0) : le demi-géant dans la porte de sa cabane de pierre (toit conique d'ardoises), trop grand pour elle :
 * la crinière s'écrase sous le linteau, les épaules débordent des montants. Lueur d'âtre derrière lui.
 */
export const hookScene = (): Scene => ({
  id: 'hg:hook',
  draw: (ctx, e) => {
    drawCabinWall(ctx);
    drawWindow(ctx, 18, 112, Math.sin(e.sec * 5) * 0.5 + 0.5);
    drawHearthGlow(ctx, e.sec);
    drawJambs(ctx);
    drawDoorLeaf(ctx);
    giant(ctx, 90, SILL_Y, DOOR.top - 3, e.sec);
    drawLintel(ctx); // le linteau écrase le haut de la crinière
    drawGround(ctx);
    vignette(ctx, 0.3);
  },
});

/* ---------------- S2 : la toise (beat 02) ---------------- */

const RULER_X = 140;
const ACTOR_X = 60;
const UTO_X = 104;

/** « L'acteur », de dos, en ombre : un peu plus petit qu'Uto (1,85 m contre 2,08 m), crinière. Jamais de visage. */
const actorBack = (ctx: Ctx, x: number, feet: number) => {
  const h = 32;
  rect(ctx, 'stage1', x - 5, feet - 12, 4, 12); // jambes
  rect(ctx, 'stage1', x + 1, feet - 12, 4, 12);
  rect(ctx, 'stage1', x - 8, feet - 25, 16, 14); // buste
  rect(ctx, 'stage1', x - 10, feet - 24, 2, 11); // bras
  rect(ctx, 'stage1', x + 8, feet - 24, 2, 11);
  ellipse(ctx, 'stage1', x, feet - h + 4, 5, 5); // tête, cheveux longs de dos
  rect(ctx, 'stage1', x - 5, feet - h + 4, 10, 6);
};

/** La toise : règle graduée au bord droit, repère horizontal qui glisse jusqu'à la tête d'Uto. */
const ruler = (ctx: Ctx, mark: number) => {
  rect(ctx, 'ply1', RULER_X, FEET - 50, 6, 50);
  rect(ctx, 'ply2', RULER_X + 5, FEET - 50, 1, 50);
  for (let y = FEET - 2; y > FEET - 50; y -= 4) rect(ctx, 'ink', RULER_X, y, (FEET - y) % 20 === 2 ? 4 : 2, 1);
  if (mark > 0) {
    const y = FEET - 37;
    const x0 = Math.round(RULER_X - (RULER_X - (UTO_X + 6)) * easeOut(mark));
    rect(ctx, 'cream', x0, y, RULER_X - x0, 1);
  }
};

/**
 * Beat 02 : le plateau du kit ; « l'acteur » de dos (à gauche) et Uto, la doublure (au centre), contre la toise.
 * `mark` : le repère glisse de la toise à la tête d'Uto ; `big` : l'étiquette « 2,08 m » apparaît.
 */
export const rulerScene = (o: {mark: number; big: number}): Scene => ({
  id: 'hg:ruler',
  draw: (ctx, e) => {
    drawStage(ctx, e);
    actorBack(ctx, ACTOR_X, FEET);
    uto(ctx, e, UTO_X, FEET);
    ruler(ctx, prog(e.sec, o.mark, 0.4));
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'toise', start: o.mark, end: o.mark + 0.4}],
  overlay: ({sec}) => (
    <>
      <Tag x={ACTOR_X} y={FEET - 52} size={52}>1,85 m</Tag>
      {sec >= o.big && (
        <Tag x={UTO_X} y={FEET - 60} size={60} color="accent">
          2,08 m
        </Tag>
      )}
    </>
  ),
});

/* ---------------- S3 : la cabane de nuit (beat 03) ---------------- */

/** Beat 03 : toute la cabane en plan large, porte fermée ; le choix A/B s'affiche dans la bannière. */
export const hutScene = (): Scene => ({
  id: 'hg:hut',
  draw: (ctx, e) => {
    drawHutWide(ctx, e.sec);
    vignette(ctx, 0.3);
  },
});

/* ---------------- S4 : les deux cabanes (beat 04) ---------------- */

const SPLIT = 90;
const PANEL_TOP = 74;
const PANEL_FLOOR = 186;

/** Le géant en réduction, la tête contre le plafond du petit décor, une tasse minuscule à la main. */
const smallSet = (ctx: Ctx, e: Env) => {
  drawInterior(ctx, 0, SPLIT, PANEL_TOP, PANEL_FLOOR, 1);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, PANEL_TOP, SPLIT, H - PANEL_TOP);
  ctx.clip();
  giant(ctx, 45, PANEL_FLOOR, PANEL_TOP + 3, e.sec); // la crinière touche le plafond du petit décor
  ctx.restore();
  // tasse minuscule dans la main droite (main en x 45 + 31, y ≈ haut + 87)
  rect(ctx, 'snow2', 73, PANEL_TOP + 84, 3, 3);
  px(ctx, 'snow2', 76, PANEL_TOP + 85);
};

/** Le décor géant : table et tasse énormes, trois enfants minuscules devant. */
const giantSet = (ctx: Ctx, e: Env) => {
  drawInterior(ctx, SPLIT + 1, W, PANEL_TOP, PANEL_FLOOR, 2);
  ctx.save();
  ctx.beginPath();
  ctx.rect(SPLIT + 1, PANEL_TOP, W - SPLIT - 1, H - PANEL_TOP);
  ctx.clip();
  // table énorme
  rect(ctx, 'wood2', 104, 140, 90, 8);
  rect(ctx, 'wood1', 104, 140, 90, 2);
  rect(ctx, 'wood3', 112, 148, 8, PANEL_FLOOR - 148);
  // tasse énorme
  rect(ctx, 'snow2', 132, 116, 24, 24);
  rect(ctx, 'r5', 150, 118, 6, 22);
  rect(ctx, 'snow2', 156, 122, 6, 3);
  rect(ctx, 'snow2', 159, 122, 3, 12);
  rect(ctx, 'snow2', 156, 131, 6, 3);
  ctx.restore();
  for (let i = 0; i < 3; i++) kid(ctx, e, 128 + i * 14, PANEL_FLOOR, i);
};

/**
 * Beat 04 : écran partagé, le même intérieur à deux échelles. À gauche (`small`) le petit décor et le géant qui touche le plafond ;
 * à droite (`big`) le décor géant et les enfants minuscules. Chaque moitié glisse en place à son moment.
 */
export const twoHutsScene = (o: {small: number; big: number}): Scene => ({
  id: 'hg:twohuts',
  draw: (ctx, e) => {
    drawHutWide(ctx, e.sec); // la cabane du beat 03 reste à l'écran jusqu'à « petite »
    const ps = easeOut(prog(e.sec, o.small, 0.4));
    const pb = easeOut(prog(e.sec, o.big, 0.4));
    if (ps > 0) {
      ctx.save();
      ctx.translate(Math.round(-SPLIT * (1 - ps)), 0);
      smallSet(ctx, e);
      ctx.restore();
    }
    if (pb > 0) {
      ctx.save();
      ctx.translate(Math.round((W - SPLIT) * (1 - pb)), 0);
      giantSet(ctx, e);
      ctx.restore();
    }
    if (ps > 0) rect(ctx, 'ink', SPLIT, PANEL_TOP, 1, H - PANEL_TOP);
    vignette(ctx, 0.25);
  },
  spans: () => [
    {what: 'petite', start: o.small, end: o.small + 0.4},
    {what: 'géante', start: o.big, end: o.big + 0.4},
  ],
  overlay: ({sec}) => (
    <>
      {sec >= o.small + 0.4 && <Tag x={SPLIT / 2} y={PANEL_TOP + 104} w={80} size={48}>PETITE</Tag>}
      {sec >= o.big + 0.4 && <Tag x={SPLIT + (W - SPLIT) / 2} y={PANEL_TOP + 50} w={80} size={48}>GÉANTE</Tag>}
    </>
  ),
});

/* ---------------- S5 : la perspective forcée (beat 05) ---------------- */

/** Une tête vue de dessus (cheveux, épaules) ; Uto a l'écharpe orange. */
const topHead = (ctx: Ctx, x: number, y: number, hair: 'wood3' | 'skin5' | 'blond' | 'wood2', coat: 'wood2' | 'roofBlue' | 'roofGreen' | 'r4', r = 4, scarf = false) => {
  ellipse(ctx, coat, x, y, r + 3, r - 1);
  if (scarf) ellipse(ctx, 'accent', x, y + 1, r + 1, 2);
  ellipse(ctx, hair, x, y, r - 1, r - 1);
};

/** Plan vu de dessus : plancher, caméra en bas, cône de visée en pointillés, Uto tout près ; les enfants reculent pendant `back`. */
const planView = (ctx: Ctx, e: Env, back: Span) => {
  rect(ctx, 'stage3', 0, 0, W, H);
  for (let x = 6; x < W; x += 14) rect(ctx, 'stage2', x, 0, 1, H);
  const cam = {x: 90, y: 192};
  // cône de visée
  for (let t = 0; t < 1; t += 0.03) {
    for (const tx of [10, 170]) px(ctx, 'cream', Math.round(cam.x + (tx - cam.x) * t), Math.round(cam.y + (80 - cam.y) * t));
  }
  // caméra vue de dessus
  rect(ctx, 'stage1', cam.x - 7, cam.y - 2, 14, 10);
  rect(ctx, 'metal2', cam.x - 3, cam.y - 6, 6, 4);
  px(ctx, 'roofRed', cam.x + 5, cam.y + 1);
  // Uto tout près de la caméra
  topHead(ctx, 90, 164, 'wood3', 'wood2', 8, true);
  // les enfants reculent
  const p = easeOut(prog(e.sec, back.start, back.end - back.start));
  const y = Math.round(140 - 50 * p);
  topHead(ctx, 70, y, 'skin5', 'roofBlue', 6);
  topHead(ctx, 90, y - 4, 'blond', 'roofGreen', 6);
  topHead(ctx, 110, y, 'wood2', 'r4', 6);
};

/** Ce que voit la caméra : Uto au premier plan, les enfants loin derrière (minuscules) ; coins du viseur et voyant d'enregistrement. */
const cameraView = (ctx: Ctx, e: Env) => {
  rect(ctx, 'stage2', 0, 0, W, 150);
  rect(ctx, 'stage3', 0, 150, W, H - 150);
  for (let y = 154; y < H; y += Math.max(3, Math.round((y - 140) / 4))) rect(ctx, 'stage2', 0, y, W, 1);
  for (let i = 0; i < 3; i++) kid(ctx, e, 112 + i * 14, 152, i);
  uto(ctx, e, 66, FEET + 2, 3);
  // viseur
  for (const [x, y, dx, dy] of [[12, 78, 1, 1], [168, 78, -1, 1], [12, 194, 1, -1], [168, 194, -1, -1]] as const) {
    rect(ctx, 'cream', dx > 0 ? x : x - 9, y, 10, 1);
    rect(ctx, 'cream', x, dy > 0 ? y : y - 9, 1, 10);
  }
  if (Math.floor(e.sec * 2) % 2 === 0) ellipse(ctx, 'roofRed', 22, 86, 2, 2);
};

/** Beat 05 : le plan vu de dessus (les enfants reculent pendant `back`), puis à `cut` ce que voit la caméra. */
export const perspectiveScene = (o: {back: Span; cut: number}): Scene => ({
  id: 'hg:perspective',
  draw: (ctx, e) => {
    if (e.sec < o.cut) planView(ctx, e, o.back);
    else cameraView(ctx, e);
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'recul', ...o.back}],
});

/* ---------------- S6 : l'essayage (beat 06) ---------------- */

/** L'atelier des costumes : mur sombre, portant de vêtements, mannequin. */
const drawWorkshop = (ctx: Ctx) => {
  rect(ctx, 'r3', 0, 0, W, H);
  aRect(ctx, 'spot2', 0.08, 20, 60, 140, 140);
  // portant
  rect(ctx, 'metal2', 8, 104, 44, 1);
  rect(ctx, 'metal2', 8, 104, 1, 92);
  rect(ctx, 'metal2', 51, 104, 1, 92);
  for (const [x, c] of [[12, 'navy'], [20, 'wood2'], [28, 'r1'], [36, 'g3'], [43, 'wood3']] as const) {
    rect(ctx, 'metal1', x + 3, 102, 1, 3);
    rect(ctx, c, x, 106, 7, 30);
  }
  // mannequin
  rect(ctx, 'wood3', 151, 150, 2, 46);
  rect(ctx, 'wood3', 145, 194, 14, 2);
  ellipse(ctx, 'ply1', 152, 134, 10, 16);
  rect(ctx, 'ply2', 148, 116, 8, 4);
  // plancher (fixe)
  rect(ctx, 'wood3', 0, 198, W, H - 198);
  for (let y = 202; y < H; y += 6) rect(ctx, 'r3', 0, y, W, 1);
};

/** Le manteau géant (25 % trop grand) sur Uto : épaulettes rembourrées, col de fourrure, écharpe qui dépasse. */
const bigCoat = (ctx: Ctx, x: number, y: number, xray: number, sec: number) => {
  const top = y;
  const half = (yy: number) => Math.round(27 + Math.min(yy - top, 8) * 0.5);
  for (let yy = top; yy < FEET + 2; yy++) {
    rect(ctx, 'wood3', x - half(yy), yy, half(yy) * 2, 1);
    rect(ctx, 'wood2', x - half(yy), yy, 3, 1);
  }
  rect(ctx, 'r2', x, top + 6, 1, FEET + 2 - top - 6);
  for (let xx = x - 24; xx < x + 24; xx++) if ((xx * 7) % 5 > 1) rect(ctx, xx % 3 ? 'r5' : 'snow2', xx, top - 1, 1, 3); // col de fourrure
  rect(ctx, 'accent', x - 5, top - 2, 10, 4); // l'écharpe dépasse du col
  if (xray > 0) {
    for (let yy = top + 2; yy < FEET + 2; yy++) aRect(ctx, 'nightA', 0.6 * xray, x - half(yy) + 1, yy, half(yy) * 2 - 2, 1);
    // tuyaux d'eau froide cousus dans la doublure (deux boucles), une goutte claire qui circule
    const path: [number, number][] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      path.push([Math.round(x - 20 + 40 * t), Math.round(top + 5 + (0.5 - 0.5 * Math.cos(t * Math.PI * 4)) * (FEET - top - 10))]);
    }
    const n = Math.round(path.length * xray);
    for (let i = 1; i < n; i++) {
      line(ctx, 'chromaBlue', path[i - 1][0], path[i - 1][1], path[i][0], path[i][1]);
      line(ctx, 'chromaBlue', path[i - 1][0] + 1, path[i - 1][1], path[i][0] + 1, path[i][1]);
    }
    for (let j = 0; j < 3; j++) {
      const k = Math.floor((sec * 30 + j * 20) % path.length);
      if (k < n) rect(ctx, 'sky1', path[k][0], path[k][1] - 1, 2, 2);
    }
  }
};

/** Thermomètre : la colonne redescend et passe au bleu pendant `cool`. */
const thermometer = (ctx: Ctx, x: number, cool: number) => {
  rect(ctx, 'snow2', x, 92, 6, 50);
  ellipse(ctx, cool > 0.5 ? 'chromaBlue' : 'roofRed', x + 3, 144, 5, 5);
  const h = Math.round(44 - 30 * cool);
  rect(ctx, cool > 0.5 ? 'chromaBlue' : 'roofRed', x + 2, 140 - h, 2, h);
  for (let y = 98; y < 140; y += 6) rect(ctx, 'r1', x + 5, y, 1, 1);
};

/** Beat 06 : Uto dans l'atelier ; à `drop` le manteau géant tombe sur lui ; à `xray` on voit les tuyaux d'eau froide, le thermomètre baisse. */
export const fittingScene = (o: {drop: number; xray: number}): Scene => ({
  id: 'hg:fitting',
  draw: (ctx, e) => {
    drawWorkshop(ctx);
    uto(ctx, e, 80, FEET, 3);
    const pd = prog(e.sec, o.drop, 0.35);
    const xr = easeOut(prog(e.sec, o.xray, 0.4));
    if (pd > 0) bigCoat(ctx, 80, Math.round(FEET - 31 - (1 - easeOut(pd)) * 150), xr, e.sec);
    thermometer(ctx, 124, xr);
    vignette(ctx, 0.3);
  },
  spans: () => [
    {what: 'manteau', start: o.drop, end: o.drop + 0.35},
    {what: 'tuyaux', start: o.xray, end: o.xray + 0.4},
  ],
});

/* ---------------- S7 : la tête (beats 07 et 08) ---------------- */

const BENCH_Y = 176;

/** L'atelier sombre : établi, support, câbles derrière la tête. */
const drawHeadShop = (ctx: Ctx) => {
  rect(ctx, 'r3', 0, 0, W, H);
  stones(ctx, 0, 60, W, BENCH_Y, 13);
  aRect(ctx, 'nightA', 0.7, 0, 60, W, BENCH_Y - 60);
  rect(ctx, 'wood2', 10, BENCH_Y, W - 20, 5);
  rect(ctx, 'wood3', 10, BENCH_Y + 5, W - 20, 2);
  rect(ctx, 'wood3', 16, BENCH_Y + 7, 5, 198 - BENCH_Y - 7);
  rect(ctx, 'wood3', W - 21, BENCH_Y + 7, 5, 198 - BENCH_Y - 7);
  rect(ctx, 'r2', 0, 198, W, H - 198);
};

/** Câbles qui sortent de l'arrière de la tête et pendent jusqu'à l'établi ; une diode qui clignote. */
const cables = (ctx: Ctx, f: number) => {
  for (const [x0, x1, c] of [[110, 140, 'ink'], [112, 150, 'metal2'], [108, 130, 'stage1']] as const) {
    for (let t = 0; t <= 1; t += 0.02) px(ctx, c, Math.round(x0 + (x1 - x0) * t), Math.round(130 + (BENCH_Y - 130) * t * t));
  }
  if (Math.floor(f / 8) % 2) px(ctx, 'roofRed', 141, BENCH_Y - 1);
};

/**
 * Beats 07 et 08 : la fausse tête sur son support. Beat 07 : le projecteur s'allume dessus à `light`.
 * Beat 08 : les yeux clignent pendant `blink` (commandés), puis à `reveal` le géant entier apparaît
 * et son manteau devient transparent : dessous, c'est Uto.
 */
export const headScene = (o: {light: number; blink?: Span; reveal?: number}): Scene => ({
  id: 'hg:head',
  draw: (ctx, e) => {
    drawHeadShop(ctx);
    const revealed = o.reveal !== undefined && e.sec >= o.reveal;
    if (!revealed) {
      cables(ctx, e.f);
      rect(ctx, 'metal2', 89, 140, 3, BENCH_Y - 140); // support
      rect(ctx, 'metal2', 82, BENCH_Y - 2, 17, 2);
      const closed = o.blink ? e.sec >= o.blink.start && e.sec < o.blink.end && Math.floor((e.sec - o.blink.start) * 5) % 2 === 0 : false;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, 142);
      ctx.clip();
      giantHead(ctx, 90, 76, e.sec, o.blink ? closed : false);
      ctx.restore();
      const on = easeOut(prog(e.sec, o.light, 0.3));
      if (on < 1) aRect(ctx, 'nightA', 0.65 * (1 - on), 0, 0, W, 198);
      for (let y = 60; y < 150 && on > 0; y++) {
        const hw = Math.round(8 + (y - 60) * 0.45);
        aRect(ctx, 'spot1', 0.08 * on, 90 - hw, y, hw * 2, 1);
      }
    } else {
      // Uto dessous, puis le géant par-dessus qui devient translucide (rayons X)
      const p = easeOut(prog(e.sec, o.reveal!, 0.4));
      uto(ctx, e, 90, 198, 5);
      ctx.save();
      ctx.globalAlpha = 1 - 0.75 * p;
      giant(ctx, 90, 198, 84, e.sec);
      ctx.restore();
    }
    vignette(ctx, 0.3);
  },
  spans: (b) => [
    ...(o.light >= b.start ? [{what: 'projecteur', start: o.light, end: o.light + 0.3}] : []),
    ...(o.blink ? [{what: 'clignement', ...o.blink}] : []),
    ...(o.reveal !== undefined ? [{what: 'dessous', start: o.reveal, end: o.reveal + 0.4}] : []),
  ],
});

/* ---------------- S8 : la salle (beat 09) ---------------- */

/** Beat 09 : la salle de cinéma du kit ; sur l'écran, Uto en grand adolescent à visage découvert, devant la cabane de pierre. */
export const hallScene = (): Scene => ({
  id: 'hg:hall',
  draw: (ctx, e) => {
    drawCinemaHall(ctx, e, {
      screen: (c, ee, r) => {
        rect(c, 'nightB', r.x, r.y, r.w, r.h);
        stones(c, r.x + 84, r.y + 30, r.x + 128, r.y + r.h, 1);
        aRect(c, 'nightA', 0.4, r.x + 84, r.y + 30, 44, r.h - 30);
        rect(c, 'g4', r.x, r.y + r.h - 8, r.w, 8);
        uto(c, ee, r.x + 52, r.y + r.h - 4, 2, 'teen');
      },
    });
    void HALL_SCREEN;
  },
});
