import {loadFont as loadJersey} from '@remotion/google-fonts/Jersey10';
import {loadFont as loadSilk} from '@remotion/google-fonts/Silkscreen';
import type React from 'react';
import {col, PalKey} from './palette';
export {BANNER, BANNER_CY, CANVAS, CONTENT_W, CX, FPS, MARGIN, U, ZONE} from './layout';
import {U} from './layout';

/** Captions + big titles: Jersey 10 (best readability of the pixel fonts tested, see docs/da/00-bible.md) */
export const fontFamily = loadJersey('normal', {subsets: ['latin', 'latin-ext']}).fontFamily;
/** Small capital-only UI labels */
export const fontUi = loadSilk('normal', {weights: ['400', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;

export const text = (size: number, color: PalKey = 'cream'): React.CSSProperties => ({
  fontFamily,
  fontWeight: 400,
  fontSize: size,
  color: col(color),
  lineHeight: 1,
  whiteSpace: 'nowrap',
  letterSpacing: 0,
  WebkitFontSmoothing: 'none',
  textRendering: 'optimizeSpeed',
});
export const labelText = (size: number, color: PalKey = 'cream'): React.CSSProperties => ({
  ...text(size, color),
  fontFamily: fontUi,
  fontWeight: 700,
});

/** chunky outline made of hard shadows */
export const outline = (color: PalKey = 'ink', d = U): string =>
  [[d, 0], [-d, 0], [0, d], [0, -d], [d, d], [-d, d], [d, -d], [-d, -d]]
    .map(([x, y]) => `${x}px ${y}px 0 ${col(color)}`)
    .join(',');
