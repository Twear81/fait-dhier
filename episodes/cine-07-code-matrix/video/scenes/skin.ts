import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Skin d'Uto « Copiste de la Matrice » : graphiste de 1998, sweat gris, cheveux bruns, sans chapeau ;
 * le casque de walkman, le pinceau et la toque sont dessinés par les scènes. Écharpe orange par-dessus le col.
 */
registerOutfit('mxCopyist', {jacket: ['r4', 'r1'], pants: 'navy', boots: 'wallShade', hat: null, hair: ['wood2', 'wood3'], scarf: true});

/** Le graphiste : un type générique (col roulé sombre ; lunettes ajoutées par la scène), sans ressemblance avec une personne réelle. */
registerOutfit('mxArtist', {jacket: ['roofGreen', 'g3'], pants: 'r2', boots: 'r3', hat: null, hair: ['r2', 'r3'], scarf: false});
