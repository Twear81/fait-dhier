import {registerPalette} from '../../../../engine/core/palette';

/**
 * Les couleurs propres à l'épisode (theme-cinema.md : 4 maximum), préfixées `mx` (le registre de palette est commun à tous les épisodes) :
 * les quatre verts de l'écran (fond, traîne, caractère, tête de colonne).
 */
registerPalette({
  mxNight: '#06130c',
  mxDim: '#17613a',
  mxGreen: '#3fbf66',
  mxGlow: '#cdf5d6',
});
