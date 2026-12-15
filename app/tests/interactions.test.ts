import { describe, expect, it } from 'vitest';
import { getItem, getLevel } from '../src/content';
import { addItem, countItem, healHero, newGameState, removeItem, type GameState } from '../src/state/game-state';
import { SAVE_KEY, loadSave, parseSave, serializeSave, writeSave, type StorageLike } from '../src/state/save';
import { MESSAGES, availability, openDoor, search, stairsNearby, useItem } from '../src/world/interactions';
import { World } from '../src/world/world';

function setup(mapId = 'sandbox_hotel') {
  const level = getLevel(mapId);
  const state = newGameState(level.id, level.spawn.x, level.spawn.y);
  return { level, state, world: new World(level, state) };
}
function stand(state: GameState, x: number, y: number, facing: GameState['facing']) {
  Object.assign(state, { x, y, facing });
}

describe('inventaire', () => {
  it('empile les objets et les retire un par un', () => {
    const { state } = setup();
    addItem(state, 'potion_d_herbes');
    addItem(state, 'potion_d_herbes');
    expect(state.inventory).toEqual([{ id: 'potion_d_herbes', qty: 2 }]);
    expect(removeItem(state, 'potion_d_herbes')).toBe(true);
    expect(removeItem(state, 'potion_d_herbes')).toBe(true);
    expect(state.inventory).toEqual([]);
    expect(removeItem(state, 'potion_d_herbes')).toBe(false);
  });
  it('healHero plafonne aux PV max', () => {
    const { state } = setup();
    expect(state.hero.hp).toBeLessThan(state.hero.maxHp);
    expect(healHero(state, 999)).toBe(state.hero.maxHp - 12);
    expect(state.hero.hp).toBe(state.hero.maxHp);
  });
});

describe('Parler / disponibilité des commandes', () => {
  it('Parler n’est dispo que face à un PNJ', () => {
    const { state, world, level } = setup();
    const npc = level.npcs[0]!;
    stand(state, npc.x, npc.y + 1, 'up');
    expect(availability(world, state).talk).toBe(true);
    stand(state, npc.x, npc.y + 1, 'down');
    expect(availability(world, state).talk).toBe(false);
  });
  it('Objets grisé quand l’inventaire est vide', () => {
    const { state, world } = setup();
    expect(availability(world, state).items).toBe(false);
    addItem(state, 'potion_d_herbes');
    expect(availability(world, state).items).toBe(true);
  });
});

describe('Fouiller', () => {
  it('ouvre le coffre en face, donne l’objet, une seule fois', () => {
    const { state, world, level } = setup();
    const chest = level.chests.find((c) => c.item === 'potion_d_herbes')!;
    stand(state, chest.x, chest.y + 1, 'up');
    expect(search(world, state, getItem)).toBe('Guilhem trouve « Potion d\'herbes » !');
    expect(countItem(state, 'potion_d_herbes')).toBe(1);
    expect(world.isBlocked(chest.x, chest.y)).toBe(false);
    expect(search(world, state, getItem)).toBe(MESSAGES.nothing);
    expect(countItem(state, 'potion_d_herbes')).toBe(1);
  });
  it('affiche le texte du décor, sinon « rien »', () => {
    const { state, world } = setup();
    stand(state, 1, 3, 'up'); // étagère en (1,2)
    expect(search(world, state, getItem)).toMatch(/registres/);
    stand(state, 10, 10, 'down');
    expect(search(world, state, getItem)).toBe(MESSAGES.nothing);
  });
});

describe('Porte', () => {
  const doorSpot = (state: GameState) => stand(state, 13, 11, 'right');
  it('verrouillée sans clé', () => {
    const { state, world } = setup();
    doorSpot(state);
    expect(availability(world, state).door).toBe(true);
    expect(openDoor(world, state, getItem)).toBe(MESSAGES.locked);
    expect(world.isBlocked(14, 11)).toBe(true);
  });
  it('s’ouvre avec la clé (consommée) puis devient franchissable', () => {
    const { state, world } = setup();
    addItem(state, 'cle_du_viguier');
    doorSpot(state);
    expect(openDoor(world, state, getItem)).toMatch(/déverrouille/);
    expect(countItem(state, 'cle_du_viguier')).toBe(0);
    expect(world.isBlocked(14, 11)).toBe(false);
    expect(availability(world, state).door).toBe(false);
    expect(openDoor(world, state, getItem)).toBe(MESSAGES.noDoor);
  });
  it('« pas de porte ici » ailleurs', () => {
    const { state, world } = setup();
    expect(openDoor(world, state, getItem)).toBe(MESSAGES.noDoor);
  });
});

describe('Escalier', () => {
  it('trouve la sortie sous les pieds ou devant, avec arrivée et orientation', () => {
    const { state, world, level } = setup();
    const exit = level.exits[0]!;
    stand(state, exit.x, exit.y - 1, 'down');
    expect(stairsNearby(world, state)).toBe(exit);
    stand(state, exit.x, exit.y, 'down');
    expect(stairsNearby(world, state)).toBe(exit);
    stand(state, 10, 10, 'up');
    expect(stairsNearby(world, state)).toBeUndefined();
    expect(exit).toMatchObject({ to: 'sandbox_abbaye', facing: 'up' });
  });
});

describe('Objets', () => {
  it('la potion soigne de 15 PV et disparaît', () => {
    const { state } = setup();
    addItem(state, 'potion_d_herbes');
    const msg = useItem(state, 'potion_d_herbes', getItem);
    expect(state.hero.hp).toBe(12 + 15);
    expect(msg).toMatch(/15 PV/);
    expect(countItem(state, 'potion_d_herbes')).toBe(0);
  });
  it('ne gaspille pas la potion à PV max', () => {
    const { state } = setup();
    state.hero.hp = state.hero.maxHp;
    addItem(state, 'potion_d_herbes');
    expect(useItem(state, 'potion_d_herbes', getItem)).toBe(MESSAGES.fullHp);
    expect(countItem(state, 'potion_d_herbes')).toBe(1);
  });
  it('la clé n’a aucun effet', () => {
    const { state } = setup();
    addItem(state, 'cle_du_viguier');
    expect(useItem(state, 'cle_du_viguier', getItem)).toBe(MESSAGES.noEffect);
    expect(countItem(state, 'cle_du_viguier')).toBe(1);
  });
});

describe('sauvegarde', () => {
  const valid = (mapId: string, x: number, y: number) => {
    const level = getLevel(mapId);
    return x >= 0 && y >= 0 && x < level.width && y < level.height;
  };
  const memory = (): StorageLike & { data: Map<string, string> } => {
    const data = new Map<string, string>();
    return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
  };

  it('aller-retour sérialisation / désérialisation', () => {
    const { state } = setup();
    addItem(state, 'potion_d_herbes', 2);
    state.openedChests.add('sandbox_hotel:18,6');
    state.openedDoors.add('sandbox_hotel:14,11');
    Object.assign(state, { x: 5, y: 7, facing: 'left' as const });
    state.hero.gold = 42;
    const back = parseSave(serializeSave(state), valid);
    expect(back).toEqual(state);
  });
  it('rejette JSON invalide, mauvaise version, champs manquants, position hors carte', () => {
    const { state } = setup();
    const good = JSON.parse(serializeSave(state));
    expect(parseSave('pas du json', valid)).toBeNull();
    expect(parseSave('null', valid)).toBeNull();
    expect(parseSave(JSON.stringify({ ...good, version: 99 }), valid)).toBeNull();
    expect(parseSave(JSON.stringify({ ...good, hero: { name: 'x' } }), valid)).toBeNull();
    expect(parseSave(JSON.stringify({ ...good, x: 999 }), valid)).toBeNull();
    expect(parseSave(JSON.stringify({ ...good, mapId: 'inconnue' }), () => false)).toBeNull();
    expect(parseSave(JSON.stringify({ ...good, facing: 'nord' }), valid)).toBeNull();
    expect(parseSave(JSON.stringify({ ...good, inventory: [{ id: 'a', qty: 0 }] }), valid)).toBeNull();
    expect(parseSave(JSON.stringify({ ...good, hero: { ...good.hero, hp: 99 } }), valid)).toBeNull();
  });
  it('écrit puis recharge via un stockage', () => {
    const { state } = setup();
    const storage = memory();
    expect(loadSave(storage, valid)).toBeNull();
    expect(writeSave(storage, state)).toBe(true);
    expect(storage.data.has(SAVE_KEY)).toBe(true);
    expect(loadSave(storage, valid)).toEqual(state);
  });
  it('attrape les erreurs de stockage', () => {
    const { state } = setup();
    const broken: StorageLike = {
      getItem: () => { throw new Error('SecurityError'); },
      setItem: () => { throw new Error('QuotaExceededError'); },
    };
    expect(writeSave(broken, state)).toBe(false);
    expect(loadSave(broken, valid)).toBeNull();
    expect(writeSave(undefined, state)).toBe(false);
    expect(loadSave(undefined, valid)).toBeNull();
  });
});
