/** Scenes unique to this episode (Tuvalu). */
import React from 'react';
import {drawActors} from '../../../../engine/core/scenes/actors';
import {outline, text} from '../../../../engine/core/typography';
import type {Scene} from '../../../../engine/core/types';
import {drawRuler, RULER_X, SUMMIT_Y} from './ruler';
import './skin';

type Span = {start: number; end: number};
const G = 6; // grid → 1080x1920 pixels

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
