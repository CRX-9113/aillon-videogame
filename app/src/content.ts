import { newGameState, type GameState } from './state/game-state';
import { inLevel, parseLevel, type Level } from './world/level';
import { TILE_INDEX } from './world/tilesets';

export interface ItemDef {
  id: string;
  name: string;
  kind: string;
  effect: string;
}

// Seules les cartes de sandbox sont chargées : leurs feuilles (interieurs) sont connues du moteur.
const levelFiles = import.meta.glob<unknown>('../../data/levels/sandbox_*.json', { eager: true, import: 'default' });
const itemFiles = import.meta.glob<ItemDef>('../../data/items/*.json', { eager: true, import: 'default' });

export const LEVELS: ReadonlyMap<string, Level> = new Map(
  Object.values(levelFiles).map((raw) => {
    const level = parseLevel(raw, TILE_INDEX);
    return [level.id, level] as const;
  }),
);

export const ITEMS: ReadonlyMap<string, ItemDef> = new Map(Object.values(itemFiles).map((item) => [item.id, item] as const));

export function getLevel(id: string): Level {
  const level = LEVELS.get(id);
  if (!level) throw new Error(`Carte inconnue : ${id}`);
  return level;
}

export function getItem(id: string): ItemDef {
  const item = ITEMS.get(id);
  if (!item) throw new Error(`Objet inconnu : ${id}`);
  return item;
}

/** Position utilisable (carte connue, dans les bornes, case non solide) : sert à valider une sauvegarde. */
export function isValidPosition(mapId: string, x: number, y: number): boolean {
  const level = LEVELS.get(mapId);
  return !!level && inLevel(level, x, y) && level.cells[y]?.[x]?.solid === false;
}

/** Nouvelle partie : Guilhem au point de spawn de la carte. */
export function newGameAt(mapId: string): GameState {
  const { spawn } = getLevel(mapId);
  return newGameState(mapId, spawn.x, spawn.y);
}
