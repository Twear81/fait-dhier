/** Petits sprites de l'épisode : animaux, motoneige, panneau ours, cimetière, recherche. */
import {Ctx, drawSprite, Legend, rect} from '../../../../engine/core/pixel/draw';

const draw = (ctx: Ctx, rows: string[], legend: Legend, x: number, y: number, flip = false, outline: string | null = 'r3') =>
  drawSprite(ctx, rows, legend, x, y - rows.length + 1, {flip, outline});

/* ---- animaux (pieds en y) ---- */
const DOG = [
  '.........bb',
  '........bbbe',
  'b......bbbbbn',
  '.bbbbbbbbbb..',
  '.bbbbbbbbb...',
  '.bb.b..b.bb..',
  '.b..b..b..b..',
];
export const dog = (ctx: Ctx, x: number, y: number, flip = false) => draw(ctx, DOG, {b: 'wood1', e: 'ink', n: 'ink'}, x, y, flip);

const CAT = [
  '........c.c',
  '........ccc',
  'c.......cec',
  '.c.cccccccc',
  '..ccccccc..',
  '..c.c..c.c.',
];
export const cat = (ctx: Ctx, x: number, y: number, flip = false) => draw(ctx, CAT, {c: 'r4', e: 'oilskin'}, x, y, flip);

const BEAR = [
  '..........ww.',
  '.wwwwwwwwwwwe',
  'wwwwwwwwwwwwwn',
  'wwwwwwwwwww...',
  '.ww.ww..ww.ww.',
  '.ww.ww..ww.ww.',
];
export const bear = (ctx: Ctx, x: number, y: number, flip = false) => draw(ctx, BEAR, {w: 'snow2', e: 'ink', n: 'ink'}, x, y, flip);

/* ---- motoneige (pieds en y, avant à droite) ---- */
const SNOWMOBILE = [
  '......gg........',
  '.....ggggg......',
  '..kkkkgggggggg..',
  '.kkkkkkkkggggggw',
  '..ggggggggggggg.',
  '...rrrrrrrrr....',
  '.sssssssssss.sss',
];
export const snowmobile = (ctx: Ctx, x: number, y: number, flip = false) =>
  draw(ctx, SNOWMOBILE, {g: 'roofRed', k: 'ink', w: 'oilskin', r: 'r2', s: 'slate'}, x, y, flip);

/** Panneau triangulaire « ours polaire » sur son poteau. (x, y) = pied du poteau. */
const BEAR_SIGN = [
  '.......R.......',
  '......RwR......',
  '.....RwwwR.....',
  '....RwwwwwR....',
  '...RwwbbbwwR...',
  '..RwwbbbbbbwR..',
  '.RwwwbwwbwwwwR.',
  'RRRRRRRRRRRRRRR',
];
export const bearSign = (ctx: Ctx, x: number, y: number) => {
  rect(ctx, 'r1', x, y - 18, 1, 18);
  draw(ctx, BEAR_SIGN, {R: 'roofRed', w: 'snow', b: 'ink'}, x - 7, y - 17);
};

/* ---- cimetière ---- */
const CROSS = ['.ww.', 'wwwww', '.ww.', '.ww.', '.ww.', '.ww.'];
export const cross = (ctx: Ctx, x: number, y: number) => draw(ctx, CROSS, {w: 'snow'}, x - 2, y, false, 'r2');

const COFFIN = [
  '..wwwwwwwwwwwwww..',
  '.wWWWWWWWWWWWWWWw.',
  'wWWWWWWWWWWWWWWWWw',
  'wwwwwwwwwwwwwwwwww',
  '.wwwwwwwwwwwwwwww.',
];
export const coffin = (ctx: Ctx, x: number, y: number) => draw(ctx, COFFIN, {w: 'wood2', W: 'wood1'}, x - 9, y, false, 'wood3');

const URN = ['.sss.', 'sssss', '.sss.', 'sssss', 'sssss', '.sss.'];
export const urn = (ctx: Ctx, x: number, y: number) => draw(ctx, URN, {s: 'slate'}, x - 2, y);

const TENT = [
  '......t......',
  '.....ttt.....',
  '....ttTtt....',
  '...tttTttt...',
  '..ttttTtttt..',
  '.tttttTttttt.',
  'ttttttdtttttt',
  'tttttdddttttt',
];
export const tent = (ctx: Ctx, x: number, y: number) => draw(ctx, TENT, {t: 'roofBlue', T: 'navy', d: 'nightA'}, x - 6, y);

/** Pelle plantée dans la neige. */
export const shovel = (ctx: Ctx, x: number, y: number) => {
  rect(ctx, 'wood2', x, y - 12, 1, 9);
  rect(ctx, 'slate', x - 1, y - 4, 3, 4);
  rect(ctx, 'wood2', x - 1, y - 13, 3, 1);
};

/* ---- icônes des malus (9x9, barrées par le code de la barre) ---- */
export const MALUS_ICONS: Record<string, string[]> = {
  baby: ['...xxx...', '..xxxxx..', '..x.x.x..', '..xxxxx..', '...xxx...', '.xxxxxxx.', 'xxxxxxxxx', '.xxxxxxx.', '..xxxxx..'],
  sun: ['....x....', '.x..x..x.', '..xxxxx..', '..xxxxx..', 'xxxxxxxxx', '..xxxxx..', '..xxxxx..', '.x..x..x.', '....x....'],
  cat: ['x.....x..', 'xx...xx..', 'xxxxxxx..', 'x.xxx.x..', 'xxxxxxx..', '.xxxxx..x', '.xxxxxx.x', '.xxxxxxxx', '.x.x.x.x.'],
  bear: ['.xx...xx.', 'xxxxxxxxx', 'xx.xxx.xx', 'xxxxxxxxx', 'xxxx.xxxx', '.xxxxxxx.', '.xxxxxxx.', 'xxx...xxx', 'xx.....xx'],
  frost: ['....x....', '.x..x..x.', '..x.x.x..', '...xxx...', 'xxxxxxxxx', '...xxx...', '..x.x.x..', '.x..x..x.', '....x....'],
  house: ['....x....', '...xxx...', '..xxxxx..', '.xxxxxxx.', 'xxxxxxxxx', '.xx...xx.', '.xx.x.xx.', '.xx.x.xx.', '.xxxxxxx.'],
  skull: ['.xxxxxxx.', 'xxxxxxxxx', 'xx..x..xx', 'xx..x..xx', 'xxxxxxxxx', 'xxxx.xxxx', '.xxxxxxx.', '.x.x.x.x.', '.........'],
};

/** Tête de mort pixel 7x7 (menu de difficulté, GAME OVER). */
export const SKULL = ['.XXXXX.', 'XXXXXXX', 'XoXXXoX', 'XoXXXoX', 'XXXoXXX', '.XXXXX.', '.X.X.X.'];
