import {registerTheme, ThemeConfig} from '../../core/theme/ThemeConfig';
import './palette';

/** Monde 3 : CINÉMA. Stub : couleurs et libellé seulement, pas encore de kit de scènes ni de musique propre. */
export const THEME: ThemeConfig = {
  id: 'cinema',
  world: {number: 3, label: 'CINÉMA', icon: {rows: ['wkwkwkw.', 'kwkwkwk.', '........', 'wkwkwkwk', 'wwwwwwww', 'wwwwwwww', 'wwwwwwww', 'wwwwwwww'], legend: {w: 'cream', k: 'ink'}}},
  accent: 'accent',
  accentShade: 'accentShade',
  frame: 'r1',
  levelCard: {fill: 'velvetFill', head: 'velvetHead', shadow: 'velvetShadow'},
  frameStyle: 'pixel',
  music: 'assets/musique/theme-cinema.wav', // absent : le moteur retombe sur une piste disponible
};
registerTheme(THEME);
