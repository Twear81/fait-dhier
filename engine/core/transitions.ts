import type {Beat} from './types';

/** Pixel dissolve around every scene cut: 4 frames before and 4 after, block sizes ramp up then down. */
const RAMP = [3, 6, 10, 16];

/** Block size to apply on `frame` given the cut frames (0 = no transition). */
export const transitionSize = (frame: number, cuts: number[]): number => {
  let size = 0;
  for (const c of cuts) {
    if (frame >= c - 4 && frame < c) size = RAMP[frame - (c - 4)];
    if (frame >= c && frame < c + 4) size = RAMP[3 - (frame - c)];
  }
  return size;
};

/** Cut frames: every beat start (except the first, or when `dissolve === false`) + the scene-internal cuts. */
export const cutFrames = (beats: Beat[], fps: number): number[] => [
  ...beats.flatMap((b, i) => (i > 0 && b.dissolve !== false ? [Math.round(b.start * fps)] : [])),
  ...beats.flatMap((b) => (b.scene.cuts?.(b) ?? []).map((t) => Math.round(t * fps))),
];
