/**
 * Base palette (shared by every world). Every colour of the art and of the UI comes from a palette file.
 * A world adds its own tones with `registerPalette()` (see engine/themes/<monde>/palette.ts).
 * Hex literals are forbidden outside palette files (npm run check).
 */
export const BASE_PAL = {
  // Ciel
  sky1: '#dfe8ee',
  sky2: '#b9cfdc',
  sky3: '#8fb0c4',
  sky4: '#5f87a3',
  // Océan
  navy: '#34556b', // bleu marine (vestes, toits ombrés) — même teinte que sea2 du monde géo
  // Lande / herbe
  g1: '#8a9a5b',
  g2: '#6b7d45',
  g3: '#4c5e34',
  g4: '#33432a',
  // Roche volcanique
  r1: '#5a514b',
  r2: '#3e3833',
  r3: '#2a2522',
  r4: '#7a6e64',
  // Neige / nuage
  snow: '#f4f4ef',
  snow2: '#d8dad6',
  // Maisons, toits
  wall: '#e9e2d4',
  roofRed: '#b5463a',
  roofBlue: '#3f6e8c',
  roofGreen: '#5b8a4f',
  // Peaux
  skin1: '#f1c9a5',
  skin2: '#d9a27c',
  skin3: '#a8704a',
  skin4: '#6b4430',
  // Texte / UI
  cream: '#fbf7ee',
  ink: '#1d1b1a',
  accent: '#f2a43a',
  // repères de mise en page (composition guides-<slug>, dev uniquement)
  guideCyan: '#00ffff',
  guideMagenta: '#ff00ff',
  guideRed: '#ff0000',

  // ---- extras (shading) ----
  accentShade: '#b86f1f', // écharpe / ombre
  accentLight: '#ffd27a', // écharpe qui brille
  oilskin: '#e6b93a', // ciré jaune
  oilskinShade: '#b88a24',
  redShade: '#8a342d',
  wallShade: '#c3bdae',
  skin5: '#46291c',
  blond: '#d8b66a',
  // ---- background-only muted tones (atmospheric perspective) ----
  mist1: '#c9d6dd',
  mist2: '#a6bac6',
  hillFar: '#8fa392',
  hillNear: '#778c68',
  rockFar: '#8f8a86',
  // ---- light & depth (Celeste mood: hue-shifted lights / shadows) ----
  haze: '#ece6da',
  hazeWarm: '#f1dcc0',
  g0: '#a9b873',
  r5: '#9a8d80',
  rain: '#b8c6d0',
  wood1: '#9a7352',
  wood2: '#6e4f38',
  wood3: '#4b3425',
  nightA: '#171d31',
  nightB: '#262f4c',
  nightC: '#3b4768',
  // ---- sepia ramp (flashback) ----
  sep0: '#2b2118',
  sep1: '#5a4631',
  sep2: '#8d7352',
  sep3: '#c9b48e',
  sep4: '#efe3c8',
  // ---- dusk ----
  dusk1: '#ecc79b',
  dusk2: '#d9a283',
  dusk3: '#a88598',
  dusk4: '#6f7194',
  sun: '#f6dca6',
  // ---- brick street ----
  brick: '#9a5646',
  brickShade: '#7a4338',
  slate: '#6c7480',
  // vignette corners
  vig: '#10141f',
} as const;

/** Merged palette: base + the extensions registered by the loaded worlds. */
export const PAL: Record<string, string> = {...BASE_PAL};
export type PalKey = string;

export const registerPalette = (ext: Record<string, string>) => {
  for (const [k, v] of Object.entries(ext)) {
    if (k in BASE_PAL) throw new Error(`palette key "${k}" already exists in the base palette`);
    PAL[k] = v;
  }
};

/** Colour of a palette key; throws on an unknown key (typo / world palette not registered). */
export const col = (k: PalKey): string => {
  const c = PAL[k];
  if (c === undefined) throw new Error(`unknown palette key "${k}"`);
  return c;
};

/** [light, shade] per skin tone */
export const SKINS: Record<number, [PalKey, PalKey]> = {
  1: ['skin1', 'skin2'],
  2: ['skin2', 'skin3'],
  3: ['skin3', 'skin4'],
  4: ['skin4', 'skin5'],
};
