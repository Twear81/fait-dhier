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
