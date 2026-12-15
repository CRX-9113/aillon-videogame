import { describe, expect, it } from 'vitest';
import { FixedStepAccumulator } from '../src/core/loop';
import { Input } from '../src/core/input';
import { BUTTON_KEYS, MOVE_SCHEMES, buttonKeysText, keyLabel, moveKeysText } from '../src/core/keys';
import { computeScale } from '../src/core/renderer';
import { SceneStack, type Scene } from '../src/core/scene';

describe('FixedStepAccumulator', () => {
  it('simule 60 pas pour une seconde', () => {
    const acc = new FixedStepAccumulator();
    let total = 0;
    for (let i = 0; i < 1000; i++) total += acc.advance(1);
    expect(total).toBeGreaterThanOrEqual(59); // 59 ou 60 selon l'arrondi flottant
    expect(total).toBeLessThanOrEqual(60);
  });
  it('conserve le reste entre les frames', () => {
    const acc = new FixedStepAccumulator();
    expect(acc.advance(10)).toBe(0);
    expect(acc.advance(10)).toBe(1);
  });
  it('plafonne les très longues frames', () => {
    expect(new FixedStepAccumulator().advance(10_000)).toBeLessThanOrEqual(15);
  });
});

describe('computeScale', () => {
  it('prend le plus grand entier qui tient', () => {
    expect(computeScale(960, 720)).toBe(3);
    expect(computeScale(1920, 1080)).toBe(4);
    expect(computeScale(700, 2000)).toBe(2);
  });
  it('ne descend jamais sous 1', () => {
    expect(computeScale(100, 100)).toBe(1);
  });
});

describe('Input', () => {
  it('reconnaît flèches, WASD et ZQSD', () => {
    const input = new Input();
    for (const [key, dir] of [['ArrowUp', 'up'], ['z', 'up'], ['w', 'up'], ['q', 'left'], ['a', 'left'], ['s', 'down'], ['d', 'right']] as const) {
      input.keyDown(key);
      expect(input.heldDirection()).toBe(dir);
      input.keyUp(key);
      expect(input.heldDirection()).toBeNull();
    }
  });
  it('distingue appui (front montant) et maintien', () => {
    const input = new Input();
    input.keyDown('Enter');
    expect(input.pressed('confirm')).toBe(true);
    input.endTick();
    input.keyDown('Enter', true);
    expect(input.pressed('confirm')).toBe(false);
  });
  it('mappe A et B sur plusieurs touches', () => {
    const input = new Input();
    for (const key of ['Enter', ' ', 'e']) {
      input.keyDown(key);
      expect(input.pressed('confirm')).toBe(true);
      input.keyUp(key);
      input.endTick();
    }
    for (const key of ['Escape', 'Backspace', 'x']) {
      input.keyDown(key);
      expect(input.pressed('cancel')).toBe(true);
      input.keyUp(key);
      input.endTick();
    }
  });
  it('Échap, M et X ouvrent le menu ; Échap et X annulent aussi', () => {
    const input = new Input();
    for (const key of ['Escape', 'm', 'x']) {
      input.keyDown(key);
      expect(input.pressed('menu'), key).toBe(true);
      input.keyUp(key);
      input.endTick();
    }
    input.keyDown('m');
    expect(input.pressed('cancel')).toBe(false);
    expect(input.pressed('confirm')).toBe(false);
  });
  it('reconnaît toutes les touches de la table partagée', () => {
    const input = new Input();
    const all = [...MOVE_SCHEMES.flatMap((s) => Object.values(s.keys)), ...Object.values(BUTTON_KEYS).flat()];
    for (const key of all) expect(input.handles(key), key).toBe(true);
    expect(input.handles('F5')).toBe(false);
  });
  it('s est dans ZQSD et WASD sans doubler la direction maintenue', () => {
    const input = new Input();
    input.keyDown('s');
    input.keyUp('s');
    expect(input.heldDirection()).toBeNull();
  });
  it('garde la direction maintenue quand une autre touche est relâchée', () => {
    const input = new Input();
    input.keyDown('ArrowLeft');
    input.keyDown('ArrowUp');
    expect(input.heldDirection()).toBe('up');
    input.keyUp('ArrowUp');
    expect(input.heldDirection()).toBe('left');
  });
  it('releaseAll relâche tout', () => {
    const input = new Input();
    input.keyDown('ArrowLeft');
    input.releaseAll();
    expect(input.heldDirection()).toBeNull();
  });
});

describe('SceneStack', () => {
  const make = (log: string[], name: string): Scene => ({
    update: () => log.push(`update ${name}`),
    render: () => log.push(`render ${name}`),
    onEnter: () => log.push(`enter ${name}`),
    onExit: () => log.push(`exit ${name}`),
  });
  it('ne met à jour que le dessus et dessine tout', () => {
    const log: string[] = [];
    const stack = new SceneStack();
    stack.push(make(log, 'a'));
    stack.push(make(log, 'b'));
    stack.update(new Input());
    stack.render({} as CanvasRenderingContext2D);
    expect(log).toEqual(['enter a', 'enter b', 'update b', 'render a', 'render b']);
  });
  it('replace sort l’ancienne scène et entre dans la nouvelle', () => {
    const log: string[] = [];
    const stack = new SceneStack();
    stack.push(make(log, 'a'));
    stack.replace(make(log, 'b'));
    expect(log).toEqual(['enter a', 'exit a', 'enter b']);
    expect(stack.size).toBe(1);
  });
});

describe('noms de touches', () => {
  it('sont tirés de la table de touches', () => {
    expect(moveKeysText()).toBe('Flèches / ZQSD / WASD');
    expect(buttonKeysText('confirm')).toBe('Entrée / Espace / E');
    expect(buttonKeysText('menu')).toBe('Esc / M / X');
    expect(buttonKeysText('cancel')).toBe('Esc / Retour / X');
    expect(keyLabel('q')).toBe('Q');
  });
});
