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

export interface GameState {
  mapId: string;
  x: number;
  y: number;
  facing: Direction;
  hero: Hero;
  inventory: InventoryEntry[];
  /** Clés `carte:x,y` des coffres déjà ouverts / des portes déjà déverrouillées. */
  openedChests: Set<string>;
  openedDoors: Set<string>;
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
