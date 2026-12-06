import {registerPalette} from '../../core/palette';

/** Géographie world palette: ocean depth bands, aerial-perspective blues, desert / forest tones for the world map. */
export const GEO_PAL = {
  sea1: '#4a6f86',
  sea2: '#34556b',
  sea3: '#24404f',
  foam: '#e8eef0',
  seaFar: '#7d9bad',
  farBlue: '#a9bccb',
  midBlue: '#8aa1b3',
  seaLight: '#6c93a6',
  ochre: '#c9a766',
  ochreShade: '#a98a52',
  forest: '#3f5a3a',
  // terre rouge des falaises volcaniques tropicales (Pitcairn)
  laterite: '#a5553a',
  lateriteShade: '#7a3e2b',
};
registerPalette(GEO_PAL);
