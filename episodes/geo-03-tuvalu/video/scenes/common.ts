import {PalKey} from '../../../../engine/core/palette';
import {clamp, Ctx, ellipse, hash2, line, px, rect, W} from '../../../../engine/core/pixel/draw';

export type Span = {start: number; end: number};
export const prog = (sec: number, s: Span) => clamp((sec - s.start) / (s.end - s.start));

/** Sunset / dusk sky from the top to the horizon `hy` (6 bands). `cold`: later, bluer dusk (grande marée). */
export const skyDusk = (ctx: Ctx, hy: number, cold = false) => {
  const k: PalKey[] = cold ? ['nightC', 'dusk4', 'dusk4', 'dusk3', 'dusk3', 'dusk2'] : ['dusk4', 'dusk3', 'dusk2', 'dusk1', 'hazeWarm', 'sun'];
  const h = hy / k.length;
  k.forEach((c, i) => rect(ctx, c, 0, Math.round(i * h), W, Math.round((i + 1) * h) - Math.round(i * h) + 1));
};

/** Low house with a corrugated tin roof (side view) and its rainwater tank. (cx, base) = foot centre. */
export const tinHouse = (ctx: Ctx, cx: number, base: number, roof: PalKey = 'tin', tank = true) => {
  const shade: PalKey = roof === 'tin' ? 'tinShade' : roof === 'roofRed' ? 'redShade' : roof === 'roofBlue' ? 'navy' : 'palm3';
  rect(ctx, 'wall', cx - 9, base - 8, 18, 8);
  rect(ctx, 'wallShade', cx + 3, base - 8, 6, 8);
  rect(ctx, 'r2', cx - 2, base - 6, 3, 6);
  for (let i = 0; i < 4; i++) rect(ctx, i % 2 ? shade : roof, cx - 11 + i, base - 11 + i, 22 - 2 * i, 1);
  rect(ctx, shade, cx - 11, base - 8, 22, 1);
  if (tank) {
    rect(ctx, 'wall', cx + 12, base - 7, 5, 7);
    rect(ctx, 'wallShade', cx + 15, base - 7, 2, 7);
  }
};

/* ------------------------------------------------------------------ inventory (beats 07-08) */
const ICONS: Record<'fish' | 'coco' | 'pulaka', (ctx: Ctx, x: number, y: number, grey: boolean) => void> = {
  fish: (ctx, x, y) => {
    ellipse(ctx, 'sea1', x + 8, y + 8, 5, 3);
    ellipse(ctx, 'seaLight', x + 7, y + 7, 3, 1);
    rect(ctx, 'sea2', x + 12, y + 6, 2, 5);
    rect(ctx, 'sea2', x + 14, y + 5, 1, 7);
    px(ctx, 'ink', x + 5, y + 7);
  },
  coco: (ctx, x, y) => {
    ellipse(ctx, 'wood2', x + 8, y + 9, 5, 5);
    ellipse(ctx, 'wood1', x + 7, y + 8, 3, 3);
    px(ctx, 'wood3', x + 7, y + 6);
    px(ctx, 'wood3', x + 9, y + 6);
    rect(ctx, 'palm2', x + 7, y + 2, 3, 2);
  },
  pulaka: (ctx, x, y, grey) => {
    const a: PalKey = grey ? 'tinShade' : 'palm2';
    const b: PalKey = grey ? 'tin' : 'palm1';
    line(ctx, grey ? 'r4' : 'palm3', x + 8, y + 15, x + 8, y + 8);
    for (let i = 0; i < 6; i++) rect(ctx, i < 3 ? b : a, x + 8 - i, y + 2 + i, 1 + 2 * i, 1);
    rect(ctx, a, x + 3, y + 8, 3, 1);
    rect(ctx, a, x + 11, y + 8, 3, 1);
  },
};
export type Item = keyof typeof ICONS;

/**
 * 3-slot inventory at the top of the action zone (drawn in the canvas so the icons stay pixel art).
 * `shown[i]`: absolute time slot i fills (pop); `grey`: slot index greyed (with a crack) after `greyAt`.
 */
export const inventory = (ctx: Ctx, sec: number, items: Item[], shown: number[], grey?: {slot: number; at: number}) => {
  const S = 20;
  const G = 5;
  const x0 = Math.round(90 - (items.length * S + (items.length - 1) * G) / 2);
  const y0 = 78;
  items.forEach((it, i) => {
    const x = x0 + i * (S + G);
    rect(ctx, 'ink', x - 1, y0 - 1, S + 2, S + 2);
    rect(ctx, 'cream', x, y0, S, S);
    rect(ctx, 'r3', x + 1, y0 + 1, S - 2, S - 2);
    rect(ctx, 'r2', x + 1, y0 + S - 3, S - 2, 2);
    if (sec < shown[i]) return;
    const g = !!grey && grey.slot === i && sec >= grey.at;
    const pop = sec - shown[i] < 0.1 ? 1 : 0; // one-frame bump when the item lands
    ICONS[it](ctx, x + 2, y0 + 2 - pop, g);
    if (g) {
      line(ctx, 'roofRed', x + 3, y0 + 3, x + S - 4, y0 + S - 4);
      line(ctx, 'roofRed', x + S - 4, y0 + 3, x + 3, y0 + S - 4);
    }
  });
  void hash2;
};
