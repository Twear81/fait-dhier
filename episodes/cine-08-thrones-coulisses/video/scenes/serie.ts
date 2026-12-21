/** Beats 05, 06, 07 et 09 : l'audition, le temple, les toilettes du plateau, la projection. Personnages originaux dans les décors de la série. */
import {Ctx, clamp, ellipse, hash2, line, rect, W} from '../../../../engine/core/pixel/draw';
import {vignette} from '../../../../engine/core/scenes/shapes';
import {glyphs, glyphsWidth} from '../../../../engine/themes/cinema/scenes';
import type {Scene} from '../../../../engine/core/types';
import {uto} from './common';
import {face, local, poly, Pt, shape} from './figures';
import {throne} from './westeros';

/** Étiquette écrite dans le décor, centrée sur cx. */
const plate = (ctx: Ctx, txt: string, cx: number, y: number, s = 1) => {
  const w = glyphsWidth(txt, s);
  const x = Math.round(cx - w / 2);
  rect(ctx, 'ink', x - 4, y - 4, w + 8, 5 * s + 8);
  rect(ctx, 'cream', x - 3, y - 3, w + 6, 5 * s + 6);
  glyphs(ctx, txt, x, y, 'ink', s);
};

/* ───────────── Beat 05 : l'audition ───────────── */

export const auditionScene = (o: {punch: number}): Scene => ({
  id: 'gt:audition',
  draw: (ctx, e) => {
    rect(ctx, 'stage2', 0, 0, W, 320);
    for (let x = 6; x < W; x += 22) rect(ctx, 'stage3', x, 0, 1, 186);
    // la planche de costume au mur : la cape noire devant le grand mur de glace
    rect(ctx, 'ink', 9, 75, 56, 84);
    rect(ctx, 'wall', 10, 76, 54, 82);
    glyphs(ctx, 'JON SNOW', Math.round(37 - glyphsWidth('JON SNOW', 1) / 2), 80, 'ink', 1);
    rect(ctx, 'sky2', 14, 90, 46, 62);
    for (let x = 16; x < 60; x += 7) rect(ctx, 'sky1', x, 90, 3, 44 + (x % 5));
    rect(ctx, 'snow', 14, 142, 46, 10);
    shape(ctx, 'r3', [[31, 104], [43, 104], [50, 148], [24, 148]]);
    shape(ctx, 'r2', [[26, 102], [37, 98], [48, 102], [50, 112], [37, 109], [24, 112]]);
    for (let i = 0; i < 24; i++) rect(ctx, 'r1', 26 + Math.round(hash2(i, 1) * 22), 101 + Math.round(hash2(i, 2) * 8), 1, 2);
    ellipse(ctx, 'wallShade', 37, 96, 4, 5);
    for (const x of [12, 58]) rect(ctx, 'oilskin', x, 74, 5, 4);

    // le jeune comédien (type), en blouson, son texte à la main
    const cx = 114;
    shape(ctx, 'navy', [[cx - 20, 134], [cx - 7, 129], [cx + 7, 129], [cx + 20, 134], [cx + 30, 146], [cx + 34, 190], [cx - 34, 190], [cx - 30, 146]]);
    poly(ctx, 'roofBlue', [[cx - 20, 134], [cx - 7, 129], [cx - 3, 190], [cx - 24, 190], [cx - 25, 148]]);
    shape(ctx, 'snow2', [[cx - 6, 130], [cx + 6, 130], [cx, 146]]);
    line(ctx, 'metal1', cx, 146, cx, 190);
    shape(ctx, 'roofBlue', [[cx - 8, 129], [cx - 2, 142], [cx - 14, 137]]);
    shape(ctx, 'navy', [[cx + 8, 129], [cx + 2, 142], [cx + 14, 137]]);
    face(ctx, cx, 90, 1.45, {iris: 'wood3', bruise: clamp((e.sec - o.punch) / 0.25), blink: e.f % 100 < 4, brow: 'wood3'});
    const H = local(cx, 90, 1.45);
    shape(ctx, 'wood2', H([[-12, 13], [-13, 3], [-8, -3], [1, -5], [9, -3], [13, 4], [12, 13], [10, 8], [7, 5], [2, 7], [-3, 4], [-8, 9], [-10, 8]]), 'wood3');
    for (const [x, y] of [[-7, -1], [-1, -3], [5, -1], [-9, 4]]) poly(ctx, 'wood1', H([[x, y], [x + 4, y - 1], [x + 3, y + 1], [x, y + 2]]));
    for (let i = 0; i < 18; i++) {
      const x = Math.round((hash2(i, 3) - 0.5) * 16);
      const y = 22 + Math.round(hash2(i, 4) * 5);
      if (y === 23 || y === 24) continue;
      rect(ctx, 'skin3', cx + Math.round(x * 1.45), 90 + Math.round(y * 1.45), 1, 1);
    }
    // les pages du rôle, tenues à deux mains
    shape(ctx, 'cream', [[cx - 12, 156], [cx + 13, 153], [cx + 16, 182], [cx - 9, 185]]);
    for (let i = 0; i < 6; i++) line(ctx, 'r5', cx - 8, 163 + i * 3, cx + 11 - (i % 3) * 3, 161 + i * 3);
    for (const [x, d] of [[cx - 13, 1], [cx + 15, -1]]) {
      shape(ctx, 'skin1', [[x - 3, 166], [x + 3, 166], [x + 3, 176], [x - 3, 176]]);
      for (let i = 0; i < 3; i++) rect(ctx, 'skin2', x + (d > 0 ? 0 : -4), 168 + i * 3, 6, 1);
    }
    // la table du casting, vue depuis nos deux recruteurs de dos
    rect(ctx, 'ink', 0, 184, W, 2);
    rect(ctx, 'wood1', 0, 186, W, 4);
    rect(ctx, 'wood2', 0, 190, W, 130);
    shape(ctx, 'wall', [[68, 187], [92, 186], [94, 194], [70, 195]]);
    for (const [x, hair, coat] of [[24, 'r4', 'stage3'], [160, 'wood3', 'velvetDark']] as const) {
      shape(ctx, coat, [[x - 26, 200], [x - 20, 180], [x - 8, 172], [x + 8, 172], [x + 20, 180], [x + 26, 200]]);
      shape(ctx, 'skin2', [[x - 4, 164], [x + 4, 164], [x + 4, 174], [x - 4, 174]]);
      ellipse(ctx, 'ink', x, 156, 12, 13);
      ellipse(ctx, hair, x, 156, 11, 12);
    }
    vignette(ctx, 0.2);
  },
  spans: () => [{what: 'coquard', start: o.punch, end: o.punch + 0.25}],
  sfx: () => [{at: o.punch, name: 'pop'}],
});

/* ───────────── La comédienne (type) des beats 06 et 07 : cheveux blonds tressés, tunique de cuir ───────────── */

/** Cheveux derrière la tête (à dessiner avant le corps). */
const hairBack = (ctx: Ctx, cx: number, top: number, s: number) => {
  const H = local(cx, top, s);
  shape(ctx, 'sep3', H([[-13, 6], [-7, -2], [7, -2], [13, 6], [16, 24], [15, 44], [7, 40], [-7, 40], [-15, 44], [-16, 24]]), 'sep1');
  for (const x of [-13, -10, 10, 13]) line(ctx, 'blond', cx + Math.round(x * s), top + Math.round(12 * s), cx + Math.round(x * 1.05 * s), top + Math.round(40 * s));
};

/** Cheveux devant : raie au milieu, et la tresse sur l'épaule. */
const hairFront = (ctx: Ctx, cx: number, top: number, s: number) => {
  const H = local(cx, top, s);
  for (const d of [-1, 1]) shape(ctx, 'sep3', H([[0, -2], [d * 8, -1], [d * 12, 6], [d * 13, 18], [d * 10, 14], [d * 8, 7], [d * 1, 3]]), 'sep1');
  line(ctx, 'sep4', cx - Math.round(6 * s), top + Math.round(s), cx - Math.round(10 * s), top + Math.round(9 * s));
  for (let i = 0; i < 7; i++) {
    const x = cx - Math.round((12 - i * 0.4) * s);
    const y = top + Math.round((18 + i * 5) * s);
    ellipse(ctx, 'sep1', x, y, 4, 4);
    ellipse(ctx, i % 2 ? 'blond' : 'sep3', x + (i % 2 ? 1 : -1), y, 3, 3);
  }
};

/* ───────────── Beat 06 : le temple en roseaux tressés ───────────── */

const temple = (ctx: Ctx) => {
  rect(ctx, 'nightA', 0, 0, W, 320);
  for (let i = 0; i < 40; i++) rect(ctx, 'nightC', Math.round(hash2(i, 31) * W), Math.round(hash2(i, 32) * 90), 1, 1);
  const half = (y: number) => Math.round(100 * Math.sqrt(Math.max(0, 1 - ((190 - y) / 108) ** 2)));
  for (let y = 82; y < 190; y++) {
    const hw = half(y);
    rect(ctx, 'wood3', 90 - hw, y, hw * 2, 1);
    // le tressage : bandes horizontales décalées
    if (y % 4 === 0) for (let x = 90 - hw + ((y / 4) % 2) * 4; x < 90 + hw - 4; x += 8) rect(ctx, 'wood2', x, y, 5, 2);
  }
  for (let k = -4; k <= 4; k++) {
    for (let y = 83; y < 190; y++) {
      const x = 90 + Math.round((k / 4.3) * half(y));
      rect(ctx, 'wood1', x, y, 2, 1);
      rect(ctx, 'ink', x + 2, y, 1, 1);
    }
  }
  for (let y = 82; y < 190; y++) for (const d of [-1, 1]) rect(ctx, 'ply2', 90 + d * half(y) - 1, y, 3, 1);
  rect(ctx, 'sep1', 0, 190, W, 130);
  rect(ctx, 'sep2', 0, 190, W, 2);
  for (let i = 0; i < 90; i++) rect(ctx, 'sep0', Math.round(hash2(i, 41) * W), 193 + Math.round(hash2(i, 42) * 100), 2, 1);
};

const brazier = (ctx: Ctx, x: number, f: number) => {
  ctx.globalAlpha = 0.1;
  for (const r of [34, 24, 15]) ellipse(ctx, 'accent', x, 148, r, r);
  ctx.globalAlpha = 1;
  line(ctx, 'ink', x - 6, 190, x, 164);
  line(ctx, 'ink', x + 6, 190, x, 164);
  shape(ctx, 'metal2', [[x - 11, 158], [x + 11, 158], [x + 6, 167], [x - 6, 167]]);
  const t = Math.floor(f / 4);
  [-6, 0, 6].forEach((d, i) => {
    const h = 12 + Math.round(hash2(t, i) * 9);
    shape(ctx, 'roofRed', [[x + d - 5, 158], [x + d + 5, 158], [x + d + (i - 1), 158 - h]], 'roofRed');
    poly(ctx, 'accent', [[x + d - 3, 158], [x + d + 3, 158], [x + d, 158 - h * 0.7]]);
    poly(ctx, 'accentLight', [[x + d - 2, 158], [x + d + 2, 158], [x + d, 158 - h * 0.35]]);
  });
};

/** Une prêtresse âgée, en retrait. */
const elder = (ctx: Ctx, x: number) => {
  shape(ctx, 'stage3', [[x - 8, 142], [x + 8, 142], [x + 14, 188], [x - 14, 188]]);
  ellipse(ctx, 'ink', x, 134, 8, 10);
  ellipse(ctx, 'skin3', x, 135, 6, 8);
  shape(ctx, 'snow2', [[x - 7, 134], [x - 4, 125], [x + 4, 125], [x + 7, 134], [x + 9, 150], [x + 5, 148], [x + 4, 131], [x - 4, 131], [x - 5, 148], [x - 9, 150]], 'r4');
  for (const d of [-3, 3]) rect(ctx, 'ink', x + d - 1, 135, 2, 1);
  rect(ctx, 'redShade', x - 2, 140, 4, 1);
};

/** Le cœur (la moitié d'une tête), avec ses vaisseaux. `w` : tremblement de gelée. */
const heart = (ctx: Ctx, cx: number, cy: number, w: number) => {
  const H = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [cx + Math.round(x * (1 + w)), cy + Math.round(y * (1 - w))]);
  shape(ctx, 'velvetDark', H([[-7, -12], [-9, -21], [-4, -22], [-2, -14]]));
  shape(ctx, 'velvetRed', H([[-1, -13], [0, -23], [7, -24], [12, -18], [8, -16], [6, -19], [4, -18], [5, -12]]));
  shape(ctx, 'velvetRed', H([[-13, -10], [-6, -15], [2, -12], [10, -14], [15, -7], [14, 4], [8, 13], [0, 19], [-7, 14], [-14, 5], [-16, -3]]));
  poly(ctx, 'velvetDark', H([[6, -12], [15, -7], [14, 4], [8, 13], [0, 19], [4, 8], [9, -2]]));
  poly(ctx, 'velvet', H([[-12, -8], [-6, -12], [0, -9], [-5, -5], [-12, 0]]));
  for (const [x0, y0, x1, y1] of [[0, -11, -3, 0], [-3, 0, -1, 9], [-3, 0, -10, 6], [0, -11, 7, -2]]) {
    const [a, b] = H([[x0, y0], [x1, y1]]);
    line(ctx, 'velvetDark', a[0], a[1], b[0], b[1]);
  }
  const [g] = H([[-10, -7]]);
  rect(ctx, 'dusk2', g[0], g[1], 4, 2);
  rect(ctx, 'cream', g[0] + 1, g[1], 2, 1);
};

export const templeScene = (o: {jelly: number}): Scene => ({
  id: 'gt:temple',
  draw: (ctx, e) => {
    temple(ctx);
    elder(ctx, 44);
    elder(ctx, 136);
    brazier(ctx, 17, e.f);
    brazier(ctx, 163, e.f + 7);
    const cx = 90;
    const top = 96;
    hairBack(ctx, cx, top, 1.35);
    // assise sur les talons, jupe de cuir étalée
    shape(ctx, 'wood3', [[cx - 17, 164], [cx + 17, 164], [cx + 34, 190], [cx + 30, 196], [cx - 30, 196], [cx - 34, 190]]);
    for (const x of [-20, -7, 8, 21]) line(ctx, 'ink', cx + x / 2, 170, cx + x, 194);
    shape(ctx, 'skin2', [[cx - 17, 138], [cx + 17, 138], [cx + 19, 152], [cx - 19, 152]]);
    shape(ctx, 'wood2', [[cx - 13, 139], [cx - 5, 137], [cx, 146], [cx + 5, 137], [cx + 13, 139], [cx + 15, 168], [cx - 15, 168]]);
    for (let y = 150; y < 166; y += 4) line(ctx, 'wood1', cx - 4, y, cx + 4, y + 3);
    face(ctx, cx, top, 1.35, {iris: 'roofBlue', brow: 'sep1', blink: e.f % 90 < 4});
    hairFront(ctx, cx, top, 1.35);
    // le jus rouge : bouche et menton
    for (const [x, y, w, h] of [[-4, 128, 6, 2], [0, 130, 5, 2], [4, 126, 2, 3], [-1, 132, 2, 4]]) rect(ctx, 'velvetRed', cx + x, y, w, h);
    // les bras, le cœur, les mains devant
    for (const d of [-1, 1]) shape(ctx, 'skin1', [[cx + d * 17, 140], [cx + d * 27, 160], [cx + d * 17, 170], [cx + d * 13, 163], [cx + d * 19, 158], [cx + d * 13, 147]]);
    const k = e.sec > o.jelly ? Math.max(0, 1 - (e.sec - o.jelly) / 0.8) : 0;
    const wob = Math.sin(e.sec * 14) * (0.015 + k * 0.14);
    heart(ctx, cx, 154, wob);
    for (const d of [-1, 1]) {
      shape(ctx, 'skin1', [[cx + d * 11, 158], [cx + d * 20, 160], [cx + d * 18, 170], [cx + d * 8, 171], [cx + d * 6, 166]]);
      for (let i = 0; i < 3; i++) line(ctx, 'skin3', cx + d * (7 + i), 162 + i * 3, cx + d * (13 + i), 160 + i * 3);
      rect(ctx, 'velvetRed', cx + d * 12 - 2, 166, 5, 3);
    }
    const drip = Math.floor(e.sec * 10) % 12;
    rect(ctx, 'velvetRed', cx - 1, 173 + drip, 2, 3);
    // les mouches attirées par le faux sang
    for (let i = 0; i < 3; i++) {
      const a = e.sec * (3 + i) + i * 2;
      const x = Math.round(cx + (i % 2 ? -1 : 1) * (30 + i * 4) + Math.cos(a) * 7);
      const y = Math.round(146 + Math.sin(a * 1.7) * (10 + i * 4));
      rect(ctx, 'ink', x, y, 2, 2);
      rect(ctx, 'snow2', x - 1, y - 1, 1, 1);
      rect(ctx, 'snow2', x + 2, y - 1, 1, 1);
    }
    // on est sur le tournage : la perche et le clap
    line(ctx, 'metal2', W, 76, 138, 88);
    line(ctx, 'metal1', W, 75, 138, 87);
    ellipse(ctx, 'ink', 133, 90, 7, 4);
    ellipse(ctx, 'stage3', 133, 90, 6, 3);
    shape(ctx, 'stage1', [[7, 181], [46, 181], [46, 198], [7, 198]]);
    shape(ctx, 'cream', [[7, 174], [46, 171], [46, 177], [7, 180]]);
    for (let x = 11; x < 44; x += 10) poly(ctx, 'ink', [[x, 174], [x + 5, 173], [x + 2, 180], [x - 3, 180]]);
    glyphs(ctx, 'DAENERYS', 11, 187, 'cream', 1);
    vignette(ctx, 0.25);
  },
});

/* ───────────── Beat 07 : collée aux toilettes du plateau ───────────── */

export const toiletScene = (o: {pull: number; pull2: number}): Scene => ({
  id: 'gt:toilet',
  draw: (ctx, e) => {
    const tug = (t0: number, d: number) => {
      const k = (e.sec - t0) / d;
      return k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0;
    };
    const k = Math.max(tug(o.pull, 0.8), tug(o.pull2, 0.6));
    const up = Math.round(k * 9);
    const side = Math.round(k * 6);
    // dehors : la nuit sur le plateau, la roulotte-toilettes
    rect(ctx, 'nightA', 0, 0, W, 320);
    for (let i = 0; i < 30; i++) rect(ctx, 'nightC', Math.round(hash2(i, 51) * W), Math.round(hash2(i, 52) * 80), 1, 1);
    rect(ctx, 'sep0', 0, 192, W, 128);
    rect(ctx, 'sep1', 0, 192, W, 2);
    rect(ctx, 'ink', 67, 81, 108, 112);
    rect(ctx, 'metal1', 68, 82, 106, 110);
    rect(ctx, 'metal2', 68, 82, 106, 5);
    rect(ctx, 'sky4', 76, 100, 82, 92);
    for (let x = 90; x < 158; x += 14) rect(ctx, 'navy', x, 100, 1, 92);
    for (let y = 114; y < 192; y += 14) rect(ctx, 'navy', 76, y, 82, 1);
    plate(ctx, 'WC', 117, 87, 1);
    // la porte grande ouverte
    shape(ctx, 'ply1', [[158, 100], [174, 94], [174, 196], [158, 192]]);
    rect(ctx, 'metal2', 161, 146, 3, 5);
    // chasse d'eau, papier, cuvette
    shape(ctx, 'snow', [[96, 134], [144, 134], [144, 164], [96, 164]]);
    rect(ctx, 'metal2', 99, 137, 7, 3);
    ellipse(ctx, 'ink', 151, 126, 5, 5);
    ellipse(ctx, 'cream', 151, 126, 4, 4);
    rect(ctx, 'cream', 147, 126, 4, 12);
    shape(ctx, 'snow', [[95, 169], [145, 169], [136, 183], [130, 192], [110, 192], [104, 183]]);
    shape(ctx, 'snow2', [[90, 163], [150, 163], [150, 170], [90, 170]]);

    // elle, en costume, tirée hors du siège
    const cx = 120 - side;
    const top = 100 - up;
    hairBack(ctx, cx, top, 1.1);
    shape(ctx, 'wood2', [[cx - 11, 132 - up], [cx - 4, 130 - up], [cx, 138 - up], [cx + 4, 130 - up], [cx + 11, 132 - up], [cx + 13, 160 - up], [cx - 13, 160 - up]]);
    shape(ctx, 'wood3', [[cx - 13, 158 - up], [cx + 13, 158 - up], [cx + 20, 169 - up], [cx + 14, 176 - up], [cx - 18, 176 - up], [cx - 20, 168 - up]]);
    for (const d of [-9, 6]) {
      shape(ctx, 'wood3', [[cx + d, 175 - up], [cx + d + 6, 175 - up], [cx + d + 3, 188], [cx + d - 3, 188]]);
      shape(ctx, 'sep1', [[cx + d - 5, 188], [cx + d + 3, 188], [cx + d + 3, 193], [cx + d - 5, 193]]);
    }
    // bras droit : la main agrippe la paroi ; bras gauche tendu vers Uto
    shape(ctx, 'skin1', [[cx + 11, 134 - up], [cx + 26, 142 - up], [156, 130], [156, 137], [cx + 26, 149 - up], [cx + 11, 143 - up]]);
    face(ctx, cx, top, 1.1, {iris: 'roofBlue', brow: 'sep1', mood: 'annoyed'});
    hairFront(ctx, cx, top, 1.1);
    for (const [x, y, w, h] of [[-7, 142, 8, 9], [-3, 151, 6, 6], [-15, 166, 12, 7], [4, 169, 9, 5]]) rect(ctx, 'velvetRed', cx + x, y - up, w, h);
    // les fils de faux sang entre elle et le siège : ils s'étirent quand elle se soulève
    for (const [a, b] of [[-17, 104], [-8, 112], [3, 124], [13, 136]]) {
      line(ctx, 'velvetRed', cx + a, 174 - up, b, 166);
      line(ctx, 'velvetRed', cx + a + 1, 174 - up, b + 1, 166);
      ellipse(ctx, 'velvetRed', b, 167, 3, 1);
    }
    ellipse(ctx, 'velvetDark', 118, 194, 26, 3);
    for (let i = 0; i < 4; i++) ellipse(ctx, 'velvetRed', 96 - i * 15, 196 + (i % 2) * 3, 4, 2);

    // Uto tire de toutes ses forces
    const ux = 68 - side;
    uto(ctx, e, ux, 196, {tool: 'none'});
    const hand: Pt = [cx - 27, 152 - up];
    shape(ctx, 'skin1', [[cx - 11, 135 - up], [cx - 11, 143 - up], [hand[0], hand[1] + 4], [hand[0], hand[1] - 3]]);
    shape(ctx, 'g4', [[ux + 7, 168], [hand[0] - 2, hand[1] - 2], [hand[0] + 1, hand[1] + 4], [ux + 11, 176]]);
    ellipse(ctx, 'skin2', hand[0], hand[1] + 1, 4, 3);
    if (k > 0.2) {
      for (const [x, y, dx, dy] of [[46, 140, -5, -4], [56, 134, -2, -6], [70, 132, 2, -6], [150, 108, 5, -4]]) line(ctx, 'cream', x, y, x + dx, y + dy);
    }
    vignette(ctx, 0.25);
  },
  spans: () => [{what: 'on tire', start: o.pull, end: o.pull + 0.8}, {what: 'on tire encore', start: o.pull2, end: o.pull2 + 0.6}],
  sfx: () => [{at: o.pull2 + 0.3, name: 'pop'}],
});

/* ───────────── Beat 09 : la projection du premier épisode ───────────── */

/** La salle du trône à l'écran : pierre, hautes fenêtres, colonnes, le trône au fond. */
const throneRoom = (ctx: Ctx) => {
  rect(ctx, 'r1', 8, 76, 164, 100);
  for (let y = 84; y < 176; y += 9) {
    rect(ctx, 'r2', 8, y, 164, 1);
    for (let x = 8 + ((y % 2) * 9); x < 170; x += 20) rect(ctx, 'r2', x, y - 8, 1, 8);
  }
  for (const x of [34, 146]) {
    shape(ctx, 'sky2', [[x - 10, 94], [x, 80], [x + 10, 94], [x + 10, 142], [x - 10, 142]], 'r3');
    rect(ctx, 'sky1', x - 8, 94, 7, 46);
    rect(ctx, 'r3', x, 84, 1, 58);
    rect(ctx, 'r3', x - 10, 118, 20, 1);
  }
  for (const x of [58, 116]) {
    rect(ctx, 'r4', x, 76, 7, 100);
    rect(ctx, 'r5', x, 76, 2, 100);
    rect(ctx, 'r5', x - 2, 80, 11, 4);
  }
  throne(ctx, 90, 182);
};

/** Lui (type) : chevalier en armure dorée, cape blanche, cheveux blonds courts. */
const knight = (ctx: Ctx, cx: number, f: number) => {
  const top = 98;
  shape(ctx, 'snow2', [[cx - 16, 130], [cx + 14, 130], [cx + 6, 178], [cx - 30, 178]], 'r4');
  shape(ctx, 'oilskinShade', [[cx - 15, 132], [cx + 15, 132], [cx + 17, 152], [cx + 13, 178], [cx - 13, 178], [cx - 17, 152]]);
  poly(ctx, 'oilskin', [[cx - 13, 134], [cx - 1, 136], [cx - 1, 160], [cx - 13, 152]]);
  line(ctx, 'wood2', cx, 134, cx, 176);
  for (const y of [160, 167]) line(ctx, 'wood2', cx - 13, y, cx + 13, y);
  for (const d of [-1, 1]) {
    shape(ctx, 'oilskin', [[cx + d * 9, 129], [cx + d * 19, 131], [cx + d * 24, 142], [cx + d * 13, 144]]);
    line(ctx, 'oilskinShade', cx + d * 12, 136, cx + d * 22, 139);
    shape(ctx, 'oilskinShade', [[cx + d * 16, 144], [cx + d * 22, 143], [cx + d * 23, 172], [cx + d * 18, 172]]);
  }
  shape(ctx, 'velvetDark', [[cx - 8, 127], [cx + 8, 127], [cx, 137]]);
  face(ctx, cx, top, 1.05, {iris: 'g3', brow: 'sep2', blink: f % 96 < 4});
  const H = local(cx, top, 1.05);
  shape(ctx, 'blond', H([[-12, 12], [-12, 2], [-6, -3], [4, -3], [12, 1], [13, 11], [10, 6], [5, 3], [-2, 6], [-8, 5], [-10, 11]]), 'sep1');
  poly(ctx, 'sep4', H([[-8, 0], [0, -2], [-3, 3], [-8, 3]]));
  for (let i = 0; i < 12; i++) rect(ctx, 'skin3', cx - 7 + Math.round(hash2(i, 61) * 14), top + 22 + Math.round(hash2(i, 62) * 7), 1, 1);
};

/** Elle (type) : reine en robe grenat, longs cheveux blonds ondulés et tressés. Mêmes yeux et même blond que lui. */
const queen = (ctx: Ctx, cx: number, f: number) => {
  const top = 98;
  const H = local(cx, top, 1.05);
  shape(ctx, 'blond', H([[-13, 5], [-7, -2], [7, -2], [13, 5], [16, 18], [13, 26], [18, 36], [14, 44], [18, 54], [6, 52], [-6, 52], [-18, 54], [-14, 44], [-18, 36], [-13, 26], [-16, 18]]), 'sep1');
  shape(ctx, 'velvetRed', [[cx - 13, 131], [cx + 13, 131], [cx + 12, 154], [cx + 22, 178], [cx - 22, 178], [cx - 12, 154]]);
  poly(ctx, 'velvetDark', [[cx + 3, 133], [cx + 13, 131], [cx + 12, 154], [cx + 22, 178], [cx + 8, 178]]);
  poly(ctx, 'skin1', [[cx - 6, 129], [cx + 6, 129], [cx, 141]]);
  line(ctx, 'oilskin', cx - 8, 129, cx, 142);
  line(ctx, 'oilskin', cx + 8, 129, cx, 142);
  ellipse(ctx, 'oilskin', cx, 144, 3, 3);
  rect(ctx, 'oilskin', cx - 12, 155, 24, 4);
  for (const d of [-1, 1]) shape(ctx, 'velvetRed', [[cx + d * 12, 132], [cx + d * 19, 142], [cx + d * 27, 170], [cx + d * 17, 172], [cx + d * 12, 150]]);
  face(ctx, cx, top, 1.05, {iris: 'g3', brow: 'sep2', blink: f % 96 < 4});
  for (const d of [-1, 1]) {
    shape(ctx, 'blond', H([[0, -2], [d * 8, -1], [d * 12, 6], [d * 13, 24], [d * 10, 20], [d * 9, 8], [d * 1, 3]]), 'sep1');
    for (let y = 16; y < 48; y += 7) line(ctx, 'sep4', cx + d * 14, top + y, cx + d * 16, top + y + 4);
  }
  for (let x = -10; x <= 10; x += 4) ellipse(ctx, 'sep3', cx + x, top + 1 + Math.abs(x) / 4, 2, 2);
};

export const screeningScene = (o: {ask: number; link: number}): Scene => ({
  id: 'gt:screening',
  draw: (ctx, e) => {
    rect(ctx, 'nightA', 0, 0, W, 320);
    rect(ctx, 'ink', 6, 74, 168, 96);
    ctx.save();
    ctx.beginPath();
    ctx.rect(8, 76, 164, 92);
    ctx.clip();
    throneRoom(ctx);
    knight(ctx, 45, e.f);
    queen(ctx, 135, e.f + 30);
    ctx.restore();
    plate(ctx, 'JAIME', 45, 159, 1);
    plate(ctx, 'CERSEI', 135, 159, 1);
    if (e.sec >= o.link) {
      rect(ctx, 'ink', 59, 160, 62, 4);
      rect(ctx, 'accent', 58, 161, 64, 2);
    }
    // les premiers spectateurs, de dos
    const heads: [number, PalKeyT][] = [[18, 'r2'], [54, 'wood3'], [90, 'r3'], [126, 'sep0'], [162, 'r2']];
    heads.forEach(([x, hair], i) => {
      shape(ctx, 'stage2', [[x - 17, 209], [x - 13, 200], [x + 13, 200], [x + 17, 209]]);
      ellipse(ctx, 'stage3', x, 195, 9, 9);
      ellipse(ctx, hair, x, 194, 8, 8);
      const t = (e.sec - o.ask - [0, 0.3, 0.15, 0.4, 0.2][i]) / 0.2;
      if (i % 2 === 0 && t > 0) {
        const y = 180 - Math.round(clamp(t) * 4);
        glyphs(ctx, '?', x - 4 + 1, y - 6 + 1, 'ink', 3);
        glyphs(ctx, '?', x - 4, y - 6, 'accentLight', 3);
      }
    });
    vignette(ctx, 0.2);
  },
  spans: () => [{what: 'points d\'interrogation', start: o.ask, end: o.ask + 0.6}],
  sfx: () => [{at: o.ask, name: 'pop'}],
});

type PalKeyT = string;
