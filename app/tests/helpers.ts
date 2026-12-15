import type { Assets } from '../src/assets';
import { MockBackend } from '../src/audio/backend';
import { AudioManager } from '../src/audio/manager';
import { Input } from '../src/core/input';
import { SceneStack, type Scene } from '../src/core/scene';
import { newGameAt } from '../src/content';
import type { GameContext } from '../src/scenes/context';
import { GameScene } from '../src/scenes/game-scene';
import { TitleScene } from '../src/scenes/title-scene';
import type { GameState } from '../src/state/game-state';
import type { StorageLike } from '../src/state/slots';

/** 15/12/2026 14:32 (heure locale). */
export const FIXED_NOW = new Date(2026, 11, 15, 14, 32).getTime();

export function makeContext(storage?: StorageLike): GameContext {
  const stack = new SceneStack();
  const ctx: GameContext = {
    stack,
    assets: {} as Assets,
    audio: new AudioManager(new MockBackend(), { storage }),
    storage,
    now: () => FIXED_NOW,
    openGame: (state) => stack.replace(new GameScene(ctx, state)),
    openTitle: () => stack.replace(new TitleScene(ctx)),
  };
  return ctx;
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
