import type { Direction } from '../core/input';

export interface Hero {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  gold: number;
  exp: number;
}

export interface InventoryEntry {
  id: string;
  qty: number;
}

/** Compagnon recruté : progression propre (niveau, EXP, PV/PM) ; les stats de combat se déduisent du niveau. */
export interface Companion {
  id: string;
  name: string;
  level: number;
  exp: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
}

export interface GameState {
  /** Chapitre en cours (`ch1`…) ; absent dans la sandbox. */
  chapter?: string;
  mapId: string;
  x: number;
  y: number;
  facing: Direction;
  hero: Hero;
  inventory: InventoryEntry[];
  /** Clés `carte:x,y` des coffres déjà ouverts / des portes déjà déverrouillées. */
  openedChests: Set<string>;
  openedDoors: Set<string>;
  /** Drapeaux de trame (`flag_…`), jalons (`sv_…`) et scripts déjà joués (`done_…`). */
  flags: Set<string>;
  /** Ids des indices du Carnet, dans l'ordre de découverte. */
  clues: string[];
  /** Compagnons de l'équipe, dans l'ordre de recrutement (le héros n'en fait pas partie). */
  companions: Companion[];
  /** Équipe scindée (ch4) : ids de ceux qui jouent et combattent (Guilhem compris s'il en fait partie), le premier est dessiné ; absent = tout le monde. */
  team?: string[];
  /** Temps de jeu cumulé, en ticks de 1/60 s. */
  playTicks: number;
}

export const MAP_START = 'sandbox_hotel';

/**
 * PLACEHOLDERS DE SANDBOX : `data/characters/guilhem_d_ussel.json` a des stats `null` (rôle de l'agent
 * rpg-systems). Ces valeurs ne servent qu'à tester le statut et la potion ; PV de départ < max exprès.
 */
export const SANDBOX_HERO: Readonly<Hero> = {
  name: "Guilhem d'Ussel",
  level: 1,
  hp: 12,
  maxHp: 30,
  mp: 6,
  maxMp: 6,
  gold: 0,
  exp: 0,
};

function posKey(mapId: string, x: number, y: number): string {
  return `${mapId}:${x},${y}`;
}

export function chestKey(mapId: string, x: number, y: number): string {
  return posKey(mapId, x, y);
}

export function doorKey(mapId: string, x: number, y: number): string {
  return posKey(mapId, x, y);
}

export function newGameState(mapId: string, x: number, y: number, facing: Direction = 'up'): GameState {
  return {
    mapId,
    x,
    y,
    facing,
    hero: { ...SANDBOX_HERO },
    inventory: [],
    openedChests: new Set(),
    openedDoors: new Set(),
    flags: new Set(),
    clues: [],
    companions: [],
    playTicks: 0,
  };
}

export function countItem(state: GameState, id: string): number {
  return state.inventory.find((e) => e.id === id)?.qty ?? 0;
}

export function addItem(state: GameState, id: string, qty = 1): void {
  const entry = state.inventory.find((e) => e.id === id);
  if (entry) entry.qty += qty;
  else state.inventory.push({ id, qty });
}

/** Retire une unité ; renvoie faux si l'objet n'est pas dans l'inventaire. */
export function removeItem(state: GameState, id: string): boolean {
  const index = state.inventory.findIndex((e) => e.id === id);
  const entry = state.inventory[index];
  if (!entry) return false;
  entry.qty--;
  if (entry.qty <= 0) state.inventory.splice(index, 1);
  return true;
}

/** Soigne dans la limite des PV max ; renvoie les PV réellement rendus. */
export function healHero(state: GameState, amount: number): number {
  const before = state.hero.hp;
  state.hero.hp = Math.min(state.hero.maxHp, before + amount);
  return state.hero.hp - before;
}

export function hasFlag(state: GameState, flag: string): boolean {
  return state.flags.has(flag);
}

export function setFlag(state: GameState, flag: string): void {
  state.flags.add(flag);
}

export function clearFlag(state: GameState, flag: string): void {
  state.flags.delete(flag);
}
