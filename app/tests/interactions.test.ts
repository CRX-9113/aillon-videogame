import { describe, expect, it } from 'vitest';
import { getItem, getLevel } from '../src/content';
import { addItem, countItem, healHero, newGameState, removeItem, type GameState } from '../src/state/game-state';
import { SAVE_KEY, loadSave, parseSave, serializeSave, writeSave } from '../src/state/save';
import type { StorageLike } from '../src/state/slots';
import { ACTION_LABELS, MESSAGES, contextLabel, interact, resolveContext, useItem } from '../src/world/interactions';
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

describe('contexte d’action (touche A)', () => {
  const doorSpot = (state: GameState) => stand(state, 13, 11, 'right');

  it('PNJ en face : parler, le PNJ se tourne vers le héros', () => {
    const { state, world, level } = setup();
    const npc = level.npcs[0]!;
    stand(state, npc.x, npc.y + 1, 'up');
    expect(resolveContext(world, state)).toMatchObject({ kind: 'npc' });
    expect(contextLabel(resolveContext(world, state))).toBe('Parler');
    expect(interact(world, state, getItem)).toBe(npc.dialogue);
    expect(world.npcAt(npc.x, npc.y)?.facing).toBe('down');
  });
  it('dos au PNJ : rien', () => {
    const { state, world, level } = setup();
    const npc = level.npcs[0]!;
    stand(state, npc.x, npc.y + 1, 'down');
    expect(resolveContext(world, state).kind).not.toBe('npc');
  });
  it('coffre en face : l’ouvre, donne l’objet, une seule fois', () => {
    const { state, world, level } = setup();
    const chest = level.chests.find((c) => c.item === 'potion_d_herbes')!;
    stand(state, chest.x, chest.y + 1, 'up');
    expect(contextLabel(resolveContext(world, state))).toBe('Ouvrir');
    expect(interact(world, state, getItem)).toBe('Guilhem trouve « Potion d\'herbes » !');
    expect(countItem(state, 'potion_d_herbes')).toBe(1);
    expect(world.isBlocked(chest.x, chest.y)).toBe(false);
    expect(resolveContext(world, state).kind).toBe('none');
    expect(interact(world, state, getItem)).toBeUndefined();
    expect(countItem(state, 'potion_d_herbes')).toBe(1);
  });
  it('porte verrouillée sans clé : « C’est verrouillé. », la porte reste fermée', () => {
    const { state, world } = setup();
    doorSpot(state);
    expect(resolveContext(world, state)).toMatchObject({ kind: 'door', keyId: 'cle_du_viguier' });
    expect(contextLabel(resolveContext(world, state))).toBe('Ouvrir');
    expect(interact(world, state, getItem)).toBe(MESSAGES.locked);
    expect(world.isBlocked(14, 11)).toBe(true);
  });
  it('porte avec la clé : l’ouvre, consomme la clé, devient franchissable', () => {
    const { state, world } = setup();
    addItem(state, 'cle_du_viguier');
    doorSpot(state);
    expect(interact(world, state, getItem)).toMatch(/déverrouille/);
    expect(countItem(state, 'cle_du_viguier')).toBe(0);
    expect(world.isBlocked(14, 11)).toBe(false);
    expect(resolveContext(world, state).kind).toBe('none');
    expect(interact(world, state, getItem)).toBeUndefined();
  });
  it('décor avec texte : fouiller affiche le texte', () => {
    const { state, world } = setup();
    stand(state, 1, 3, 'up'); // étagère en (1,2)
    expect(contextLabel(resolveContext(world, state))).toBe('Fouiller');
    expect(interact(world, state, getItem)).toMatch(/registres/);
  });
  it('rien en face (sol, mur nu) : aucune action ni indice', () => {
    const { state, world } = setup();
    stand(state, 10, 10, 'down');
    expect(resolveContext(world, state)).toEqual({ kind: 'none' });
    expect(contextLabel({ kind: 'none' })).toBeUndefined();
    expect(interact(world, state, getItem)).toBeUndefined();
  });
  it('escalier en face : pas d’action (il se prend en marchant dessus)', () => {
    const { state, world, level } = setup();
    const exit = level.exits[0]!;
    stand(state, exit.x, exit.y - 1, 'down');
    expect(resolveContext(world, state)).toEqual({ kind: 'none' });
    expect(world.exitAt(exit.x, exit.y)).toBe(exit);
    expect(exit).toMatchObject({ to: 'sandbox_abbaye', facing: 'up' });
  });
  it('hors carte en face : rien', () => {
    const { state, world } = setup();
    stand(state, 0, 0, 'up');
    expect(resolveContext(world, state)).toEqual({ kind: 'none' });
  });
  it('chaque action a un libellé', () => {
    expect(ACTION_LABELS).toEqual({ npc: 'Parler', chest: 'Ouvrir', door: 'Ouvrir', readable: 'Fouiller' });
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
