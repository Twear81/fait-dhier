import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Habitant du Grand Nord » : parka vert sapin (se détache du bleu de la nuit polaire sans se confondre
 * avec le rouge des malus ni l'orange de l'écharpe), bonnet de laine blanc à revers vert, pantalon de neige sombre,
 * grosses bottes. Écharpe orange par-dessus le col. Pas d'arme. Peau 1.
 */
registerOutfit('arctic', {
  jacket: ['roofGreen', 'g3'],
  pants: 'r2',
  boots: 'r3',
  hat: ['snow', 'snow2', 'roofGreen'],
  hair: ['blond', 'skin2'],
  scarf: true,
  hatAlways: true,
});

/** La mère d'Uto (beat 03) : parka rouge, bonnet bleu. */
registerOutfit('arcticMother', {jacket: ['roofRed', 'redShade'], pants: 'r2', boots: 'r3', hat: ['roofBlue', 'navy', 'snow'], hair: ['blond', 'skin2'], scarf: false, hatAlways: true});
