import {registerPalette} from '../../core/palette';

/** Palette du monde CINÉMA (docs/da/theme-cinema.md). Plateau sombre découpé par un cône de projecteur chaud. */
export const PAL_cinema = {
  // cadres d'UI (carte de niveau, icône)
  velvetFill: '#6e1f2a',
  velvetHead: '#8f2d3b',
  velvetShadow: '#431018',
  velvet: '#b5463a',
  // plateau sombre
  stage1: '#1f1d24',
  stage2: '#2e2b36',
  stage3: '#45404f',
  // velours, moquette
  velvetRed: '#8e2b33',
  velvetDark: '#5e1c24',
  // bois de décor, contreplaqué
  ply1: '#c4a074',
  ply2: '#8a6a46',
  // métal, projecteurs
  metal1: '#9ea4ab',
  metal2: '#5d6168',
  // lumière de projecteur
  spot1: '#fff3c8',
  spot2: '#f3d98a',
  // écran vert / bleu
  chromaGreen: '#4f9a5a',
  chromaBlue: '#3d6fa8',
  // noir et blanc (films anciens)
  bw1: '#e8e8e2',
  bw2: '#a6a6a0',
  bw3: '#5c5c58',
};
registerPalette(PAL_cinema);
