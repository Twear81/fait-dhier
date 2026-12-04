import {registerTheme, ThemeConfig} from '../../core/theme/ThemeConfig';
import './palette';

/** Monde 4 : CULTURE G. Stub : couleurs et libellé seulement, pas encore de kit de scènes ni de musique propre. */
export const THEME: ThemeConfig = {
  id: 'culture-g',
  world: {number: 4, label: 'CULTURE G', icon: {rows: ['..bbbb..', '.bbbbbb.', 'bbbbbbbb', 'bbbbbbbb', 'bbbbbbbb', 'bbbbbbbb', '.bbbbbb.', '..bbbb..'], legend: {b: 'fir'}}},
  accent: 'accent',
  accentShade: 'accentShade',
  frame: 'r1',
  levelCard: {fill: 'firFill', head: 'firHead', shadow: 'firShadow'},
  frameStyle: 'pixel',
  music: 'assets/musique/theme-culture-g.wav', // absent : le moteur retombe sur une piste disponible
};
registerTheme(THEME);
