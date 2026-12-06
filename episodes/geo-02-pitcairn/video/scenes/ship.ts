import {PalKey} from '../../../../engine/core/palette';
import {Ctx, hash2, line, px, rect} from '../../../../engine/core/pixel/draw';

/**
 * Three-masted sailing ship, side view (the Bounty, the 1814 frigates, the 1831 ship).
 * (cx, wy) = waterline centre, `len` = hull length in grid px. Bow on the left unless `bowRight`.
 * `burn` (0..1) eats the sails from the bottom up; `furled` draws the sails rolled on the yards (at anchor).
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
  gunports?: boolean;
  furled?: boolean;
  flag?: PalKey | null;
  burn?: number;
};

/** Returns the deck height (screen y of the deck line), handy to put people on board. */
export const ship = (ctx: Ctx, cx: number, wy: number, o: ShipLook): number => {
  const L = o.len;
  const d = o.bowRight ? -1 : 1; // +1: bow on the left
  const X = (u: number) => Math.round(cx - d * u); // u > 0 towards the bow
  const hull = o.hull ?? 'wood3';
  const shade = o.hullShade ?? 'r3';
  const sail = o.sail ?? 'wall';
  const sailShade = o.sailShade ?? 'wallShade';
  const rig = o.rigging ?? 'r2';
  const mastK = o.mast ?? 'wood3';
  const hh = Math.max(3, Math.round(L * 0.15));
  const deck = wy - hh;

  // hull: rows from the deck down to the keel, tapering at bow and stern; raised quarterdeck at the stern
  for (let i = 0; i <= hh; i++) {
    const bowIn = Math.round(Math.pow(i / hh, 1.4) * L * 0.12);
    const sternIn = Math.round((i / hh) * L * 0.05);
    const u0 = -L / 2 + sternIn;
    const u1 = L / 2 - bowIn;
    const xa = Math.min(X(u0), X(u1));
    const xb = Math.max(X(u0), X(u1));
    rect(ctx, i > hh * 0.6 ? shade : hull, xa, deck + i, xb - xa + 1, 1);
  }
  const qd = Math.max(2, Math.round(L * 0.04));
  {
    const xa = Math.min(X(-L / 2), X(-L * 0.28));
    const xb = Math.max(X(-L / 2), X(-L * 0.28));
    rect(ctx, hull, xa, deck - qd, xb - xa + 1, qd);
    rect(ctx, 'wood2', Math.min(X(-L / 2), X(-L / 2 + 2)), deck - qd, 2, qd + 2); // stern windows frame
  }
  // wale stripe + gunports
  const sy = deck + Math.max(1, Math.round(hh * 0.3));
  {
    const xa = Math.min(X(-L / 2 + 1), X(L / 2 - 2));
    const xb = Math.max(X(-L / 2 + 1), X(L / 2 - 2));
    rect(ctx, o.stripe ?? 'ochreShade', xa, sy, xb - xa + 1, 1);
    if (o.gunports) for (let u = -L * 0.38; u < L * 0.36; u += Math.max(3, L / 14)) rect(ctx, 'ink', X(u), sy + 1, 1, 1);
  }
  rect(ctx, 'r3', Math.min(X(-L / 2), X(L / 2)), deck, L, 1); // rail
  // bowsprit
  line(ctx, rig, X(L / 2 - 2), deck - 1, X(L / 2 + L * 0.18), deck - Math.round(L * 0.12));

  // masts: fore, main, mizzen (u, height ratio)
  const masts: [number, number][] = [[L * 0.24, 0.82], [0, 0.95], [-L * 0.26, 0.7]];
  const tops = masts.map(([u, hr]) => ({x: X(u), top: deck - Math.round(L * hr)}));
  // stays (rigging lines) first, under the sails
  line(ctx, rig, tops[0].x, tops[0].top, X(L / 2 + L * 0.16), deck - Math.round(L * 0.11));
  line(ctx, rig, tops[1].x, tops[1].top, tops[0].x, tops[0].top + 2);
  line(ctx, rig, tops[2].x, tops[2].top, tops[1].x, tops[1].top + 2);
  line(ctx, rig, tops[2].x, tops[2].top, X(-L / 2), deck - qd);
  tops.forEach(({x, top}) => rect(ctx, mastK, x, top, 1, deck - top));

  // sails: 3 stacked square sails per mast, narrower upwards, belly lit on the wind side
  const burn = o.burn ?? 0;
  masts.forEach(([, hr], m) => {
    const {x, top} = tops[m];
    const mh = deck - top;
    const tiers = [
      {w: L * 0.3, y0: 0.62, y1: 0.92},
      {w: L * 0.25, y0: 0.34, y1: 0.6},
      {w: L * 0.18, y0: 0.1, y1: 0.32},
    ];
    tiers.forEach((tr, k) => {
      const w = Math.max(3, Math.round(tr.w * (m === 2 ? 0.8 : 1) * (hr > 0.9 ? 1.05 : 1)));
      const ya = deck - Math.round(mh * tr.y1);
      const yb = deck - Math.round(mh * tr.y0);
      const xa = x - Math.floor(w / 2);
      // yard
      rect(ctx, mastK, xa - 1, ya - 1, w + 2, 1);
      if (o.furled) {
        rect(ctx, sailShade, xa, ya, w, 1);
        return;
      }
      for (let y = ya; y < yb; y++) {
        const v = (y - ya) / Math.max(1, yb - ya); // 0 top -> 1 bottom
        if (burn > 0 && (1 - v) * 0.9 + k * 0.2 + hash2(m * 7 + k, y, 3) * 0.25 < burn * 1.6) continue;
        const belly = Math.round(Math.sin(v * Math.PI) * 1);
        rect(ctx, sail, xa - belly, y, w + belly * 2, 1);
        rect(ctx, sailShade, d > 0 ? xa + w - 2 + belly : xa - belly, y, 2, 1);
      }
    });
  });
  // flag at the stern
  if (o.flag !== null) {
    const fx = tops[2].x;
    rect(ctx, o.flag ?? 'roofRed', d > 0 ? fx + 1 : fx - 4, tops[2].top, 4, 2);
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
