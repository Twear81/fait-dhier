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

/** « L'acteur » (d'après les captures) : t-shirt bleu nuit à col bleu clair (col ajouté par la scène), cheveux châtains, sans lunettes. */
registerOutfit('student', {jacket: ['nightB', 'nightA'], pants: 'chromaBlue', boots: 'r3', hat: null, hair: ['wood3', 'r3'], scarf: false});

/** « L'actrice » (d'après les captures) : cheveux roux longs (longHair), t-shirt rose à fleurs bleues (fleurs ajoutées par la scène). */
registerOutfit('redhead', {jacket: ['pink', 'pinkShade'], pants: 'stage2', boots: 'r3', hat: null, hair: ['roofRed', 'redShade'], scarf: false});
