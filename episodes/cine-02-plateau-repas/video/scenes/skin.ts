import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Lanceur de pommes » : technicien de plateau, casquette bleue, chemise de travail olive,
 * gants et talkie ajoutés par les scènes ; écharpe orange nouée au cou.
 */
registerOutfit('grip', {
  jacket: ['g2', 'g3'],
  pants: 'stage3',
  boots: 'r3',
  hat: ['roofBlue', 'navy', 'navy'],
  hair: ['r2', 'r3'],
  scarf: true,
});

/** « L'acteur » : cheveux bruns, chemise bleue à col, jean. */
registerOutfit('student', {jacket: ['roofBlue', 'navy'], pants: 'chromaBlue', boots: 'r3', hat: null, hair: ['wood3', 'r3'], scarf: false});

/** « L'actrice » : cheveux roux longs (longHair), haut vert sombre. */
registerOutfit('redhead', {jacket: ['g3', 'g4'], pants: 'stage2', boots: 'r3', hat: null, hair: ['roofRed', 'redShade'], scarf: false});
