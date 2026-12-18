import { describe, expect, it } from 'vitest';
import { newChapterGame } from '../src/content';
import { Input } from '../src/core/input';
import { GameScene } from '../src/scenes/game-scene';
import { makeContext } from './helpers';

const mode = (scene: GameScene): string => (scene as unknown as { mode: { kind: string } }).mode.kind;

function start(setup?: (state: ReturnType<typeof newChapterGame>) => void) {
  const ctx = makeContext();
  const state = newChapterGame('ch1');
  setup?.(state);
  const scene = new GameScene(ctx, state);
  const input = new Input();
  const press = (key: string, ticks = 1) => {
    input.keyDown(key);
    for (let i = 0; i < ticks; i++) {
      scene.update(input);
      input.endTick();
    }
    input.keyUp(key);
    scene.update(input);
    input.endTick();
  };
  const idle = (n: number) => {
    for (let i = 0; i < n; i++) {
      scene.update(input);
      input.endTick();
    }
  };
  /** Avance le script en confirmant jusqu'à ce que `done` soit vrai. */
  const skipUntil = (done: () => boolean, max = 400) => {
    for (let i = 0; i < max && !done(); i++) {
      press('Enter');
      idle(20);
    }
  };
  return { scene, state, press, idle, skipUntil };
}

describe('chapitre 1 dans la scène', () => {
  it('joue l’ouverture une seule fois, puis rend la main', () => {
    const g = start();
    g.idle(2);
    g.skipUntil(() => g.state.flags.has('flag_cavalcade_vue') && g.state.flags.has('done_start'));
    expect(g.state.flags.has('flag_cavalcade_vue')).toBe(true);
    g.skipUntil(() => mode(g.scene) === 'explore', 100);
    expect(mode(g.scene)).toBe('explore');
  });

  it('le garde du port barre la sortie tant qu’on ne lui a pas parlé', () => {
    const g = start((st) => {
      st.flags.add('done_start');
      Object.assign(st, { x: 19, y: 12, facing: 'down' });
    });
    g.press('ArrowDown', 20);
    expect(mode(g.scene)).toBe('script');
    expect(g.state.mapId).toBe('loc_quais_vieux_port');
    g.skipUntil(() => mode(g.scene) === 'explore', 50);
    g.state.flags.add('flag_garde_port_parle');
    g.press('ArrowDown', 20);
    g.skipUntil(() => g.state.mapId === 'loc_hotel_viguier', 20);
    expect(g.state.mapId).toBe('loc_hotel_viguier');
  });

  it('à l’hôtel, la rencontre recrute Hugues et Averroès', () => {
    const g = start((st) => {
      st.flags.add('done_start');
      Object.assign(st, { mapId: 'loc_hotel_viguier', x: 10, y: 12, facing: 'up' });
    });
    g.skipUntil(() => g.state.flags.has('flag_hugues_recrute'), 200);
    expect(g.state.companions.map((c) => c.id)).toEqual(['hugues_de_fer', 'averroes']);
  });
});
