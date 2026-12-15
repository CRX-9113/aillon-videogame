import type { Assets } from '../assets';
import type { SceneStack } from '../core/scene';
import type { GameState } from '../state/game-state';
import type { StorageLike } from '../state/slots';

/** Services partagés par les scènes. */
export interface GameContext {
  stack: SceneStack;
  assets: Assets;
  storage: StorageLike | undefined;
  /** Horloge (ms depuis l'époque) : injectée pour dater les sauvegardes de façon testable. */
  now: () => number;
  /** Démarre l'exploration avec cet état (nouvelle partie ou partie chargée) et remplace la scène courante. */
  openGame: (state: GameState) => void;
  /** Retourne à l'écran titre en remplaçant la scène courante. */
  openTitle: () => void;
}
