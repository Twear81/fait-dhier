/** Beats 02 à 04 : le trône à l'atelier, la cape qui devient tapis. */
import {Ctx, clamp, ellipse, hash2, line, rect, W} from '../../../../engine/core/pixel/draw';
import {vignette} from '../../../../engine/core/scenes/shapes';
import type {PalKey} from '../../../../engine/core/palette';
import type {Scene} from '../../../../engine/core/types';
import {FLOOR, uto, workshop} from './common';

/** Une lame d'épée : de (x0, y0), la garde, vers la pointe (x1, y1). */
const sword = (ctx: Ctx, x0: number, y0: number, x1: number, y1: number, k: PalKey) => {
  for (let i = -1; i <= 2; i++) line(ctx, i === -1 || i === 2 ? 'ink' : k, x0 + i, y0, x1 + Math.max(0, i), y1);
  rect(ctx, 'oilskinShade', x0 - 3, y0 - 1, 8, 2);
};

/** Le trône d'épées : dossier en ogive hérissé, accoudoirs, marches. (cx, base) */
export const throne = (ctx: Ctx, cx: number, base: number) => {
  for (let i = 0; i < 13; i++) {
    const d = i - 6;
    const tipX = cx + d * 8 + (i % 2) * 2;
    const tipY = base - 108 + Math.abs(d) * 8 + (i % 3) * 4;
    sword(ctx, cx + d * 4, base - 42, tipX, tipY, i % 2 ? 'metal1' : 'metal2');
  }
  rect(ctx, 'metal2', cx - 20, base - 62, 40, 34);
  for (let x = -18; x < 20; x += 5) rect(ctx, x % 2 ? 'stage3' : 'metal1', cx + x, base - 60, 2, 30);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 4; k++) sword(ctx, cx + s * (22 + k * 5), base - 4, cx + s * (19 + k * 7), base - 46 + k * 4, k % 2 ? 'metal2' : 'metal1');
    rect(ctx, 'ink', cx + s * 30 - 11, base - 37, 22, 6);
    rect(ctx, 'metal1', cx + s * 30 - 10, base - 36, 20, 2);
  }
  rect(ctx, 'metal2', cx - 24, base - 30, 48, 8);
  rect(ctx, 'metal1', cx - 24, base - 30, 48, 2);
  rect(ctx, 'r1', cx - 40, base - 12, 80, 6);
  rect(ctx, 'r2', cx - 48, base - 6, 96, 6);
};

/** Beat 02 : Uto dépoussière le trône. */
export const atelierScene = (o: {blow: number}): Scene => ({
  id: 'gt:atelier',
  draw: (ctx, e) => {
    workshop(ctx);
    throne(ctx, 104, FLOOR + 4);
    uto(ctx, e, 36, FLOOR + 6, {tool: 'brush'});
    const k = (e.sec - o.blow) / 0.9;
    if (k > 0 && k < 1) {
      ctx.globalAlpha = 1 - k;
      for (let i = 0; i < 22; i++) rect(ctx, 'wallShade', 56 + hash2(i, 1) * 50 * k + k * 8, FLOOR - 24 - hash2(i, 2) * 40 * k, 3, 3);
      ctx.globalAlpha = 1;
    }
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'poussière', start: o.blow, end: o.blow + 0.9}],
});

/** Une touffe de fourrure : petits traits clairs. */
const fur = (ctx: Ctx, x0: number, y0: number, w: number, h: number, n: number) => {
  for (let i = 0; i < n; i++) rect(ctx, i % 3 ? 'r2' : 'r1', Math.round(x0 + hash2(i, 5) * w), Math.round(y0 + hash2(i, 6) * h), 1, 3);
};

/** Beats 03 et 04 : la grande cape sur son mannequin ; elle tombe à plat (`fall`), Uto la rase (`shave`). */
export const capeScene = (o: {fall?: number; shave?: number} = {}): Scene => {
  const fall = o.fall ?? 1e9;
  const shave = o.shave ?? 1e9;
  return {
    id: 'gt:cape',
    draw: (ctx, e) => {
      workshop(ctx);
      const k = clamp((e.sec - fall) / 0.45);
      if (k < 1) {
        // le mannequin reste, la cape glisse
        rect(ctx, 'wood1', 88, 90, 4, FLOOR - 90);
        ellipse(ctx, 'wood1', 90, 86, 7, 8);
        rect(ctx, 'wood3', 70, FLOOR - 3, 40, 4);
        const top = Math.round(96 + k * k * 78);
        for (let y = top; y < FLOOR; y++) {
          const t = (y - top) / (FLOOR - top);
          const hw = Math.round(26 + t * (20 + k * 24));
          rect(ctx, 'ink', 90 - hw - 1, y, hw * 2 + 2, 1);
          rect(ctx, 'r3', 90 - hw, y, hw * 2, 1);
          for (const f of [-0.55, -0.15, 0.3, 0.68]) rect(ctx, 'ink', Math.round(90 + f * hw), y, 3, 1);
        }
        // le col de fourrure et les sangles
        const collar = Math.round(98 + k * k * 76);
        ellipse(ctx, 'ink', 90, collar, 35, 15);
        ellipse(ctx, 'r3', 90, collar, 34, 14);
        fur(ctx, 62, collar - 11, 54, 20, 110);
        line(ctx, 'wood2', 70, collar + 6, 104, collar + 34);
        line(ctx, 'wood2', 110, collar + 6, 76, collar + 34);
      } else {
        // le tapis à plat : une peau de mouton teinte, aux bords en touffes
        const blob = (k: PalKey, g: number) => {
          ellipse(ctx, k, 90, 174, 66 + g, 19 + g);
          for (let i = 0; i < 26; i++) {
            const a = (i / 26) * Math.PI * 2;
            ellipse(ctx, k, Math.round(90 + Math.cos(a) * 66), Math.round(174 + Math.sin(a) * 18), 7 + (i % 3) * 2 + g, 5 + (i % 2) + g);
          }
        };
        blob('r4', 1);
        blob('r3', 0);
        fur(ctx, 32, 158, 116, 30, 300);
        const p = clamp((e.sec - shave) / 1.1);
        if (p > 0) {
          const x = Math.round(40 + p * 100);
          rect(ctx, 'wood2', 40, 162, x - 40, 14);
          for (let i = 0; i < x - 40; i += 3) rect(ctx, 'wood1', 40 + i, 164 + (i % 9), 1, 2);
          if (p < 1) for (let i = 0; i < 16; i++) rect(ctx, 'r1', x - 6 - hash2(i, e.f) * 24, 160 - hash2(e.f, i) * 26, 2, 3);
        }
        uto(ctx, e, Math.round(26 + p * 100), FLOOR + 6, {tool: 'shaver', walk: p > 0 && p < 1});
      }
      vignette(ctx, 0.25);
    },
    spans: () => (o.fall ? [{what: 'chute', start: fall, end: fall + 0.45}, {what: 'rasage', start: shave, end: shave + 1.1}] : []),
    sfx: () => (o.fall ? [{at: fall + 0.4, name: 'pop'}] : []),
  };
};
