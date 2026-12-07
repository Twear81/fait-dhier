/** Scenes unique to this episode (Tuvalu). */
import React from 'react';
import {col} from '../../../../engine/core/palette';
import {clamp} from '../../../../engine/core/pixel/draw';
import {drawActors} from '../../../../engine/core/scenes/actors';
import {labelText, outline, text, MARGIN, CONTENT_W} from '../../../../engine/core/typography';
import {popScale} from '../../../../engine/core/ui/GameUi';
import type {Scene} from '../../../../engine/core/types';
import {drawArchipelago, drawDigital, drawEight} from './archipelago';
import {drawBallot} from './ballot';
import {inventory, Item, prog, Span} from './common';
import {drawFongafale, drawGauge} from './fongafale';
import {drawLagoonDay, drawLagoonSunset} from './lagoon';
import {drawPulaka} from './pulaka';
import {drawRuler, RULER_X, SUMMIT_Y} from './ruler';
import {drawRunway} from './runway';
import {drawShore, SCROLL} from './shore';
import './skin';

export {drawArchipelago};
const BLINK = 0.5;
export {FUNAFUTI} from './archipelago';
export {UTO_X, UTO_Y} from './shore';

const G = 6; // grid → 1080x1920 pixels
const pop = (sec: number, at: number) => popScale(clamp((sec - at) / 0.27));

/** Small label in the action zone, centred on grid point (x, y), popping at `at`. */
const Tag: React.FC<{sec: number; at: number; x: number; y: number; label: string; size?: number; color?: 'cream' | 'ink'}> = ({sec, at, x, y, label, size = 52, color = 'cream'}) =>
  sec < at ? null : (
    <div style={{position: 'absolute', left: x * G, top: y * G, transform: `translate(-50%, -50%) scale(${pop(sec, at)})`, ...text(size, color), textShadow: color === 'cream' ? outline('ink', 6) : 'none'}}>{label}</div>
  );

/** S1 (beat 01): the tide staff; the marker climbs to 4.6 m during `rise`, then the summit line and its label appear. */
export const rulerScene = (o: {rise: Span}): Scene => ({
  id: 'tuvalu:ruler',
  draw: (ctx, e) => {
    drawRuler(ctx, e, o.rise);
    drawActors(ctx, e, 'sandShade');
  },
  spans: () => [{what: 'staff-rise', ...o.rise}],
  overlay: ({sec}) =>
    sec < o.rise.end ? null : (
      <div style={{position: 'absolute', left: (RULER_X + 14) * G, top: (SUMMIT_Y - 9) * G, ...text(56, 'cream'), textShadow: outline('ink', 6)}}>4,6 m</div>
    ),
});

/** S3 (beat 03): « Talofa ! » from Funafuti, then the eight islands, then the ninth. */
export const eightScene = (o: {eightAt: number; nineAt: number}): Scene => ({
  id: 'tuvalu:eight',
  draw: (ctx, e) => drawEight(ctx, e, o.eightAt, o.nineAt),
  spans: () => [
    {what: 'eight-blink', start: o.eightAt, end: o.eightAt + BLINK},
    {what: 'nine-blink', start: o.nineAt, end: o.nineAt + BLINK},
  ],
  overlay: ({sec}) => (
    <>
      <Tag sec={sec} at={o.nineAt} x={146} y={176} label="+1 ?" size={84} />
    </>
  ),
});

/** S4 (beat 04): Fongafale from above; OCÉAN and LAGON labels pop on their words. */
export const fongafaleScene = (o: {oceanAt: number; lagoonAt: number}): Scene => ({
  id: 'tuvalu:fongafale',
  draw: (ctx, e) => drawFongafale(ctx, e),
  overlay: ({sec}) => (
    <>
      <Tag sec={sec} at={o.oceanAt} x={138} y={92} label="OCÉAN" />
      <Tag sec={sec} at={o.lagoonAt} x={50} y={170} label="LAGON" />
    </>
  ),
});

/** S4 (beat 10): the sea rises over half of the islet during `flood`; gauge on the right. */
export const floodScene = (o: {flood: Span; zoom: Span}): Scene => ({
  id: 'tuvalu:flood',
  draw: (ctx, e) => {
    drawFongafale(ctx, e, o.flood, {span: o.zoom, to: 2.4});
    drawGauge(ctx, e, o.flood);
  },
  spans: () => [{what: 'flood', ...o.flood}, {what: 'zoom', ...o.zoom}],
  overlay: ({sec}) => <Tag sec={sec} at={o.flood.start} x={150} y={78} label="+20 à 30 cm" size={44} />,
});

/** S5 (beat 05): football on the runway in daylight (actors: Uto child + kids; the ball runs between two x). */
export const footballScene = (o: {ball: [number, number]}): Scene => ({
  id: 'tuvalu:runway-football',
  draw: (ctx, e) => {
    drawRunway(ctx, e, {mood: 'day', ball: o.ball});
    drawActors(ctx, e, 'r1');
  },
});

/** S5 (beat 06): sunset; the plane takes off during `plane`, then the net goes up and people walk in (actor walks). */
export const eveningScene = (o: {plane: Span; netAt: number}): Scene => ({
  id: 'tuvalu:runway-evening',
  draw: (ctx, e) => {
    drawRunway(ctx, e, {mood: 'dusk', plane: o.plane, netAt: o.netAt});
    drawActors(ctx, e, 'r1');
  },
  spans: () => [{what: 'plane-takeoff', ...o.plane}],
  sfx: () => [{at: o.plane.start, name: 'ship'}],
});

/** S6 (beat 07): Uto paddles in the lagoon; inventory slots fill at `items` times. */
export const lagoonScene = (o: {items: number[]}): Scene => ({
  id: 'tuvalu:lagoon',
  draw: (ctx, e) => {
    drawLagoonDay(ctx, e);
    inventory(ctx, e.sec, ITEMS, o.items);
  },
});
const ITEMS: Item[] = ['fish', 'coco', 'pulaka'];

/** S7 (beat 08): king tide, the water seeps up from the ground during `seep`; the pulaka slot greys at `greyAt`. */
export const tideScene = (o: {tide: Span; seep: Span; greyAt: number; shownAt: number}): Scene => ({
  id: 'tuvalu:tide',
  draw: (ctx, e) => {
    drawPulaka(ctx, e, o);
    inventory(ctx, e.sec, ITEMS, [o.shownAt, o.shownAt, o.shownAt], {slot: 2, at: o.greyAt});
  },
  spans: () => [{what: 'tide', ...o.tide}, {what: 'seep', ...o.seep}],
  overlay: ({sec}) => (
    <>
      <Tag sec={sec} at={o.tide.start} x={30} y={146} label="OCÉAN" size={52} />
      <Tag sec={sec} at={o.seep.start} x={112} y={182} label="EAU DE MER" size={52} />
    </>
  ),
});

/** Counter overlay of the ballot (beat 09): « 280 VISAS / AN » on the marquee, then 0 → 8 750 during `count`. */
const BallotOverlay: React.FC<{sec: number; visasAt: number; count: Span}> = ({sec, visasAt, count}) => {
  const n = Math.round(prog(sec, count) * 8750);
  const fmt = n.toLocaleString('fr-FR').replace(/\s/g, ' ');
  return (
    <>
      {sec >= visasAt && (
        <div style={{position: 'absolute', left: 70 * G, width: 40 * G, top: 112 * G, height: 9 * G, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(sec, visasAt)})`}}>
          <div style={{...labelText(22, 'ink')}}>280 VISAS / AN</div>
        </div>
      )}
      {sec >= count.start && (
        <div style={{position: 'absolute', left: MARGIN, width: CONTENT_W, top: 76 * G, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `scale(${pop(sec, count.start)})`}}>
          <div style={{...text(112, 'cream'), textShadow: outline('ink', 6)}}>{fmt} inscrits</div>
          <div style={{...text(52, 'sky2'), textShadow: outline('ink', 6)}}>sur 10 600 habitants</div>
        </div>
      )}
    </>
  );
};

/** S8 (beat 09): the ballot cabinet; actors with id `q<n>` (the queue) appear as the counter climbs. */
export const ballotScene = (o: {visasAt: number; count: Span}): Scene => ({
  id: 'tuvalu:ballot',
  draw: (ctx, e) => {
    drawBallot(ctx, e);
    const p = prog(e.sec, o.count);
    const queue = (e.beat.actors ?? []).filter((a) => a.id.startsWith('q'));
    const shown = new Set(queue.slice(0, Math.round(p * queue.length)).map((a) => a.id));
    drawActors(ctx, {...e, beat: {...e.beat, actors: (e.beat.actors ?? []).filter((a) => !a.id.startsWith('q') || shown.has(a.id))}}, 'nightB');
  },
  spans: () => [{what: 'counter', ...o.count}],
  overlay: ({sec}) => <BallotOverlay sec={sec} visasAt={o.visasAt} count={o.count} />,
});

/** S9 (beat 11): the sea climbs the beach, freezes on PAUSE, the Constitution unrolls above Uto. */
export const constitutionScene = (o: {rise: Span; pauseAt: number; unroll: Span}): Scene => ({
  id: 'tuvalu:constitution',
  draw: (ctx, e) => {
    drawShore(ctx, e, o);
    drawActors(ctx, e, 'sandShade');
  },
  spans: () => [
    {what: 'sea-rise', ...o.rise},
    {what: 'scroll-unroll', ...o.unroll},
  ],
  overlay: ({sec}) =>
    sec < o.unroll.end ? null : (
      <div style={{position: 'absolute', left: (SCROLL.x - SCROLL.w / 2) * G, width: SCROLL.w * G, top: (SCROLL.y + 6) * G, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${pop(sec, o.unroll.end)})`}}>
        <div style={{...labelText(26, 'sep1')}}>CONSTITUTION</div>
        <div style={{...text(60, 'ink'), marginTop: 6}}>à perpétuité</div>
      </div>
    ),
});

/** Save bar (beat 12): « SAUVEGARDE EN COURS… » then « SAUVEGARDÉ ». */
const SaveBar: React.FC<{sec: number; copy: Span}> = ({sec, copy}) => {
  if (sec < copy.start) return null;
  const p = prog(sec, copy);
  const done = p >= 1;
  return (
    <div style={{position: 'absolute', left: MARGIN, width: 98 * G - MARGIN, top: 182 * G, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <div style={{...labelText(30, 'cream'), textShadow: outline('ink', 4)}}>{done ? 'SAUVEGARDÉ !' : 'SAUVEGARDE EN COURS…'}</div>
      <div style={{width: '100%', height: 30, boxSizing: 'border-box', border: `6px solid ${col('cream')}`, backgroundColor: col('ink'), position: 'relative'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.round(p * 20) * 5}%`, backgroundColor: col('lagoonLight')}} />
      </div>
    </div>
  );
};

/** S3 (beat 12): the archipelago is copied island by island during `copy`. */
export const saveScene = (o: {copy: Span}): Scene => ({
  id: 'tuvalu:save',
  draw: (ctx, e) => drawDigital(ctx, e, o.copy),
  spans: () => [{what: 'digital-copy', ...o.copy}],
  overlay: ({sec}) => <SaveBar sec={sec} copy={o.copy} />,
});

/** S6 sunset (beat 13): old Uto fishing knee-deep. */
export const sunsetScene = (): Scene => ({id: 'tuvalu:sunset', draw: drawLagoonSunset});
