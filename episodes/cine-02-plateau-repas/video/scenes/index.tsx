/** Scènes propres à cet épisode (le plateau-repas). Les temps sont en secondes absolues. */
import React from 'react';
import {aRect, clamp, Ctx, easeOut, ellipse, H, line, px, rect, SCALE, W} from '../../../../engine/core/pixel/draw';
import {vignette} from '../../../../engine/core/scenes/shapes';
import {outline, text} from '../../../../engine/core/typography';
import type {Env, Scene} from '../../../../engine/core/types';
import {drawBig, hallScene, ScreenRect} from '../../../../engine/themes/cinema';
import {drawCafeteria} from './cafeteria';
import {apple, jello, milk, sandwich, tray} from './food';
import './palette';
import './skin';

type Span = {start: number; end: number};
type Draw = (c: Ctx) => void;

/** Flottement au ralenti (± 1 px), décalé par objet. */
const bob = (f: number, k: number) => Math.round(Math.sin(f / 18 + k * 1.7));

/** Dessine `draw` au zoom `s` autour de (x, y) (coordonnées de grille entières). */
const big = (ctx: Ctx, x: number, y: number, draw: Draw, s = 2) => {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  draw(ctx);
  ctx.restore();
};

/** La cantine en plein cadre (décor du « film dans le film »), sans animation. */
const FULL: ScreenRect = {x: 0, y: 0, w: W, h: H};
const cafeteriaFull = (ctx: Ctx) => drawCafeteria(ctx, FULL);

/* ---------------- les personnages ---------------- */

/** Uto « Lanceur de pommes » au zoom `s` : talkie à la ceinture, gants clairs. (x, feet) = pieds. */
const uto = (ctx: Ctx, e: Env, x: number, feet: number, s = 2, flip = false) => {
  drawBig(ctx, x, feet, {outfit: 'grip', skin: 1, age: 'adult', t: e.f, glow: e.glow, flip}, s);
  big(ctx, x, feet, (c) => {
    rect(c, 'ink', flip ? 3 : -5, -8, 2, 3); // talkie
    px(c, 'roofRed', flip ? 3 : -5, -9); // antenne
  }, s);
};

/** L'acteur (t-shirt bleu nuit à col clair, cheveux châtains), au zoom 2. */
const student = (ctx: Ctx, e: Env, x: number, feet: number, flip = true) => {
  drawBig(ctx, x, feet, {outfit: 'student', skin: 1, age: 'adult', t: e.f + 9, flip});
  big(ctx, x, feet, (c) => {
    for (let gx = 8; gx <= 11; gx++) px(c, 'sky3', flip ? 9 - gx : gx - 10, -9); // col bleu clair
  });
};

/** L'actrice (longs cheveux roux, t-shirt rose à fleurs bleues), au zoom 2. */
const redhead = (ctx: Ctx, e: Env, x: number, feet: number, flip = false) => {
  drawBig(ctx, x, feet, {outfit: 'redhead', skin: 1, age: 'adult', t: e.f + 3, flip, longHair: true});
  big(ctx, x, feet, (c) => {
    const flowers: [number, number][] = [[6, -9], [12, -8], [8, -7], [14, -6], [5, -6], [10, -5]];
    flowers.forEach(([gx, y]) => px(c, (gx + y) % 2 ? 'chromaBlue' : 'snow', flip ? 9 - gx : gx - 10, y));
  });
};

/**
 * L'acteur, bras droit tendu vers (tx, ty) (coordonnées de grille), pieds en (x, feet), au zoom 2.
 * Le bras pendant du rig est découpé (clip), puis un bras neuf est dessiné dans les pixels du rig (1 px = 2 px de grille) :
 * 2 px d'épaisseur, contour r3, manche courte du t-shirt puis avant-bras nu, main de 2 × 2.
 */
const studentReach = (ctx: Ctx, e: Env, x: number, feet: number, tx: number, ty: number) => {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, H);
  ctx.rect(x + 12, feet - 18, 6, 12); // colonne du bras droit (col. 16) sur le buste
  ctx.clip('evenodd');
  student(ctx, e, x, feet, false);
  ctx.restore();
  big(ctx, x, feet, (c) => {
    const sx = 6; // colonne 16 du rig
    const sy = -8; // 2e ligne du buste : l'épaule
    const ex = Math.round((tx - x) / 2);
    const ey = Math.round((ty - feet) / 2);
    const n = Math.max(1, ex - sx);
    const at = (i: number) => Math.round(sy + ((ey - sy) * i) / n);
    for (let i = 0; i <= n; i++) rect(c, 'r3', sx + i, at(i) - 1, 1, 4); // contour
    rect(c, 'r3', ex + 1, at(n) - 1, 2, 4);
    for (let i = 0; i <= n; i++) rect(c, i < 2 ? 'nightB' : 'skin1', sx + i, at(i), 1, 2); // manche courte puis bras
    rect(c, 'skin1', ex + 1, at(n), 1, 2); // main
    px(c, 'skin2', ex + 1, at(n) + 1);
  });
};

/* ---------------- S1 : l'accroche ---------------- */

/** L'écran de l'accroche : la cantine, le plateau tenu à bout de bras et les quatre aliments en l'air. */
const hookScreen = (ctx: Ctx, e: Env, r: ScreenRect) => {
  drawCafeteria(ctx, r);
  const cx = r.x + r.w / 2;
  const ty = r.y + 54;
  big(ctx, cx, ty + bob(e.f, 0), (c) => tray(c, 0, 0, 48, -0.1));
  hand(ctx, cx + 16, ty + 6 + bob(e.f, 0));
  const items: [number, number, Draw][] = [
    [cx - 46, ty - 26, (c) => apple(c, 0, 0)],
    [cx - 16, ty - 40, (c) => sandwich(c, 0, 0)],
    [cx + 16, ty - 38, (c) => milk(c, 0, 0)],
    [cx + 46, ty - 26, (c) => jello(c, 0, 0, bob(e.f, 5))],
  ];
  items.forEach(([x, y, draw], k) => big(ctx, x, y + bob(e.f, k + 1), draw));
};

/** La main (avant-bras nu) qui tient le plateau par en dessous, au zoom 2 ; (x, y) = paume. */
const hand = (ctx: Ctx, x: number, y: number) =>
  big(ctx, x, y, (c) => {
    for (let d = 0; d < 5; d++) line(c, d < 1 || d > 3 ? 'skin2' : 'skin1', 6 + d, 22, 0 + d, 3); // avant-bras
    rect(c, 'skin2', -2, 0, 9, 3);
    rect(c, 'skin1', -1, 0, 7, 1);
    for (const fx of [0, 2, 4]) px(c, 'skin2', fx, -1); // doigts qui agrippent le bord
  });

/** Beat 01 (accroche, image 0) : la salle de cinéma ; sur l'écran, le plateau et la nourriture en l'air dans la cantine. */
export const hookScene = (): Scene => hallScene({id: 'tray:hall', screen: hookScreen});

/* ---------------- S2 : les coulisses ---------------- */

/** Passerelle technique (treillis) à la hauteur `y` (le plancher). */
const catwalk = (ctx: Ctx, y: number) => {
  rect(ctx, 'metal2', 0, y, W, 3);
  rect(ctx, 'metal1', 0, y, W, 1);
  rect(ctx, 'metal2', 0, y - 16, W, 1); // garde-corps
  for (let x = 0; x < W; x += 12) {
    line(ctx, 'metal2', x, y + 3, x + 6, y + 9);
    line(ctx, 'metal2', x + 12, y + 3, x + 6, y + 9);
    rect(ctx, 'metal2', x, y - 16, 1, 16);
  }
  rect(ctx, 'metal2', 0, y + 9, W, 1);
};

/** Panier de nourriture posé sur la passerelle (zoom 1), (x, y) = fond du panier. */
const basket = (ctx: Ctx, x: number, y: number) => {
  apple(ctx, x - 5, y - 9);
  milk(ctx, x + 5, y - 10);
  rect(ctx, 'wood2', x - 10, y - 7, 20, 7);
  for (let i = 0; i < 20; i += 3) rect(ctx, 'wood1', x - 10 + i, y - 7, 1, 7);
  rect(ctx, 'wood3', x - 10, y - 1, 20, 1);
};

/** Le studio sombre au-dessus du décor : cintres, câbles, un projecteur suspendu qui éclaire Uto. */
const flies = (ctx: Ctx, h: number, spotX: number) => {
  rect(ctx, 'stage1', 0, 0, W, h);
  for (let x = 10; x < W; x += 34) rect(ctx, 'stage2', x, 0, 1, h - 10); // câbles
  rect(ctx, 'stage2', 0, 40, W, 2);
  // projecteur suspendu et son cône
  rect(ctx, 'metal2', spotX - 5, 42, 10, 7);
  rect(ctx, 'spot1', spotX - 3, 48, 6, 1);
  for (let i = 0; i < h - 50; i++) {
    const hw = Math.round(4 + i * 0.35);
    aRect(ctx, 'spot2', 0.07, spotX - hw, 49 + i, hw * 2, 1);
  }
};

const CW2 = 150; // passerelle du beat 02

/** Beat 02 : Uto sur la passerelle au-dessus du décor, son panier à côté ; en bas, la cantine éclairée. */
export const crewScene = (): Scene => ({
  id: 'tray:crew',
  draw: (ctx, e) => {
    drawCafeteria(ctx, {x: 0, y: CW2 - 6, w: W, h: H - CW2 + 6});
    flies(ctx, CW2 - 6, 80);
    catwalk(ctx, CW2);
    basket(ctx, 118, CW2);
    uto(ctx, e, 80, CW2);
    vignette(ctx, 0.2);
  },
});

const CW3 = 100; // passerelle du beat 03 (Uto au zoom 1)
const FEET3 = 196;
const TRAY3 = {x: 134, y: 176};

/** Où chaque aliment se pose sur le petit plateau du beat 03 (zoom 1) ; la gelée finit sur la brique, comme dans le film. */
const SPOTS3: {dx: number; y: number; draw: Draw}[] = [
  {dx: -12, y: TRAY3.y - 6, draw: (c) => apple(c, 0, 0)},
  {dx: -2, y: TRAY3.y - 6, draw: (c) => sandwich(c, 0, 0)},
  {dx: 10, y: TRAY3.y - 8, draw: (c) => milk(c, 0, 0)},
  {dx: 10, y: TRAY3.y - 19, draw: (c) => jello(c, 0, 0)},
];

/** Beat 03 : coupe verticale ; Uto en haut lâche les aliments un par un, ils tombent sur le plateau tendu par l'acteur. */
export const aimScene = (o: {drop: Span}): Scene => ({
  id: 'tray:aim',
  draw: (ctx, e) => {
    drawCafeteria(ctx, {x: 0, y: CW3 - 6, w: W, h: H - CW3 + 6});
    flies(ctx, CW3 - 6, 60);
    catwalk(ctx, CW3);
    basket(ctx, 90, CW3);
    uto(ctx, e, 60, CW3, 1);
    studentReach(ctx, e, 110, FEET3, TRAY3.x - 6, TRAY3.y + 6); // la main sous le plateau, bras tendu sur le côté
    big(ctx, TRAY3.x, TRAY3.y, (c) => tray(c, 0, 0, 18, 0));
    const total = o.drop.end - o.drop.start;
    const from = {x: 70, y: CW3 - 10}; // la main d'Uto
    SPOTS3.forEach((sp, k) => {
      const p = clamp((e.sec - o.drop.start - k * total * 0.2) / (total * 0.4));
      if (p <= 0) return;
      const q = p * p; // accélère en tombant
      const x = Math.round(from.x + (TRAY3.x + sp.dx - from.x) * easeOut(p));
      const y = Math.round(from.y + (sp.y - from.y) * q);
      big(ctx, x, y, sp.draw, 1);
      if (p < 1 && p > 0.15) for (let i = 1; i <= 2; i++) rect(ctx, 'snow', x - 3 + i * 2, y - 8 - i * 3, 1, 2); // traits de vitesse
    });
    vignette(ctx, 0.2);
  },
  spans: () => [{what: 'drops', ...o.drop}],
});

/* ---------------- S3 : l'actrice ---------------- */

/** Tête de l'actrice (point d'ancrage de la bulle). */
export const REDHEAD_HEAD = {x: 90, y: 144};

/** Beat 04 : l'actrice dans la cantine (la bulle est une UI du core). */
export const actressScene = (): Scene => ({
  id: 'tray:actress',
  draw: (ctx, e) => {
    cafeteriaFull(ctx);
    redhead(ctx, e, 90, 196);
    vignette(ctx, 0.2);
  },
});

/* ---------------- S4 : les ratés ---------------- */

/** Clap de cinéma (zoom 1), bras ouvert de `open` (0 = fermé, 1 = ouvert). (x, y) = coin haut gauche de l'ardoise. */
const clap = (ctx: Ctx, x: number, y: number, open: number) => {
  rect(ctx, 'ink', x, y, 44, 26);
  rect(ctx, 'stage2', x + 1, y + 1, 42, 24);
  rect(ctx, 'bw2', x + 3, y + 12, 38, 1);
  // bras : bandes noires et blanches, pivot à gauche
  const a = -open * 0.45;
  ctx.save();
  ctx.translate(x, y - 1);
  ctx.rotate(a);
  for (let i = 0; i < 44; i += 4) rect(ctx, i % 8 ? 'ink' : 'bw1', i, -5, 4, 5);
  ctx.restore();
};

const CLAP = {x: 68, y: 84};
/** Numéro de prise écrit sur le clap (DOM, police du jeu). */
const ClapNumber: React.FC<{sec: number; takes: {at: number; n: number}[]}> = ({sec, takes}) => {
  const cur = [...takes].reverse().find((k) => sec >= k.at);
  if (!cur) return null;
  return (
    <div style={{...text(48, 'cream'), position: 'absolute', left: CLAP.x * SCALE, width: 44 * SCALE, top: (CLAP.y + 13) * SCALE, textAlign: 'center', textShadow: outline('ink', 4)}}>
      PRISE {cur.n}
    </div>
  );
};

const ACTOR5 = {x: 44, feet: 198};
const FLOOR5 = 198;
const GRAV = 1100; // px de grille / s²

/** La main (et donc le plateau collé dessus) à l'instant t : il se démène pour tout rattraper. */
const handAt = (t: number, seed: number) => {
  const w = 7 + seed * 1.5;
  const amp = 9 * clamp(t / 0.12) * (1 - clamp((t - 0.7) / 0.25));
  return {
    x: Math.round(ACTOR5.x + 30 + Math.sin(t * w + seed) * amp),
    y: Math.round(ACTOR5.feet - 18 - Math.abs(Math.sin(t * w * 0.5)) * 3),
    slope: Math.cos(t * w + seed) * 0.22 * (amp / 9),
  };
};
/** Centre du plateau (zoom 2, 22 px de large = 44 px de grille), posé sur la main. */
const trayAt = (t: number, seed: number) => {
  const h = handAt(t, seed);
  return {x: h.x + 4, y: h.y - 5, slope: h.slope}; // posé à plat sur la paume
};
const TRAY_HW = 22;
/** Haut du plateau à l'abscisse x. */
const trayTop = (tr: {x: number; y: number; slope: number}, x: number) => tr.y - 2 + (x - tr.x) * tr.slope;

type Fate = 'miss' | 'bounce' | 'catch' | 'head';
/** Aliments : dessin, demi-largeur et hauteur sous le centre (px de grille, zoom 2). */
const FOODS: {draw: Draw; hw: number; bot: number; color: 'snow' | 'jello' | 'sep3' | 'roofRed'}[] = [
  {draw: (c) => apple(c, 0, 0), hw: 10, bot: 12, color: 'roofRed'},
  {draw: (c) => sandwich(c, 0, 0), hw: 16, bot: 10, color: 'sep3'},
  {draw: (c) => milk(c, 0, 0), hw: 8, bot: 14, color: 'snow'},
  {draw: (c) => jello(c, 0, 0), hw: 14, bot: 8, color: 'jello'},
];
/** Ce qui arrive à chaque aliment selon la prise (1, 50, 100) : de mieux en mieux, toujours raté. */
const FATES: Fate[][] = [
  ['bounce', 'miss', 'bounce', 'miss'],
  ['catch', 'bounce', 'miss', 'bounce'],
  ['catch', 'catch', 'catch', 'head'],
];
const SPAWN = {dx: [-8, 20, 4, 12], dt: [0, 0.07, 0.14, 0.21]};

type ItemState = {x: number; y: number; vis: boolean; stuck: 'tray' | 'head' | null; floorAt: number | null; floorX: number; squash: number};

/** Simulation déterministe (pas de 1/60 s depuis le clap) d'un aliment jusqu'à l'instant t. */
const simulate = (k: number, t: number, seed: number): ItemState => {
  const fate = FATES[seed][k];
  const f = FOODS[k];
  const t0 = SPAWN.dt[k];
  if (t < t0) return {x: 0, y: 0, vis: false, stuck: null, floorAt: null, floorX: 0, squash: 1};
  const head = {x: ACTOR5.x, y: ACTOR5.feet - 43};
  const tr0 = trayAt(t0 + 0.3, seed);
  let x = fate === 'head' ? head.x : fate === 'miss' ? tr0.x + TRAY_HW + f.hw + 2 + (k === 3 ? 34 : 0) : tr0.x + SPAWN.dx[k] * 0.6;
  let y = 72;
  let vx = fate === 'miss' ? 14 : 0;
  let vy = 150;
  let stuck: ItemState['stuck'] = null;
  let rel = {x: 0, y: 0};
  let floorAt: number | null = null;
  let floorX = 0;
  let lastHit = -1;
  let bounced = false;
  const dt = 1 / 60;
  for (let s = t0; s < t; s += dt) {
    if (stuck === 'tray') {
      const tr = trayAt(s, seed);
      x = tr.x + rel.x;
      y = trayTop(tr, x) - f.bot;
      continue;
    }
    if (stuck === 'head') break;
    vy += GRAV * dt;
    x += vx * dt;
    y += vy * dt;
    const tr = trayAt(s, seed);
    const top = trayTop(tr, x);
    const over = Math.abs(x - tr.x) < TRAY_HW + f.hw * 0.5;
    if (fate === 'head' && y + f.bot >= head.y) {
      y = head.y - f.bot;
      stuck = 'head';
      lastHit = s;
    } else if (over && vy > 0 && y + f.bot >= top && y + f.bot - vy * dt <= top + 2) {
      if (fate === 'catch') {
        stuck = 'tray';
        rel = {x: x - tr.x, y: 0};
        lastHit = s;
      } else if (fate === 'bounce' && !bounced) {
        bounced = true;
        y = top - f.bot;
        vy = -Math.min(vy * 0.4, 130);
        vx = [-25, 40, 40, 110][k]; // la pomme retombe à ses pieds, le reste part vers l'avant
        lastHit = s;
      }
    }
    if (y + f.bot >= FLOOR5) {
      y = FLOOR5 - f.bot;
      if (floorAt === null) {
        floorAt = s;
        floorX = x;
      }
      lastHit = s;
      if (vy > 90) {
        vy = -Math.min(vy * (k === 0 ? 0.4 : 0.22), 110);
        vx *= 0.6;
      } else {
        vy = 0;
        vx = k === 0 ? vx * 0.96 : 0; // la pomme roule
      }
    }
  }
  const sinceHit = t - lastHit;
  const squash = lastHit >= 0 && sinceHit < 0.08 ? 0.7 : 1;
  return {x, y, vis: true, stuck, floorAt, floorX, squash};
};

/** Éclaboussure au sol : gouttes balistiques puis flaque, `a` = âge en secondes. */
const splash = (ctx: Ctx, k: number, x: number, a: number) => {
  const col = FOODS[k].color;
  if (k === 2) ellipse(ctx, 'snow', Math.round(x + 6), FLOOR5 - 1, Math.round(4 + 10 * clamp(a / 0.4)), 1); // flaque de lait
  if (k === 3) {
    ellipse(ctx, 'jelloShade', Math.round(x), FLOOR5 - 1, 12, 2);
    ellipse(ctx, 'jello', Math.round(x - 1), FLOOR5 - 2, 9, 1);
  }
  if (a > 0.45) return;
  const n = k === 0 ? 3 : 7;
  for (let i = 0; i < n; i++) {
    const vx = ((i * 37) % 13 - 6) * 12;
    const vy = -(70 + ((i * 53) % 7) * 14) * (k === 0 ? 0.5 : 1);
    const px0 = Math.round(x + vx * a);
    const py0 = Math.round(FLOOR5 - 3 + vy * a + 0.5 * GRAV * a * a);
    if (py0 < FLOOR5) rect(ctx, k === 0 ? 'bw3' : col, px0, py0, 2, 2);
  }
};

/** Bol de gelée retourné par terre. */
const bowlDown = (ctx: Ctx, x: number) =>
  big(ctx, x, FLOOR5 - 4, (c) => {
    rect(c, 'snow2', -4, -2, 8, 1);
    rect(c, 'snow', -6, -1, 12, 2);
    rect(c, 'snow2', -7, 1, 14, 1);
  });

/** Une prise ratée, `t` = secondes depuis le clap : le plateau (collé) reste dans sa main, la nourriture lui échappe. */
const crash = (ctx: Ctx, e: Env, t: number, seed: number) => {
  const states = FOODS.map((_, k) => simulate(k, t, seed));
  // tremblement de l'image au premier contact de chaque aliment avec le sol
  const shake = states.some((st) => st.floorAt !== null && t - st.floorAt < 0.1) ? (e.f % 2 ? 1 : -1) : 0;
  ctx.save();
  ctx.translate(0, shake);
  // traces au sol (sous le reste)
  states.forEach((st, k) => {
    if (st.floorAt !== null) splash(ctx, k, st.floorX, t - st.floorAt);
  });
  const h = handAt(t, seed);
  studentReach(ctx, e, ACTOR5.x, ACTOR5.feet, h.x, h.y);
  const tr = trayAt(t, seed);
  big(ctx, tr.x, tr.y, (c) => tray(c, 0, 0, 22, tr.slope));
  states.forEach((st, k) => {
    if (!st.vis) return;
    if (k === 3 && st.floorAt !== null) return bowlDown(ctx, Math.round(st.x));
    big(ctx, st.x, st.y, FOODS[k].draw);
    if (st.squash < 1) for (const d of [-1, 1]) rect(ctx, 'snow', Math.round(st.x + d * (FOODS[k].hw + 3)), Math.round(st.y + FOODS[k].bot - 3), 2, 1); // choc
  });
  // goutte de sueur dès le premier raté
  if (states.some((st) => st.floorAt !== null || st.stuck === 'head')) {
    const sy = ACTOR5.feet - 44 + Math.round(clamp((e.f % 20) / 20) * 3);
    rect(ctx, 'sky1', ACTOR5.x + 14, sy, 2, 3);
    px(ctx, 'snow', ACTOR5.x + 14, sy);
  }
  ctx.restore();
};

/** Beat 05 : trois prises ratées enchaînées ; le clap claque, la nourriture s'écrase autour du plateau collé. */
export const failsScene = (o: {takes: {at: number; n: number}[]; dur: number}): Scene => ({
  id: 'tray:fails',
  draw: (ctx, e) => {
    cafeteriaFull(ctx);
    const cur = [...o.takes].reverse().find((k) => e.sec >= k.at) ?? o.takes[0];
    const lt = Math.max(0, e.sec - cur.at);
    clap(ctx, CLAP.x, CLAP.y, lt < 0.25 ? 1 - lt / 0.25 : 0);
    crash(ctx, e, Math.min(Math.max(0, lt - 0.25), o.dur), o.takes.indexOf(cur));
    vignette(ctx, 0.2);
  },
  overlay: ({sec}) => <ClapNumber sec={sec} takes={o.takes} />,
  cuts: () => o.takes.slice(1).map((k) => k.at),
  spans: () => o.takes.map((k) => ({what: `take-${k.n}`, start: k.at, end: k.at + 0.25 + o.dur})),
  sfx: () =>
    o.takes.flatMap((k, i) => [
      {at: k.at + 0.25, name: 'select' as const},
      ...FOODS.flatMap((_, f) => {
        const st = simulate(f, o.dur, i);
        return st.floorAt !== null ? [{at: k.at + 0.25 + st.floorAt, name: 'pop' as const}] : [];
      }),
    ]),
});

/* ---------------- S5 : la prise 156 ---------------- */

const TRAY5 = {x: 90, y: 168};
/** Où chaque aliment se pose sur le plateau (le bol de gelée finit sur la brique de lait, comme dans le film). */
const SPOTS: {dx: number; dy: number; draw: Draw}[] = [
  {dx: -32, dy: -12, draw: (c) => apple(c, 0, 0)},
  {dx: -6, dy: -10, draw: (c) => sandwich(c, 0, 0)},
  {dx: 24, dy: -16, draw: (c) => milk(c, 0, 0)},
  {dx: 24, dy: -37, draw: (c) => jello(c, 0, 0)},
];

/** Beats 06 et 08 : gros plan sur le plateau tenu ; chaque aliment retombe dessus à son heure (`lands`, null = déjà posé). */
export const catchScene = (o: {id: string; lands: (number | null)[]; fall: number}): Scene => ({
  id: o.id,
  draw: (ctx, e) => {
    cafeteriaFull(ctx);
    big(ctx, TRAY5.x, TRAY5.y, (c) => tray(c, 0, 0, 56, -0.04));
    hand(ctx, TRAY5.x + 20, TRAY5.y + 8);
    SPOTS.forEach((s, k) => {
      const land = o.lands[k];
      const p = land === null ? 1 : clamp((e.sec - (land - o.fall)) / o.fall);
      if (p <= 0) return;
      const y = TRAY5.y + s.dy - Math.round((1 - p * p) * 110);
      big(ctx, TRAY5.x + s.dx, y, s.draw);
      if (land !== null && e.sec >= land && e.sec < land + 0.2) {
        // petit éclat au contact
        for (const d of [-1, 1]) rect(ctx, 'spot1', TRAY5.x + s.dx + d * 14, TRAY5.y + s.dy + 4, 2, 1);
      }
    });
    vignette(ctx, 0.2);
  },
  spans: () => o.lands.flatMap((l, k) => (l === null ? [] : [{what: `land-${k}`, start: l - o.fall, end: l + 0.2}])),
  sfx: () => o.lands.flatMap((l) => (l === null ? [] : [{at: l, name: 'pop' as const}])),
});

/* ---------------- S6 : la main collée ---------------- */

/** Tube de colle « légendaire » (cadre doré, scintillement), (x, y) = centre, `p` = apparition 0..1. */
const TUBE = {x: 132, y: 162};
const glueTube = (ctx: Ctx, e: Env, x: number, y: number, p: number) => {
  if (p <= 0) return;
  const k = easeOut(p);
  const hw = Math.round(22 * k);
  const hh = Math.round(14 * k);
  rect(ctx, 'spot2', x - hw - 2, y - hh - 2, hw * 2 + 4, hh * 2 + 4); // cadre doré
  rect(ctx, 'stage1', x - hw, y - hh, hw * 2, hh * 2);
  if (p < 1) return;
  big(ctx, x, y, (c) => {
    rect(c, 'snow2', -9, -3, 1, 6); // bout serti
    rect(c, 'snow', -8, -4, 12, 8); // corps du tube
    rect(c, 'snow2', -8, 3, 12, 1);
    rect(c, 'roofRed', -6, -2, 8, 4); // étiquette
    rect(c, 'cream', -5, -1, 3, 1);
    rect(c, 'metal1', 4, -2, 2, 4); // épaule
    rect(c, 'metal2', 6, -1, 3, 2); // embout
    rect(c, 'snow', 9, 0, 2, 1); // goutte
  });
  for (let i = 0; i < 4; i++) {
    if ((e.f + i * 5) % 20 < 10) px(ctx, 'spot1', x + [-26, 26, -20, 22][i], y + [-16, -10, 16, 14][i]);
  }
};

/** Étiquette « COLLE FORTE » sous le tube (DOM). */
const TubeLabel: React.FC<{sec: number; at: number}> = ({sec, at}) =>
  sec < at ? null : (
    <div style={{...text(40, 'spot2'), position: 'absolute', left: (TUBE.x - 40) * SCALE, width: 80 * SCALE, top: (TUBE.y + 18) * SCALE, textAlign: 'center', textShadow: outline('ink', 4)}}>
      COLLE FORTE
    </div>
  );

/** Beat 07 : sous le plateau, la paume collée ; les fils de colle s'étirent quand le plateau bouge ; le tube légendaire apparaît. */
export const glueScene = (o: {stretch: Span; tubeAt: number}): Scene => ({
  id: 'tray:glue',
  draw: (ctx, e) => {
    rect(ctx, 'stage1', 0, 0, W, H);
    cafeteriaFull(ctx);
    aRect(ctx, 'stage1', 0.45, 0, 0, W, H);
    // l'écart main/plateau : 0 au repos, jusqu'à 8 px pendant l'étirement (aller-retour)
    const q = clamp((e.sec - o.stretch.start) / (o.stretch.end - o.stretch.start));
    const gap = Math.round(Math.sin(q * Math.PI) * 8);
    // dessous du plateau, vu de près (zoom 3)
    const ty = 96;
    rect(ctx, 'ink', 0, ty, W, 14);
    rect(ctx, 'stage2', 0, ty + 10, W, 4);
    rect(ctx, 'metal1', 0, ty, W, 1);
    // la paume (zoom 3) collée dessous
    const py = ty + 14 + gap;
    big(ctx, 46, py, (c) => {
      rect(c, 'skin2', 0, 0, 14, 6);
      rect(c, 'skin1', 1, 0, 12, 4);
      for (const fx of [1, 4, 7, 10]) rect(c, 'skin2', fx, 0, 1, 3); // plis des doigts
      for (let d = 0; d < 6; d++) line(c, d < 1 || d > 4 ? 'skin2' : 'skin1', 4 + d, 6, 8 + d, 40); // avant-bras
    }, 3);
    // fils de colle entre la paume et le plateau
    for (let i = 0; i < 9; i++) {
      const x = 50 + i * 4 + (i % 2);
      rect(ctx, i % 3 ? 'snow' : 'snow2', x, ty + 14, 1, Math.max(1, gap + 1));
      px(ctx, 'snow', x - 1, ty + 14);
    }
    aRect(ctx, 'snow', 0.6, 48, py - 1, 40, 1);
    glueTube(ctx, e, TUBE.x, TUBE.y, clamp((e.sec - o.tubeAt) / 0.3));
    vignette(ctx, 0.25);
  },
  overlay: ({sec}) => <TubeLabel sec={sec} at={o.tubeAt + 0.3} />,
  spans: () => [
    {what: 'glue-stretch', ...o.stretch},
    {what: 'glue-tube', start: o.tubeAt, end: o.tubeAt + 0.3},
  ],
  sfx: () => [{at: o.tubeAt, name: 'select'}],
});


