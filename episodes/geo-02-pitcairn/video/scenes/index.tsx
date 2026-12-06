/** Scenes unique to this episode (Pitcairn). */
import React from 'react';
import {Ctx} from '../../../../engine/core/pixel/draw';
import {actorPos, drawActors} from '../../../../engine/core/scenes/actors';
import {drawPerson} from '../../../../engine/core/sprites/uto';
import {clamp, W} from '../../../../engine/core/pixel/draw';
import {ambient} from '../../../../engine/core/scenes/shapes';
import {outline, text, ZONE, MARGIN, CONTENT_W} from '../../../../engine/core/typography';
import {popScale} from '../../../../engine/core/ui/GameUi';
import type {Env, Scene} from '../../../../engine/core/types';
import {drawBurning, drawChart, drawMutiny} from './flashback';
import {drawPitcairn, Era} from './island';
import {CANOE_GUNWALE, drawAdamstown, drawCliff, drawDeparture, drawFrigateBody, drawFrigateFront} from './later';
import {drawBeard, drawBible, drawBibleBench, drawVillage} from './village';
import './skin';

export {drawPitcairn};

type Span = {start: number; end: number};

/** S2: Pitcairn seen from the sea, in 1790 (thatch huts) or today (tin roofs, jetty). */
export const islandScene = (o: {era: Era}): Scene => ({
  id: `pitcairn:island-${o.era}`,
  draw: (ctx, e) => {
    drawPitcairn(ctx, e, o.era);
    drawActors(ctx, e);
  },
});

/** S4 (beat 03, sepia): the Bounty and Bligh's longboat drifting away. */
export const mutinyScene = (o: {drift: Span}): Scene => ({
  id: 'pitcairn:mutiny',
  draw: (ctx, e) => drawMutiny(ctx, e, o.drift),
  spans: () => [{what: 'longboat-drift', ...o.drift}],
  sfx: (b) => [{at: b.start + 0.1, name: 'ship'}],
});

/** S5 (beat 04, sepia): old chart, the cross at the wrong place, the real island ~300 km away. */
export const chartScene = (o: {reveal: Span}): Scene => ({
  id: 'pitcairn:chart',
  draw: (ctx, e) => drawChart(ctx, e, o.reveal),
  spans: () => [{what: 'chart-reveal', ...o.reveal}],
});

/** S6 (beat 05, sepia): Bounty Bay at night, the ship catches fire at `fireAt` and burns for `burn` seconds. */
export const burnScene = (o: {fireAt: number; burn: number}): Scene => ({
  id: 'pitcairn:burning',
  draw: (ctx, e) => drawBurning(ctx, e, o.fireAt, o.burn),
  spans: () => [{what: 'bounty-fire', start: o.fireAt, end: o.fireAt + o.burn}],
});

/** Big name written over the action zone (beat 06), then its translation. DOM overlay, absolute seconds. */
const NameOverlay: React.FC<{sec: number; name: string; nameAt: number; trans: string; why: string; transAt: number}> = ({sec, name, nameAt, trans, why, transAt}) => {
  if (sec < nameAt) return null;
  const a = popScale(clamp((sec - nameAt) / 0.27));
  const b = popScale(clamp((sec - transAt) / 0.27));
  return (
    <div style={{position: 'absolute', left: MARGIN, width: CONTENT_W, top: ZONE.action.y + 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
      <div style={{...text(80, 'cream'), textShadow: outline('ink', 6), transform: `scale(${a})`}}>{name}</div>
      {sec >= transAt && <div style={{...text(72, 'accent'), textShadow: outline('ink', 6), transform: `scale(${b})`}}>{trans}</div>}
      {sec >= transAt + 0.3 && <div style={{...text(52, 'cream'), textShadow: outline('ink', 6), transform: `scale(${popScale(clamp((sec - transAt - 0.3) / 0.27))})`}}>{why}</div>}
    </div>
  );
};

/** S3 (beat 06): the village, Uto as a baby in his mother's arms, his name written above. */
export const nameScene = (o: {nameAt: number; transAt: number}): Scene => ({
  id: 'pitcairn:village-name',
  draw: (ctx, e) => {
    drawVillage(ctx, e, 'day');
    drawActors(ctx, e, 'lateriteShade');
  },
  overlay: ({sec}) => <NameOverlay sec={sec} name="Thursday October Christian" nameAt={o.nameAt} trans="« Jeudi Octobre »" why="(né un jeudi d'octobre)" transAt={o.transAt} />,
});

/** S3 dusk (beat 07, sober): Uto at two, alone; his father's silhouette fades away (`fade` in absolute seconds). */
export const lossScene = (o: {fade: Span}): Scene => ({
  id: 'pitcairn:village-dusk',
  draw: (ctx: Ctx, e: Env) => {
    drawVillage(ctx, e, 'dusk');
    const p = clamp((e.sec - o.fade.start) / (o.fade.end - o.fade.start));
    if (p < 1) {
      ctx.globalAlpha = 0.85 * (1 - p);
      drawPerson(ctx, 128 + Math.round(p * 10), 186, {outfit: 'officer', skin: 1, age: 'adult', t: 0, flip: false});
      ctx.globalAlpha = 1;
    }
    drawActors(ctx, e, 'lateriteShade');
  },
  spans: () => [{what: 'father-fade', ...o.fade}],
});

/** S3 (beat 08): Uto at ten reading the Bounty's Bible with John Adams (white beard). */
export const bibleScene = (): Scene => ({
  id: 'pitcairn:village-bible',
  draw: (ctx, e) => {
    drawVillage(ctx, e, 'day');
    drawBibleBench(ctx, 60, 128, 186);
    drawActors(ctx, e, 'lateriteShade');
    e.beat.actors?.filter((a) => a.id === 'adams').forEach((a) => drawBeard(ctx, a, e.f));
    drawBible(ctx, 94, 178);
  },
});

/** S3 (beat 09): Uto with the other children. */
export const villageScene = (): Scene => ({
  id: 'pitcairn:village',
  draw: (ctx, e) => {
    drawVillage(ctx, e, 'day');
    drawActors(ctx, e, 'lateriteShade');
  },
});

/** S7 (beat 10): clifftop, two frigates sail in. */
export const cliffScene = (o: {sail: Span}): Scene => ({
  id: 'pitcairn:cliff',
  draw: (ctx, e) => {
    drawCliff(ctx, e, o.sail);
    drawActors(ctx, e, 'g3');
  },
  spans: () => [{what: 'frigates-in', ...o.sail}],
  sfx: () => [{at: o.sail.start, name: 'ship'}],
});

/** S8 (beat 11): the frigate in close-up, officers at the rail; Uto (actor id 'uto', with a walk) paddles his canoe. */
export const canoeScene = (): Scene => ({
  id: 'pitcairn:canoe',
  draw: (ctx, e) => {
    drawFrigateBody(ctx, e);
    const actors = e.beat.actors ?? [];
    drawActors(ctx, {...e, beat: {...e.beat, actors: actors.filter((a) => a.id !== 'uto')}}, 'sea2');
    const uto = actors.find((a) => a.id === 'uto');
    if (!uto) return;
    // Uto sits in the canoe: the actor's feet are 3 px under the waterline, clipped at the gunwale
    const wy = uto.y - 3;
    const paddling = !!uto.walk && e.sec < uto.walk.end;
    const surge = paddling ? Math.round(Math.sin(((e.lt / 0.9) % 1) * Math.PI * 2) * 0.6) : 0;
    const cx = Math.round(actorPos(uto, e.sec)) + surge;
    const bob = Math.round(Math.sin(ambient(wy, e.lt) * 2.4) * 0.8);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, wy + bob - CANOE_GUNWALE + 1);
    ctx.clip();
    drawActors(ctx, {...e, beat: {...e.beat, actors: [{...uto, x: cx, walk: undefined, y: uto.y + bob}]}}, 'sea2');
    ctx.restore();
    drawFrigateFront(ctx, e, cx, wy + bob, paddling);
  },
});

/** S9 (beat 12, sober): the 1831 departure; the ship leaves (`leave` in absolute seconds). */
export const departScene = (o: {leave: Span}): Scene => ({
  id: 'pitcairn:departure',
  draw: (ctx, e) => drawDeparture(ctx, e, o.leave),
  spans: () => [{what: 'ship-leaves', ...o.leave}],
});

/** S10 (beat 13): Adamstown today, nobody in sight. */
export const adamstownScene = (): Scene => ({id: 'pitcairn:adamstown', draw: drawAdamstown});
