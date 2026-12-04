import {PalKey} from '../../../../engine/core/palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, pixelate, px, rect, W} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {drawActors} from '../../../../engine/core/scenes/actors';
import {ACTION_BOTTOM, ambient, bands, CAP_TOP, cloud, clouds, fgGrass, gable, gull, house, ridge, skyDay, specks, vignette} from '../../../../engine/core/scenes/shapes';
import {sea, fgSwell, fgRocks, ring, boat} from '../../../../engine/themes/geographie/scenes/shapes';

/* ================================================================== ground scenes */
const petals = (ctx: Ctx, e: Env, n: number, cols: PalKey[]) => {
  for (let i = 0; i < n; i++) {
    const x = Math.round(hash2(i, 5) * W + Math.sin(e.lt * 2 + i) * 4);
    const y = Math.round(((hash2(i, 8) * 130 + e.lt * (12 + (i % 4) * 5)) % 130) + 70);
    px(ctx, cols[i % cols.length], x, y);
  }
};

const tree = (ctx: Ctx, x: number, base: number, s = 1) => {
  rect(ctx, 'wood3', x - 1, base - 10 * s, 3, 10 * s);
  ellipse(ctx, 'g3', x, base - 16 * s, 9 * s, 8 * s);
  ellipse(ctx, 'g2', x - 1, base - 18 * s, 7 * s, 6 * s);
  ellipse(ctx, 'g1', x - 3, base - 20 * s, 4 * s, 3 * s);
};


/* ---- potato field: soil, rows of leafy potato plants, dug-up potatoes, basket ---- */
const potatoClump = (ctx: Ctx, cx: number, base: number, s: number, f: number, seed: number, dark = false) => {
  const sw = Math.round(Math.sin(ambient(base - 6, f) / 22 + seed) * (s > 1.6 ? 1 : 0));
  const L: [PalKey, PalKey, PalKey] = dark ? ['g2', 'g3', 'g4'] : ['g1', 'g2', 'g3'];
  ellipse(ctx, 'wood3', cx, base, Math.round(5 * s), Math.max(1, Math.round(1.4 * s))); // mound shadow
  ellipse(ctx, 'wood2', cx, base - 1, Math.round(4 * s), Math.max(1, Math.round(1.1 * s)));
  const blobs: [number, number, number][] = [[-2, -1, 2.6], [2, -1, 2.6], [0, -2.6, 2.8], [-1, -3.6, 2], [1.5, -3.2, 2]];
  blobs.forEach(([dx, dy, r], i) => {
    const x = Math.round(cx + dx * s * 0.9 + (dy < -2 ? sw : 0));
    const y = Math.round(base + dy * s);
    const rr = Math.max(2, Math.round(r * s * 0.9));
    ellipse(ctx, L[2], x + 1, y + 1, rr, Math.max(1, Math.round(rr * 0.7)));
    ellipse(ctx, L[1], x, y, rr, Math.max(1, Math.round(rr * 0.7)));
    ellipse(ctx, L[0], x - 1, y - 1, Math.max(1, Math.round(rr * 0.55)), Math.max(1, Math.round(rr * 0.35)));
    if (!dark && i === 2) px(ctx, 'sun', x + rr - 1, y - Math.round(rr * 0.5)); // warm rim light
  });
  if (!dark && s >= 1.5) {
    px(ctx, 'snow', Math.round(cx - 1 + sw), Math.round(base - 5.2 * s));
    px(ctx, 'roofBlue', Math.round(cx + 2 + sw), Math.round(base - 4.4 * s));
  }
};
const potatoField = (ctx: Ctx, e: Env, hy: number) => {
  const soil: [PalKey, number][] = [['wood2', hy + 4], ['wood2', hy + 28], ['wood3', 190], ['wood3', 232]];
  rect(ctx, 'wood2', 0, hy + 4, W, H - hy - 4);
  rect(ctx, 'wood3', 0, 180, W, H - 180);
  aRect(ctx, 'dusk1', 0.22, 0, hy + 4, W, 30); // warm haze on the far soil
  void soil;
  const rows: [number, number][] = [[146, 0.8], [158, 1], [172, 1.3]];
  rows.forEach(([y, s], r) => {
    rect(ctx, 'wood1', 0, y + 1, W, 1); // furrow light line
    const step = Math.round(15 * s);
    for (let x = ((r * 7) % step) - step; x < W + step; x += step) potatoClump(ctx, x, y, s, e.f, x + r * 3);
  });
  // dug-up potatoes scattered between Uto and the basket
  const pots: [number, number][] = [[74, 192], [112, 190], [124, 196], [84, 198], [136, 194], [34, 194]];
  pots.forEach(([x, y]) => {
    ellipse(ctx, 'ochreShade', x, y + 1, 3, 1);
    ellipse(ctx, 'ochre', x, y, 3, 2);
    px(ctx, 'cream', x - 1, y - 1);
  });
  // wicker basket full of potatoes
  const bx = 54;
  const by = 196;
  for (let i = 0; i < 9; i++) {
    const hw = 13 - Math.floor(i * 0.7); // tapered body, narrower at the bottom
    rect(ctx, 'r3', bx - hw - 1, by - 9 + i, hw * 2 + 2, 1);
    rect(ctx, i % 3 === 2 ? 'wood2' : 'wood1', bx - hw, by - 9 + i, hw * 2, 1);
  }
  for (let i = 0; i < 6; i++) rect(ctx, 'wood2', bx - 9 + i * 4, by - 8, 1, 7);
  rect(ctx, 'wood3', bx - 14, by - 10, 28, 2);
  line(ctx, 'wood3', bx - 12, by - 10, bx - 8, by - 20);
  line(ctx, 'wood3', bx + 12, by - 10, bx + 8, by - 20);
  rect(ctx, 'wood3', bx - 8, by - 21, 16, 1);
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, 'ochreShade', bx - 8 + i * 4, by - 9, 3, 2);
    ellipse(ctx, 'ochre', bx - 8 + i * 4, by - 10, 3, 2);
  }
  px(ctx, 'cream', bx - 7, by - 11);
  px(ctx, 'cream', bx + 1, by - 11);
};
const potatoForeground = (ctx: Ctx, e: Env) => {
  // front row: drawn over the actors' feet so Uto stands inside the field
  rect(ctx, 'wood1', 0, 205, W, 1);
  for (let x = -8, i = 0; x < W + 20; x += 30, i++) potatoClump(ctx, x, 206, 1.9, e.f, i * 7 + 2);
  rect(ctx, 'wood3', 0, 258, W, H - 258);
  aRect(ctx, 'r3', 0.35, 0, 276, W, H - 276);
  for (let x = -6, i = 0; x < W + 20; x += 34, i++) potatoClump(ctx, x + (i % 2) * 6, 284 + (i % 2) * 6, 2.8, e.f, i * 5, true);
  for (let x = 10, i = 0; x < W + 20; x += 48, i++) potatoClump(ctx, x, 316, 3.6, e.f, i * 3 + 1, true);
  for (let i = 0; i < 16; i++) px(ctx, 'wood2', Math.round(hash2(i, 77) * W), 262 + Math.round(hash2(i, 78) * 54));
};

export const drawGround = (ctx: Ctx, e: Env, kind: 'school' | 'street' | 'wedding' | 'potato') => {
  if (kind === 'potato') {
    const hy = 134;
    const k: PalKey[] = ['dusk4', 'dusk3', 'dusk2', 'dusk1', 'hazeWarm', 'sun'];
    k.forEach((c, i) => rect(ctx, c, 0, Math.round((i * hy) / 6), W, Math.round(hy / 6) + 1));
    aRect(ctx, 'sun', 0.25, 50, 80, 80, 54);
    ellipse(ctx, 'sun', 90, 128, 20, 20);
    ellipse(ctx, 'hazeWarm', 90, 128, 14, 14);
    cloud(ctx, Math.round(((20 + e.lt * 2) % 240) - 30), 96, 40, 0.5);
    cloud(ctx, Math.round(((140 + e.lt * 1.4) % 240) - 30), 112, 30, 0.4);
    ridge(ctx, 'dusk3', hy + 2, 18, 0.7, 0.045);
    ridge(ctx, 'dusk4', hy + 4, 10, 2.9, 0.08);
    aRect(ctx, 'dusk2', 0.25, 0, hy - 14, W, 14);
    potatoField(ctx, e, hy);
    specks(ctx, e.f, 22, 'sun', 90, 240, 3, -7, 6);
    specks(ctx, e.f, 10, 'oilskin', 110, 240, 2, -5, 8);
  } else if (kind === 'street') {
    const hy = 150;
    bands(ctx, [['slate', 0, 40], ['mist2', 40, 80], ['mist1', 80, 110], ['haze', 110, hy]]);
    ridge(ctx, 'slate', 120, 28, 1.7, 0.07);
    for (let i = 0; i < 3; i++) {
      const x0 = i * 62 - 8;
      rect(ctx, 'brick', x0, 62, 58, 96);
      rect(ctx, 'brickShade', x0 + 48, 62, 10, 96);
      rect(ctx, 'r2', x0 - 2, 56, 62, 7);
      rect(ctx, 'slate', x0 - 2, 56, 62, 2);
      rect(ctx, 'r1', x0 + 40, 44, 6, 14);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 2; c++) {
          const wx = x0 + 8 + c * 22;
          const wy = 72 + r * 28;
          rect(ctx, 'r3', wx - 1, wy - 1, 14, 20);
          const lit = (i + r + c) % 2 === 0;
          rect(ctx, lit ? 'oilskin' : 'slate', wx, wy, 12, 18);
          if (lit) aRect(ctx, 'oilskin', 0.2, wx - 3, 158 + r * 0 + 0, 18, 0);
          rect(ctx, 'r3', wx + 5, wy, 2, 18);
          rect(ctx, 'r3', wx, wy + 8, 12, 1);
        }
      }
      rect(ctx, 'r2', x0 + 22, 120, 12, 38);
      rect(ctx, 'oilskinShade', x0 + 30, 138, 2, 2);
    }
    // lamp post with glow
    rect(ctx, 'r3', 168, 96, 3, 60);
    rect(ctx, 'r3', 160, 94, 12, 3);
    aRect(ctx, 'oilskin', 0.3, 148, 86, 36, 50);
    rect(ctx, 'oilskin', 161, 97, 8, 4);
    // wet cobbles: reflections of the lit windows
    rect(ctx, 'slate', 0, 158, W, 10);
    rect(ctx, 'r1', 0, 168, W, H - 168);
    for (let i = 0; i < 6; i++) aRect(ctx, 'oilskin', 0.18, 20 + i * 29, 172, 6, 40);
    aRect(ctx, 'oilskin', 0.2, 165, 160, 6, 60);
    for (let y = 176; y < H; y += 12) for (let x = ((y / 12) % 2) * 9; x < W; x += 18) rect(ctx, 'slate', x, y, 8, 1);
    // puddle ripples
    for (let i = 0; i < 3; i++) {
      const ph = ((e.lt * 1.2 + i * 0.4) % 1);
      ring(ctx, 'rain', 40 + i * 60, 186 + i * 6, 3 + ph * 8, 1 + ph * 2, 0);
    }
  } else {
    const hy = 150;
    skyDay(ctx, hy);
    clouds(ctx, e.lt, 90);
    ridge(ctx, 'farBlue', hy, 24, 0.4, 0.04);
    ridge(ctx, 'midBlue', hy, 12, 2.6, 0.07);
    const grassTop: PalKey = 'g0';
    rect(ctx, grassTop, 0, hy, W, 3);
    rect(ctx, 'g1', 0, hy + 3, W, 26);
    rect(ctx, 'g2', 0, hy + 29, W, H - hy - 29);
    if (kind === 'school') {
      // school building
      rect(ctx, 'r3', 38, 98, 108, 54);
      rect(ctx, 'wall', 40, 100, 90, 50);
      rect(ctx, 'wallShade', 130, 100, 14, 50);
      gable(ctx, 92, 100, 116, 14, 'roofRed');
      for (let c = 0; c < 5; c++) {
        rect(ctx, 'r3', 46 + c * 17, 108, 11, 15);
        rect(ctx, 'oilskin', 47 + c * 17, 109, 9, 13);
        rect(ctx, 'wall', 51 + c * 17, 109, 1, 13);
      }
      rect(ctx, 'r2', 82, 126, 20, 26);
      rect(ctx, 'wood2', 84, 128, 16, 24);
      // bell tower + waving flag
      rect(ctx, 'wall', 86, 70, 12, 18);
      rect(ctx, 'wallShade', 94, 70, 4, 18);
      gable(ctx, 92, 71, 18, 6, 'roofRed');
      rect(ctx, 'oilskinShade', 90, 76, 4, 5);
      rect(ctx, 'r3', 91, 46, 1, 22);
      const fw = Math.floor(e.f / 5) % 3;
      for (let i = 0; i < 12; i++) rect(ctx, 'roofBlue', 92 + i, 47 + Math.round(Math.sin(i * 0.7 + e.f * 0.3) * 1), 1, 6 - (i > 8 ? 1 : 0));
      void fw;
      tree(ctx, 16, 156, 1.1);
      tree(ctx, 166, 158, 1);
      for (let x = 20; x < 160; x += 5) rect(ctx, 'wall', x, 150, 2, 6);
      rect(ctx, 'wallShade', 20, 154, 140, 1);
    } else {
      // wedding: chapel in the distance, trees, flower arch, bunting
      rect(ctx, 'wall', 150, 118, 14, 18);
      rect(ctx, 'wallShade', 160, 118, 4, 18);
      gable(ctx, 157, 118, 22, 8, 'roofBlue');
      rect(ctx, 'wall', 154, 100, 6, 14);
      gable(ctx, 157, 101, 10, 5, 'roofBlue');
      tree(ctx, 20, 156, 1.2);
      tree(ctx, 44, 152, 0.9);
      tree(ctx, 160, 160, 1.1);
      rect(ctx, 'wall', 62, 100, 5, 62);
      rect(ctx, 'wall', 113, 100, 5, 62);
      rect(ctx, 'wall', 62, 96, 56, 6);
      rect(ctx, 'wallShade', 62, 101, 56, 1);
      for (let i = 0; i < 18; i++) {
        const c: PalKey[] = ['roofRed', 'snow', 'oilskin', 'roofBlue', 'g1'];
        px(ctx, c[i % 5], 62 + i * 3, 94 + (i % 2));
        px(ctx, c[(i + 2) % 5], 60 + (i % 3), 100 + i * 3);
        px(ctx, c[(i + 1) % 5], 117 - (i % 3), 100 + i * 3);
      }
      // bunting
      const flags: PalKey[] = ['roofRed', 'snow', 'roofBlue', 'oilskin'];
      for (let i = 0; i < 19; i++) {
        const x = 4 + i * 9;
        const y = 88 + Math.round(Math.sin(i * 0.33) * 5 + 8 + Math.sin(e.f / 14 + i) * 0.8);
        rect(ctx, flags[i % 4], x, y, 4, 4);
        rect(ctx, flags[i % 4], x + 1, y + 4, 2, 1);
      }
      petals(ctx, e, 30, ['roofRed', 'snow', 'snow2', 'g0']);
    }
    specks(ctx, e.f, 14, 'haze', 100, 230, 5, -3, 14);
  }
  if (kind === 'potato') drawActors(ctx, e, 'g4');
  else drawActors(ctx, e, kind === 'street' ? 'r1' : 'g3');
  if (kind === 'street') {
    // rain: two parallax layers, over the actors
    for (let i = 0; i < 70; i++) {
      const near = i % 3 === 0;
      const x = Math.round(hash2(i, 2) * (W + 20) - ((e.lt * (near ? 16 : 9)) % 20));
      const sp = near ? 150 : 90;
      const y = Math.round((hash2(i, 4) * 190 + e.lt * sp) % 190) + 60;
      if (y + (near ? 5 : 3) > CAP_TOP) continue; // no rain behind the captions
      rect(ctx, near ? 'cream' : 'rain', x, y, 1, near ? 5 : 3);
    }
    // foreground railing silhouette
    rect(ctx, 'r3', 0, 262, W, 3);
    for (let x = 4; x < W; x += 12) rect(ctx, 'r3', x, 262, 2, 40);
  } else if (kind === 'potato') {
    potatoForeground(ctx, e);
    vignette(ctx, 0.16);
  } else {
    fgGrass(ctx, e.f, 250);
    if (kind === 'wedding') petals(ctx, e, 16, ['roofRed', 'snow']);
  }
};

