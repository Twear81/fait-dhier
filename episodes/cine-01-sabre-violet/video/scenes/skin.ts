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

/** « L'acteur » sur le plateau : tunique beige sous la robe brune (ajoutée par `robe`), crâne rasé (reflet clair). Peau 4. */
registerOutfit('jediRobe', {jacket: ['ply1', 'ply2'], pants: 'wood2', boots: 'r3', hat: null, hair: ['skin3', 'skin4'], scarf: false});

/** « L'acteur » en 2022 sur le plateau télé : casquette plate sombre, pull bordeaux ; bouc gris et lunettes ajoutés par la scène. */
registerOutfit('guestTv', {jacket: ['velvetRed', 'velvetDark'], pants: 'stage2', boots: 'r3', hat: ['stage1', 'ink', 'r4'], hair: ['r3', 'r3'], scarf: false});

/** « Le réalisateur » : chemise à carreaux (bleu, lignes rouges ajoutées par `plaid`), jean, cheveux blancs ; barbe blanche et lunettes ajoutées par la scène. */
registerOutfit('director', {jacket: ['roofBlue', 'navy'], pants: 'chromaBlue', boots: 'r3', hat: null, hair: ['snow', 'snow2'], scarf: false});

/** L'animateur de talk-show : costume bleu nuit, cravate (ajoutée par `tie`), cheveux bruns coiffés. */
registerOutfit('host', {jacket: ['navy', 'stage1'], pants: 'stage1', boots: 'r3', hat: null, hair: ['wood3', 'r3'], scarf: false});
