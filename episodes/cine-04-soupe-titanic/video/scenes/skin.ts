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
