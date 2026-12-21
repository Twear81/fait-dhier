import type React from 'react';
import type {Ctx} from './pixel/draw';
import type {Age, OutfitId} from './sprites/uto';

export type Camera = {x: number; y: number; s: number};
export type CameraSpec = Camera | {from: Camera; to: Camera; ease?: 'linear' | 'inOut' | 'out'; start?: number; end?: number};

export type ActorSpec = {
  id: string;
  /** world coordinates: x = centre, y = feet */
  x: number;
  y: number;
  outfit: OutfitId;
  skin: number;
  age: Exclude<Age, 'baby'>;
  /** 'full' = Uto-size rig (12x18), 'mini' = background villager (8x12) */
  rig?: 'full' | 'mini';
  anim?: 'idle' | 'walk';
  flip?: boolean;
  longHair?: boolean;
  /** Uto (the mascot: orange scarf, marker, glow) */
  mascot?: boolean;
  holdBaby?: boolean;
  /** colour overrides of the held baby's sprite (BABY3 legend keys: B/b cap, w/x swaddle) */
  babyColors?: Record<string, string>;
  kid?: boolean;
  /** integer pixel zoom of the rig (Uto's hero shots use 2) */
  scale?: number;
  bride?: boolean;
  tag?: string;
  /** name tag drawn in the accent colour (the family of Uto) */
  hero?: boolean;
  tagRow?: number;
  walk?: {to: number; start: number; end: number};
  phase?: number;
  /** held tool drawn next to the actor */
  prop?: 'hoe' | 'suitcase';
};

export type Word = {w: string; start: number; end: number};
export type CaptionChunk = {words: Word[]; start: number; end: number; hl?: string[]};

export type UiSpec =
  | {type: 'pressFlash'; at: number; dur: number}
  | {type: 'levelCard'; at: number; dur: number; world?: string; title: string}
  | {type: 'fact'; at: number; label: string; dur?: number}
  | {type: 'checkpoint'; at: number; dur: number; label: string; clock?: boolean}
  /** `revealAt` omitted: the question stays open (the answer comes in a later beat, with a second `choice`) */
  | {type: 'choice'; at: number; dur: number; options: string[]; correct: number; revealAt?: number}
  | {type: 'keyword'; at: number; dur: number; text: string}
  | {type: 'tags'; at: number}
  /** NPC speech bubble in the action zone, pointing at grid point (x, y) (a speaker's head); `sub` adds a second line later (translation) */
  | {type: 'bubble'; at: number; dur: number; x: number; y: number; text: string; sub?: {at: number; text: string}}
  /** `title`: replaces « NIVEAU TERMINÉ » */
  | {type: 'endCard'; at: number; logoAt: number; title?: string};

/** f = absolute frame, sec = absolute seconds, lt = seconds since the beat start */
export type Env = {f: number; fps: number; sec: number; lt: number; beat: Beat; cam: Camera; glow: boolean};
export type SfxName = 'start' | 'fact' | 'checkpoint' | 'pop' | 'select' | 'ship' | 'bleep';
export type SceneSpan = {what: string; start: number; end: number};

/**
 * A scene = how a beat is drawn + what the engine must know about it.
 * Factories (`islandScene()`, `mapScene({...})`) live in the episode or in the theme scene kit.
 */
export type Scene = {
  id: string;
  /** draws the whole pixel canvas (180x320 grid) */
  draw: (ctx: Ctx, e: Env) => void;
  /** scripted animations (absolute seconds), checked against the end of the beat by `npm run check` */
  spans?: (b: Beat) => SceneSpan[];
  /** extra scene-internal cuts (absolute seconds) that get a pixel dissolve */
  cuts?: (b: Beat) => number[];
  /** sound effects triggered by the scene (absolute seconds) */
  sfx?: (b: Beat) => {at: number; name: SfxName}[];
  /** DOM overlay drawn above the canvas (1080x1920 space) */
  overlay?: React.FC<{beat: Beat; sec: number}>;
};

export type Beat = {
  id: string;
  start: number;
  end: number;
  scene: Scene;
  /** pixel dissolve at the start of the beat (default true; never on the first beat) */
  dissolve?: boolean;
  camera?: CameraSpec;
  actors?: ActorSpec[];
  ui: UiSpec[];
  /** words with real timings (from faster-whisper alignment) */
  words: Word[];
  /** words highlighted in accent colour (lowercase, no punctuation) */
  hl: string[];
  sepia?: boolean;
};

export type EpisodeData = {
  id: string;
  title: string;
  /** theme id (see engine/themes) */
  theme: string;
  /** path given to staticFile() */
  voice: string;
  durationSec: number;
  /** `total`: facts counted by the hourglass counter, only for episodes made before 2026-12-21; omitted = no counter */
  hud: {level: string; total?: number; showFrom: number};
  /** the hook (docs/trame.md §1, acte 1): keyword on screen from frame 0, during the first beat; absent on episodes made before the rule */
  hook?: {text: string};
  beats: Beat[];
  /** musicDb: music level under speech; sfxDb: offset added to every SFX level of SFX_DB (0 = as designed) */
  audio: {musicDb: number; sfxDb: number};
  /** sources scrolled on the end card (first line = heading) */
  credits: string[];
};
