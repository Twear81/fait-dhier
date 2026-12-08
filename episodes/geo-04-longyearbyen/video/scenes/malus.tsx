/**
 * Barre de malus (fil secondaire du « mode extrême ») : 7 cases en haut de la zone d'action, remplies au fil de la vie
 * par une icône barrée de rouge, et un ruban « MALUS · … » sous la barre pendant ~1,5 s à chaque nouveau malus.
 * Dessinée dans l'overlay des scènes de l'épisode, sans toucher au HUD du core.
 */
import React from 'react';
import {clamp} from '../../../../engine/core/pixel/draw';
import {limit} from '../../../../engine/core/timing';
import {labelText, text, CANVAS, CX, U, ZONE} from '../../../../engine/core/typography';
import {PixelBox, PixelSprite} from '../../../../engine/core/ui/PixelParts';
import {popScale} from '../../../../engine/core/ui/GameUi';
import type {Beat, Scene} from '../../../../engine/core/types';
import {MALUS_ICONS} from './props';

/** `ribbon: false`: la case se remplit sans ruban (la scène montre déjà le malus) */
export type Malus = {at: number; icon: keyof typeof MALUS_ICONS; label: string; ribbon?: false};

const SLOTS = 7;
const SLOT = 80;
const GAP = 32;
const X0 = (CANVAS.w - (SLOTS * SLOT + (SLOTS - 1) * GAP)) / 2;
const Y0 = ZONE.action.y + 2 * U;
const RIBBON_Y = Y0 + SLOT + 4 * U;
const RIBBON_DUR = 1.5;
const POP = 0.27;

/** Icône 9x9 avec la barre rouge en diagonale (bas-gauche → haut-droite, 2 px d'épaisseur). */
const slashed = (rows: string[]) =>
  rows.map((r, y) => [...r].map((c, x) => (x + y === 8 || x + y === 9 ? 'r' : c)).join(''));

const ribbonDur = (b: Pick<Beat, 'end'>, at: number) => Math.min(RIBBON_DUR, limit(b) - at);

const MalusBar: React.FC<{items: Malus[]; sec: number}> = ({items, sec}) => (
  <>
    {Array.from({length: SLOTS}, (_, i) => {
      const m = items[i];
      const on = m && sec >= m.at;
      const t = on ? clamp((sec - m.at) / POP) : 0;
      return (
        <PixelBox key={i} x={X0 + i * (SLOT + GAP)} y={Y0} w={SLOT} h={SLOT} fill="ink" border={on ? 'roofRed' : 'r1'} shadow={false} style={{opacity: on ? 1 : 0.75}}>
          {on && (
            <div style={{position: 'absolute', left: (SLOT - 54) / 2, top: (SLOT - 54) / 2, transform: `scale(${popScale(t)})`}}>
              <PixelSprite rows={slashed(MALUS_ICONS[m.icon])} legend={{x: 'cream', r: 'roofRed'}} scale={6} outline={false} />
            </div>
          )}
        </PixelBox>
      );
    })}
  </>
);

const Ribbon: React.FC<{m: Malus; dur: number; sec: number}> = ({m, dur, sec}) => {
  const t = sec - m.at;
  if (t < 0 || t > dur) return null;
  const inT = clamp(t / POP);
  const out = clamp((t - (dur - 0.2)) / 0.2);
  const w = 7 * (SLOT + GAP) - GAP;
  const h = 15 * U;
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${popScale(inT)}, ${1 - out})`, transformOrigin: `${CX}px ${RIBBON_Y + h / 2}px`}}>
      <PixelBox x={CX - w / 2} y={RIBBON_Y} w={w} h={h} fill="roofRed" border="redShade">
        <div style={{...labelText(28, 'cream'), position: 'absolute', left: 0, width: w, textAlign: 'center', top: 2 * U}}>MALUS</div>
        <div style={{...text(64, 'cream'), position: 'absolute', left: 0, width: w, textAlign: 'center', top: 6 * U, lineHeight: 1}}>{m.label}</div>
      </PixelBox>
    </div>
  );
};

/**
 * Ajoute la barre de malus à une scène : `items` = tous les malus de l'épisode (dans l'ordre des cases).
 * Les malus qui tombent dans le beat ont leur ruban, leur `bleep` et leur span (vérifié par `npm run check`).
 */
export const withMalus = (items: Malus[]) => (scene: Scene): Scene => {
  const inBeat = (b: Beat) => items.filter((m) => m.at >= b.start && m.at < b.end);
  const ribbons = (b: Beat) => inBeat(b).filter((m) => m.ribbon !== false);
  const Inner = scene.overlay;
  return {
    ...scene,
    spans: (b) => [...(scene.spans?.(b) ?? []), ...ribbons(b).map((m) => ({what: `malus:${m.icon}`, start: m.at, end: m.at + ribbonDur(b, m.at)}))],
    sfx: (b) => [...(scene.sfx?.(b) ?? []), ...inBeat(b).map((m) => ({at: m.at, name: 'bleep' as const}))],
    overlay: ({beat, sec}) => (
      <>
        {Inner && <Inner beat={beat} sec={sec} />}
        <MalusBar items={items} sec={sec} />
        {ribbons(beat).map((m) => <Ribbon key={m.icon} m={m} dur={ribbonDur(beat, m.at)} sec={sec} />)}
      </>
    ),
  };
};
