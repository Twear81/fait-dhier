import {loadFont as loadJersey} from '@remotion/google-fonts/Jersey10';
import {loadFont as loadSilk} from '@remotion/google-fonts/Silkscreen';
import {PAL} from '../palette';

/** Captions + big titles: Jersey 10 (best readability of the tested pixel fonts, see rendu/font-test.png) */
export const fontFamily = loadJersey('normal', {subsets: ['latin', 'latin-ext']}).fontFamily;
/** Small capital-only UI labels */
export const fontUi = loadSilk('normal', {weights: ['400', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;

export const U = 8; // one logical pixel in final resolution (135x240 grid x8)
export const CANVAS = {w: 1080, h: 1920};
/** Strict vertical layout (px on 1080x1920). */
export const ZONE = {
  hud: {y: 64, h: 96},
  banner: {y: 192, h: 232}, // 10-22 %
  action: {y: 440, h: 752}, // 23-62 %
  caption: {y: 1232, h: 224}, // 64-76 %
};
/** Symmetric horizontal margins: 96 px each side (grid-snapped). */
export const MARGIN = 96;
export const CONTENT_W = CANVAS.w - MARGIN * 2; // 888
export const CX = CANVAS.w / 2;

export const text = (size: number, color: keyof typeof PAL = 'cream'): React.CSSProperties => ({
  fontFamily,
  fontWeight: 400,
  fontSize: size,
  color: PAL[color],
  lineHeight: 1,
  whiteSpace: 'nowrap',
  letterSpacing: 0,
  WebkitFontSmoothing: 'none',
  textRendering: 'optimizeSpeed',
});
export const labelText = (size: number, color: keyof typeof PAL = 'cream'): React.CSSProperties => ({
  ...text(size, color),
  fontFamily: fontUi,
  fontWeight: 700,
});

/** chunky outline made of hard shadows */
export const outline = (color: keyof typeof PAL = 'ink', d = U): string =>
  [[d, 0], [-d, 0], [0, d], [0, -d], [d, d], [-d, d], [d, -d], [-d, -d]]
    .map(([x, y]) => `${x}px ${y}px 0 ${PAL[color]}`)
    .join(',');
