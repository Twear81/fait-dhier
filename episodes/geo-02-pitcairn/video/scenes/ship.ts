import {PalKey} from '../../../../engine/core/palette';
import {Ctx, hash2, line, px, rect} from '../../../../engine/core/pixel/draw';

/**
 * Three-masted sailing ship, side view (the Bounty, the 1814 frigates, the 1831 ship).
 * (cx, wy) = waterline centre, `len` = hull length in grid px. Bow on the left unless `bowRight`.
 * `burn` (0..1) eats the sails from the bottom up; `furled` draws the sails rolled on the yards (at anchor).
 * Details (sheer, planking, shrouds, jibs, spanker, stern windows) only appear from `len` >= 40.
 */
export type ShipLook = {
  len: number;
  bowRight?: boolean;
  hull?: PalKey;
  hullShade?: PalKey;
  stripe?: PalKey;
  sail?: PalKey;
  sailShade?: PalKey;
  rigging?: PalKey;
  /** masts and yards (default wood3) */
  mast?: PalKey;
  /** stern windows (default cream) */
  windows?: PalKey;
  gunports?: boolean;
  furled?: boolean;
  flag?: PalKey | null;
  burn?: number;
};

type P = {x: number; y: number};

/** Scanline fill of a convex polygon (grid coordinates). `skip(x, y)` lets the caller punch holes (burning). */
const fillPoly = (ctx: Ctx, k: PalKey, pts: P[], skip?: (x: number, y: number) => boolean, shade?: {k: PalKey; side: number}) => {
  const ys = pts.map((p) => p.y);
  const y0 = Math.ceil(Math.min(...ys));
  const y1 = Math.floor(Math.max(...ys));
  for (let y = y0; y <= y1; y++) {
    const xs: number[] = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length];
      if ((a.y <= y && b.y > y) || (b.y <= y && a.y > y)) xs.push(a.x + ((y - a.y) * (b.x - a.x)) / (b.y - a.y));
    });
    if (xs.length < 2) continue;
    const xa = Math.round(Math.min(...xs));
    const xb = Math.round(Math.max(...xs));
    for (let x = xa; x <= xb; x++) {
      if (skip && skip(x, y)) continue;
      const edge = shade && (shade.side > 0 ? x >= xb - 1 : x <= xa + 1);
      px(ctx, edge ? shade!.k : k, x, y);
    }
  }
};

/** Returns the deck height (screen y of the deck line amidships), handy to put people on board. */
export const ship = (ctx: Ctx, cx: number, wy: number, o: ShipLook): number => {
  const L = o.len;
  const big = L >= 40;
  const d = o.bowRight ? -1 : 1; // +1: bow on the left
  const X = (u: number) => Math.round(cx - d * u); // u > 0 towards the bow
  const hull = o.hull ?? 'wood3';
  const shade = o.hullShade ?? 'r3';
  const sail = o.sail ?? 'wall';
  const sailShade = o.sailShade ?? 'wallShade';
  const rig = o.rigging ?? 'r2';
  const mastK = o.mast ?? 'wood3';
  const burn = o.burn ?? 0;
  const hh = Math.max(3, Math.round(L * 0.15));
  const deck = wy - hh;
  const qd = Math.max(2, Math.round(L * 0.045));
  const sheer = (u: number) => (big ? Math.round(Math.pow(Math.abs(u) / (L / 2), 3) * L * 0.035) : 0);
  const sy = deck + Math.max(1, Math.round(hh * 0.3)); // wale stripe

  // hull, column by column: sheer line on top, raised quarterdeck at the stern, curved stem at the bow
  for (let i = 0; i <= L; i++) {
    const u = -L / 2 + i;
    const x = X(u);
    const raise = u < -L * 0.28 ? qd : 0;
    const top = deck - sheer(u) - raise;
    const bowZone = L * 0.16;
    const bow = u > L / 2 - bowZone ? Math.pow((u - (L / 2 - bowZone)) / bowZone, 1.7) : 0;
    const stern = u < -L / 2 + L * 0.04 ? 0.5 : 0;
    const bottom = wy - Math.round(Math.max(bow, stern) * hh * 0.85);
    for (let y = top; y <= bottom; y++) {
      let k: PalKey = y > deck + hh * 0.6 ? shade : hull;
      if (y === sy) k = o.stripe ?? 'ochreShade';
      else if (big && y > sy && (y - sy) % 3 === 0 && (x + y) % 9 !== 0) k = shade; // planking
      if (y === top) k = shade;
      px(ctx, k, x, y);
    }
  }
  if (o.gunports) {
    const step = Math.max(3, Math.round(L / 14));
    for (let u = -L * 0.36; u < L * 0.34; u += step) rect(ctx, 'ink', X(u) - (big ? 1 : 0), sy + 1, big ? 2 : 1, big ? 2 : 1);
  }
  if (big) {
    // stern windows + lantern
    const wk = o.windows ?? 'cream';
    for (let j = 0; j < 3; j++) px(ctx, wk, X(-L / 2 + 2 + j * 2), deck - qd + 1);
    rect(ctx, rig, X(-L / 2 + 1), deck - qd - 3, 1, 3);
    px(ctx, wk, X(-L / 2 + 1), deck - qd - 4);
    // bulwark rail with stanchions
    for (let u = -L * 0.27; u < L / 2 - L * 0.12; u++) {
      const x = X(u);
      const yy = deck - sheer(u) - 2;
      px(ctx, rig, x, yy);
      if (Math.round(u) % 3 === 0) px(ctx, rig, x, yy + 1);
    }
  }

  // bowsprit + jib boom
  const tip = {x: X(L / 2 + L * 0.22), y: deck - Math.round(L * 0.14)};
  line(ctx, mastK, X(L / 2 - 2), deck - sheer(L / 2) - 1, tip.x, tip.y);

  // masts: fore, main, mizzen (u, height ratio)
  const masts: [number, number][] = [[L * 0.24, 0.82], [0, 0.95], [-L * 0.26, 0.7]];
  const tops = masts.map(([u, hr]) => ({x: X(u), top: deck - Math.round(L * hr)}));
  // stays and shrouds first, under the sails
  line(ctx, rig, tops[0].x, tops[0].top, tip.x, tip.y);
  line(ctx, rig, tops[1].x, tops[1].top, tops[0].x, tops[0].top + 2);
  line(ctx, rig, tops[2].x, tops[2].top, tops[1].x, tops[1].top + 2);
  line(ctx, rig, tops[2].x, tops[2].top, X(-L / 2), deck - qd);
  if (big) {
    tops.forEach(({x, top}) => {
      const yt = deck - Math.round((deck - top) * 0.55);
      line(ctx, rig, x - 4, deck - 1, x, yt);
      line(ctx, rig, x + 4, deck - 1, x, yt);
    });
  }
  const holed = (seed: number, y: number, v: number) => burn > 0 && (1 - v) * 0.9 + hash2(seed, y, 3) * 0.3 < burn * 1.6;

  // jib (triangle between the forestay and the bowsprit) and spanker (fore-and-aft sail on the mizzen)
  if (!o.furled && L >= 24) {
    const a = {x: Math.round(tops[0].x + (tip.x - tops[0].x) * 0.3), y: Math.round(tops[0].top + (tip.y - tops[0].top) * 0.3)};
    const b = {x: Math.round(tip.x - d * 2), y: tip.y + 1};
    const c = {x: X(L / 2 - L * 0.06), y: deck - 3};
    const yspan = Math.max(1, c.y - a.y);
    fillPoly(ctx, sail, [a, b, c], (x, y) => holed(40, y, (y - a.y) / yspan), {k: sailShade, side: -d});
    if (big) {
      const mz = tops[2];
      const mh = deck - mz.top;
      const g = {x: X(-L / 2 - 3), y: mz.top + Math.round(mh * 0.3)};
      const pts = [{x: mz.x, y: mz.top + Math.round(mh * 0.2)}, g, {x: X(-L / 2 - 5), y: deck - qd - 2}, {x: mz.x, y: deck - qd - 2}];
      fillPoly(ctx, sail, pts, (x, y) => holed(41, y, (y - pts[0].y) / Math.max(1, pts[3].y - pts[0].y)), {k: sailShade, side: d});
      line(ctx, mastK, mz.x, pts[0].y, g.x, g.y); // gaff
    }
  }
  tops.forEach(({x, top}) => rect(ctx, mastK, x, top, 1, deck - top));

  // square sails: 3 tiers per mast, narrower upwards, curved foot, leeward edge in shade
  masts.forEach(([, hr], m) => {
    const {x, top} = tops[m];
    const mh = deck - top;
    const tiers = [
      {w: L * 0.3, y0: 0.6, y1: 0.92},
      {w: L * 0.25, y0: 0.33, y1: 0.58},
      {w: L * 0.18, y0: 0.1, y1: 0.31},
    ];
    if (big) rect(ctx, mastK, x - 2, deck - Math.round(mh * 0.6) - 1, 5, 1); // fighting top
    tiers.forEach((tr, k) => {
      const w = Math.max(3, Math.round(tr.w * (m === 2 ? 0.8 : 1) * (hr > 0.9 ? 1.05 : 1)));
      const ya = deck - Math.round(mh * tr.y1);
      const yb = deck - Math.round(mh * tr.y0);
      const xa = x - Math.floor(w / 2);
      rect(ctx, mastK, xa - 1, ya - 1, w + 2, 1); // yard
      if (o.furled) {
        rect(ctx, sailShade, xa, ya, w, 1);
        return;
      }
      const foot = big ? 2 : 1;
      for (let c = 0; c < w; c++) {
        const yEnd = yb + Math.round(Math.sin((Math.PI * (c + 0.5)) / w) * foot) - (big ? 1 : 0);
        for (let y = ya; y < yEnd; y++) {
          const v = (y - ya) / Math.max(1, yb - ya);
          if (burn > 0 && (1 - v) * 0.9 + k * 0.2 + hash2(m * 7 + k, y, 3) * 0.25 < burn * 1.6) continue;
          const lee = d > 0 ? c >= w - 2 : c <= 1;
          const col: PalKey = lee || y === ya ? sailShade : sail;
          px(ctx, col, xa + c, y);
        }
      }
    });
  });
  // ensign at the stern + pennant at the main top
  if (o.flag !== null) {
    const fk = o.flag ?? 'roofRed';
    const fx = tops[2].x;
    rect(ctx, fk, d > 0 ? fx + 1 : fx - 4, tops[2].top, 4, 2);
    if (big) for (let i = 0; i < 6; i++) px(ctx, fk, tops[1].x + d * (1 + i), tops[1].top + (i > 2 ? 1 : 0));
  }
  return deck;
};

/** Small longboat / canoe hull (cx, wy = waterline centre), with `crew` tiny heads on board. */
export const longboat = (ctx: Ctx, cx: number, wy: number, len: number, crew = 0, hull: PalKey = 'wood2', heads: PalKey = 'skin2') => {
  for (let i = 0; i < 3; i++) rect(ctx, i === 2 ? 'r3' : hull, Math.round(cx - len / 2 + i), wy - 3 + i, len - 2 * i, 1);
  rect(ctx, 'wood1', Math.round(cx - len / 2), wy - 3, len, 1);
  for (let i = 0; i < crew; i++) {
    const x = Math.round(cx - len / 2 + 2 + (i * (len - 4)) / Math.max(1, crew - 1));
    rect(ctx, 'r2', x, wy - 5, 1, 2);
    px(ctx, heads, x, wy - 6);
  }
};
