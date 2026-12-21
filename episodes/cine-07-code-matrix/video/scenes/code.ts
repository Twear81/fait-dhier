/** Le code plein cadre et le chiffre en miroir : beats 06 et 07. Les temps sont en secondes absolues. */
import {aRect, Ctx, easeInOut, hash2, rect, W} from '../../../../engine/core/pixel/draw';
import {ambient, vignette} from '../../../../engine/core/scenes/shapes';
import type {Scene} from '../../../../engine/core/types';
import {glyphs} from '../../../../engine/themes/cinema';
import {kana} from './kana';
import './palette';
import {codeRain, prog} from './props';

/** Bas du champ de code : au-dessus des sous-titres. */
const BOTTOM = 198;

/**
 * Le champ de code : des lignes qui défilent (`shift` en px), l'ensemble tourné de `angle` radians autour du centre.
 * Seules les positions tournent, les caractères restent droits (pixels nets) : à -90°, les lignes deviennent une pluie.
 */
const field = (ctx: Ctx, shift: number, angle: number) => {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const STEP = 8;
  const SPAN = 320;
  for (let row = 0; row < 34; row++) {
    const v = row * 9 - 150 + Math.floor(hash2(row, 71) * 3);
    const off = Math.floor(hash2(row, 72) * 40);
    const len = 7 + Math.floor(hash2(row, 73) * 10);
    const period = len + 3 + Math.floor(hash2(row, 74) * 8);
    const speed = 0.8 + hash2(row, 75) * 0.5;
    for (let i = 0; i < SPAN / STEP; i++) {
      const phase = (i + off) % period;
      if (phase >= len) continue;
      const u = ((((i * STEP - shift * speed) % SPAN) + SPAN) % SPAN) - SPAN / 2;
      const x = Math.round(W / 2 + u * cos - v * sin);
      const y = Math.round(115 + u * sin + v * cos);
      if (x < -6 || x > W || y < 0 || y + 5 > BOTTOM) continue;
      ctx.globalAlpha = phase === 0 ? 1 : Math.max(0.2, 1 - phase / len);
      const k = phase === 0 ? 'mxGlow' : phase < len / 2 ? 'mxGreen' : 'mxDim';
      const h = hash2(i + off, row + 76);
      if (h > 0.84) glyphs(ctx, '01245'[Math.floor(h * 97) % 5], x + 1, y, k);
      else kana(ctx, Math.floor(h * 997), x, y, k, 1, hash2(row, i + 77) > 0.5);
      ctx.globalAlpha = 1;
    }
  }
  ctx.globalAlpha = 1;
};

/** Beat 06 : le code défile de côté ; à `turn`, l'ensemble pivote d'un quart de tour (jusqu'à `fall`) et tombe en pluie. */
export const turnScene = (o: {turn: number; fall: number}): Scene => ({
  id: 'mx:turn',
  draw: (ctx, e) => {
    rect(ctx, 'mxNight', 0, 0, W, 320);
    const q = easeInOut(prog(e.sec, o.turn, o.fall - o.turn));
    field(ctx, Math.round((e.sec - e.beat.start) * 38), (-Math.PI / 2) * q);
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'quart de tour du code', start: o.turn, end: o.fall}],
});

/** Le « 4 » géant, 7 × 11 : son miroir se voit du premier coup d'œil. */
const FOUR = ['....XX.', '...XXX.', '..XXXX.', '.XX.XX.', 'XX..XX.', 'XX..XX.', 'XXXXXXX', 'XXXXXXX', '....XX.', '....XX.', '....XX.'];

/** Le chiffre retourné comme une feuille : `sx` de 1 (à l'endroit) à -1 (en miroir), centré en (cx, y). */
const flipDigit = (ctx: Ctx, cx: number, y: number, cell: number, sx: number) => {
  const half = 4.5 * cell;
  const w = Math.max(1, Math.round(half * Math.abs(sx)));
  aRect(ctx, 'mxDim', 0.35, cx - w, y - cell, w * 2, 13 * cell); // la feuille
  rect(ctx, 'mxGreen', cx - w, y - cell, w * 2, 1);
  rect(ctx, 'mxGreen', cx - w, y + 12 * cell - 1, w * 2, 1);
  for (const [k, off] of [['mxGreen', 2], ['mxGlow', 0]] as const) {
    FOUR.forEach((row, j) =>
      [...row].forEach((c, i) => {
        if (c !== 'X') return;
        const a = Math.round(cx + (i - 3.5) * cell * sx);
        const b = Math.round(cx + (i - 2.5) * cell * sx);
        rect(ctx, k, Math.min(a, b) + off, y + j * cell + off, Math.abs(b - a), cell);
      }),
    );
  }
};

/** Les petits chiffres autour, qui se retournent à leur tour : [x, y, chiffre]. */
const SMALL: [number, number, string][] = [
  [16, 96, '2'],
  [152, 108, '5'],
  [20, 158, '5'],
  [150, 166, '1'],
];

/** Beat 07 : un chiffre vert géant ; à `flip` (« à l'envers »), il se retourne en miroir ; à `others`, les autres suivent. */
export const mirrorScene = (o: {flip: number; others: number}): Scene => ({
  id: 'mx:mirror',
  draw: (ctx, e) => {
    codeRain(ctx, ambient(100, e.sec), BOTTOM, BOTTOM);
    rect(ctx, 'mxNight', 0, BOTTOM, W, 320 - BOTTOM);
    flipDigit(ctx, W / 2, 92, 8, Math.cos(Math.PI * easeInOut(prog(e.sec, o.flip, 0.45))));
    SMALL.forEach(([x, y, d], i) => {
      const sx = Math.cos(Math.PI * easeInOut(prog(e.sec, o.others + i * 0.2, 0.3)));
      const w = 3 * 4 * Math.abs(sx);
      ctx.save();
      ctx.translate(x + 6, y);
      ctx.scale(sx < 0 ? -1 : 1, 1);
      if (w >= 3) glyphs(ctx, d, -6, 0, 'mxGlow', Math.max(1, Math.round(w / 3)));
      ctx.restore();
    });
    vignette(ctx, 0.25);
  },
  spans: () => [
    {what: 'chiffre retourné', start: o.flip, end: o.flip + 0.45},
    {what: 'petits chiffres retournés', start: o.others, end: o.others + 0.9},
  ],
  sfx: () => [{at: o.flip + 0.2, name: 'pop'}],
});
