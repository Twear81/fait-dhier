import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Uto's skin « Pêcheur de Funafuti »: blue island shirt, off-white sulu (wrap skirt), bare feet, short black hair,
 * orange scarf. Use with skin 3. The paddle is drawn by the scenes (beats 07, 13).
 */
registerOutfit('funafuti', {
  jacket: ['roofBlue', 'navy'],
  pants: 'wall',
  boots: 'skin3',
  hat: null,
  hair: ['r3', 'ink'],
  scarf: true,
});

/** Uto's mother (beat 01): green dress, long black hair, bare feet. */
registerOutfit('tuvaluDress', {jacket: ['roofGreen', 'palm3'], pants: 'roofGreen', boots: 'skin4', hat: null, hair: ['r3', 'ink'], scarf: false});
