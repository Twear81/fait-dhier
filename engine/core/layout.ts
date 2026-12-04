/** Layout constants of the 1080x1920 frame (see CLAUDE.md: zones and margins). */
/** UI grid step in final px: UI edges, borders and offsets snap to 8 px (bible: « bords calés sur la grille de 8 px »).
 * Not the art grid: the art is drawn on 180x320 logical px scaled x6 (SCALE in pixel/draw.ts). */
export const U = 8;
export const CANVAS = {w: 1080, h: 1920};
export const FPS = 30;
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

/** Panels of the banner zone (FAIT DÉBLOQUÉ, checkpoint, end card): 2 UI steps inside the zone. */
export const BANNER = {y: ZONE.banner.y + 2 * U, h: ZONE.banner.h - 4 * U};
/** vertical centre of the banner panels (pop-in origin, hourglass take-off) */
export const BANNER_CY = BANNER.y + BANNER.h / 2;

