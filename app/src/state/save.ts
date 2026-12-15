import type { Direction } from '../core/input';
import type { GameState, Hero, InventoryEntry } from './game-state';

export const SAVE_KEY = 'marseille1198.save';
export const SAVE_VERSION = 1;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const FACINGS: readonly string[] = ['up', 'down', 'left', 'right'];
const HERO_FIELDS = ['level', 'hp', 'maxHp', 'mp', 'maxMp', 'gold', 'exp'] as const;

export function serializeSave(state: GameState): string {
  return JSON.stringify({
    version: SAVE_VERSION,
    mapId: state.mapId,
    x: state.x,
    y: state.y,
    facing: state.facing,
    hero: state.hero,
    inventory: state.inventory,
    openedChests: [...state.openedChests],
    openedDoors: [...state.openedDoors],
  });
}

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isInt = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v);
const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((s) => typeof s === 'string');

function parseHero(raw: unknown): Hero | null {
  if (!isObj(raw) || typeof raw.name !== 'string') return null;
  const hero: Partial<Hero> = { name: raw.name };
  for (const field of HERO_FIELDS) {
    const value = raw[field];
    if (!isInt(value) || value < 0) return null;
    hero[field] = value;
  }
  return hero as Hero;
}

function parseInventory(raw: unknown): InventoryEntry[] | null {
  if (!Array.isArray(raw)) return null;
  const entries: InventoryEntry[] = [];
  for (const e of raw) {
    if (!isObj(e) || typeof e.id !== 'string' || !isInt(e.qty) || e.qty < 1) return null;
    entries.push({ id: e.id, qty: e.qty });
  }
  return entries;
}

/**
 * Désérialise et valide une sauvegarde. Renvoie `null` pour tout contenu inattendu
 * (JSON invalide, mauvaise version, champ manquant, position hors carte selon `isValidPosition`).
 */
export function parseSave(raw: string, isValidPosition: (mapId: string, x: number, y: number) => boolean): GameState | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isObj(data) || data.version !== SAVE_VERSION) return null;
  const { mapId, x, y, facing } = data;
  if (typeof mapId !== 'string' || !isInt(x) || !isInt(y) || typeof facing !== 'string' || !FACINGS.includes(facing)) return null;
  if (!isValidPosition(mapId, x, y)) return null;
  const hero = parseHero(data.hero);
  const inventory = parseInventory(data.inventory);
  if (!hero || !inventory || !isStringArray(data.openedChests) || !isStringArray(data.openedDoors)) return null;
  if (hero.hp > hero.maxHp || hero.mp > hero.maxMp) return null;
  return {
    mapId,
    x,
    y,
    facing: facing as Direction,
    hero,
    inventory,
    openedChests: new Set(data.openedChests),
    openedDoors: new Set(data.openedDoors),
  };
}

/** `localStorage` peut être absent ou lever (navigation privée, quota) : on retombe sur `undefined`. */
export function browserStorage(): StorageLike | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

export function writeSave(storage: StorageLike | undefined, state: GameState): boolean {
  try {
    storage?.setItem(SAVE_KEY, serializeSave(state));
    return storage !== undefined;
  } catch {
    return false;
  }
}

export function loadSave(
  storage: StorageLike | undefined,
  isValidPosition: (mapId: string, x: number, y: number) => boolean,
): GameState | null {
  try {
    const raw = storage?.getItem(SAVE_KEY);
    return raw ? parseSave(raw, isValidPosition) : null;
  } catch {
    return null;
  }
}
