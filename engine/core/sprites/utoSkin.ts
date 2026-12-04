import type {ActorSpec} from '../types';
import type {OutfitId} from './uto';

/**
 * Skin of the day: the only part of Uto that changes between episodes (the orange scarf is always kept).
 * An episode declares it in defineEpisode({skin}) and builds Uto actors with `utoActor(skin, ...)`.
 */
export type UtoSkin = {outfit: OutfitId; skin?: number};

export const utoActor = (skin: UtoSkin, age: Exclude<ActorSpec['age'], 'baby'>, x: number, y: number, o: Partial<ActorSpec> = {}): ActorSpec => ({
  id: 'uto', x, y, rig: 'full', outfit: skin.outfit, skin: skin.skin ?? 1, age, mascot: true, ...o,
});
