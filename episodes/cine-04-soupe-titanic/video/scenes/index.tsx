/** Scènes propres à cet épisode (la soupe droguée de Titanic). Les temps sont en secondes absolues. */
import React from 'react';
import {col} from '../../../../engine/core/palette';
import {aRect, clamp, Ctx, easeOut, ellipse, line, px, rect, SCALE, W} from '../../../../engine/core/pixel/draw';
import {vignette} from '../../../../engine/core/scenes/shapes';
import {outline, text} from '../../../../engine/core/typography';
import type {Env, Scene} from '../../../../engine/core/types';
import {CHAIR_SEAT, chairBack, chairFront, drawBig, drawSeated, handOf} from '../../../../engine/themes/cinema';
import {bowl, crewSilhouette, dizzy, ladle, pot, POT_RIM, spiralSteam} from './props';
import {drawNightSet, drawQuayFront, drawTable, QUAY_Y, TABLE_Y, tripodCamera} from './set';
import './palette';
import './skin';

type Span = {start: number; end: number};
type Draw = (c: Ctx) => void;

/** Dessine `draw` au zoom `s` autour de (x, y) (coordonnées de grille entières). */
const big = (ctx: Ctx, x: number, y: number, draw: Draw, s = 2) => {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  draw(ctx);
  ctx.restore();
};

/** Avancement 0..1 de `sec` dans [a, a + d]. */
const prog = (sec: number, a: number, d: number) => clamp((sec - a) / d);

/** Pieds des personnages au zoom 2 (au ras du quai ou du sol). */
const FEET = 196;

/** Les silhouettes d'équipe qui titubent sur le quai, en arrière-plan. */
const swayingCrew = (ctx: Ctx, sec: number) => {
  const sway = (k: number) => Math.round(Math.sin(sec * 2.4 + k) * 2);
  crewSilhouette(ctx, 40, QUAY_Y, -6 + sway(4), 'down');
  crewSilhouette(ctx, 140, QUAY_Y, 7 + sway(0), 'up');
  crewSilhouette(ctx, 164, QUAY_Y + 1, -8 + sway(2), 'out', true);
};

/* ---------------- Uto, « Rescapé de la soupe » ---------------- */

/**
 * Uto au zoom 2, pieds en (x, feet) : lampe frontale, talkie à la ceinture ; `hold` = bol de soupe (ou rouleau de câble) à la main.
 * L'écharpe brille quand un fait se débloque.
 */
const uto = (ctx: Ctx, e: Env, x: number, feet: number, hold?: 'bowl' | 'cable', flip = false) => {
  drawBig(ctx, x, feet, {outfit: 'nightCrew', skin: 1, age: 'adult', t: e.f, glow: e.glow, flip});
  big(ctx, x, feet, (c) => {
    rect(c, 'ink', -5, -20, 10, 1); // bandeau de la lampe frontale
    rect(c, 'spot1', -1, -21, 2, 2);
    rect(c, 'ink', flip ? 3 : -5, -8, 2, 3); // talkie
    px(c, 'roofRed', flip ? 3 : -5, -9);
  });
  aRect(ctx, 'spot1', 0.12, x - 6, feet - 44, 12, 2); // halo de la lampe
  const h = handOf(x, feet);
  if (hold === 'bowl') bowl(ctx, h.x, h.y - 3, e.f);
  if (hold === 'cable') {
    ellipse(ctx, 'stage1', x - 9, feet - 34, 7, 7); // rouleau de câble sur l'épaule
    ellipse(ctx, 'stage3', x - 9, feet - 34, 5, 5);
    ellipse(ctx, 'stage1', x - 9, feet - 34, 3, 3);
  }
};

/* ---------------- S1 : la marmite (beats 01 et 05) ---------------- */

/**
 * Beat 01 (accroche, image 0) : la marmite de soupe au premier plan, sa vapeur violette qui monte en spirale ;
 * derrière, le paquebot et, sur le quai, trois membres de l'équipe qui vacillent dans le cône du projecteur.
 * Avec `boost` (beat 05) : la spirale grossit et accélère à partir de `boost.start`.
 */
export const hookScene = (o: {boost?: Span} = {}): Scene => ({
  id: 'ti:hook',
  draw: (ctx, e) => {
    drawNightSet(ctx);
    swayingCrew(ctx, e.sec);
    drawTable(ctx);
    const g = o.boost ? 1 + 0.45 * easeOut(prog(e.sec, o.boost.start, o.boost.end - o.boost.start)) : 1;
    spiralSteam(ctx, 84, POT_RIM - 2, 78, e.sec, g);
    if (o.boost && e.sec >= o.boost.start) {
      // de petites spirales qui se détachent et flottent
      for (let i = 0; i < 6; i++) {
        const u = (e.sec * 0.5 + i / 6) % 1;
        const cx = Math.round(84 + Math.sin(i * 2.3) * (34 + u * 24));
        const cy = Math.round(132 - u * 54);
        for (let k = 0; k < 10; k++) {
          const a = k * 0.9 + e.sec * 4;
          px(ctx, i % 2 ? 'haze1' : 'haze2', Math.round(cx + Math.cos(a) * k * 0.4), Math.round(cy + Math.sin(a) * k * 0.4));
        }
      }
    }
    pot(ctx, 84, TABLE_Y, e.f);
    ladle(ctx, 84, 128, 112);
    vignette(ctx, 0.25);
  },
  spans: () => (o.boost ? [{what: 'spirale', ...o.boost}] : []),
});

/* ---------------- S2 : le plateau de nuit sur le quai (beats 02 et 04) ---------------- */

/**
 * Le plateau sur le quai : paquebot en fond, projecteur, caméra sur trépied.
 * Beat 02 (`walk`) : Uto traverse avec un rouleau de câble. Beat 04 (`reel`) : tout le plateau tangue à partir de `reel`,
 * des étoiles tournent au-dessus des têtes, Uto se tient au pied du projecteur.
 */
export const setScene = (o: {walk?: Span; reel?: number}): Scene => ({
  id: 'ti:set',
  draw: (ctx, e) => {
    const rolling = o.reel !== undefined && e.sec >= o.reel;
    const amp = rolling ? easeOut(prog(e.sec, o.reel!, 0.6)) : 0;
    const dx = Math.round(Math.sin(e.sec * 3) * 2 * amp);
    const dy = Math.round(Math.sin(e.sec * 3 + 1.2) * 1 * amp);
    ctx.save();
    ctx.translate(dx, dy);
    drawNightSet(ctx);
    if (rolling) swayingCrew(ctx, e.sec);
    ctx.restore();
    drawQuayFront(ctx);
    tripodCamera(ctx, 150, FEET);
    if (o.walk) {
      const x = Math.round(30 + 60 * easeOut(prog(e.sec, o.walk.start, o.walk.end - o.walk.start)));
      uto(ctx, e, x, FEET, 'cable');
    } else {
      const ux = 40 + dx;
      line(ctx, 'metal2', ux - 14, FEET, ux - 14, 140); // pied du projecteur auquel il se tient
      line(ctx, 'metal1', ux - 13, FEET, ux - 13, 140);
      uto(ctx, e, ux, FEET, undefined, true);
      if (rolling) {
        dizzy(ctx, ux, FEET - 46, e.sec);
        dizzy(ctx, 140 + dx, QUAY_Y - 44, e.sec + 1, 2);
      }
    }
    vignette(ctx, 0.25);
  },
  spans: () => [...(o.walk ? [{what: 'marche', ...o.walk}] : []), ...(o.reel !== undefined ? [{what: 'roulis', start: o.reel, end: o.reel + 0.6}] : [])],
});

/* ---------------- S3 : la tente-cantine (beat 03) ---------------- */

const COUNTER_Y = 170;

/** La tente-cantine : toile claire de nuit, intérieur chaud, comptoir, petite marmite. */
const drawCanteen = (ctx: Ctx, f: number) => {
  rect(ctx, 'nightA', 0, 0, W, 320);
  // toile : pignon en triangle, pans droits
  for (let y = 60; y < 96; y++) {
    const hw = Math.round((y - 60) * 2.4);
    rect(ctx, 'bw2', 90 - hw, y, hw * 2, 1);
  }
  rect(ctx, 'bw2', 4, 96, W - 8, FEET - 96);
  rect(ctx, 'bw1', 4, 96, W - 8, 2);
  // ouverture : intérieur en lumière chaude
  rect(ctx, 'ply1', 14, 102, W - 28, FEET - 102);
  aRect(ctx, 'spot1', 0.35, 14, 102, W - 28, 30);
  rect(ctx, 'spot1', 88, 102, 4, 3); // ampoule
  line(ctx, 'ink', 90, 98, 90, 102);
  // comptoir
  rect(ctx, 'ply2', 14, COUNTER_Y, W - 28, FEET - COUNTER_Y);
  rect(ctx, 'wood2', 14, COUNTER_Y, W - 28, 2);
  // petite marmite sur le comptoir
  rect(ctx, 'metal2', 112, COUNTER_Y - 16, 30, 16);
  rect(ctx, 'metal1', 115, COUNTER_Y - 14, 3, 12);
  ellipse(ctx, 'metal1', 127, COUNTER_Y - 16, 15, 3);
  ellipse(ctx, 'soup1', 127, COUNTER_Y - 16, 12, 2);
  const k = Math.floor(f / 10) % 2;
  px(ctx, 'haze1', 124 + k, COUNTER_Y - 21);
  px(ctx, 'haze1', 130 - k, COUNTER_Y - 25);
  // le sol, devant (fixe)
  rect(ctx, 'stage2', 0, FEET, W, 320 - FEET);
  rect(ctx, 'stage1', 0, FEET, W, 1);
};

/** Un cœur pixel 5 × 4. */
const heart = (ctx: Ctx, x: number, y: number) => {
  for (const [dx, dy] of [[0, 0], [1, 0], [3, 0], [4, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]]) px(ctx, 'roofRed', x + dx, y + dy);
};

/**
 * Beat 03 : le cuisinier (générique) derrière le comptoir ; Uto tend son bol. À `refill` (« tu te ressers »),
 * une louche de soupe vole de la marmite au bol, et un petit cœur monte au-dessus du bol.
 */
export const canteenScene = (o: {refill: number}): Scene => ({
  id: 'ti:canteen',
  draw: (ctx, e) => {
    drawCanteen(ctx, e.f);
    drawBig(ctx, 128, COUNTER_Y + 6, {outfit: 'cook', skin: 2, age: 'adult', t: e.f + 4, flip: true});
    rect(ctx, 'ply2', 14, COUNTER_Y, W - 28, FEET - COUNTER_Y); // le comptoir repasse devant le cuisinier
    rect(ctx, 'wood2', 14, COUNTER_Y, W - 28, 2);
    rect(ctx, 'metal2', 112, COUNTER_Y - 16, 30, 16);
    ellipse(ctx, 'metal1', 127, COUNTER_Y - 16, 15, 3);
    ellipse(ctx, 'soup1', 127, COUNTER_Y - 16, 12, 2);
    uto(ctx, e, 66, FEET, 'bowl');
    const h = handOf(66, FEET);
    const p = prog(e.sec, o.refill, 0.5);
    if (p > 0 && p < 1) {
      const x = Math.round(127 + (h.x - 127) * p);
      const y = Math.round(COUNTER_Y - 18 - Math.sin(p * Math.PI) * 22 + (h.y - 3 - (COUNTER_Y - 18)) * p);
      rect(ctx, 'soup1', x - 2, y, 4, 3);
      px(ctx, 'roofRed', x, y);
    }
    if (p >= 1) heart(ctx, h.x - 2, Math.round(h.y - 12 - 6 * easeOut(prog(e.sec, o.refill + 0.5, 0.5))));
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'resservir', start: o.refill, end: o.refill + 1}],
});

/* ---------------- S4 : le chaos (beat 06) ---------------- */

/** « HA HA » au-dessus de celui qui rit. */
const Laugh: React.FC = () => (
  <div style={{...text(40, 'spot1'), position: 'absolute', left: 6 * SCALE, width: 56 * SCALE, top: 132 * SCALE, textAlign: 'center', textShadow: outline('ink', 4)}}>HA HA !</div>
);

/**
 * Beat 06 : sur le quai, l'un rit (il sautille), l'autre pleure (larmes) ; à droite, « l'acteur » souffle dans un sac en papier
 * qui se gonfle et se dégonfle à partir de `bag`.
 */
export const chaosScene = (o: {bag: number}): Scene => ({
  id: 'ti:chaos',
  draw: (ctx, e) => {
    drawNightSet(ctx);
    drawQuayFront(ctx);
    // celui qui rit : sautille
    const hop = Math.floor(e.f / 4) % 2;
    drawBig(ctx, 34, FEET - hop * 2, {outfit: 'crewB', skin: 1, age: 'adult', t: e.f + 2});
    dizzy(ctx, 34, FEET - 46 - hop * 2, e.sec);
    // celle qui pleure : larmes
    drawBig(ctx, 88, FEET, {outfit: 'crewA', skin: 3, age: 'adult', t: e.f + 7});
    for (const side of [-1, 1]) {
      const ty = (e.f * 1.5 + (side > 0 ? 6 : 0)) % 12;
      rect(ctx, 'sky1', 88 + side * 5 - (side > 0 ? 1 : 0), FEET - 23 + Math.round(ty), 2, 2);
    }
    // « l'acteur » et son sac en papier (de profil vers la gauche)
    drawBig(ctx, 146, FEET, {outfit: 'paxtonLovett', skin: 1, age: 'adult', t: e.f + 11, flip: true});
    if (e.sec >= o.bag) {
      const breath = (Math.sin((e.sec - o.bag) * 7) + 1) / 2;
      const bw = 7 + Math.round(breath * 4);
      const bh = 8 + Math.round(breath * 3);
      const by = FEET - 22 - Math.round(bh / 2);
      rect(ctx, 'ply2', 138 - bw, by, bw, bh); // le sac contre la bouche
      rect(ctx, 'ply1', 139 - bw, by + 1, bw - 2, bh - 2);
      line(ctx, 'ply2', 139 - bw, by + 3, 137, by + 3);
      rect(ctx, 'skin1', 137, FEET - 19, 3, 3); // main qui tient le sac
    }
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'sac', start: o.bag, end: o.bag + 0.2}],
  overlay: () => <Laugh />,
});

/* ---------------- S5 : le fauteuil du réalisateur (beat 07) ---------------- */

/** Un stylo pixel 9 × 2, pointe à droite (il vole de la gauche vers le bras). Corps rouge : lisible sur la chemise bleu clair. */
const pen = (ctx: Ctx, x: number, y: number) => {
  rect(ctx, 'roofRed', x, y, 6, 2);
  px(ctx, 'redShade', x, y - 1);
  rect(ctx, 'metal1', x + 6, y, 2, 1);
  px(ctx, 'ink', x + 8, y);
};

const CHAIR_X = 104;

/** « AÏE » dans une bulle, au moment où le stylo se plante. */
const Ouch: React.FC<{sec: number; at: number}> = ({sec, at}) =>
  sec < at ? null : (
    // collée à gauche de la tête de Cameron (tête ≈ x 88–116, y 142–165), pointe vers la bouche
    <div style={{...text(44, 'ink'), position: 'absolute', left: (CHAIR_X - 45) * SCALE, top: 143 * SCALE, padding: '8px 22px', background: col('cream'), border: `${SCALE}px solid ${col('ink')}`, textShadow: 'none'}}>
      AÏE
      <div style={{position: 'absolute', right: -3 * SCALE, bottom: -2 * SCALE, width: 3 * SCALE, height: 3 * SCALE, background: col('cream'), borderRight: `${SCALE}px solid ${col('ink')}`, borderBottom: `${SCALE}px solid ${col('ink')}`}} />
    </div>
  );

/**
 * Beat 07 : le moniteur sur pied et le fauteuil du réalisateur ; James Cameron (chemise en chambray, barbe grise, d'après les photos de 1996)
 * tangue sur sa chaise. À `stab`, un stylo surgit de la gauche et se plante dans son bras : « AÏE ».
 */
export const directorScene = (o: {stab: number}): Scene => ({
  id: 'ti:director',
  draw: (ctx, e) => {
    drawNightSet(ctx);
    drawQuayFront(ctx);
    // moniteur sur pied
    line(ctx, 'metal2', 150, FEET, 150, 136);
    rect(ctx, 'stage1', 136, 118, 30, 20);
    rect(ctx, 'nightC', 138, 120, 26, 15);
    aRect(ctx, 'haze1', 0.5, 140, 124, 20, 6);
    const sway = Math.round(Math.sin(e.sec * 2.6) * 2);
    chairBack(ctx, CHAIR_X, FEET);
    drawSeated(ctx, CHAIR_X + sway, FEET - CHAIR_SEAT, FEET, {outfit: 'cameron96', skin: 1, age: 'adult', t: e.f + 5, beard: true});
    chairFront(ctx, CHAIR_X, FEET);
    dizzy(ctx, CHAIR_X + sway, FEET - CHAIR_SEAT - 36, e.sec);
    const p = prog(e.sec, o.stab, 0.25);
    if (p > 0) {
      const tx = CHAIR_X - 30 + sway; // pointe dans le haut du bras gauche
      const ty = FEET - CHAIR_SEAT - 11;
      big(ctx, Math.round(tx - 70 * (1 - easeOut(p))), ty, (c) => pen(c, 0, 0));
    }
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'stylo', start: o.stab, end: o.stab + 0.25}],
  overlay: ({sec}) => <Ouch sec={sec} at={o.stab + 0.25} />,
});

/* ---------------- S6 : l'hôpital (beat 08) ---------------- */

/** Le compteur d'hospitalisés : 0 → 50, puis « 50+ ». */
const Counter: React.FC<{sec: number; from: number; to: number}> = ({sec, from, to}) => {
  if (sec < from) return null;
  const n = Math.round(50 * clamp((sec - from) / (to - from)));
  return (
    <div style={{...text(96, 'cream'), position: 'absolute', left: 0, width: W * SCALE, top: 78 * SCALE, textAlign: 'center', textShadow: outline('ink', 6)}}>
      {n >= 50 ? '50+' : n}
    </div>
  );
};
const Sign: React.FC = () => (
  <div style={{...text(30, 'cream'), position: 'absolute', left: 52 * SCALE, width: 76 * SCALE, top: 123 * SCALE, textAlign: 'center', textShadow: 'none'}}>URGENCES</div>
);

/** Une ambulance générique vue de profil (cabine à gauche), gyrophare rouge ou bleu selon `blink`. */
const ambulance = (ctx: Ctx, x: number, y: number, blink: boolean) => {
  rect(ctx, 'snow', x, y - 16, 30, 13);
  rect(ctx, 'snow2', x, y - 5, 30, 2);
  rect(ctx, 'snow2', x - 8, y - 11, 8, 8); // cabine
  rect(ctx, 'sky3', x - 6, y - 10, 5, 4);
  rect(ctx, 'roofRed', x + 2, y - 11, 26, 2); // bande rouge
  rect(ctx, 'roofRed', x + 13, y - 15, 4, 1); // croix
  rect(ctx, 'roofRed', x + 14, y - 16, 2, 3);
  ellipse(ctx, 'ink', x - 2, y - 2, 3, 3);
  ellipse(ctx, 'ink', x + 22, y - 2, 3, 3);
  rect(ctx, blink ? 'roofRed' : 'chromaBlue', x + 4, y - 18, 3, 2);
  aRect(ctx, blink ? 'roofRed' : 'chromaBlue', 0.25, x - 4, y - 24, 14, 8);
};

/**
 * Beat 08 : la façade de l'hôpital de nuit, enseigne « URGENCES » ; trois ambulances garées aux gyrophares qui clignotent ;
 * le compteur monte de 0 à « 50+ » pendant `count`.
 */
export const hospitalScene = (o: {count: Span}): Scene => ({
  id: 'ti:hospital',
  draw: (ctx, e) => {
    rect(ctx, 'nightA', 0, 0, W, 320);
    rect(ctx, 'wallShade', 20, 110, 140, FEET - 110);
    rect(ctx, 'wall', 20, 110, 140, 2);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) rect(ctx, (r + c) % 3 ? 'spot2' : 'nightC', 28 + c * 22, 136 + r * 14, 10, 8);
    rect(ctx, 'roofRed', 50, 120, 80, 12); // enseigne
    rect(ctx, 'sky3', 78, 172, 24, FEET - 172); // portes vitrées
    rect(ctx, 'stage2', 0, FEET, W, 320 - FEET);
    const on = Math.floor(e.f / 6) % 2 === 0;
    ambulance(ctx, 14, FEET + 1, on);
    ambulance(ctx, 66, FEET + 1, !on);
    ambulance(ctx, 132, FEET + 1, on);
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'compteur', ...o.count}],
  overlay: ({sec}) => (
    <>
      <Sign />
      <Counter sec={sec} from={o.count.start} to={o.count.end} />
    </>
  ),
});

/* ---------------- S7 : le dossier (beats 09 et 10) ---------------- */

const FOLDER = {x: 26, y: 96, w: 128, h: 96};

/** Le bureau sous la lampe, le dossier ouvert, la photo de la marmite agrafée. */
const drawDesk = (ctx: Ctx) => {
  rect(ctx, 'r3', 0, 0, W, 320);
  rect(ctx, 'wood3', 0, 80, W, 320 - 80);
  aRect(ctx, 'spot2', 0.15, 10, 80, W - 20, 124);
  rect(ctx, 'ply1', FOLDER.x, FOLDER.y, FOLDER.w, FOLDER.h);
  rect(ctx, 'ply2', FOLDER.x + FOLDER.w / 2, FOLDER.y, 1, FOLDER.h);
  rect(ctx, 'ply1', FOLDER.x + 6, FOLDER.y - 4, 30, 4); // onglet
  // la feuille de gauche : lignes de texte
  rect(ctx, 'cream', FOLDER.x + 6, FOLDER.y + 6, 54, 84);
  for (let i = 0; i < 9; i++) rect(ctx, 'bw2', FOLDER.x + 10, FOLDER.y + 28 + i * 6, 40 - (i % 3) * 8, 1);
  // la photo de la marmite, agrafée
  rect(ctx, 'snow', FOLDER.x + 70, FOLDER.y + 8, 50, 38);
  rect(ctx, 'nightB', FOLDER.x + 73, FOLDER.y + 11, 44, 30);
  rect(ctx, 'metal2', FOLDER.x + 84, FOLDER.y + 24, 22, 14);
  ellipse(ctx, 'soup1', FOLDER.x + 95, FOLDER.y + 24, 10, 2);
  px(ctx, 'haze1', FOLDER.x + 93, FOLDER.y + 18);
  px(ctx, 'haze1', FOLDER.x + 97, FOLDER.y + 15);
  rect(ctx, 'metal1', FOLDER.x + 74, FOLDER.y + 7, 6, 1); // agrafe
};

/** La fiche « SUSPECT » : silhouette vide, « ? ». */
const suspectCard = (ctx: Ctx) => {
  const x = FOLDER.x + 70;
  const y = FOLDER.y + 50;
  rect(ctx, 'cream', x, y, 50, 40);
  ellipse(ctx, 'bw2', x + 16, y + 14, 6, 6);
  rect(ctx, 'bw2', x + 8, y + 22, 16, 14);
};

const Label: React.FC = () => (
  <div style={{...text(28, 'ink'), position: 'absolute', left: (FOLDER.x + 10) * SCALE, width: 50 * SCALE, top: (FOLDER.y + 10) * SCALE, textAlign: 'center', textShadow: 'none'}}>
    SOUPE · 1996
  </div>
);
const Stamp: React.FC<{sec: number; at: number}> = ({sec, at}) => {
  if (sec < at) return null;
  const s = 1 + 0.6 * (1 - easeOut(clamp((sec - at) / 0.2)));
  return (
    <div
      style={{
        ...text(60, 'roofRed'),
        position: 'absolute',
        left: 0,
        width: W * SCALE,
        top: (FOLDER.y + 30) * SCALE,
        textAlign: 'center',
        textShadow: 'none',
        transform: `rotate(-8deg) scale(${s})`,
      }}
    >
      <span style={{border: `${SCALE}px solid`, padding: '4px 18px'}}>NON RÉSOLU</span>
    </div>
  );
};
const Suspect: React.FC = () => (
  <div style={{...text(72, 'cream'), position: 'absolute', left: (FOLDER.x + 70) * SCALE, width: 32 * SCALE, top: (FOLDER.y + 48) * SCALE, textAlign: 'center', textShadow: 'none'}}>?</div>
);

/**
 * Beats 09 et 10 : le dossier d'enquête. Beat 09 (`stamp`) : le tampon « NON RÉSOLU » claque.
 * Beat 10 (`suspect`) : la fiche « SUSPECT ? », puis une flèche en pointillés sort du cadre (le coupable « pas du coin »).
 */
export const caseScene = (o: {stamp?: number; suspect?: Span}): Scene => ({
  id: 'ti:case',
  draw: (ctx, e) => {
    drawDesk(ctx);
    if (o.suspect) {
      suspectCard(ctx);
      const p = easeOut(prog(e.sec, o.suspect.start, o.suspect.end - o.suspect.start));
      const x0 = FOLDER.x + 122;
      const x1 = Math.round(x0 + (W - x0) * p);
      for (let x = x0; x < x1; x += 4) rect(ctx, 'roofRed', x, FOLDER.y + 70, 2, 1);
      if (p >= 1) {
        line(ctx, 'roofRed', W - 4, FOLDER.y + 67, W - 1, FOLDER.y + 70);
        line(ctx, 'roofRed', W - 4, FOLDER.y + 73, W - 1, FOLDER.y + 70);
      }
    }
    vignette(ctx, 0.3);
  },
  spans: (b) => [
    ...(o.stamp !== undefined && o.stamp >= b.start ? [{what: 'tampon', start: o.stamp, end: o.stamp + 0.2}] : []),
    ...(o.suspect ? [{what: 'flèche', ...o.suspect}] : []),
  ],
  overlay: ({sec}) => (
    <>
      <Label />
      {o.stamp !== undefined && <Stamp sec={sec} at={o.stamp} />}
      {o.suspect && <Suspect />}
    </>
  ),
});
