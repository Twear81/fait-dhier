/** Beats 08 et 10 : la bobine à refaire, la réserve de têtes. */
import {clamp, easeInOut, ellipse, rect} from '../../../../engine/core/pixel/draw';
import {vignette} from '../../../../engine/core/scenes/shapes';
import {glyphs, glyphsWidth} from '../../../../engine/themes/cinema/scenes';
import type {Scene} from '../../../../engine/core/types';
import {FLOOR, uto, workshop} from './common';
import {headProfile, pike} from './heads';

/** Beat 08 : la bobine géante ; le tampon « À REFAIRE » s'abat (`stamp`). */
export const reelScene = (o: {stamp: number}): Scene => ({
  id: 'gt:reel',
  draw: (ctx, e) => {
    workshop(ctx);
    const cx = 90;
    const cy = 132;
    ellipse(ctx, 'ink', cx, cy, 56, 56);
    ellipse(ctx, 'metal2', cx, cy, 54, 54);
    ellipse(ctx, 'metal1', cx, cy, 49, 49);
    const a0 = e.sec * 0.7;
    for (let i = 0; i < 5; i++) {
      const a = a0 + (i * Math.PI * 2) / 5;
      ellipse(ctx, 'stage1', Math.round(cx + Math.cos(a) * 29), Math.round(cy + Math.sin(a) * 29), 13, 13);
    }
    ellipse(ctx, 'metal2', cx, cy, 9, 9);
    ellipse(ctx, 'stage1', cx, cy, 3, 3);
    rect(ctx, 'stage2', 90, 186, 80, 4);
    const k = clamp((e.sec - o.stamp) / 0.15);
    if (k > 0) {
      const s = k < 1 ? 4 : 3;
      const txt = 'À REFAIRE';
      const w = glyphsWidth(txt, s);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.14);
      rect(ctx, 'velvet', -w / 2 - 8, -16, w + 16, 32);
      rect(ctx, 'cream', -w / 2 - 5, -13, w + 10, 26);
      glyphs(ctx, txt, Math.round(-w / 2), Math.round((-5 * s) / 2), 'velvet', s);
      ctx.restore();
    }
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'tampon', start: o.stamp, end: o.stamp + 0.15}],
  sfx: () => [{at: o.stamp, name: 'pop'}],
});

/** Beat 10 : l'étagère de têtes louées ; la caisse dit le nom (`name`), Uto en prend une et la plante sur la pique (`grab` → `plant`). */
export const shelfScene = (o: {name: number; grab: number; plant: number}): Scene => ({
  id: 'gt:shelf',
  draw: (ctx, e) => {
    workshop(ctx);
    const k = easeInOut(clamp((e.sec - o.grab) / (o.plant - o.grab)));
    for (const [row, y] of [[0, 118], [1, 160]]) {
      rect(ctx, 'wood1', 14, y, 100, 3);
      rect(ctx, 'wood3', 14, y + 3, 100, 2);
      for (let i = 0; i < 3; i++) if (!(row === 1 && i === 2 && e.sec >= o.grab)) headProfile(ctx, 28 + i * 34, y - 32, 1);
    }
    pike(ctx, 148, 128, 148, FLOOR + 2, 3);
    const ux = Math.round(120 + k * 14);
    uto(ctx, e, ux, FLOOR + 6, {walk: k > 0 && k < 1});
    if (e.sec >= o.grab) headProfile(ctx, Math.round(106 + k * 46), Math.round(128 - 30 * k - Math.sin(k * Math.PI) * 24), 1);
    // la caisse, et son étiquette quand la voix dit le nom
    rect(ctx, 'ink', 13, 169, 94, 27);
    rect(ctx, 'ply2', 14, 170, 92, 25);
    for (const x of [14, 58, 102]) rect(ctx, 'wood2', x, 170, 4, 25);
    if (e.sec >= o.name) {
      const txt = 'G. W. BUSH';
      const w = glyphsWidth(txt, 2);
      rect(ctx, 'cream', 60 - w / 2 - 2, 175, w + 4, 16);
      glyphs(ctx, txt, Math.round(60 - w / 2), 178, 'ink', 2);
    }
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'tête plantée', start: o.grab, end: o.plant}],
  sfx: () => [{at: o.name, name: 'select'}, {at: o.plant, name: 'pop'}],
});
