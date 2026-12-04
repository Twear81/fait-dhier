import React, {useLayoutEffect, useRef} from 'react';
import {useTime} from '../time';
import {Ctx, H, SCALE, W} from './draw';

/** 180x320 canvas redrawn every frame (absolute frame/seconds, see time.tsx), CSS-scaled x6 with nearest-neighbour. */
export const PixelCanvas: React.FC<{
  draw: (ctx: Ctx, t: {f: number; sec: number; fps: number}) => void;
  style?: React.CSSProperties;
}> = ({draw, style}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const t = useTime();
  useLayoutEffect(() => {
    const c = ref.current;
    if (!c) return;
    // sepia / pixel dissolve read the canvas back (getImageData) every frame
    const ctx = c.getContext('2d', {willReadFrequently: true});
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);
    draw(ctx, t);
  });
  return (
    <canvas
      ref={ref}
      width={W}
      height={H}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: W * SCALE,
        height: H * SCALE,
        imageRendering: 'pixelated',
        ...style,
      }}
    />
  );
};
