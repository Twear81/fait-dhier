import React, {createContext, useContext} from 'react';
import {Sequence, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Absolute episode time inside nested <Sequence>s.
 * Every timing of the engine (beats, UI specs, word timings) is in absolute seconds, while <Sequence> rebases
 * useCurrentFrame() on its `from`. <Timed> is a named Sequence (visible in the Studio timeline, unmounted outside its
 * window) that records its offset, so `useTime()` keeps returning the absolute frame.
 */
const Offset = createContext(0);

export const useTime = () => {
  const f = useCurrentFrame() + useContext(Offset);
  const {fps} = useVideoConfig();
  return {f, sec: f / fps, fps};
};

/** Frame window [from, to) covering the seconds [start, end] (one frame of slack on each side, never negative). */
export const frameWindow = (start: number, end: number, fps: number) => {
  const from = Math.max(0, Math.floor(start * fps));
  return {from, durationInFrames: Math.max(1, Math.ceil(end * fps) - from + 1)};
};

/** `from` is an ABSOLUTE frame, even when nested in another <Timed>. */
export const Timed: React.FC<{name: string; from: number; durationInFrames: number; children: React.ReactNode}> = ({
  name, from, durationInFrames, children,
}) => {
  const parent = useContext(Offset);
  return (
    <Sequence name={name} from={from - parent} durationInFrames={durationInFrames} layout="none">
      <Offset.Provider value={from}>{children}</Offset.Provider>
    </Sequence>
  );
};
