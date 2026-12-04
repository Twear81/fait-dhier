import React, {useLayoutEffect, useRef} from 'react';
import {useCurrentFrame} from 'remotion';
import {Ctx, H, SCALE, W} from './draw';

/** 180x320 canvas redrawn every frame, CSS-scaled x6 with nearest-neighbour. */
export const PixelCanvas: React.FC<{
  draw: (ctx: Ctx, frame: number) => void;
  style?: React.CSSProperties;
}> = ({draw, style}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  useLayoutEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);
    draw(ctx, frame);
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
