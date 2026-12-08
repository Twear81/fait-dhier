/** Scènes propres à cet épisode (Longyearbyen, « mode extrême »). */
import React from 'react';
import {clamp, Ctx, easeOut, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import {drawActors} from '../../../../engine/core/scenes/actors';
import {gull} from '../../../../engine/core/scenes/shapes';
import {PLAY} from '../../../../engine/core/sprites/props';
import {labelText, outline, text, CANVAS, CONTENT_W, CX, MARGIN, U, ZONE} from '../../../../engine/core/typography';
import {PixelBox, PixelSprite} from '../../../../engine/core/ui/PixelParts';
import {popScale} from '../../../../engine/core/ui/GameUi';
import type {Env, Scene} from '../../../../engine/core/types';
import {mapScene, MapTarget, plane, PLANE_W} from '../../../../engine/themes/geographie';
import {bear, bearSign, cat, coffin, dog, shovel, SKULL, snowmobile, tent, urn} from './props';
import {
  ACTIVE_BOTTOM, CEMETERY_C, drawAirstrip, drawCemetery, drawSection, drawTown, GROUND, Mood, onScreen, SECTION_Y, slopeY, snowGround, STREET, stiltHouse, zoomAt,
} from './town';
import './palette';
import './skin';

export {withMalus} from './malus';
export type {Malus} from './malus';

export type Span = {start: number; end: number};
const prog = (sec: number, s: Span) => clamp((sec - s.start) / (s.end - s.start));
const G = 6; // grille → pixels 1080x1920
const pop = (sec: number, at: number) => popScale(clamp((sec - at) / 0.27));
/** ombre portée des acteurs sur la neige */
const SHADE = 'polarIceDeep';
/** zoom entier des plans de rue et de piste (personnages lisibles) */
const Z = 2;

/** Petite étiquette dans la zone d'action, centrée sur le point de grille (x, y), qui apparaît à `at`. */
const Tag: React.FC<{sec: number; at: number; x: number; y: number; label: string; size?: number; color?: string}> = ({sec, at, x, y, label, size = 52, color = 'cream'}) =>
  sec < at ? null : (
    <div style={{position: 'absolute', left: x * G, top: y * G, transform: `translate(-50%, -50%) scale(${pop(sec, at)})`, ...text(size, color), textShadow: outline('ink', 6), whiteSpace: 'nowrap'}}>{label}</div>
  );

/* ================================================================== S1 · menu de difficulté (01) */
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
                opacity: on || (picked && extreme) ? 1 : 0.45,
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

/* ================================================================== S2 · carte → Svalbard → pôle (02) */
/** échelle de fin du zoom (px de grille par degré) : la Norvège en bas, le Spitsberg au centre, le pôle en haut */
const MAP_SCALE = 6;
const POLE_Y = 150 - Math.round((90 - 78.2) * MAP_SCALE);

/**
 * S2 (beat 02) : zoom de la carte du monde jusqu'au Svalbard (kit Géo), puis la carte reste figée et un pointillé monte
 * jusqu'au pôle Nord pendant `line`. `zoom` en secondes relatives au beat, `line` en secondes absolues.
 */
export const poleMapScene = (o: {target: MapTarget; from: MapTarget; zoom: Span; line: Span}): Scene => {
  const map = mapScene({zoom: o.zoom, target: o.target, from: o.from, marker: 'land', snowAbove: 66, maxScale: MAP_SCALE, then: () => undefined});
  return {
    id: 'longyearbyen:pole-map',
    draw: (ctx, e) => {
      // pas de bascule vers une autre scène : la carte reste sur sa dernière image de zoom
      map.draw(ctx, e.lt < o.zoom.end ? e : {...e, lt: o.zoom.end - 0.5 / e.fps});
      const p = prog(e.sec, o.line);
      if (p <= 0) return;
      const y0 = 126;
      const y1 = Math.round(y0 - (y0 - POLE_Y - 2) * easeOut(p));
      for (let y = y0; y > y1; y -= 4) rect(ctx, 'cream', 90, y - 2, 1, 2);
      if (p >= 1) {
        // le pôle : un petit drapeau planté dans la banquise
        rect(ctx, 'snow2', 84, POLE_Y + 1, 13, 2);
        rect(ctx, 'r3', 90, POLE_Y - 8, 1, 9);
        rect(ctx, 'roofRed', 91, POLE_Y - 8, 5, 3);
      }
    },
    spans: (b) => [
      {what: 'map-zoom', start: b.start + o.zoom.start, end: b.start + o.zoom.end},
      {what: 'pole-line', ...o.line},
    ],
    overlay: ({sec}) => (
      <>
        <Tag sec={sec} at={o.line.end} x={90} y={POLE_Y - 14} label="PÔLE NORD" size={64} />
        <Tag sec={sec} at={o.line.start + 0.2} x={122} y={104} label="1 300 km" size={60} color="accent" />
      </>
    ),
  };
};

/* ================================================================== S3 · la piste (03, 14) */
const STRIP_Y = 193;

/**
 * S3a (beat 03) : nuit polaire sur la piste. L'avion se pose pendant `land` (de droite à gauche, il ralentit), puis la
 * mère et Uto bébé en descendent à `outAt` (les acteurs ne sont dessinés qu'à partir de là).
 */
export const arrivalScene = (o: {land: Span; outAt: number}): Scene => ({
  id: 'longyearbyen:arrival',
  draw: (ctx, e) => {
    drawAirstrip(ctx, e, 'night', {zoom: Z}, () => {
      const p = easeOut(prog(e.sec, o.land));
      plane(ctx, 150 - (150 - 78) * p, STRIP_Y, e.f, {shadow: STRIP_Y, streaks: p < 0.9});
      if (e.sec >= o.outAt) drawActors(ctx, e, SHADE);
    });
  },
  spans: () => [{what: 'plane-landing', ...o.land}],
  sfx: () => [{at: o.land.start, name: 'ship'}],
});

/** Clôture de la piste au premier plan, avec l'écharpe orange d'Uto nouée à un poteau (beat 14). */
const fenceWithScarf = (ctx: Ctx, e: Env) => {
  for (let x = 2; x < W; x += 10) rect(ctx, 'wood3', x, 196, 1, 9);
  rect(ctx, 'r2', 0, 198, W, 1);
  rect(ctx, 'r2', 0, 202, W, 1);
  const x = 116;
  const sway = Math.round(Math.sin(e.sec * 3) * 1);
  rect(ctx, 'accent', x - 1, 197, 3, 2);
  rect(ctx, 'accentShade', x - 1, 199, 3, 1);
  for (let i = 0; i < 4; i++) rect(ctx, i % 2 ? 'accentShade' : 'accent', x + 2 + i * 2, 198 + Math.round(((i + 1) * sway) / 3), 2, 2);
};

/** S3b (beat 14) : pénombre bleue, l'avion décolle vers la gauche (vers le sud) pendant `takeoff`, l'écharpe reste sur la clôture. */
export const departureScene = (o: {takeoff: Span}): Scene => ({
  id: 'longyearbyen:departure',
  draw: (ctx, e) => {
    drawAirstrip(ctx, e, 'blue', {zoom: Z}, () => {
      const p = prog(e.sec, o.takeoff);
      if (p < 1) {
        const x = 96 - (96 - 45 + PLANE_W + 4) * p * p;
        const lift = Math.round(Math.max(0, p - 0.4) * 60);
        plane(ctx, x, STRIP_Y - lift, e.f, {shadow: lift < 8 ? STRIP_Y : undefined});
      }
      fenceWithScarf(ctx, e);
    });
  },
  spans: () => [{what: 'plane-takeoff', ...o.takeoff}],
  sfx: () => [{at: o.takeoff.start, name: 'ship'}],
});

/* ================================================================== S4 · la rue principale (04, 05, 06) */
/**
 * S4a (beat 04) : la rue en nuit polaire, Uto enfant devant. Un compteur « JOURS SANS SOLEIL » défile de 0 à 110 pendant `count`.
 */
export const polarNightScene = (o: {count: Span}): Scene => ({
  id: 'longyearbyen:polar-night',
  draw: (ctx, e) => {
    drawTown(ctx, e, {zoom: Z}, () => drawActors(ctx, e, SHADE));
  },
  spans: () => [{what: 'day-counter', ...o.count}],
  overlay: ({sec}) => {
    if (sec < o.count.start) return null;
    const n = Math.round(110 * prog(sec, o.count));
    const w = 60 * U;
    return (
      <div style={{position: 'absolute', inset: 0, transform: `scale(${pop(sec, o.count.start)})`, transformOrigin: `${CX}px ${134 * G}px`}}>
        <PixelBox x={CX - w / 2} y={120 * G} w={w} h={22 * U} fill="ink" border="polarIce">
          <div style={{...labelText(28, 'polarIce'), position: 'absolute', left: 0, width: w, textAlign: 'center', top: 2 * U}}>JOURS SANS SOLEIL</div>
          <div style={{...text(112, 'cream'), position: 'absolute', left: 0, width: w, textAlign: 'center', top: 6 * U, lineHeight: 1}}>{n}</div>
        </PixelBox>
      </div>
    );
  },
});

const PET_Y = 201;
const CAT_X = 108;

/**
 * S4b (beats 05 et 06) : Uto enfant entre un chien (à gauche) et un chat (à droite).
 * `banAt` (beat 06) : le chat est barré d'une croix rouge et s'en va ; `bird` : un oiseau traverse le ciel.
 */
export const petsScene = (o: {banAt?: number; bird?: Span} = {}): Scene => ({
  id: 'longyearbyen:pets',
  draw: (ctx, e) => {
    drawTown(ctx, e, {houses: STREET.filter((_, i) => i !== 3), zoom: Z}, () => pets(ctx, e, o));
  },
  spans: () => [
    ...(o.banAt !== undefined ? [{what: 'cat-leaves', start: o.banAt, end: o.banAt + 1.1}] : []),
    ...(o.bird ? [{what: 'bird', ...o.bird}] : []),
  ],
});
const pets = (ctx: Ctx, e: Env, o: {banAt?: number; bird?: Span}) => {
    dog(ctx, 58, PET_Y);
    const banned = o.banAt !== undefined && e.sec >= o.banAt;
    const away = banned ? clamp((e.sec - o.banAt! - 0.5) / 0.6) : 0;
    if (away < 1) {
      const cx = Math.round(CAT_X + away * 40);
      cat(ctx, cx, PET_Y, !banned);
      if (banned) {
        // croix rouge par-dessus le chat
        for (let i = -2; i <= 13; i++) {
          rect(ctx, 'roofRed', cx + i, PET_Y - 9 + Math.round(((i + 2) * 12) / 15), 2, 2);
          rect(ctx, 'roofRed', cx + i, PET_Y + 3 - Math.round(((i + 2) * 12) / 15), 2, 2);
        }
      }
    }
    if (o.bird) {
      const p = prog(e.sec, o.bird);
      if (p > 0 && p < 1) gull(ctx, 40 + 100 * p, 160 - Math.round(Math.sin(p * Math.PI) * 8), e.f);
    }
    drawActors(ctx, e, SHADE);
};

/* ================================================================== S5 · la sortie de la ville (07) */
/**
 * S5 (beat 07) : soleil de minuit au bout de la rue. Deux maisons à gauche, le panneau « ours polaire » qui marque la
 * limite de la ville, la motoneige d'Uto ado ; un ours traverse au loin pendant `bear`.
 */
export const townExitScene = (o: {bear: Span}): Scene => ({
  id: 'longyearbyen:exit',
  draw: (ctx, e) => {
    drawTown(ctx, e, {mood: 'midnight', houses: [[50, 20, 12, 'oilskin'], [72, 18, 15, 'roofGreen']], zoom: Z}, () => {
      const p = prog(e.sec, o.bear);
      if (p > 0) bear(ctx, Math.round(116 - 10 * p), 190, true);
      bearSign(ctx, 98, 199);
      snowmobile(ctx, 40, 197);
      drawActors(ctx, e, SHADE);
    });
  },
  spans: () => [{what: 'bear-walk', ...o.bear}],
});

/* ================================================================== S6 · la maison en coupe (08) */
const HOUSE_X = 82;
const HOUSE_W = 56;
const HOUSE_H = 24;
const LEGS = 8;

/**
 * S6 (beat 08) : vue en coupe, soleil de minuit. La maison d'Uto sur ses pilotis au-dessus du pergélisol.
 * `heat` : des ondes de chaleur descendent du plancher et se dissipent dans le vide sous la maison, sans toucher le sol.
 */
export const stiltScene = (o: {pilotisAt: number; heat: Span; frostAt: number}): Scene => ({
  id: 'longyearbyen:stilts',
  draw: (ctx, e) => {
    drawSection(ctx, e, 'midnight');
    stiltHouse(ctx, HOUSE_X, SECTION_Y, HOUSE_W, HOUSE_H, 'roofRed', true, LEGS);
    if (e.sec >= o.heat.start) {
      const t = e.sec - o.heat.start;
      const floor = SECTION_Y - LEGS;
      for (let i = 0; i < 6; i++) {
        const x = HOUSE_X - 20 + i * 8;
        const ph = (t * 1.6 + i * 0.37) % 1;
        const y = floor + 1 + Math.round(ph * (LEGS - 2));
        if (e.sec < o.heat.end || ph < 0.5) px(ctx, ph < 0.5 ? 'dusk1' : 'dusk2', x + Math.round(Math.sin((ph + i) * 6)), y);
      }
    }
    drawActors(ctx, e, 'polarIce');
  },
  spans: () => [{what: 'heat', ...o.heat}],
  overlay: ({sec}) => (
    <>
      <Tag sec={sec} at={o.pilotisAt} x={HOUSE_X} y={SECTION_Y + 5} label="PILOTIS" size={48} />
      <Tag sec={sec} at={o.frostAt} x={90} y={ACTIVE_BOTTOM + 15} label="PERGÉLISOL" size={64} />
    </>
  ),
});

/* ================================================================== S7 · la maison de retraite introuvable (09) */
/** panneau du terrain vide (coordonnées locales du premier plan) et sa position à l'écran */
const SIGN = {x: 80, y: 160, w: 42, h: 18};
const SIGN_S = onScreen(Z, SIGN.x, SIGN.y);

/** S7 (beat 09) : pénombre bleue, un terrain vide au milieu de la rue, un panneau « MAISON DE RETRAITE ? » ; Uto vieux devant. */
export const retirementScene = (o: {signAt: number}): Scene => ({
  id: 'longyearbyen:retirement',
  draw: (ctx, e) => {
    drawTown(ctx, e, {mood: 'blue', houses: STREET.filter((_, i) => i !== 3 && i !== 4), aurora: false, zoom: Z}, () => {
      // le terrain vide : neige sans traces, un panneau sur deux piquets
      rect(ctx, 'polarIce', 78, 184, 46, GROUND - 184);
      if (e.sec >= o.signAt) {
        rect(ctx, 'wood3', SIGN.x + 6, SIGN.y + SIGN.h, 1, GROUND - SIGN.y - SIGN.h);
        rect(ctx, 'wood3', SIGN.x + SIGN.w - 7, SIGN.y + SIGN.h, 1, GROUND - SIGN.y - SIGN.h);
        rect(ctx, 'wood2', SIGN.x - 1, SIGN.y - 1, SIGN.w + 2, SIGN.h + 2);
        rect(ctx, 'wall', SIGN.x, SIGN.y, SIGN.w, SIGN.h);
        rect(ctx, 'snow', SIGN.x - 1, SIGN.y - 2, SIGN.w + 2, 1);
      }
      drawActors(ctx, e, SHADE);
    });
  },
  overlay: ({sec}) =>
    sec < o.signAt ? null : (
      <div style={{position: 'absolute', left: SIGN_S.x * G, width: SIGN.w * Z * G, top: SIGN_S.y * G, height: SIGN.h * Z * G, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(sec, o.signAt)})`}}>
        <div style={{...text(76, 'ink'), lineHeight: 0.9}}>MAISON DE</div>
        <div style={{...text(76, 'ink'), lineHeight: 0.9}}>
          RETRAITE <span style={{...text(76, 'roofRed'), opacity: Math.floor(sec * 3) % 2 ? 0 : 1}}>?</span>
        </div>
      </div>
    ),
});

/* ================================================================== S8 · GAME OVER qui bugue (10) */
const GAME_OVER = 'GAME OVER';

/**
 * S8 (beat 10) : écran noir. « GAME OVER » s'écrit pendant `type`, se dérègle à `glitchAt` (pixels qui sautent),
 * puis le tampon « INDISPONIBLE » tombe à `refuseAt`.
 */
export const gameOverScene = (o: {type: Span; glitchAt: number; refuseAt: number}): Scene => {
  const glitchEnd = o.refuseAt + 0.3;
  return {
    id: 'longyearbyen:game-over',
    draw: (ctx, e) => {
      rect(ctx, 'ink', 0, 0, W, 320);
      if (e.sec >= o.glitchAt && e.sec < glitchEnd) {
        for (let i = 0; i < 14; i++) {
          const h = hash2(i, e.f);
          rect(ctx, i % 3 === 0 ? 'roofRed' : i % 3 === 1 ? 'aurora1' : 'nightC', Math.round(hash2(e.f, i) * W) - 20, 100 + Math.round(h * 90), 10 + Math.round(h * 50), 1 + (i % 2));
        }
      }
      // lignes de balayage (tout l'écran, fixes)
      for (let y = 0; y < 320; y += 3) line(ctx, 'nightA', 0, y, W - 1, y);
    },
    spans: () => [
      {what: 'game-over-type', ...o.type},
      {what: 'glitch', start: o.glitchAt, end: glitchEnd},
      {what: 'stamp', start: o.refuseAt, end: o.refuseAt + 0.27},
    ],
    overlay: ({sec}) => {
      const n = Math.round(GAME_OVER.length * prog(sec, o.type));
      const glitch = sec >= o.glitchAt && sec < glitchEnd;
      const f = Math.round(sec * 30);
      const jx = glitch ? Math.round((hash2(f, 3) - 0.5) * 6) * 6 : 0;
      const style = {...text(176, 'roofRed'), position: 'absolute' as const, left: 0, width: CANVAS.w, textAlign: 'center' as const, top: 125 * G, lineHeight: 1};
      return (
        <>
          {glitch && <div style={{...style, color: undefined, ...text(176, 'aurora1'), left: -jx - 12, opacity: 0.7}}>{GAME_OVER.slice(0, n)}</div>}
          <div style={{...style, left: jx, textShadow: outline('redShade', 6)}}>
            {GAME_OVER.slice(0, n)}
            {n < GAME_OVER.length && sec >= o.type.start && f % 10 < 6 ? '_' : ''}
          </div>
          {sec >= o.refuseAt && (
            <div style={{position: 'absolute', left: MARGIN + 8 * U, width: CONTENT_W - 16 * U, top: 160 * G, transform: `scale(${pop(sec, o.refuseAt)}) rotate(-5deg)`}}>
              <PixelBox x={0} y={0} w={CONTENT_W - 16 * U} h={18 * U} fill="ink" border="roofRed" shadow={false}>
                <div style={{...text(104, 'cream'), position: 'absolute', left: 0, width: CONTENT_W - 16 * U, textAlign: 'center', top: 2 * U, lineHeight: 1}}>INDISPONIBLE</div>
              </PixelBox>
              {[-10 * U, CONTENT_W - 16 * U + 2 * U].map((x) => (
                <div key={x} style={{position: 'absolute', left: x, top: 4 * U}}>
                  <PixelSprite rows={SKULL} legend={{X: 'cream', o: 'ink'}} scale={9} outline={false} />
                </div>
              ))}
            </div>
          )}
        </>
      );
    },
  };
};

/* ================================================================== S9 · le sol en coupe (11) */
const COFFIN_X = 90;

/**
 * S9 (beat 11) : coupe du sol en pénombre bleue. Un cercueil fermé descend dans la couche active pendant `drop`,
 * bute sur les blocs de pergélisol et rebondit à peine.
 */
export const groundScene = (o: {drop: Span; frostAt: number}): Scene => ({
  id: 'longyearbyen:ground',
  draw: (ctx, e) => {
    zoomAt(ctx, Z, 90, ACTIVE_BOTTOM, () => ground(ctx, e, o));
  },
  spans: () => [{what: 'coffin-drop', ...o.drop}, {what: 'coffin-bump', start: o.drop.end, end: o.drop.end + 0.2}],
  overlay: ({sec}) => <Tag sec={sec} at={o.frostAt} x={90} y={ACTIVE_BOTTOM + 16} label="PERGÉLISOL" size={72} />,
});
const ground = (ctx: Ctx, e: Env, o: {drop: Span}) => {
    drawSection(ctx, e, 'blue');
    const p = prog(e.sec, o.drop);
    const hit = e.sec >= o.drop.end && e.sec < o.drop.end + 0.2;
    const y = Math.round(SECTION_Y - 6 + (ACTIVE_BOTTOM - 1 - (SECTION_Y - 6)) * p * p) - (hit ? 1 : 0);
    if (p > 0) {
      // trou creusé dans la couche active au-dessus du cercueil
      rect(ctx, 'r3', COFFIN_X - 11, SECTION_Y - 4, 22, ACTIVE_BOTTOM - SECTION_Y + 4);
      coffin(ctx, COFFIN_X, y);
      if (hit) for (const dx of [-12, 12]) rect(ctx, 'snow', COFFIN_X + dx, ACTIVE_BOTTOM - 2, 2, 1);
    } else coffin(ctx, COFFIN_X, SECTION_Y - 6);
};

/* ================================================================== S10 · le cimetière (12, 13) */
const URN_X = 122;

/** S10a (beat 12) : le cimetière en pente ; une petite urne apparaît à part, en bas à droite, à `urnAt`. */
export const cemeteryScene = (o: {urnAt: number}): Scene => ({
  id: 'longyearbyen:cemetery',
  draw: (ctx, e) => {
    drawCemetery(ctx, e, {zoom: Z}, () => {
      if (e.sec < o.urnAt) return;
      const y = slopeY(URN_X) + 4;
      rect(ctx, 'snow2', URN_X - 4, y + 1, 9, 1);
      urn(ctx, URN_X, y);
    });
  },
  spans: () => [{what: 'urn-pop', start: o.urnAt, end: o.urnAt + 0.27}],
});

/**
 * S10b (beat 13) : la tente des chercheurs plantée en haut du cimetière, une pelle, une fiole qui scintille ;
 * l'étiquette « 1918 → 1998 » apparaît à `tagAt`.
 */
export const researchScene = (o: {tagAt: number}): Scene => ({
  id: 'longyearbyen:research',
  draw: (ctx, e) => {
    drawCemetery(ctx, e, {zoom: Z}, () => {
      tent(ctx, 136, slopeY(136) + 2);
      shovel(ctx, 124, slopeY(124) + 3);
      const vy = slopeY(110) + 4;
      rect(ctx, 'snow2', 109, vy - 4, 3, 4);
      rect(ctx, 'aurora1', 110, vy - 3, 1, 3);
      if (Math.floor(e.sec * 4) % 2) px(ctx, 'snow', 112, vy - 6);
      drawActors(ctx, e, SHADE);
    });
  },
  overlay: ({sec}) => <Tag sec={sec} at={o.tagAt} x={90} y={118} label="1918 → 1998" size={80} color="accent" />,
});

export {GROUND, slopeY, snowGround};
export type {Mood};
