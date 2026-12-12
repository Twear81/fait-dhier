import {registerOutfit} from '../../../core/sprites/uto';

/* PNJ types du monde Cinéma (theme-cinema.md : des types, jamais des sosies). Barbe, lunettes, carreaux et cravate s'ajoutent avec les options de drawBig. */

/** « Le réalisateur » : chemise à carreaux (bleu, lignes rouges ajoutées par `plaid`), jean, cheveux blancs ; barbe blanche et lunettes ajoutées par la scène. */
registerOutfit('director', {jacket: ['roofBlue', 'navy'], pants: 'chromaBlue', boots: 'r3', hat: null, hair: ['snow', 'snow2'], scarf: false});

/** L'animateur de talk-show : costume bleu nuit, cravate (ajoutée par `tie`), cheveux bruns coiffés. */
registerOutfit('host', {jacket: ['navy', 'stage1'], pants: 'stage1', boots: 'r3', hat: null, hair: ['wood3', 'r3'], scarf: false});
