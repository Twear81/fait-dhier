import React from 'react';
import type {Legend} from '../pixel/draw';
import type {PalKey} from '../palette';

/**
 * Everything that changes the look of the game UI from one world to another.
 * Worlds live in engine/themes/<monde>/theme.ts and register themselves with `registerTheme`.
 */
export type ThemeConfig = {
  id: string;
  world: {
    number: number;
    /** e.g. "GÉOGRAPHIE" (the level card shows "MONDE <number> · <label>") */
    label: string;
    /** 8x8 sprite shown in the HUD and on the level card */
    icon: {rows: string[]; legend: Legend};
  };
  /** accent colour of the UI (counters, keywords, banners borders) and its dark shade */
  accent: PalKey;
  accentShade: PalKey;
  /** border of the HUD boxes */
  frame: PalKey;
  /** level card: body, header strip, text shadow */
  levelCard: {fill: PalKey; head: PalKey; shadow: PalKey};
  /** UI frame style: pixel boxes with a hard drop shadow ('pixel') or flat ('flat') */
  frameStyle: 'pixel' | 'flat';
  /** music file, relative to the repo root, e.g. 'assets/musique/theme-geo.wav' (missing file: the engine falls back to any available track) */
  music: string;
};

const themes: Record<string, ThemeConfig> = {};
export const registerTheme = (t: ThemeConfig) => {
  themes[t.id] = t;
};
export const getTheme = (id: string): ThemeConfig => {
  const t = themes[id];
  if (!t) throw new Error(`unknown theme "${id}" (registered: ${Object.keys(themes).join(', ') || 'none'})`);
  return t;
};

const Ctx = React.createContext<ThemeConfig | null>(null);
export const ThemeProvider: React.FC<{theme: ThemeConfig; children: React.ReactNode}> = ({theme, children}) => (
  <Ctx.Provider value={theme}>{children}</Ctx.Provider>
);
export const useTheme = (): ThemeConfig => {
  const t = React.useContext(Ctx);
  if (!t) throw new Error('useTheme() outside a ThemeProvider');
  return t;
};
