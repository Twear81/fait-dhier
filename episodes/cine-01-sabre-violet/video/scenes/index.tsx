/** Scènes propres à cet épisode (le sabre violet). Les temps sont en secondes absolues. */
import React from 'react';
import {clamp, Ctx, line, rect, SCALE} from '../../../../engine/core/pixel/draw';
import {col} from '../../../../engine/core/palette';
import {drawMini} from '../../../../engine/core/sprites/uto';
import {PixelBox} from '../../../../engine/core/ui/PixelParts';
import {popScale} from '../../../../engine/core/ui/GameUi';
import {CANVAS, outline, text} from '../../../../engine/core/typography';
import type {Env, Scene} from '../../../../engine/core/types';
import {drawArena, drawArenaScreen, violetPos} from './arena';
import {CHAIR_SEAT, chairBack, chairFront, drawBig, drawSeated, drawStage, hallScene} from '../../../../engine/themes/cinema';
import {drawGreenMaster} from './people';
import {drawButtonCloseUp, drawChest, drawMonitors, drawSwatchMenu, drawTalkShow, talkChairFront} from './props';
import {swatchRow} from './stage';
import {drawBlade, drawHilt, drawWorkshop, finish, FLOOR, IGNITE} from './workshop';
import './palette';
import './skin';

type Span = {start: number; end: number};
const FEET = FLOOR - 2;
/** « l'acteur » (robe beige, crâne rasé) au zoom 2 */
const actor = (ctx: Ctx, e: Env, x: number, flip = false) => drawBig(ctx, x, FEET, {outfit: 'jediRobe', skin: 4, age: 'adult', t: e.f + 11, flip, robe: true});
/** « le réalisateur » : cheveux blancs en houppe, barbe blanche, lunettes, chemise à carreaux */
const DIRECTOR = {outfit: 'director', skin: 1, age: 'adult', flip: true, beard: 'white', glasses: true, quiff: true, plaid: true} as const;
const uto = (ctx: Ctx, e: Env, x: number, o: {goggles?: boolean} = {}) => drawBig(ctx, x, FEET, {outfit: 'propmaker', skin: 1, age: 'adult', t: e.f, glow: e.glow, ...o});

/** Bras levé (manche) depuis l'épaule droite d'un personnage zoomé jusqu'à (hx, hy), main serrée. */
const raisedArm = (ctx: Ctx, x: number, hx: number, hy: number, sleeve: [string, string], hand: string) => {
  for (const d of [0, 1]) {
    line(ctx, sleeve[1], x + 13 + d, FEET - 11, hx + d, hy + 2);
    line(ctx, sleeve[0], x + 13 + d, FEET - 13, hx + d, hy);
  }
  rect(ctx, hand, hx - 1, hy - 1, 5, 3);
};

/* ---------------- S0 : la salle (accroche) ---------------- */

/** Beat 01 (accroche, image 0) : la salle de cinéma ; sur l'écran, l'arène et sa marée de lames, une seule violette. */
export const hookScene = (): Scene => hallScene({id: 'sabre:hall', screen: drawArenaScreen});

/* ---------------- S1 : l'atelier ---------------- */

/** Beat 01 (accroche) : Uto lève une poignée, la lame violette n'existe qu'en pointillés ; l'acteur se penche vers lui. */
export const requestScene = (): Scene => ({
  id: 'sabre:request',
  draw: (ctx, e) => {
    drawWorkshop(ctx, e, {lampX: 70});
    actor(ctx, e, 124, true);
    uto(ctx, e, 66);
    const hx = 86;
    const hy = FEET - 34;
    drawBlade(ctx, hx, hy - 1, 34, 'saberViolet', e.f, true);
    raisedArm(ctx, 66, hx, hy + 8, ['wood1', 'wood2'], 'skin1');
    drawHilt(ctx, hx, hy);
    rect(ctx, 'skin1', hx - 1, hy + 7, 5, 3);
    finish(ctx);
  },
});

/** Beat 02 : les lames des râteliers s'allument une à une (bleu, vert…), Uto au centre. */
export const rackScene = (o: {ignite: Span}): Scene => ({
  id: 'sabre:racks',
  draw: (ctx, e) => {
    drawWorkshop(ctx, e, {lampX: 90, ignite: o.ignite});
    uto(ctx, e, 90);
    finish(ctx);
  },
  spans: () => [{what: 'racks-ignite', start: o.ignite.start, end: o.ignite.end}],
  sfx: () => [{at: o.ignite.start, name: 'pop'}],
});

/** Beat 11 : Uto grave la poignée (lunettes baissées, étincelles), sous la lampe. */
export const engraveScene = (o: {gogglesAt: number; sparks: Span}): Scene => ({
  id: 'sabre:engrave',
  draw: (ctx, e) => {
    drawWorkshop(ctx, e, {lampX: 90});
    uto(ctx, e, 90, {goggles: e.sec >= o.gogglesAt});
    // poignée tenue à l'horizontale devant le torse
    const y = FEET - 12;
    rect(ctx, 'metal2', 72, y - 1, 3, 5);
    rect(ctx, 'metal1', 75, y, 30, 3);
    rect(ctx, 'metal2', 75, y + 2, 30, 1);
    rect(ctx, 'metal2', 105, y - 1, 4, 5);
    rect(ctx, 'skin1', 78, y - 1, 4, 5);
    rect(ctx, 'skin1', 98, y - 1, 4, 5);
    rect(ctx, 'roofRed', 90, y - 1, 3, 1);
    if (e.sec >= o.sparks.start && e.sec < o.sparks.end) {
      for (let i = 0; i < 7; i++) {
        const a = ((e.f * 7 + i * 53) % 360) * (Math.PI / 180);
        const r = 2 + ((e.f + i * 3) % 6);
        rect(ctx, i % 2 ? 'spot1' : 'spot2', Math.round(91 + Math.cos(a) * r), Math.round(y - 2 - Math.abs(Math.sin(a)) * r), 1, 1);
      }
    }
    finish(ctx);
  },
  spans: () => [{what: 'engrave-sparks', ...o.sparks}],
});

/** Beat 09 : le coffre s'ouvre, une lame violette en sort ; les écrans d'ordinateur s'affolent. */
export const chestScene = (o: {openAt: number; igniteAt: number; grow: number; webAt?: number}): Scene => ({
  id: 'sabre:chest',
  draw: (ctx, e) => {
    drawWorkshop(ctx, e, {lampX: 104});
    if (o.webAt !== undefined) drawMonitors(ctx, e, o.webAt);
    uto(ctx, e, 56);
    drawChest(ctx, e, o);
    finish(ctx);
  },
  spans: () => [
    {what: 'saber-rise', start: o.openAt, end: o.openAt + 0.3},
    {what: 'violet-ignite', start: o.igniteAt, end: o.igniteAt + o.grow},
    ...(o.webAt !== undefined ? [{what: 'monitors-on', start: o.webAt, end: o.webAt + 0.2}] : []),
  ],
  sfx: () => [{at: o.openAt, name: 'select'}, {at: o.igniteAt, name: 'pop'}],
});

/* ---------------- S2 : le plateau ---------------- */

/** Fiche RPG de l'acteur (beat 03), en haut de la zone d'action ; les barres se remplissent entre fill.start et fill.end. */
const RpgCard: React.FC<{sec: number; at: number; fill: Span}> = ({sec, at, fill}) => {
  if (sec < at) return null;
  const s = popScale(clamp((sec - at) / 0.27));
  const stats: [string, number][] = [['FORCE', 1], ['SAGESSE', 0.9], ['STYLE', 1]];
  const w = 560;
  const x = (CANVAS.w - w) / 2;
  const y = 480;
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: `540px ${y + 120}px`}}>
      <PixelBox x={x} y={y} w={w} h={248} fill="ink" border="velvet" shadow={false}>
        <div style={{...text(56, 'cream'), position: 'absolute', width: w, textAlign: 'center', top: 20}}>MAÎTRE JEDI</div>
        {stats.map(([name, v], i) => {
          const p = clamp((sec - fill.start - i * 0.25) / (fill.end - fill.start - 0.5)) * v;
          return (
            <div key={name} style={{position: 'absolute', left: 32, top: 96 + i * 48, display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{...text(40, 'cream'), width: 168}}>{name}</div>
              <div style={{width: 312, height: 24, position: 'relative'}}>
                {Array.from({length: 10}, (_, k) => (
                  <div key={k} style={{position: 'absolute', left: k * 32, top: 0, width: 24, height: 24, background: col(k < Math.round(p * 10) ? 'saberViolet' : 'stage3')}} />
                ))}
              </div>
            </div>
          );
        })}
      </PixelBox>
    </div>
  );
};

/** Beat 03 : l'acteur en garde sur fond bleu, une poignée sans lame (les lames sont ajoutées en post-production). */
export const guardScene = (o: {cardAt: number; fill: Span}): Scene => ({
  id: 'sabre:guard',
  draw: (ctx, e) => {
    drawStage(ctx, e);
    actor(ctx, e, 90);
    const hx = 106;
    const hy = FEET - 36;
    raisedArm(ctx, 90, hx, hy + 8, ['ply1', 'ply2'], 'skin4');
    drawHilt(ctx, hx, hy);
    rect(ctx, 'skin4', hx - 1, hy + 7, 5, 3);
  },
  overlay: ({sec}) => <RpgCard sec={sec} at={o.cardAt} fill={o.fill} />,
  spans: () => [{what: 'rpg-card', start: o.cardAt, end: o.fill.end}],
});

/** Beats 06 et 08 : le réalisateur (barbe, fauteuil) face à l'acteur (06) ou à Uto (08). `crossAt` : croix sur la pastille violette. */
export const directorScene = (o: {crossAt?: number; withUto?: boolean}): Scene => ({
  id: o.withUto ? 'sabre:director-uto' : 'sabre:director',
  draw: (ctx, e) => {
    drawStage(ctx, e);
    if (o.crossAt !== undefined) swatchRow(ctx, 84, e.sec < o.crossAt ? 0 : Math.min(1, (e.sec - o.crossAt) / 0.25));
    chairBack(ctx, 126, FEET);
    drawSeated(ctx, 126, FEET - CHAIR_SEAT, FEET, {...DIRECTOR, t: e.f + 5});
    chairFront(ctx, 126, FEET);
    if (o.withUto) {
      uto(ctx, e, 54);
      // carnet de notes tenu devant le tablier
      rect(ctx, 'cream', 62, FEET - 22, 8, 10);
      rect(ctx, 'metal2', 62, FEET - 22, 8, 1);
      for (let i = 0; i < 3; i++) rect(ctx, 'stage3', 63, FEET - 19 + i * 2, 5, 1);
    } else actor(ctx, e, 54);
  },
  spans: () => (o.crossAt !== undefined ? [{what: 'swatch-cross', start: o.crossAt, end: o.crossAt + 0.25}] : []),
});

/* ---------------- S3 : l'arène ---------------- */

/** Beat 04 : le curseur cherche l'acteur dans la foule, en vain. */
export const searchScene = (o: Span): Scene => ({
  id: 'sabre:arena-search',
  draw: (ctx, e) => drawArena(ctx, e, {violet: false, cursor: {start: o.start, end: o.end, from: {x: 86, y: 132}}}),
  spans: () => [{what: 'cursor-search', ...o}],
});

/** Beat 10 : le curseur se pose sur l'unique lame violette. */
export const foundScene = (o: Span): Scene => ({
  id: 'sabre:arena-found',
  draw: (ctx, e) => {
    const v = violetPos();
    drawArena(ctx, e, {violet: true, cursor: {start: o.start, end: o.end, from: {x: 40, y: 104}, to: {x: v.x + 2, y: v.y - 4}}, lockAt: o.end});
  },
  spans: () => [{what: 'cursor-find', ...o}],
  sfx: () => [{at: o.end, name: 'select'}],
});

/* ---------------- S4, S5 : les menus ---------------- */

/** Beat 05 : le nuancier, la 4ᵉ case se remplit de violet. */
export const swatchScene = (o: {fill: Span}): Scene => ({
  id: 'sabre:swatches',
  draw: (ctx, e) => drawSwatchMenu(ctx, e, o.fill),
  spans: () => [{what: 'violet-fill', ...o.fill}],
  sfx: () => [{at: o.fill.start, name: 'pop'}],
});

/** Tableau des meilleurs Jedi (beat 07) : 3 lignes, la 2ᵉ clignote à partir de `blinkAt`. */
const ROW_Y = [108, 132, 156];
const ScoreOverlay: React.FC<{sec: number; f: number; blinkAt: number}> = ({sec, f, blinkAt}) => {
  const rows: [string, string, string][] = [['1', 'YODA', '9999'], ['2', 'MACE WINDU', '9998'], ['3', '???', '----']];
  return (
    <>
      <div style={{...text(64, 'cream'), position: 'absolute', width: CANVAS.w, textAlign: 'center', top: 80 * SCALE + 8, textShadow: outline('ink', 6)}}>MEILLEURS JEDI</div>
      {rows.map(([n, name, score], i) => {
        const hot = i === 1 && sec >= blinkAt;
        const color = hot ? (f % 10 < 6 ? 'accent' : 'cream') : 'cream';
        return (
          <div key={n} style={{position: 'absolute', top: ROW_Y[i] * SCALE - 24, left: 0, width: CANVAS.w}}>
            <div style={{...text(56, color), position: 'absolute', left: 30 * SCALE}}>{n}</div>
            <div style={{...text(56, color), position: 'absolute', left: 58 * SCALE}}>{name}</div>
            <div style={{...text(56, color), position: 'absolute', right: 26 * SCALE}}>{score}</div>
          </div>
        );
      })}
    </>
  );
};
export const scoreScene = (o: {blinkAt: number}): Scene => ({
  id: 'sabre:scores',
  draw: (ctx, e) => {
    rect(ctx, 'stage1', 0, 0, 180, 320);
    for (let y = 4; y < 320; y += 8) rect(ctx, 'stage2', 0, y, 180, 1);
    rect(ctx, 'metal2', 18, 76, 144, 100);
    rect(ctx, 'ink', 20, 78, 140, 96);
    for (let i = 0; i < 3; i++) rect(ctx, 'stage2', 22, ROW_Y[i] + 7, 136, 1);
    drawGreenMaster(ctx, 46, ROW_Y[0] + 5);
    drawMini(ctx, 46, ROW_Y[1] + 5, {outfit: 'jediRobe', skin: 4, t: e.f});
    if (e.sec >= o.blinkAt && e.f % 10 < 6) rect(ctx, 'accent', 22, ROW_Y[1] - 7, 3, 12);
  },
  overlay: ({sec}) => <ScoreOverlay sec={sec} f={Math.floor(sec * 30)} blinkAt={o.blinkAt} />,
});

/* ---------------- S7, S8 ---------------- */

/** Beat 12 : gros plan sur le bouton gravé « BMF », puis le portefeuille ; bip sur la fin du gros mot. */
export const buttonScene = (o: {walletAt: number; bipAt: number}): Scene => ({
  id: 'sabre:button',
  draw: (ctx, e) => drawButtonCloseUp(ctx, e, o),
  spans: () => [{what: 'wallet-pop', start: o.walletAt, end: o.walletAt + 0.27}],
  sfx: () => [{at: o.bipAt, name: 'bleep'}],
});

/** Beat 13 : le plateau télé, l'acteur dans le fauteuil des invités, l'animateur derrière son bureau. */
export const talkShowScene = (): Scene => ({
  id: 'sabre:talkshow',
  draw: (ctx, e) => {
    drawTalkShow(ctx, e);
    drawBig(ctx, 142, 168, {outfit: 'host', skin: 1, age: 'adult', t: e.f + 7, flip: true, tie: true});
    rect(ctx, 'ply2', 112, 160, 60, 22);
    rect(ctx, 'ply1', 110, 158, 64, 3);
    rect(ctx, 'wood2', 116, 166, 52, 1);
    rect(ctx, 'cream', 160, 152, 5, 6); // tasse
    rect(ctx, 'roofBlue', 160, 154, 5, 2);
    talkChairFront(ctx);
    drawSeated(ctx, 66, 176, 196, {outfit: 'guestTv', skin: 4, age: 'adult', t: e.f + 11, beard: 'goatee', glasses: true});
  },
});

export {IGNITE};
