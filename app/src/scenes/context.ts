import type { Assets } from '../assets';
import type { SceneStack } from '../core/scene';
import type { StorageLike } from '../state/slots';

/** Services partagés par les scènes. */
export interface GameContext {
  stack: SceneStack;
  assets: Assets;
  storage: StorageLike | undefined;
}
