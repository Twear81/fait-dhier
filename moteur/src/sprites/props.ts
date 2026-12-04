import {Ctx, drawSprite, Legend, px, rect} from '../pixel/draw';
import {PalKey} from '../palette';

// ---- Sablier (apostrophe du logo, compteur HUD) 7x9 ----
export const HOURGLASS = [
  'FFFFFFF',
  '.gsssg.',
  '.gsssg.',
  '..gsg..',
  '...g...',
  '..gsg..',
  '.gsssg.',
  '.gsssg.',
  'FFFFFFF',
];
export const HOURGLASS_LEGEND: Legend = {F: 'accentShade', g: 'sky1', s: 'accent'};

// ---- Drapeau de checkpoint 9x15 ----
export const FLAG = [
  'rrrrrrr..',
  'RRRRRRRR.',
  'RRRRRRRRR',
  'RRRRRRRR.',
  'rrrrrrr..',
  'p........',
  'p........',
  'p........',
  'p........',
  'p........',
  'p........',
  'p........',
  'p........',
  'pp.......',
  'ppp......',
];
export const FLAG_LEGEND: Legend = {R: 'accent', r: 'accentShade', p: 'wall'};
// ---- Globe 8x8 (icône du monde Géographie) ----
export const GLOBE = ['..bbbb..', '.bggbbb.', 'bgggbbbb', 'bggbbggb', 'bbbbgggb', 'bbbbggbb', '.bbbgbb.', '..bbbb..'];
export const GLOBE_LEGEND: Legend = {b: 'sky3', g: 'g2'};

export const FLAG_WAVE = (f: number) => {
  // petit ondulement : décale la pointe
  const rows = FLAG.slice();
  if (f % 2 === 1) {
    rows[1] = 'RRRRRRR..';
    rows[2] = 'RRRRRRRR.';
    rows[3] = 'RRRRRRRRR';
  }
  return rows;
};

// ---- Curseur de carte (flèche) 7x9 + triangle ▶ 5x9 ----
export const ARROW = [
  'X......',
  'XX.....',
  'XWX....',
  'XWWX...',
  'XWWWX..',
  'XWWWWX.',
  'XWWXXXX',
  'XWXX...',
  'XX.....',
];
export const ARROW_LEGEND: Legend = {X: 'ink', W: 'cream'};
export const PLAY = ['X....', 'XX...', 'XXX..', 'XXXX.', 'XXXXX', 'XXXX.', 'XXX..', 'XX...', 'X....'];
export const PLAY_LEGEND: Legend = {X: 'cream'};

// ---- Bébé emmailloté 6x7 ----
export const BABY = [
  '.BBBB.',
  'BBBBBB',
  'sseses',
  'ssssss',
  'SSSSSS',
  'wwwwww',
  'xwwwwx',
];
export const BABY_LEGEND: Legend = {B: 'snow', s: 'skin1', e: 'ink', S: 'accent', w: 'wall', x: 'wallShade'};

// ---- Bateau de pêche 20x11 ----
export const BOAT = [
  '.........m.........',
  '.........m.........',
  '.....ssssm.........',
  '.....sssssm........',
  '.....ssssssm.......',
  '.........m.........',
  '..hhhhhhhhhhhhhhh..',
  '..HHHHHHHHHHHHHHHh.',
  '...HHHHHHHHHHHHHH..',
  '....rrrrrrrrrrrr...',
];
export const BOAT_LEGEND: Legend = {m: 'r1', s: 'wall', h: 'roofRed', H: 'roofBlue', r: 'r2'};

// ---- Oiseau (2 frames) ----
export const BIRD = [
  ['X.X', '.X.'],
  ['.X.', 'X.X'],
];

// ---- Île minuscule pour l'océan 13x8 ----
export const ISLET = [
  '.....nn......',
  '....nnnn.....',
  '...rrrrrr....',
  '..rrrrrrrr...',
  '.ggrrrrrrgg..',
  'gggggggggggg.',
  'rrggggggggrr.',
];
export const ISLET_LEGEND: Legend = {n: 'snow', r: 'r1', g: 'g2'};

// ---- Panneau ✈ barré non utilisé ici ----

export const spriteRect = (ctx: Ctx, rows: string[], legend: Legend, x: number, y: number, outline: PalKey | null = 'r3') =>
  drawSprite(ctx, rows, legend, x, y, {outline});

export const drawBird = (ctx: Ctx, x: number, y: number, f: number, k: PalKey = 'r2') => {
  BIRD[f % 2].forEach((r, j) =>
    r.split('').forEach((c, i) => {
      if (c === 'X') px(ctx, k, x + i, y + j);
    }),
  );
};
void rect;

// ---- Swaddled baby Uto 10x10 (held in arms): blue cap, tiny orange scarf ----
export const BABY2 = [
  '...BBBB...',
  '..BBBBBB..',
  '..ssssss..',
  '..sesses..',
  '..ssssss..',
  '.SSSSSSSS.',
  'wwwwwwwSSw',
  'wwxwwwxwww',
  'wwwwwwwwww',
  '.xwwwwwwx.',
];
export const BABY2_LEGEND: Legend = {B: 'roofBlue', s: 'skin1', e: 'ink', S: 'accent', w: 'snow', x: 'snow2'};

// ---- Baby Uto 3: swaddled bundle 12x11, readable face, blue cap, tiny orange scarf ----
export const BABY3 = [
  '...BBBBBB...',
  '..BBBBBBBB..',
  '..BBBBBBbb..',
  '..ssssssss..',
  '..sesssses..',
  '..scsssscs.',
  '..ssstttsss.',
  '.SSSSSSSSSd.',
  'wwwwwSSdwwww',
  'wxwwwwSwwwxw',
  'wwwwwwwwwwww',
  '.xxwwwwwwxx.',
];
export const BABY3_LEGEND: Legend = {B: 'roofBlue', b: 'sea2', s: 'skin1', c: 'skin2', t: 'skin2', e: 'ink', S: 'accent', d: 'accentShade', w: 'snow', x: 'snow2'};
export const HEART = ['rr.rr', 'rrrrr', '.rrr.', '..r..'];
export const HEART_LEGEND: Legend = {r: 'roofRed'};
