import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Accessoiriste de la galaxie » : tablier de cuir, casquette sombre avec les lunettes de
 * protection relevées sur le front (bandeau métal), écharpe orange nouée au cou.
 */
registerOutfit('propmaker', {
  jacket: ['wood1', 'wood2'],
  pants: 'stage3',
  boots: 'r3',
  hat: ['stage3', 'stage2', 'metal1'],
  hair: ['r2', 'r3'],
  scarf: true,
});

/** « L'acteur » (silhouette évoquée, jamais un portrait) : robe de Jedi beige sur tunique brune, crâne rasé (reflet clair). Peau 4. */
registerOutfit('jediRobe', {jacket: ['ply1', 'ply2'], pants: 'wood2', boots: 'r3', hat: null, hair: ['skin3', 'skin4'], scarf: false});

/** « Le réalisateur » (silhouette évoquée) : chemise à carreaux bleue, jean, cheveux gris ; barbe ajoutée par la scène. */
registerOutfit('director', {jacket: ['roofBlue', 'navy'], pants: 'chromaBlue', boots: 'r3', hat: null, hair: ['r4', 'r1'], scarf: false});
