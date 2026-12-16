import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Faussaire de Poudlard » : accessoiriste, tablier de cuir sur une chemise sombre, cheveux bruns, sans chapeau ;
 * le crayon, les lunettes de protection et le pistolet à colle sont dessinés par les scènes. Écharpe orange nouée sous le tablier.
 */
registerOutfit('pfFaker', {
  jacket: ['pfLeather1', 'pfLeather2'],
  pants: 'stage2',
  boots: 'r3',
  hat: null,
  hair: ['wood2', 'wood3'],
  scarf: true,
});
