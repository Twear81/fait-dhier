import type {Age, OutfitId} from '../sprites/mascot';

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
  kid?: boolean;
  /** integer pixel zoom of the rig (Uto's hero shots use 2) */
  scale?: number;
  bride?: boolean;
  tag?: string;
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
  | {type: 'levelCard'; at: number; dur: number; world: string; title: string}
  | {type: 'fact'; at: number; label: string; dur?: number}
  | {type: 'checkpoint'; at: number; dur: number; label: string; clock?: boolean}
  | {type: 'choice'; at: number; dur: number; options: string[]; correct: number; revealAt: number}
  | {type: 'keyword'; at: number; dur: number; text: string}
  | {type: 'tags'; at: number}
  | {type: 'endCard'; at: number; logoAt: number; continueAt: number};

export type SceneSpec =
  | {type: 'map'; zoom: {start: number; end: number}}
  | {type: 'island'; inland?: boolean}
  | {type: 'flashback'; switchAt: number}
  | {type: 'ocean'; circle: {start: number; end: number}}
  | {type: 'sea'; kind: 'ship' | 'fishing' | 'harbour' | 'parcel'}
  | {type: 'interior'}
  | {type: 'ground'; kind: 'school' | 'street' | 'wedding' | 'potato'}
  | {type: 'end'; hideUtoAt: number};

export type Beat = {
  id: string;
  start: number;
  end: number;
  scene: SceneSpec;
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
  voice: string;
  durationSec: number;
  hud: {level: string; total: number; showFrom: number};
  beats: Beat[];
  audio: {musicDb: number; sfxDb: number};
};
