import type {EpisodeData, SfxName, UiSpec} from './types';

export const dbToGain = (db: number) => Math.pow(10, db / 20);

/**
 * SFX level: files are normalised to -3 dBFS peak and the voice peaks at 0 dBFS, so -19 dB puts SFX peaks at
 * -22 dB relative to the voice peaks. pop/select (UI ticks) sit 4 dB lower.
 */
export const SFX_DB: Record<SfxName, number> = {start: -19, fact: -19, checkpoint: -19, ship: -20, pop: -23, select: -24};

type ChoiceSpec = Extract<UiSpec, {type: 'choice'}>;

/** SFX schedule derived from the UI specs (+ hover changes of the A/B cursor) and from the scenes. */
export const buildSfx = (data: EpisodeData) => {
  const ev: {at: number; name: SfxName}[] = [];
  data.beats.forEach((b) => {
    b.ui.forEach((u) => {
      if (u.type === 'pressFlash') ev.push({at: u.at, name: 'start'});
      if (u.type === 'fact') ev.push({at: u.at, name: 'fact'});
      if (u.type === 'checkpoint') ev.push({at: u.at, name: 'checkpoint'});
      if (u.type === 'keyword') ev.push({at: Math.max(0, u.at), name: 'pop'});
      if (u.type === 'choice') {
        const c = u as ChoiceSpec;
        for (let k = 1; c.at + k / 2.2 < c.revealAt; k++) ev.push({at: c.at + k / 2.2, name: 'select'});
        ev.push({at: c.revealAt, name: 'fact'});
      }
      if (u.type === 'levelCard') ev.push({at: u.at, name: 'pop'});
    });
    ev.push(...(b.scene.sfx?.(b) ?? []));
  });
  return ev;
};
