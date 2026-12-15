import { describe, expect, it } from 'vitest';
import { getLevel } from '../src/content';
import { hintBox, hintText } from '../src/ui/hint';
import { SCREEN_H, SCREEN_W } from '../src/core/constants';
import { addItem, countItem } from '../src/state/game-state';
import { makeGame } from './helpers';

describe('GameScene : touche A contextuelle', () => {
  const hotel = getLevel('sandbox_hotel');

  it('A face à un PNJ ouvre le dialogue, sans passer par le menu', () => {
    const npc = hotel.npcs[0]!;
    const game = makeGame({ x: npc.x, y: npc.y + 1, facing: 'up' });
    game.press('Enter');
    expect(game.scene.currentMode).toBe('dialogue');
  });
  it('A face à un coffre l’ouvre et donne l’objet', () => {
    const chest = hotel.chests.find((c) => c.item === 'potion_d_herbes')!;
    const game = makeGame({ x: chest.x, y: chest.y + 1, facing: 'up' });
    game.press('e');
    expect(game.scene.currentMode).toBe('dialogue');
    expect(countItem(game.state, 'potion_d_herbes')).toBe(1);
  });
  it('A face à la porte : verrouillée sans clé, ouverte avec la clé', () => {
    const game = makeGame({ x: 13, y: 11, facing: 'right' });
    game.press(' ');
    expect(game.scene.currentMode).toBe('dialogue');
    expect(game.state.openedDoors.size).toBe(0);
    game.idle(40); // le message s'affiche en entier ...
    game.press('Enter'); // ... puis se ferme
    expect(game.scene.currentMode).toBe('explore');

    addItem(game.state, 'cle_du_viguier');
    game.press('Enter');
    expect(game.state.openedDoors.size).toBe(1);
    expect(countItem(game.state, 'cle_du_viguier')).toBe(0);
  });
  it('A face à rien ne fait rien (pas de menu, pas de message)', () => {
    const game = makeGame({ x: 10, y: 10, facing: 'down' });
    game.press('Enter');
    game.idle(3);
    expect(game.scene.currentMode).toBe('explore');
  });
  it('A pendant un pas est traité à l’arrivée sur la case', () => {
    const npc = hotel.npcs[0]!;
    const game = makeGame({ x: npc.x, y: npc.y + 2, facing: 'up' });
    game.input.keyDown('ArrowUp');
    game.idle(2); // le pas est lancé
    game.input.keyUp('ArrowUp');
    game.press('Enter');
    expect(game.scene.currentMode).toBe('explore');
    game.idle(20);
    expect(game.scene.currentMode).toBe('dialogue');
  });
  it('marcher sur un escalier change de carte automatiquement (fondu)', () => {
    const exit = hotel.exits[0]!;
    const game = makeGame({ x: exit.x, y: exit.y - 1, facing: 'down' });
    game.input.keyDown('ArrowDown');
    game.idle(20);
    expect(game.scene.currentMode).toBe('fade');
    game.input.keyUp('ArrowDown');
    game.idle(40);
    expect(game.state.mapId).toBe('sandbox_abbaye');
    expect(game.scene.currentMode).toBe('explore');
  });
});

describe('GameScene : menu', () => {
  it('Échap, M ou X ouvrent le menu ; A ne l’ouvre plus', () => {
    for (const key of ['Escape', 'm', 'x']) {
      const game = makeGame();
      game.press(key);
      expect(game.scene.currentMode, key).toBe('menu');
    }
    const game = makeGame();
    game.press('Enter');
    expect(game.scene.currentMode).toBe('explore');
  });
  it('Échap, X ou M referment le menu', () => {
    for (const key of ['Escape', 'x', 'm']) {
      const game = makeGame();
      game.press('m');
      game.press(key);
      expect(game.scene.currentMode, key).toBe('explore');
    }
  });
  it('Statut s’ouvre avec A et se referme avec B ; Objets est grisé sans inventaire', () => {
    const game = makeGame();
    game.press('Escape');
    game.press('Enter');
    game.press('x');
    expect(game.scene.currentMode).toBe('menu');
    game.press('ArrowDown');
    game.press('Enter');
    expect(game.scene.currentMode).toBe('dialogue'); // « Guilhem ne porte rien. »
  });
});

describe('indice contextuel', () => {
  it('« ▶ Parler » centré au-dessus du héros', () => {
    expect(hintText('Parler')).toBe('▶ Parler');
    const box = hintBox('Parler', 160, 112);
    expect(box.y).toBeLessThan(112);
    expect(box.x + box.w / 2).toBeCloseTo(168, -1);
  });
  it('passe sous le héros en haut de l’écran et reste dans l’écran sur les bords', () => {
    expect(hintBox('Ouvrir', 100, 0).y).toBeGreaterThan(0);
    const left = hintBox('Fouiller', 0, 100);
    expect(left.x).toBe(0);
    const right = hintBox('Fouiller', SCREEN_W - 16, SCREEN_H - 16);
    expect(right.x + right.w).toBeLessThanOrEqual(SCREEN_W);
    expect(right.y + right.h).toBeLessThanOrEqual(SCREEN_H);
  });
});
