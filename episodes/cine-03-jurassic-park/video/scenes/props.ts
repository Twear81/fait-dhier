import {aRect, Ctx, drawSprite, Legend, rect} from '../../../../engine/core/pixel/draw';

/*
 * Les objets héros : le verre d'eau qui tremble, la tortue et l'ombre du raptor.
 * Les scènes les dessinent au zoom 2 ou 3 ; (x, y) = coin haut gauche sauf mention.
 */

/** Grille de caractères à partir de segments [ligne, colonne, texte] (évite d'aligner des chaînes à la main). */
const grid = (w: number, h: number, segs: [number, number, string][]) => {
  const rows = Array.from({length: h}, () => '.'.repeat(w).split(''));
  for (const [r, c, s] of segs) for (let i = 0; i < s.length; i++) if (s[i] !== ' ') rows[r][c + i] = s[i];
  return rows.map((r) => r.join(''));
};

/** Verre d'eau, 12 × 16, (x, y) = milieu du fond ; `ring` 0..1 = l'onde concentrique qui s'élargit (rien si < 0). */
export const glass = (ctx: Ctx, x: number, y: number, ring: number) => {
  aRect(ctx, 'sky3', 0.55, x - 5, y - 11, 10, 11); // l'eau
  rect(ctx, 'sky2', x - 5, y - 12, 10, 1); // la surface
  if (ring >= 0) {
    const r = 1 + Math.round(ring * 3);
    rect(ctx, 'snow', x - r, y - 12, 1, 1);
    rect(ctx, 'snow', x + r - 1, y - 12, 1, 1);
  }
  rect(ctx, 'snow2', x - 6, y - 16, 1, 16); // parois
  rect(ctx, 'snow2', x + 5, y - 16, 1, 16);
  rect(ctx, 'snow2', x - 6, y - 1, 12, 1); // fond
  rect(ctx, 'snow', x - 4, y - 14, 1, 9); // reflet
};

const TORTOISE_LEGEND: Legend = {s: 'shell1', S: 'shell2', h: 'g1', k: 'r4', K: 'r1', e: 'ink', m: 'ink'};
/** Tortue de profil vers la droite, tête levée, bec ouvert ou fermé. 36 × 12. */
const tortoiseRows = (open: boolean) =>
  grid(36, 12, [
    // carapace en dôme, écailles sombres
    [1, 12, 'SSSSSSS'],
    [2, 9, 'SSShhhsssSSS'],
    [3, 7, 'SShhhssSssssSS'],
    [4, 5, 'SsshssSssssSsssS'],
    [5, 4, 'SsssssSsssssSssssS'],
    [6, 3, 'SssssSSsssssSSsssssS'],
    [7, 2, 'SsssssSsssssssSssssS'],
    [8, 2, 'SSSSSSSSSSSSSSSSSSSSS'],
    // cou tendu et tête levée
    [0, 28, 'kkkk'],
    [1, 27, 'kkkkkk'],
    [2, 26, 'kkkekkkk'],
    [3, 25, open ? 'kkkkkkkkk' : 'kkkkkkkkkk'],
    [4, 24, open ? 'kkkkmmmm' : 'kkkkKKKKK'],
    [5, 23, open ? 'kkkkkkkk' : 'kkkk'],
    [6, 22, 'kkkk'],
    [7, 22, 'kkK'],
    // pattes, queue
    [9, 4, 'KKKK'],
    [10, 4, 'kKKk'],
    [9, 16, 'KKKK'],
    [10, 16, 'kKKk'],
    [8, 1, 'K'],
  ]);

/** Tortue, (x, y) = coin haut gauche. */
export const tortoise = (ctx: Ctx, x: number, y: number, open: boolean, flip = false) =>
  drawSprite(ctx, tortoiseRows(open), TORTOISE_LEGEND, x, y, {outline: 'ink', flip});

const RAPTOR_LEGEND: Legend = {'#': 'ink', t: 'bw2', e: 'spot2'};
/** Tête de raptor en ombre chinoise, de profil vers la gauche, gueule ouverte. 30 × 20. */
const RAPTOR = grid(30, 20, [
  [0, 17, '######'],
  [1, 13, '############'],
  [2, 9, '#################'],
  [3, 6, '############e#######'],
  [4, 3, '#######################'],
  [5, 1, '#########################'],
  [6, 0, '#t#t#t#t####################'],
  [7, 10, '##################'],
  [8, 12, '################'],
  [9, 12, '################'],
  [10, 1, 't.t.t.t.t..#################'],
  [11, 0, '############################'],
  [12, 1, '##########################'],
  [13, 12, '################'],
  [14, 17, '###########'],
  [15, 18, '#########'],
  [16, 19, '########'],
  [17, 20, '#######'],
  [18, 20, '#######'],
  [19, 21, '######'],
]);

/** Ombre du raptor, (x, y) = coin haut gauche ; liseré de lune `rim`, œil qui cligne. */
export const raptor = (ctx: Ctx, x: number, y: number, blink: boolean) =>
  drawSprite(ctx, blink ? RAPTOR.map((r) => r.replace('e', '#')) : RAPTOR, RAPTOR_LEGEND, x, y, {outline: 'nightC'});

/** Arcs du cri, (x, y) = bouche ; `k` 0..1 fait avancer les arcs vers le haut à droite (vers le raptor). */
export const shout = (ctx: Ctx, x: number, y: number, k: number) => {
  for (let i = 0; i < 3; i++) {
    const r = 4 + ((i * 6 + Math.round(k * 6)) % 18);
    const a = Math.max(0, 0.95 - r / 22);
    for (let deg = -100; deg <= 10; deg += 12) {
      const t = (deg * Math.PI) / 180;
      aRect(ctx, 'spot1', a, Math.round(x + r * Math.cos(t)), Math.round(y + r * Math.sin(t)), 1, 1);
    }
  }
};
