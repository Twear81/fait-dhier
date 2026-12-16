import {registerPalette} from '../../../../engine/core/palette';

/**
 * Les couleurs propres à l'épisode (theme-cinema.md : 4 maximum), préfixées `pf` (le registre de palette est commun à tous les épisodes) :
 * le cuir des reliures (clair, sombre) et le papier d'annuaire (page, ombre de page). Dorures : `blond` ; bois : `wood1`–`wood3`.
 */
registerPalette({
  pfLeather1: '#7a3b2a',
  pfLeather2: '#4e2219',
  pfPage: '#ece2c6',
  pfPageShade: '#c9bc9b',
});
