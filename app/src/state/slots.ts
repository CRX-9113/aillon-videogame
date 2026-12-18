import { TICKS_PER_SECOND } from '../core/constants';
import type { Direction } from '../core/input';
import type { Companion, GameState, Hero, InventoryEntry } from './game-state';

/** Version du format des emplacements ; elle est aussi dans les clés (`…save.v2.slotN`). */
export const SAVE_VERSION = 2;
export const SLOT_COUNT = 3;
export type SlotNumber = 1 | 2 | 3;
export const SLOT_NUMBERS: readonly SlotNumber[] = [1, 2, 3];

export const slotKey = (slot: SlotNumber): string => `marseille1198.save.v${SAVE_VERSION}.slot${slot}`;

/** Sauvegarde unique de la v0 (format version 1), migrée dans l'emplacement 1 au premier lancement. */
export const LEGACY_SAVE_KEY = 'marseille1198.save';
const LEGACY_VERSION = 1;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** `localStorage` peut être absent ou lever (navigation privée, stockage bloqué) : on retombe sur `undefined`. */
export function browserStorage(): StorageLike | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

/** Points de reprise après une défaite, écrits avec la partie : début de la scène, dernier `sv_…` du chapitre. */
export interface SavedCheckpoints {
  sceneStart?: GameState;
  lastSv?: GameState;
}

export interface SaveGame {
  /** Horodatage de l'écriture, en millisecondes depuis l'époque. */
  savedAt: number;
  state: GameState;
  /** Absent des sauvegardes plus anciennes ou si les points de reprise sont illisibles. */
  checkpoints?: SavedCheckpoints;
}

/**
 * Contenu d'un emplacement : libre, valide, ou présent mais impossible à lire
 * (JSON cassé, autre version, valeurs incohérentes, erreur du stockage).
 */
export type SlotContent = { status: 'empty' } | { status: 'unreadable' } | { status: 'ok'; save: SaveGame };

export type PositionCheck = (mapId: string, x: number, y: number) => boolean;

// --- sérialisation -------------------------------------------------------------------------

/** Signature de la progression (sans date ni temps de jeu) : sert à savoir s'il y a du progrès non sauvegardé. */
export function progressSignature(state: GameState): string {
  return JSON.stringify(stateFields(state));
}

function stateFields(state: GameState) {
  return {
    ...(state.chapter !== undefined ? { chapter: state.chapter } : {}),
    mapId: state.mapId,
    x: state.x,
    y: state.y,
    facing: state.facing,
    hero: state.hero,
    inventory: state.inventory,
    openedChests: [...state.openedChests],
    openedDoors: [...state.openedDoors],
    flags: [...state.flags].sort(),
    clues: state.clues,
    companions: state.companions,
    ...(state.team ? { team: state.team } : {}),
  };
}

export function serializeSave(state: GameState, savedAt: number, checkpoints?: SavedCheckpoints): string {
  const saved = checkpoints && {
    ...(checkpoints.sceneStart ? { sceneStart: stateFields(checkpoints.sceneStart) } : {}),
    ...(checkpoints.lastSv ? { lastSv: stateFields(checkpoints.lastSv) } : {}),
  };
  return JSON.stringify({
    version: SAVE_VERSION,
    savedAt,
    playTimeSec: Math.floor(state.playTicks / TICKS_PER_SECOND),
    ...stateFields(state),
    ...(saved ? { checkpoints: saved } : {}),
  });
}

type Obj = Record<string, unknown>;

const FACINGS: readonly string[] = ['up', 'down', 'left', 'right'];
const HERO_FIELDS = ['level', 'hp', 'maxHp', 'mp', 'maxMp', 'gold', 'exp'] as const;

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((s) => typeof s === 'string');

function parseHero(raw: unknown): Hero | null {
  if (!isObj(raw) || typeof raw.name !== 'string') return null;
  const hero: Partial<Hero> = { name: raw.name };
  for (const field of HERO_FIELDS) {
    const value = raw[field];
    if (!isCount(value)) return null;
    hero[field] = value;
  }
  return hero as Hero;
}

const COMPANION_FIELDS = ['level', 'exp', 'hp', 'maxHp', 'mp', 'maxMp'] as const;

function parseCompanions(raw: unknown): Companion[] | null {
  if (raw === undefined) return [];
  if (!Array.isArray(raw)) return null;
  const list: Companion[] = [];
  for (const e of raw) {
    if (!isObj(e) || typeof e.id !== 'string' || typeof e.name !== 'string') return null;
    const member: Partial<Companion> = { id: e.id, name: e.name };
    for (const field of COMPANION_FIELDS) {
      const value = e[field];
      if (!isCount(value)) return null;
      member[field] = value;
    }
    const c = member as Companion;
    if (c.hp > c.maxHp || c.mp > c.maxMp) return null;
    list.push(c);
  }
  return list;
}

function parseInventory(raw: unknown): InventoryEntry[] | null {
  if (!Array.isArray(raw)) return null;
  const entries: InventoryEntry[] = [];
  for (const e of raw) {
    if (!isObj(e) || typeof e.id !== 'string' || !isCount(e.qty) || e.qty < 1) return null;
    entries.push({ id: e.id, qty: e.qty });
  }
  return entries;
}

/** Champs communs aux versions 1 et 2 ; `playTicks` est fourni par l'appelant. */
function parseState(data: Obj, playTicks: number, isValidPosition: PositionCheck): GameState | null {
  const { mapId, x, y, facing } = data;
  if (typeof mapId !== 'string' || !isCount(x) || !isCount(y) || typeof facing !== 'string' || !FACINGS.includes(facing)) return null;
  if (!isValidPosition(mapId, x, y)) return null;
  const hero = parseHero(data.hero);
  const inventory = parseInventory(data.inventory);
  if (!hero || !inventory || !isStringArray(data.openedChests) || !isStringArray(data.openedDoors)) return null;
  // Champs de chapitre : absents des sauvegardes de sandbox, donc facultatifs.
  const flags = data.flags ?? [];
  const clues = data.clues ?? [];
  const companions = parseCompanions(data.companions);
  if (!isStringArray(flags) || !isStringArray(clues) || !companions) return null;
  if (data.chapter !== undefined && typeof data.chapter !== 'string') return null;
  if (data.team !== undefined && !isStringArray(data.team)) return null;
  if (hero.hp > hero.maxHp || hero.mp > hero.maxMp) return null;
  return {
    ...(typeof data.chapter === 'string' ? { chapter: data.chapter } : {}),
    mapId,
    x,
    y,
    facing: facing as Direction,
    hero,
    inventory,
    openedChests: new Set(data.openedChests),
    openedDoors: new Set(data.openedDoors),
    flags: new Set(flags),
    clues,
    companions,
    ...(data.team ? { team: data.team as string[] } : {}),
    playTicks,
  };
}

/** Points de reprise facultatifs : un point illisible est ignoré sans invalider la partie. */
function parseCheckpoints(raw: unknown, playTicks: number, isValidPosition: PositionCheck): SavedCheckpoints | undefined {
  if (!isObj(raw)) return undefined;
  const sceneStart = isObj(raw.sceneStart) ? parseState(raw.sceneStart, playTicks, isValidPosition) : null;
  const lastSv = isObj(raw.lastSv) ? parseState(raw.lastSv, playTicks, isValidPosition) : null;
  if (!sceneStart && !lastSv) return undefined;
  return { ...(sceneStart ? { sceneStart } : {}), ...(lastSv ? { lastSv } : {}) };
}

function parseJson(raw: string): Obj | null {
  try {
    const data: unknown = JSON.parse(raw);
    return isObj(data) ? data : null;
  } catch {
    return null;
  }
}

/** Désérialise et valide un emplacement. `null` pour tout contenu inattendu : jamais d'exception. */
export function parseSave(raw: string, isValidPosition: PositionCheck): SaveGame | null {
  const data = parseJson(raw);
  if (!data || data.version !== SAVE_VERSION || !isCount(data.savedAt) || !isCount(data.playTimeSec)) return null;
  const state = parseState(data, data.playTimeSec * TICKS_PER_SECOND, isValidPosition);
  if (!state) return null;
  const checkpoints = parseCheckpoints(data.checkpoints, state.playTicks, isValidPosition);
  return { savedAt: data.savedAt, state, ...(checkpoints ? { checkpoints } : {}) };
}

// --- stockage ------------------------------------------------------------------------------

export function readSlot(storage: StorageLike | undefined, slot: SlotNumber, isValidPosition: PositionCheck): SlotContent {
  let raw: string | null;
  try {
    raw = storage?.getItem(slotKey(slot)) ?? null;
  } catch {
    return { status: 'unreadable' };
  }
  if (raw === null) return { status: 'empty' };
  const save = parseSave(raw, isValidPosition);
  return save ? { status: 'ok', save } : { status: 'unreadable' };
}

export function readSlots(storage: StorageLike | undefined, isValidPosition: PositionCheck): SlotContent[] {
  return SLOT_NUMBERS.map((slot) => readSlot(storage, slot, isValidPosition));
}

/** Écrit un emplacement ; faux si le stockage est absent ou refuse l'écriture (quota, mode privé). */
export function writeSlot(storage: StorageLike | undefined, slot: SlotNumber, state: GameState, savedAt: number, checkpoints?: SavedCheckpoints): boolean {
  if (!storage) return false;
  try {
    storage.setItem(slotKey(slot), serializeSave(state, savedAt, checkpoints));
    return true;
  } catch {
    return false;
  }
}

/**
 * Migration de la sauvegarde unique de la v0 : si aucun emplacement n'existe encore et que l'ancienne clé
 * contient une partie valide (format 1), elle est copiée dans l'emplacement 1 (date = date de la migration,
 * l'ancien format n'en avait pas ; temps de jeu 0). L'ancienne clé n'est pas effacée.
 */
export function migrateLegacySave(
  storage: StorageLike | undefined,
  isValidPosition: PositionCheck,
  now: number,
): boolean {
  if (!storage || readSlots(storage, () => true).some((s) => s.status !== 'empty')) return false;
  let raw: string | null;
  try {
    raw = storage.getItem(LEGACY_SAVE_KEY);
  } catch {
    return false;
  }
  const data = raw === null ? null : parseJson(raw);
  if (!data || data.version !== LEGACY_VERSION) return false;
  const state = parseState(data, 0, isValidPosition);
  return state !== null && writeSlot(storage, 1, state, now);
}

// --- affichage -----------------------------------------------------------------------------

const two = (n: number): string => String(n).padStart(2, '0');

/** « 15/12 14:32 » (heure locale). */
export function formatSavedAt(timestamp: number): string {
  const d = new Date(timestamp);
  return `${two(d.getDate())}/${two(d.getMonth() + 1)} ${two(d.getHours())}:${two(d.getMinutes())}`;
}

/** « 1h05 » ou « 12 min » pour le temps de jeu cumulé. */
export function formatPlayTime(ticks: number): string {
  const minutes = Math.floor(ticks / TICKS_PER_SECOND / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)}h${two(minutes % 60)}`;
}

export interface SlotSummary {
  /** Lieu (nom de la carte). */
  place: string;
  stats: string;
  when: string;
}

/** Résumé d'une sauvegarde : lieu, niveau/PV/or, date de sauvegarde et temps de jeu. */
export function summarizeSave(save: SaveGame, placeName: string): SlotSummary {
  const { hero } = save.state;
  return {
    place: placeName,
    stats: `Niv ${hero.level}  PV ${hero.hp}/${hero.maxHp}  Or ${hero.gold}`,
    when: `${formatSavedAt(save.savedAt)}  Jeu ${formatPlayTime(save.state.playTicks)}`,
  };
}
