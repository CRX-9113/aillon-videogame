import type { Assets } from '../src/assets';
import { MockBackend, type DecodedSound } from '../src/audio/backend';
import { AudioManager } from '../src/audio/manager';
import { SOUND_IDS } from '../src/audio/sound-ids';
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

/** Son factice qui porte son id : permet de lire quels sons le backend factice a reçus. */
interface NamedSound extends DecodedSound {
  id: string;
}

const backends = new WeakMap<GameContext, MockBackend>();

/** Gestionnaire audio branché sur un backend factice, avec les 23 sons du contrat (une variante chacun). */
export function makeAudio(storage?: StorageLike): { audio: AudioManager; backend: MockBackend } {
  const backend = new MockBackend();
  const audio = new AudioManager(backend, { storage, random: () => 0.5 });
  for (const id of SOUND_IDS) {
    const sound: NamedSound = { duration: 1, id };
    audio.register(id, { variants: [sound], volume: 1, pitchJitter: 0 });
  }
  return { audio, backend };
}

/** Ids des sons effectivement lancés sur le backend factice du contexte, dans l'ordre. */
export function heard(ctx: GameContext): string[] {
  return (backends.get(ctx)?.plays ?? []).map((p) => (p.sound as NamedSound).id);
}

export function makeContext(storage?: StorageLike): GameContext {
  const stack = new SceneStack();
  const rig = makeAudio(storage);
  const ctx: GameContext = {
    stack,
    assets: {} as Assets,
    audio: rig.audio,
    storage,
    now: () => FIXED_NOW,
    openGame: (state, checkpoints) => stack.replace(new GameScene(ctx, state, [], Math.random, checkpoints)),
    openTitle: () => stack.replace(new TitleScene(ctx)),
  };
  backends.set(ctx, rig.backend);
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
