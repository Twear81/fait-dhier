import {registerPalette} from '../../../../engine/core/palette';

/**
 * Bloc « grand froid » (theme-geographie.md : climat marqué = on remplace le bloc végétation).
 * 4 tons de neige et de glace bleutés + 2 tons de mélèze d'hiver. Candidat au thème si geo-04 (Longyearbyen) en a besoin.
 */
registerPalette({
  frost1: '#eef2f6', // neige au soleil (blanc froid)
  frost2: '#cbd7e3', // neige à l'ombre
  frost3: '#9fb2c6', // ombre profonde, collines lointaines
  iceFog: '#dde3ea', // brouillard glacé
  larch1: '#4a4f45', // mélèze d'hiver (sans aiguilles, brun-gris)
  larch2: '#30352f',
});
