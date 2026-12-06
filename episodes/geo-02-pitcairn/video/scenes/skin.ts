import {registerOutfit} from '../../../../engine/core/sprites/uto';

/**
 * Uto's skin « Fils du Bounty », after John Shillibeer's 1814 etching of Thursday October Christian:
 * tall white hat with black feathers (dark band), long brown hair, sleeveless tapa tunic, bare feet, orange scarf.
 * Use with skin 2 or 3 (son of an Englishman and a Tahitian woman) and `longHair: true`.
 */
registerOutfit('tapa', {
  jacket: ['hazeWarm', 'ochreShade'],
  pants: 'ochreShade',
  boots: 'skin3',
  hat: ['wall', 'wallShade', 'ink'],
  hair: ['skin5', 'r3'],
  scarf: true,
});

/** Tahitian women and men of 1790: tapa cloth, black hair, bare feet. */
registerOutfit('tapaDress', {jacket: ['wall', 'hazeWarm'], pants: 'wall', boots: 'skin4', hat: null, hair: ['r3', 'ink'], scarf: false});
registerOutfit('tapaMan', {jacket: ['skin3', 'skin4'], pants: 'ochre', boots: 'skin4', hat: null, hair: ['r3', 'ink'], scarf: false});

/** John Adams (beat 08): worn sailor's shirt, dark breeches; with the `old` rig (white hair) + drawBeard. */
registerOutfit('sailorOld', {jacket: ['wall', 'wallShade'], pants: 'navy', boots: 'r3', hat: null, hair: ['snow', 'snow2'], scarf: false});
/** Royal Navy officers of 1814 (beat 11) and Fletcher Christian's silhouette (beat 07): navy coat, dark bicorne. */
registerOutfit('officer', {jacket: ['navy', 'sea3'], pants: 'wall', boots: 'r3', hat: ['ink', 'r3', 'ochre'], hair: ['r2', 'r3'], scarf: false});
