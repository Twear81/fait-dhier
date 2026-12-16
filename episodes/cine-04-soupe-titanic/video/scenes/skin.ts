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
/** Membres de l'équipe (types, sans ressemblance) : blouson vert, blouson brique. */
registerOutfit('crewA', {jacket: ['g2', 'g3'], pants: 'stage3', boots: 'r3', hat: null, hair: ['r2', 'r3'], scarf: false});
registerOutfit('crewB', {jacket: ['brick', 'brickShade'], pants: 'stage2', boots: 'r3', hat: null, hair: ['wood2', 'wood3'], scarf: false});
/**
 * Bill Paxton en Brock Lovett (scènes du Keldysh tournées à Halifax) : veste de flottaison jaune, pantalon beige,
 * cheveux châtain clair en bataille (photos du film, BAMF Style 2025). Silhouette, pas de caricature du visage.
 */
registerOutfit('paxtonLovett', {jacket: ['oilskin', 'oilskinShade'], pants: 'sep2', boots: 'wood3', hat: null, hair: ['blond', 'wood1'], scarf: false});
/**
 * James Cameron en 1996 (photos de plateau BNPS / Henry Aldridge & Son) : chemise en chambray bleu clair, jean,
 * cheveux gris courts, barbe grise taillée (dessinée par `beard: true`), ni casquette ni lunettes.
 */
registerOutfit('cameron96', {jacket: ['sky3', 'sky4'], pants: 'navy', boots: 'r3', hat: null, hair: ['r5', 'r4'], scarf: false});
