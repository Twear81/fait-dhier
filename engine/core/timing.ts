import type {Beat, UiSpec} from './types';
import {FPS} from './layout';

/** Every in-beat animation must be finished (and its element gone or holding) this long before the beat ends. */
export const MARGIN_END = 0.5;
/** hourglass flight from the banner to the HUD counter: starts FLY_DELAY after the unlock, lasts FLY_DUR */
export const FLY_DELAY = 0.5;
export const FLY_DUR = 0.6;
/** bible §9: FAIT DÉBLOQUÉ 1.5 s, checkpoint 1.2 s */
export const FACT_DUR = 1.5;
export const CHECKPOINT_DUR = 1.2;
/** bible §10: UI pop-in in 8 frames */
export const POP_DUR = 8 / FPS;
/** name tags: stagger between two tags, duration of one fall */
export const TAG_STAGGER = 0.15;
export const TAG_FALL = 0.3;

export type Span = {beat: string; what: string; start: number; end: number};

export const limit = (b: Pick<Beat, 'end'>) => b.end - MARGIN_END;

/** Animation spans (incl. exit animation) of every UI element and scripted scene motion of a beat. */
export const spansOf = (b: Beat, tagCount = 0): Span[] => {
  const out: Span[] = [];
  const add = (what: string, start: number, end: number) => out.push({beat: b.id, what, start, end});
  b.ui.forEach((u) => {
    switch (u.type) {
      case 'pressFlash':
      case 'levelCard':
      case 'checkpoint':
      case 'keyword':
      case 'bubble':
        add(u.type, u.at, u.at + u.dur);
        break;
      case 'fact':
        add('fact', u.at, u.at + (u.dur ?? FACT_DUR));
        add('fact:hourglass-fly', u.at + FLY_DELAY, u.at + FLY_DELAY + FLY_DUR);
        break;
      case 'choice':
        add('choice', u.at, u.at + u.dur);
        if (u.revealAt !== undefined) add('choice:hourglass-fly', u.revealAt + FLY_DELAY, u.revealAt + FLY_DELAY + FLY_DUR);
        break;
      case 'tags':
        add('tags', u.at, u.at + Math.max(0, tagCount - 1) * TAG_STAGGER + TAG_FALL);
        break;
      default:
        break; // endCard: last beat, holds until the end of the video
    }
  });
  b.scene.spans?.(b).forEach((s) => add(s.what, s.start, s.end));
  if (b.camera && 'from' in b.camera) add('camera-move', b.camera.start ?? b.start, b.camera.end ?? limit(b));
  b.actors?.forEach((a) => a.walk && add(`walk:${a.id}`, a.walk.start, a.walk.end));
  return out;
};

/** Move / compress a UI element so that its animation ends before `limit(beat)`. Returns the fitted copy. */
export const fitUi = (b: Pick<Beat, 'start' | 'end'>, u: UiSpec): UiSpec => {
  const L = limit(b);
  const place = (at: number, dur: number, tail: number) => {
    // `tail` = extra time after at+dur that must also fit (hourglass fly)
    let a = at;
    let d = dur;
    if (a + Math.max(d, tail) > L) a = Math.max(b.start, L - Math.max(d, tail));
    if (a + d > L) d = L - a;
    return {a, d};
  };
  switch (u.type) {
    case 'pressFlash':
      return u;
    case 'levelCard':
    case 'checkpoint':
    case 'keyword':
    case 'bubble': {
      const {a, d} = place(u.at, u.dur, 0);
      return {...u, at: a, dur: d};
    }
    case 'fact': {
      const {a, d} = place(u.at, u.dur ?? FACT_DUR, FLY_DELAY + FLY_DUR);
      return {...u, at: a, dur: d};
    }
    case 'choice': {
      const reveal = u.revealAt === undefined ? undefined : Math.min(u.revealAt, L - FLY_DELAY - FLY_DUR);
      const {a, d} = place(u.at, u.dur, 0);
      return {...u, at: a, dur: Math.min(d, L - a), revealAt: reveal};
    }
    default:
      return u;
  }
};
