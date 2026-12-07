/** Scènes propres à cet épisode (Oïmiakon, le village habité le plus froid). */
import {clamp, Ctx, easeOut, ellipse} from '../../../../engine/core/pixel/draw';
import {drawActor} from '../../../../engine/core/scenes/actors';
import type {ActorSpec, Env, Scene} from '../../../../engine/core/types';
import {drawStreet, drawThermometer, finish, GROUND} from './street';
import {FUR_BABY} from './skin';
import './palette';

export {drawStreet};

/** Acteur dessiné au double (plan héros) : (x, y) = pieds. */
const drawBig = (ctx: Ctx, e: Env, a: ActorSpec, x: number, y: number) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(2, 2);
  drawActor(ctx, {...a, x: 0, y: 0}, e.f, e.sec, e.fps, 'frost2', e.glow);
  ctx.restore();
};

const MOTHER: ActorSpec = {id: 'mere', x: 0, y: 0, outfit: 'furNavy', skin: 2, age: 'adult', holdBaby: true, babyColors: FUR_BABY};

/**
 * S1 (beat 01, accroche, après le zoom carte) : la rue d'Oïmiakon à midi ; la mère tient Uto bébé emmailloté de fourrure ;
 * à droite, le thermomètre du village dont le mercure plonge jusqu'à −50 °C (`drop`, en secondes relatives au beat).
 */
export const drawHook = (drop: {start: number; end: number}) => (ctx: Ctx, e: Env) => {
  drawStreet(ctx, e);
  const k = easeOut(clamp((e.lt - drop.start) / (drop.end - drop.start)));
  drawThermometer(ctx, 140, 96, 74, -15 - 35 * k);
  ellipse(ctx, 'frost2', 84, 196, 16, 2);
  drawBig(ctx, e, MOTHER, 84, 196);
  finish(ctx);
};

export const streetScene = (): Scene => ({
  id: 'oimiakon:street',
  draw: (ctx, e) => {
    drawStreet(ctx, e);
    finish(ctx);
  },
});
void GROUND;

/** Planche de skin (provisoire, étape 4) : Uto enfant, adulte et âgé, au double, dans la rue. */
export const skinSheetScene = (): Scene => ({
  id: 'oimiakon:skins',
  draw: (ctx, e) => {
    drawStreet(ctx, e);
    const U = (age: ActorSpec['age']): ActorSpec => ({id: 'uto', x: 0, y: 0, outfit: 'poleChild', skin: 1, age, mascot: true});
    drawBig(ctx, e, U('child'), 40, 196);
    drawBig(ctx, e, U('adult'), 92, 196);
    drawBig(ctx, e, U('old'), 144, 196);
    finish(ctx);
  },
});
