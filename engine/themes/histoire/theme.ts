import {registerTheme, ThemeConfig} from '../../core/theme/ThemeConfig';
import './palette';

/** Monde 2 : HISTOIRE. Stub : couleurs et libellé seulement, pas encore de kit de scènes ni de musique propre. */
export const THEME: ThemeConfig = {
  id: 'histoire',
  world: {number: 2, label: 'HISTOIRE', icon: {rows: ['..bbbb..', '.bbbbbb.', 'bbbbbbbb', 'bbbbbbbb', 'bbbbbbbb', 'bbbbbbbb', '.bbbbbb.', '..bbbb..'], legend: {b: 'ochreH'}}},
  accent: 'accent',
  accentShade: 'accentShade',
  frame: 'r1',
  levelCard: {fill: 'ochreH', head: 'ochreHead', shadow: 'ochreHShadow'},
  frameStyle: 'pixel',
  music: 'assets/musique/theme-histoire.wav', // absent : le moteur retombe sur une piste disponible
};
registerTheme(THEME);
