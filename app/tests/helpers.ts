import type { Assets } from '../src/assets';
import { Input } from '../src/core/input';
import { SceneStack, type Scene } from '../src/core/scene';
import { newGameAt } from '../src/content';
import type { GameContext } from '../src/scenes/context';
import { GameScene } from '../src/scenes/game-scene';
import type { GameState } from '../src/state/game-state';
import type { StorageLike } from '../src/state/slots';

export function makeContext(): GameContext {
  return { stack: new SceneStack(), assets: {} as Assets, storage: undefined };
}

/** Partie de test : Guilhem sur `mapId`, avec la position/orientation données (le reste est un nouvel état). */
export function makeGame(at: Partial<GameState> = {}, ctx: GameContext = makeContext(), mapId = 'sandbox_hotel') {
  const state: GameState = Object.assign(newGameAt(mapId), at);
  const scene = new GameScene(ctx, state);
  const input = new Input();
  /** Appuie sur une touche pendant `ticks` ticks (1 appui = 1 front montant), puis relâche. */
  const press = (key: string, ticks = 1): void => {
    input.keyDown(key);
    for (let i = 0; i < ticks; i++) {
      scene.update(input);
      input.endTick();
    }
    input.keyUp(key);
  };
  const idle = (ticks: number): void => {
    for (let i = 0; i < ticks; i++) {
      scene.update(input);
      input.endTick();
    }
  };
  return { scene, state, ctx, input, press, idle };
}

export function drive(scene: Scene, input: Input, keys: string[]): void {
  for (const key of keys) {
    input.keyDown(key);
    scene.update(input);
    input.endTick();
    input.keyUp(key);
  }
}

/** Stockage en mémoire ; `data` permet d'inspecter ou de corrompre les clés. */
export const memory = (): StorageLike & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
};
