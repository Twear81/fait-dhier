import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Chasseur de sons » : bruiteur, gilet multipoche kaki, pantalon sombre, cheveux bruns, sans chapeau ;
 * le casque audio, la perche à bonnette poilue et l'enregistreur en bandoulière sont dessinés par les scènes.
 * Écharpe orange nouée au cou.
 */
registerOutfit('soundman', {
  jacket: ['g1', 'g2'],
  pants: 'stage3',
  boots: 'r3',
  hat: null,
  hair: ['wood2', 'wood3'],
  scarf: true,
});
