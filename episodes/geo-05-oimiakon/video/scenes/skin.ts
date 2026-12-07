import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Enfant du pôle du froid » : manteau de fourrure brune, chapka à rabats bordée de fourrure claire,
 * bottes fourrées (ounty), écharpe orange remontée sur le nez et la bouche (le geste réel des habitants).
 */
registerOutfit('poleChild', {
  jacket: ['wood1', 'wood2'],
  pants: 'wood3',
  boots: 'wallShade',
  hat: ['wood2', 'wood3', 'wall'],
  hair: ['r2', 'r3'],
  scarf: true,
  faceScarf: true,
  hatAlways: true,
});

/** Habitants (PNJ) : manteaux sombres, chapkas, visage couvert d'une écharpe neutre (jamais orange). */
registerOutfit('furDark', {jacket: ['r1', 'r2'], pants: 'r3', boots: 'wallShade', hat: ['wood3', 'r3', 'wallShade'], hair: ['r2', 'r3'], scarf: false, hatAlways: true});
registerOutfit('furNavy', {jacket: ['navy', 'nightC'], pants: 'r3', boots: 'wall', hat: ['r1', 'r2', 'wallShade'], hair: ['r2', 'r3'], scarf: false, hatAlways: true});

/** Bébé emmailloté dans la fourrure (couleurs de BABY3 remplacées). */
export const FUR_BABY = {B: 'wood1', b: 'wood2', w: 'wall', x: 'wallShade'};
