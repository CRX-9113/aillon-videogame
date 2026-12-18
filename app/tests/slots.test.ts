import { describe, expect, it } from 'vitest';
import { isValidPosition, newGameAt } from '../src/content';
import { addItem } from '../src/state/game-state';
import {
  LEGACY_SAVE_KEY,
  SAVE_VERSION,
  formatPlayTime,
  formatSavedAt,
  migrateLegacySave,
  parseSave,
  progressSignature,
  readSlot,
  readSlots,
  serializeSave,
  slotKey,
  summarizeSave,
  writeSlot,
  type StorageLike,
} from '../src/state/slots';
import { memory } from './helpers';

const broken: StorageLike = {
  getItem: () => {
    throw new Error('SecurityError');
  },
  setItem: () => {
    throw new Error('QuotaExceededError');
  },
};

function playedState() {
  const state = newGameAt('sandbox_hotel');
  addItem(state, 'potion_d_herbes', 2);
  state.openedChests.add('sandbox_hotel:18,6');
  state.openedDoors.add('sandbox_hotel:14,11');
  Object.assign(state, { x: 5, y: 7, facing: 'left' as const, playTicks: 60 * 754 });
  state.hero.gold = 42;
  return state;
}
const AT = new Date(2026, 11, 15, 14, 32).getTime();

describe('clés et format', () => {
  it('3 clés versionnées', () => {
    expect([1, 2, 3].map((n) => slotKey(n as 1 | 2 | 3))).toEqual([
      'marseille1198.save.v2.slot1',
      'marseille1198.save.v2.slot2',
      'marseille1198.save.v2.slot3',
    ]);
    expect(SAVE_VERSION).toBe(2);
  });
  it('aller-retour : carte, position, orientation, inventaire, or/PV, coffres, portes, date, temps de jeu', () => {
    const state = playedState();
    const back = parseSave(serializeSave(state, AT), isValidPosition);
    expect(back).toEqual({ savedAt: AT, state });
    expect(JSON.parse(serializeSave(state, AT))).toMatchObject({ version: 2, savedAt: AT, playTimeSec: 754 });
  });
  it('rejette tout contenu invalide sans lever', () => {
    const good = JSON.parse(serializeSave(playedState(), AT));
    const bad = (patch: object) => parseSave(JSON.stringify({ ...good, ...patch }), isValidPosition);
    expect(parseSave('pas du json', isValidPosition)).toBeNull();
    expect(parseSave('null', isValidPosition)).toBeNull();
    expect(parseSave('[]', isValidPosition)).toBeNull();
    expect(bad({ version: 1 })).toBeNull();
    expect(bad({ version: 99 })).toBeNull();
    expect(bad({ savedAt: 'hier' })).toBeNull();
    expect(bad({ playTimeSec: -1 })).toBeNull();
    expect(bad({ hero: { name: 'x' } })).toBeNull();
    expect(bad({ x: 999 })).toBeNull();
    expect(bad({ mapId: 'inconnue' })).toBeNull();
    expect(bad({ facing: 'nord' })).toBeNull();
    expect(bad({ inventory: [{ id: 'a', qty: 0 }] })).toBeNull();
    expect(bad({ hero: { ...good.hero, hp: 99 } })).toBeNull();
    expect(bad({ openedChests: [1] })).toBeNull();
    expect(bad({ x: 0, y: 0 })).toBeNull(); // mur : case non valide
  });
  it('la signature de progression ignore le temps de jeu mais pas la progression', () => {
    const a = playedState();
    const b = playedState();
    b.playTicks += 600;
    expect(progressSignature(a)).toBe(progressSignature(b));
    b.hero.gold++;
    expect(progressSignature(a)).not.toBe(progressSignature(b));
  });
});

describe('emplacements', () => {
  it('libres au départ, indépendants une fois écrits', () => {
    const storage = memory();
    expect(readSlots(storage, isValidPosition).map((s) => s.status)).toEqual(['empty', 'empty', 'empty']);
    const state = playedState();
    expect(writeSlot(storage, 2, state, AT)).toBe(true);
    expect(readSlots(storage, isValidPosition).map((s) => s.status)).toEqual(['empty', 'ok', 'empty']);
    expect(storage.data.has('marseille1198.save.v2.slot2')).toBe(true);
    expect(readSlot(storage, 2, isValidPosition)).toEqual({ status: 'ok', save: { savedAt: AT, state } });
  });
  it('écraser un emplacement remplace son contenu sans toucher aux autres', () => {
    const storage = memory();
    writeSlot(storage, 1, newGameAt('sandbox_hotel'), 1);
    writeSlot(storage, 3, newGameAt('sandbox_hotel'), 3);
    writeSlot(storage, 1, playedState(), AT);
    const slots = readSlots(storage, isValidPosition);
    expect(slots[0]).toMatchObject({ status: 'ok', save: { savedAt: AT } });
    expect(slots[2]).toMatchObject({ status: 'ok', save: { savedAt: 3 } });
  });
  it('un emplacement corrompu est « illisible », les autres restent lisibles', () => {
    const storage = memory();
    writeSlot(storage, 1, playedState(), AT);
    storage.data.set(slotKey(2), '{"version":2,');
    storage.data.set(slotKey(3), JSON.stringify({ version: 7 }));
    expect(readSlots(storage, isValidPosition).map((s) => s.status)).toEqual(['ok', 'unreadable', 'unreadable']);
  });
  it('un stockage qui lève : lecture illisible, écriture refusée, stockage absent géré', () => {
    expect(readSlot(broken, 1, isValidPosition)).toEqual({ status: 'unreadable' });
    expect(writeSlot(broken, 1, playedState(), AT)).toBe(false);
    expect(writeSlot(undefined, 1, playedState(), AT)).toBe(false);
    expect(readSlot(undefined, 1, isValidPosition)).toEqual({ status: 'empty' });
  });
});

describe('migration de la sauvegarde v0', () => {
  const legacy = () => {
    const { playTicks: _ignored, flags: _flags, clues: _clues, companions: _companions, ...rest } = playedState();
    return JSON.stringify({ ...rest, version: 1, openedChests: [...rest.openedChests], openedDoors: [...rest.openedDoors] });
  };
  it('copie l’ancienne partie dans l’emplacement 1 quand tout est vide', () => {
    const storage = memory();
    storage.data.set(LEGACY_SAVE_KEY, legacy());
    expect(migrateLegacySave(storage, isValidPosition, AT)).toBe(true);
    const slot = readSlot(storage, 1, isValidPosition);
    expect(slot).toMatchObject({ status: 'ok', save: { savedAt: AT, state: { mapId: 'sandbox_hotel', x: 5, y: 7, playTicks: 0 } } });
    expect(storage.data.has(LEGACY_SAVE_KEY)).toBe(true);
  });
  it('ne fait rien si un emplacement existe déjà, même illisible', () => {
    const storage = memory();
    storage.data.set(LEGACY_SAVE_KEY, legacy());
    storage.data.set(slotKey(3), 'corrompu');
    expect(migrateLegacySave(storage, isValidPosition, AT)).toBe(false);
    expect(readSlot(storage, 1, isValidPosition).status).toBe('empty');
  });
  it('ignore une ancienne sauvegarde absente, invalide ou d’une autre version', () => {
    const storage = memory();
    expect(migrateLegacySave(storage, isValidPosition, AT)).toBe(false);
    storage.data.set(LEGACY_SAVE_KEY, 'pas du json');
    expect(migrateLegacySave(storage, isValidPosition, AT)).toBe(false);
    storage.data.set(LEGACY_SAVE_KEY, JSON.stringify({ ...JSON.parse(legacy()), version: 3 }));
    expect(migrateLegacySave(storage, isValidPosition, AT)).toBe(false);
    expect(migrateLegacySave(broken, isValidPosition, AT)).toBe(false);
    expect(migrateLegacySave(undefined, isValidPosition, AT)).toBe(false);
  });
});

describe('résumé d’emplacement', () => {
  it('formate la date locale et le temps de jeu', () => {
    expect(formatSavedAt(AT)).toBe('15/12 14:32');
    expect(formatPlayTime(0)).toBe('0 min');
    expect(formatPlayTime(60 * 754)).toBe('12 min');
    expect(formatPlayTime(60 * 60 * 65)).toBe('1h05');
  });
  it('résume lieu, niveau, PV, or, date et temps de jeu', () => {
    const save = parseSave(serializeSave(playedState(), AT), isValidPosition)!;
    expect(summarizeSave(save, 'Hôtel du Viguier')).toEqual({
      place: 'Hôtel du Viguier',
      stats: 'Niv 1  PV 12/30  Or 42',
      when: '15/12 14:32  Jeu 12 min',
    });
  });
});
