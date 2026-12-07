import {registerPalette} from '../../../../engine/core/palette';

/**
 * Bloc polaire de l'épisode (theme-geographie.md : on remplace le bloc végétation, 4 couleurs) :
 * neige au clair de lune, son ombre bleue, et les deux verts de l'aurore.
 * Le reste vient de la base : nuit `nightA–C`, neige `snow`/`snow2`, maisons `roofRed`, `oilskin`, `roofGreen`, `roofBlue`.
 * Le rouge des malus reprend `roofRed`.
 */
registerPalette({
  polarIce: '#9fb3cc',
  polarIceDeep: '#6b80a3',
  aurora1: '#7ff0b4',
  aurora2: '#3fb58e',
});
