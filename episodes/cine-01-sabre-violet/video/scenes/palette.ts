import {registerPalette} from '../../../../engine/core/palette';

/**
 * Les 4 couleurs propres au film évoqué (theme-cinema.md : 4 maximum) : les lames des sabres.
 * Le cœur d'une lame est toujours `spot1` (blanc chaud), la couleur ne sert qu'au halo.
 * Le rouge des « méchants » reprend `roofRed` de la base.
 */
registerPalette({
  saberBlue: '#5fb6ff',
  saberGreen: '#7be38a',
  saberViolet: '#b774ff',
  saberVioletDeep: '#6b3fae',
});
