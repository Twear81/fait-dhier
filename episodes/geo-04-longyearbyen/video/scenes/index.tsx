/** Scènes propres à cet épisode (Longyearbyen, « mode extrême »). */
import React from 'react';
import {clamp} from '../../../../engine/core/pixel/draw';
import {PLAY} from '../../../../engine/core/sprites/props';
import {labelText, text, CONTENT_W, MARGIN, U, ZONE} from '../../../../engine/core/typography';
import {PixelBox, PixelSprite} from '../../../../engine/core/ui/PixelParts';
import {popScale} from '../../../../engine/core/ui/GameUi';
import type {Scene} from '../../../../engine/core/types';
import {drawTown} from './town';
import './palette';
import './skin';

export type Span = {start: number; end: number};
const prog = (sec: number, s: Span) => clamp((sec - s.start) / (s.end - s.start));

/** Tête de mort pixel 7x7 (menu de difficulté, GAME OVER). */
export const SKULL = ['.XXXXX.', 'XXXXXXX', 'XoXXXoX', 'XoXXXoX', 'XXXoXXX', '.XXXXX.', '.X.X.X.'];

const LEVELS = ['FACILE', 'NORMAL', 'DIFFICILE', 'EXTRÊME'];

/** Overlay du menu de difficulté : le curseur descend ligne par ligne pendant `steps`, EXTRÊME est choisi à `pickAt`. */
const DifficultyMenu: React.FC<{sec: number; f: number; steps: Span; pickAt: number}> = ({sec, f, steps, pickAt}) => {
  if (sec < steps.start - 0.25) return null;
  const inT = clamp((sec - (steps.start - 0.25)) / 0.27);
  const hover = sec >= pickAt ? 3 : Math.min(3, Math.floor(prog(sec, steps) * 4));
  const picked = sec >= pickAt;
  const flash = picked && Math.floor((sec - pickAt) * 6) % 2 === 0 && sec - pickAt < 0.6;
  const w = CONTENT_W - 12 * U;
  const x = MARGIN + 6 * U;
  const y = ZONE.action.y + 6 * U;
  const rowH = 14 * U;
  const top = 12 * U;
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${popScale(inT)})`, transformOrigin: `${x + w / 2}px ${y + 300}px`}}>
      <PixelBox x={x} y={y} w={w} h={top + rowH * 4 + 4 * U} fill="ink" border="polarIce">
        <div style={{...labelText(32, 'polarIce'), position: 'absolute', left: 0, width: w, textAlign: 'center', top: 4 * U}}>CHOISIS TA DIFFICULTÉ</div>
        {LEVELS.map((l, i) => {
          const extreme = i === 3;
          const on = hover === i;
          const rowY = top + i * rowH;
          return (
            <div key={l} style={{position: 'absolute', left: 4 * U, width: w - 8 * U, top: rowY, height: rowH - 2 * U}}>
              {extreme && picked && (
                <PixelBox x={0} y={0} w={w - 8 * U} h={rowH - 2 * U} fill={flash ? 'cream' : 'roofRed'} border={flash ? 'cream' : 'redShade'} shadow={false} />
              )}
              <div style={{
                ...text(104, extreme ? (picked ? (flash ? 'roofRed' : 'cream') : 'roofRed') : 'cream'),
                position: 'absolute', left: 0, width: w - 8 * U, textAlign: 'center', top: 0, lineHeight: `${rowH - 2 * U}px`,
                opacity: on || picked && extreme ? 1 : 0.45,
              }}>{l}</div>
              {on && !picked && f % 12 < 8 && (
                <div style={{position: 'absolute', left: 4 * U, top: (rowH - 2 * U - 72) / 2}}>
                  <PixelSprite rows={PLAY} legend={{X: 'accent'}} scale={8} outline={false} />
                </div>
              )}
              {extreme && picked && [6 * U, w - 8 * U - 6 * U - 7 * 9].map((sx) => (
                <div key={sx} style={{position: 'absolute', left: sx, top: (rowH - 2 * U - 63) / 2}}>
                  <PixelSprite rows={SKULL} legend={{X: flash ? 'roofRed' : 'cream', o: 'ink'}} scale={9} outline={false} />
                </div>
              ))}
            </div>
          );
        })}
      </PixelBox>
    </div>
  );
};

/**
 * S1 (beat 01, accroche) : écran de sélection de la difficulté, devant la rue de Longyearbyen assombrie (nuit polaire, aurore).
 * Le curseur descend FACILE → NORMAL → DIFFICILE → EXTRÊME pendant `steps`, EXTRÊME clignote en rouge à `pickAt`.
 */
export const difficultyScene = (o: {steps: Span; pickAt: number}): Scene => ({
  id: 'longyearbyen:difficulty',
  draw: (ctx, e) => drawTown(ctx, e, {dim: 0.45}),
  spans: () => [
    {what: 'menu-cursor', ...o.steps},
    {what: 'extreme-flash', start: o.pickAt, end: o.pickAt + 0.6},
  ],
  sfx: () => [
    ...[1, 2, 3].map((i) => ({at: o.steps.start + ((o.steps.end - o.steps.start) * i) / 4, name: 'select' as const})),
    {at: o.pickAt, name: 'pop' as const},
  ],
  overlay: ({sec}) => <DifficultyMenu sec={sec} f={Math.round(sec * 30)} steps={o.steps} pickAt={o.pickAt} />,
});
