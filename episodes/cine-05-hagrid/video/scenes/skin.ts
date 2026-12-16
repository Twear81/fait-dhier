import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Le géant de l'ombre » : doublure de taille, manteau brun trop grand (wood2/wood3), pantalon sombre, cheveux bruns courts ;
 * le gilet rembourré, les tuyaux d'eau froide aux poignets et la fausse tête sous le bras sont dessinés par les scènes. Écharpe orange nouée au cou.
 */
registerOutfit('sizeDouble', {
  jacket: ['wood2', 'wood3'],
  pants: 'stage2',
  boots: 'r3',
  hat: null,
  hair: ['wood3', 'r3'],
  scarf: true,
});

/** Les trois enfants (génériques, pas d'uniforme d'école) des beats 04 et 05. */
registerOutfit('kidA', {jacket: ['roofBlue', 'navy'], pants: 'r2', boots: 'r3', hat: null, hair: ['skin5', 'r3'], scarf: false});
registerOutfit('kidB', {jacket: ['roofGreen', 'g3'], pants: 'r1', boots: 'r3', hat: null, hair: ['blond', 'skin2'], scarf: false});
registerOutfit('kidC', {jacket: ['r4', 'r1'], pants: 'navy', boots: 'r3', hat: null, hair: ['wood2', 'wood3'], scarf: false});
