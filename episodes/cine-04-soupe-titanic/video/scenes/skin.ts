import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Rescapé de la soupe » : machiniste de l'équipe de nuit, sweat noir d'équipe, pantalon sombre, cheveux bruns, sans chapeau ;
 * la lampe frontale, les gants, le talkie-walkie et le bol de soupe sont dessinés par les scènes. Écharpe orange nouée au cou.
 */
registerOutfit('nightCrew', {
  jacket: ['stage2', 'stage1'],
  pants: 'stage3',
  boots: 'r3',
  hat: null,
  hair: ['wood2', 'wood3'],
  scarf: true,
});

/** Le cuisinier de la cantine (générique, jamais un suspect désigné) : veste blanche, toque blanche. */
registerOutfit('cook', {jacket: ['snow', 'snow2'], pants: 'stage3', boots: 'r3', hat: ['snow', 'snow2', 'snow2'], hair: ['snow2', 'bw2'], scarf: false});
/** Membres de l'équipe (types) : blouson vert, blouson brique, veste en jean de « l'acteur » (Paxton, sans ressemblance). */
registerOutfit('crewA', {jacket: ['g2', 'g3'], pants: 'stage3', boots: 'r3', hat: null, hair: ['r2', 'r3'], scarf: false});
registerOutfit('crewB', {jacket: ['brick', 'brickShade'], pants: 'stage2', boots: 'r3', hat: null, hair: ['blond', 'wood1'], scarf: false});
registerOutfit('actorDenim', {jacket: ['chromaBlue', 'navy'], pants: 'stage2', boots: 'r3', hat: null, hair: ['wood2', 'wood3'], scarf: false});
/** « Le réalisateur » de l'épisode : casquette sombre, chemise bleue (type, jamais un sosie). */
registerOutfit('directorCap', {jacket: ['roofBlue', 'navy'], pants: 'stage2', boots: 'r3', hat: ['stage1', 'stage2', 'stage2'], hair: ['snow2', 'bw2'], scarf: false});
