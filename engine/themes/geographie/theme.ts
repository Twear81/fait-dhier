import {registerTheme, ThemeConfig} from '../../core/theme/ThemeConfig';

const GLOBE = ['..bbbb..', '.bggbbb.', 'bgggbbbb', 'bggbbggb', 'bbbbgggb', 'bbbbggbb', '.bbbgbb.', '..bbbb..'];

export const GEOGRAPHIE: ThemeConfig = {
  id: 'geographie',
  world: {number: 1, label: 'GÉOGRAPHIE', icon: {rows: GLOBE, legend: {b: 'sky3', g: 'g2'}}},
  accent: 'accent',
  accentShade: 'accentShade',
  frame: 'r1',
  levelCard: {fill: 'sea2', head: 'sea1', shadow: 'sea3'},
  frameStyle: 'pixel',
  music: 'assets/musique/theme-geo.wav',
};
registerTheme(GEOGRAPHIE);
