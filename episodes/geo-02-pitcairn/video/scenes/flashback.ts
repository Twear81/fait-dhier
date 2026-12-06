import {PalKey} from '../../../../engine/core/palette';
import {aRect, clamp, Ctx, easeInOut, easeOut, ellipse, H, hash2, lerp, line, px, rect, W} from '../../../../engine/core/pixel/draw';
import type {Env} from '../../../../engine/core/types';
import {ambient, bands, CAP_TOP, clouds, gull, rock, skyDay, specks} from '../../../../engine/core/scenes/shapes';
import {fgSwell, ring, sea} from '../../../../engine/themes/geographie/scenes/shapes';
import {longboat, ship} from './ship';

/* Beats 03-05: flashback, drawn in colour and remapped to sepia by the engine (beat.sepia). */

/** Bligh's longboat seen up close: crammed crew, Bligh standing at the stern in his bicorne, shaking his fist; oars. */
const blighBoat = (ctx: Ctx, cx: number, wy: number, len: number, row: number) => {
  const x0 = Math.round(cx - len / 2);
  const coats: PalKey[] = ['navy', 'wall', 'r2', 'navy', 'wallShade', 'r2', 'wall'];
  const skins: PalKey[] = ['skin1', 'skin2', 'skin1', 'skin3', 'skin2', 'skin1', 'skin2'];
  for (let i = 0; i < 7; i++) {
    const x = x0 + 4 + i * 5;
    const yy = wy - 11 + (i % 2);
    rect(ctx, coats[i], x, yy + 3, 4, 4);
    rect(ctx, skins[i], x, yy, 4, 3);
    rect(ctx, i % 3 === 1 ? 'ink' : 'r3', x, yy - 1, 4, i % 3 === 1 ? 1 : 2); // hats / hair
    px(ctx, 'ink', x + 1, yy + 1);
  }
  // Bligh at the stern (right end): bicorne, blue coat with gold, raised fist
  const bx = x0 + len - 7;
  rect(ctx, 'navy', bx, wy - 14, 4, 9);
  rect(ctx, 'ochre', bx, wy - 14, 1, 9);
  rect(ctx, 'skin1', bx, wy - 18, 4, 4);
  px(ctx, 'ink', bx + 2, wy - 17);
  rect(ctx, 'ink', bx - 2, wy - 19, 8, 1);
  rect(ctx, 'ink', bx, wy - 21, 4, 2);
  const fist = Math.round(Math.sin(row * 3) * 1);
  line(ctx, 'navy', bx + 4, wy - 13, bx + 6, wy - 18 + fist);
  rect(ctx, 'skin1', bx + 5, wy - 20 + fist, 2, 2);
  // hull: clinker planks, curved ends
  for (let i = 0; i < 6; i++) {
    const inset = Math.round(Math.pow(i / 5, 1.6) * 6);
    rect(ctx, i === 0 ? 'wood1' : i >= 4 ? 'r3' : 'wood2', x0 + inset, wy - 6 + i, len - 2 * inset, 1);
  }
  // oars: three, slow stroke
  for (const [k, ox] of [x0 + 6, x0 + 18, x0 + 30].entries()) {
    const s = Math.round(Math.sin(row + k * 0.4) * 3);
    line(ctx, 'wood3', ox, wy - 6, ox - 7 + s, wy + 3);
    rect(ctx, 'wood2', ox - 9 + s, wy + 3, 4, 1);
  }
};

/** Beat 03: the Bounty at sea, Bligh's longboat cast adrift in the foreground, drifting away (`drift` in absolute seconds). */
export const drawMutiny = (ctx: Ctx, e: Env, drift: {start: number; end: number}) => {
  const hy = 140;
  skyDay(ctx, hy);
  ellipse(ctx, 'sun', 40, 100, 9, 9);
  clouds(ctx, e.lt, 84);
  sea(ctx, hy, e.lt, 56);
  const bob = Math.round(Math.sin(ambient(170, e.lt) * 1.6) * 1);
  const deck = ship(ctx, 126, 168 + bob, {len: 64, sail: 'wall', sailShade: 'wallShade', flag: 'roofRed'});
  // mutineers at the rail looking down at the boat; Fletcher Christian taller on the quarterdeck (silhouettes only)
  [100, 106, 112].forEach((x, i) => {
    rect(ctx, 'r3', x, deck - 6, 2, 4);
    rect(ctx, 'r3', x, deck - 8 + (i % 2), 2, 2);
  });
  rect(ctx, 'ink', 146, deck - 13, 3, 8);
  rect(ctx, 'ink', 146, deck - 15, 3, 2);
  line(ctx, 'ink', 145, deck - 12, 141, deck - 14); // pointing the boat away
  // the longboat: 19 men cast adrift, pushed away to the left
  const t = easeOut(clamp((e.sec - drift.start) / (drift.end - drift.start)));
  const lx = Math.round(lerp(80, 42, t));
  const ly = 192;
  const lb = Math.round(Math.sin(ambient(ly, e.lt) * 2 + 1) * 1);
  for (let i = 0; i < 6; i++) rect(ctx, 'foam', lx + 26 + i * 4 + (e.f % 3), ly + lb - 1 + (i % 2), 3, 1);
  blighBoat(ctx, lx, ly + lb, 50, e.lt * 2.2);
  gull(ctx, ((e.lt * 9 + 60) % 220) - 20, 96 + Math.sin(e.lt * 2) * 3, e.f);
  fgSwell(ctx, e.lt, 256);
};

/**
 * Beat 04: old sea chart (parchment). The island is drawn where the chart puts it (a cross), then the real island
 * appears ~300 km away and a dashed line joins them (`reveal` in absolute seconds).
 */
export const CHART = {wrong: {x: 56, y: 118}, real: {x: 128, y: 150}};
export const drawChart = (ctx: Ctx, e: Env, reveal: {start: number; end: number}) => {
  // table under the chart
  rect(ctx, 'wood2', 0, 0, W, H);
  for (let y = 0; y < H; y += 7) rect(ctx, 'wood3', 0, y, W, 1);
  // parchment sheet with torn edges
  const x0 = 10;
  const y0 = 70;
  const x1 = 170;
  const y1 = 236;
  for (let y = y0; y <= y1; y++) {
    const jl = Math.round(hash2(y >> 1, 1, 2) * 2);
    const jr = Math.round(hash2(y >> 1, 2, 2) * 2);
    rect(ctx, 'hazeWarm', x0 + jl, y, x1 - x0 - jl - jr, 1);
    px(ctx, 'ochre', x0 + jl, y);
    px(ctx, 'ochre', x1 - jr - 1, y);
  }
  rect(ctx, 'ochre', x0 + 2, y0, x1 - x0 - 4, 1);
  rect(ctx, 'ochre', x0 + 2, y1, x1 - x0 - 4, 1);
  // stains
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 7; i++) ellipse(ctx, 'ochre', x0 + 14 + hash2(i, 4) * 128, y0 + 10 + hash2(i, 5) * 136, 4 + hash2(i, 6) * 6, 2 + hash2(i, 7) * 3);
  ctx.globalAlpha = 1;
  // graticule (lat / long lines)
  for (let x = x0 + 16; x < x1; x += 28) for (let y = y0 + 3; y < y1 - 2; y += 2) px(ctx, 'ochreShade', x, y);
  for (let y = y0 + 14; y < y1; y += 28) for (let x = x0 + 3; x < x1 - 2; x += 2) px(ctx, 'ochreShade', x, y);
  // compass rose (lower left)
  const rx = 38;
  const ry = 206;
  ring(ctx, 'wood2', rx, ry, 12, 12, 0);
  line(ctx, 'wood3', rx, ry - 17, rx, ry + 17);
  line(ctx, 'wood3', rx - 17, ry, rx + 17, ry);
  for (let i = -4; i <= 4; i++) {
    px(ctx, 'roofRed', rx + Math.round(i / 3), ry - 14 + Math.abs(i));
  }
  ellipse(ctx, 'wood2', rx, ry, 2, 2);
  // a sea monster flourish + a few faraway islets
  [[146, 92], [150, 96], [32, 152]].forEach(([x, y]) => {
    ellipse(ctx, 'ochreShade', x, y, 2, 1);
  });
  for (let i = 0; i < 4; i++) px(ctx, 'wood2', 140 + i * 3, 214 + (i % 2));

  // the cross where the charts put Pitcairn
  const {wrong, real} = CHART;
  const pulse = Math.floor(ambient(wrong.y, e.lt) * 3) % 2;
  for (let i = -4; i <= 4; i++) {
    rect(ctx, 'roofRed', wrong.x + i, wrong.y + i, 2, 1);
    rect(ctx, 'roofRed', wrong.x + i, wrong.y - i, 2, 1);
  }
  if (pulse) ring(ctx, 'redShade', wrong.x + 1, wrong.y, 8, 8, 2);

  // the real island appears, then the dashed line from the cross
  const p = clamp((e.sec - reveal.start) / (reveal.end - reveal.start));
  if (p > 0) {
    const grow = easeOut(clamp(p * 2.5));
    const r = Math.max(1, Math.round(6 * grow));
    ellipse(ctx, 'wood2', real.x, real.y + 1, r + 1, Math.max(1, Math.round(r * 0.7)) + 1);
    ellipse(ctx, 'g2', real.x, real.y, r, Math.max(1, Math.round(r * 0.7)));
    ellipse(ctx, 'g1', real.x - 1, real.y - 1, Math.max(1, r - 3), Math.max(1, Math.round(r * 0.4)));
    ring(ctx, 'wood3', real.x, real.y, r + 3, Math.round((r + 3) * 0.8), 0);
    const q = easeInOut(clamp((p - 0.2) / 0.8));
    const n = 40;
    const P = (tt: number) => ({x: Math.round(lerp(wrong.x + 7, real.x - 10, tt)), y: Math.round(lerp(wrong.y + 5, real.y - 6, tt) - Math.sin(tt * Math.PI) * 12)});
    for (let i = 0; i < n * q; i++) {
      if (i % 4 === 3) continue;
      const {x, y} = P(i / n);
      rect(ctx, 'roofRed', x, y, 2, 2);
    }
  }
};

/** Beat 05: Bounty Bay at night, the ship at anchor; it catches fire at `fireAt` (absolute seconds). */
export const drawBurning = (ctx: Ctx, e: Env, fireAt: number, burnDur: number) => {
  // moonlit night: values chosen for the sepia remap (dark sky, lighter band at the horizon, black silhouettes)
  const hy = 168;
  bands(ctx, [['nightA', 0, 60], ['nightB', 60, 110], ['nightC', 110, 140], ['sky4', 140, 158], ['sky3', 158, hy]]);
  for (let i = 0; i < 50; i++) {
    const tw = Math.floor(e.f / 12 + i) % 5;
    if (tw) px(ctx, tw === 1 ? 'sky3' : 'sky1', Math.round(hash2(i, 1) * W), Math.round(hash2(i, 2) * 120));
  }
  ellipse(ctx, 'sky2', 140, 92, 9, 9);
  ellipse(ctx, 'snow', 140, 92, 7, 7);
  // the bay: black cliffs on both sides
  for (let x = 0; x < W; x++) {
    const l = x < 60 ? Math.round(70 * Math.pow(1 - x / 60, 0.7)) : 0;
    const r = x > 128 ? Math.round(56 * Math.pow((x - 128) / 52, 0.8)) : 0;
    const h = Math.max(l, r) + Math.round(hash2(x >> 1, 3) * 3);
    if (h > 3) rect(ctx, 'vig', x, hy - h, 1, h + 1);
  }
  // sea with moon glitter
  rect(ctx, 'nightB', 0, hy, W, H - hy);
  for (let r = 0; r < 12; r++) {
    const y = hy + 3 + Math.round(Math.pow(r / 11, 1.5) * 80);
    const off = (ambient(y, e.lt) * (3 + r) + r * 13) % 18;
    for (let x = -18 + off; x < W; x += 18) rect(ctx, 'nightC', x, y, 3 + (r >> 2), 1);
  }
  for (let i = 0; i < 8; i++) {
    const y = hy + 2 + i * 4;
    if (Math.floor(ambient(y, e.lt) * 3 + i) % 3) rect(ctx, 'sky3', 136 + Math.round(Math.sin(e.lt + i) * 2) - (i % 3), y, 3 + (i % 3) * 2, 1);
  }

  const burn = clamp((e.sec - fireAt) / burnDur);
  const lit = e.sec >= fireAt;
  if (lit) {
    // glow: soft concentric halos
    const fl = 0.16 + 0.05 * Math.sin(e.lt * 13) + 0.1 * Math.min(1, burn * 2);
    ctx.globalAlpha = fl;
    ellipse(ctx, 'sun', 92, 162, 56, 38);
    ellipse(ctx, 'hazeWarm', 92, 165, 44, 32);
    ctx.globalAlpha = 1;
  }
  const deck = ship(ctx, 92, 186, {len: 62, burn, flag: 'roofRed', hull: 'vig', hullShade: 'vig', mast: 'vig', rigging: 'r3', sail: 'wall', sailShade: 'wallShade', windows: 'sun'});
  if (lit) {
    // flame tongues along the deck, taller amidships, flickering
    const tall = 8 + Math.round(30 * easeOut(burn));
    for (let x = 64; x < 122; x++) {
      const tongue = hash2(x >> 1, Math.floor(e.f / 3), 5);
      const shape = 0.35 + 0.65 * Math.sin(((x - 64) / 58) * Math.PI);
      const h = Math.round(tall * shape * (0.3 + 0.7 * tongue) * Math.min(1, burn * 3 + 0.3));
      for (let y = 0; y < h; y++) {
        const k2: PalKey = y < h * 0.3 ? 'snow' : y < h * 0.65 ? 'sun' : 'hazeWarm';
        if (y > h - 3 && hash2(x, y + e.f, 9) < 0.5) continue;
        px(ctx, k2, x, deck - y);
      }
    }
    // reflection
    for (let y = 190; y < CAP_TOP - 2; y += 2) {
      const w = Math.round(40 * (1 - (y - 190) / 20) + Math.sin(e.lt * 8 + y) * 3);
      if (w > 2) aRect(ctx, 'sun', 0.35, 92 - w / 2, y, w, 1);
    }
    specks(ctx, e.f, 26, 'sun', 80, 180, 2, -18, 4);
    specks(ctx, e.f, 12, 'snow', 90, 170, -1, -24, 9);
  }
  // foreground rocks (still)
  rock(ctx, 16, H + 2, 60, 52, 'r3', 'vig', 'vig');
  rock(ctx, 170, H + 2, 52, 40, 'r3', 'vig', 'vig');
};
