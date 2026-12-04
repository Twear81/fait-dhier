import React, {useLayoutEffect, useRef} from 'react';
import {col, PAL, PalKey} from '../palette';
import {Legend} from '../pixel/draw';
import {U} from '../layout';

/** A sprite rendered at final resolution, `scale` CSS px per logical px, crisp. */
export const PixelSprite: React.FC<{
  rows: string[];
  legend: Legend;
  scale?: number;
  outline?: boolean;
  style?: React.CSSProperties;
}> = ({rows, legend, scale = U, outline = true, style}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  const pad = outline ? 1 : 0;
  useLayoutEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    ctx.clearRect(0, 0, w + pad * 2, h + pad * 2);
    const filled = (x: number, y: number) => {
      const ch = rows[y]?.[x];
      return !!ch && ch !== '.' && ch !== ' ';
    };
    if (outline) {
      ctx.fillStyle = PAL.r3;
      for (let y = -1; y <= h; y++)
        for (let x = -1; x <= w; x++)
          if (!filled(x, y) && (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)))
            ctx.fillRect(x + pad, y + pad, 1, 1);
    }
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        if (!filled(x, y)) continue;
        const k = legend[rows[y][x]];
        if (!k) continue;
        ctx.fillStyle = col(k);
        ctx.fillRect(x + pad, y + pad, 1, 1);
      }
  });
  return (
    <canvas
      ref={ref}
      width={w + pad * 2}
      height={h + pad * 2}
      style={{
        width: (w + pad * 2) * scale,
        height: (h + pad * 2) * scale,
        imageRendering: 'pixelated',
        display: 'block',
        ...style,
      }}
    />
  );
};

/** Pixel box: fill + U (8 px) border with notched corners (box-shadow trick) + hard drop shadow. */
export const PixelBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: PalKey;
  border?: PalKey | null;
  shadow?: boolean;
  /** flat frame (no hard drop shadow), set by ThemeConfig.frameStyle */
  flat?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({x, y, w, h, fill = 'ink', border = 'accent', shadow = true, flat = false, style, children}) => {
  const b = border ? PAL[border] : PAL[fill];
  const shadows = [`${-U}px 0 0 0 ${b}`, `${U}px 0 0 0 ${b}`, `0 ${-U}px 0 0 ${b}`, `0 ${U}px 0 0 ${b}`];
  if (shadow && !flat) shadows.push(`0 ${U * 2}px 0 0 ${PAL.r3}`, `${-U}px ${U}px 0 0 ${PAL.r3}`, `${U}px ${U}px 0 0 ${PAL.r3}`);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        background: PAL[fill],
        boxShadow: shadows.join(','),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
