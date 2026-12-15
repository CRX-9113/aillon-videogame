import { chestKey, doorKey, addItem, countItem, healHero, removeItem, type GameState } from '../state/game-state';
import type { ItemDef } from '../content';
import { front } from './movement';
import type { ExitDef } from './level';
import type { NpcRuntime, World } from './world';

export type CommandId = 'talk' | 'status' | 'items' | 'search' | 'door' | 'stairs';

export const COMMANDS: readonly { id: CommandId; label: string }[] = [
  { id: 'talk', label: 'Parler' },
  { id: 'status', label: 'Statut' },
  { id: 'items', label: 'Objets' },
  { id: 'search', label: 'Fouiller' },
  { id: 'door', label: 'Porte' },
  { id: 'stairs', label: 'Escalier' },
];

export const MESSAGES = {
  nobody: 'Il n’y a personne ici.',
  noDoor: 'Il n’y a pas de porte ici.',
  noStairs: 'Il n’y a pas d’escalier ici.',
  nothing: 'Guilhem ne trouve rien.',
  emptyBag: 'Guilhem ne porte rien.',
  locked: 'Elle est verrouillée.',
  noEffect: 'Cela n’a aucun effet.',
  fullHp: 'Guilhem est déjà en pleine forme.',
} as const;

type ItemLookup = (id: string) => ItemDef;

/**
 * Effets chiffrés des objets utilisables. Le champ `effect` des données est du texte libre ;
 * en attendant l'agent rpg-systems, la valeur numérique vit ici (placeholder de sandbox).
 */
const HEAL_ITEMS: Readonly<Record<string, number>> = { potion_d_herbes: 15 };

function target(state: GameState): { x: number; y: number } {
  return front(state.x, state.y, state.facing);
}

export function npcInFront(world: World, state: GameState): NpcRuntime | undefined {
  const t = target(state);
  return world.npcAt(t.x, t.y);
}

/** Escalier sous les pieds ou juste devant. */
export function stairsNearby(world: World, state: GameState): ExitDef | undefined {
  const t = target(state);
  return world.exitAt(state.x, state.y) ?? world.exitAt(t.x, t.y);
}

function doorInFront(world: World, state: GameState): { x: number; y: number; keyId: string } | undefined {
  const t = target(state);
  const cell = world.cell(t.x, t.y);
  if (!cell?.door || !cell.keyId || world.isOpened(t.x, t.y)) return undefined;
  return { x: t.x, y: t.y, keyId: cell.keyId };
}

/** Quelles commandes sont utilisables maintenant (les autres sont grisées, mais répondent par un message). */
export function availability(world: World, state: GameState): Record<CommandId, boolean> {
  return {
    talk: npcInFront(world, state) !== undefined,
    status: true,
    items: state.inventory.length > 0,
    search: true,
    door: doorInFront(world, state) !== undefined,
    stairs: stairsNearby(world, state) !== undefined,
  };
}

/** Fouiller la case en face : coffre (donne l'objet), texte de décor, sinon rien. */
export function search(world: World, state: GameState, getItem: ItemLookup): string {
  const t = target(state);
  const cell = world.cell(t.x, t.y);
  const chest = world.level.chests.find((c) => c.x === t.x && c.y === t.y);
  if (cell?.chest && chest && !world.isOpened(t.x, t.y)) {
    const item = getItem(chest.item);
    state.openedChests.add(chestKey(world.level.id, t.x, t.y));
    addItem(state, item.id);
    return `Guilhem trouve « ${item.name} » !`;
  }
  return cell?.text ?? MESSAGES.nothing;
}

/** Commande Porte : la clé déverrouille (et est consommée), la porte devient franchissable. */
export function openDoor(world: World, state: GameState, getItem: ItemLookup): string {
  const door = doorInFront(world, state);
  if (!door) return MESSAGES.noDoor;
  if (countItem(state, door.keyId) === 0) return MESSAGES.locked;
  removeItem(state, door.keyId);
  state.openedDoors.add(doorKey(world.level.id, door.x, door.y));
  return `Guilhem déverrouille la porte avec « ${getItem(door.keyId).name} ».`;
}

/** Utilise un objet de l'inventaire ; les pages sont séparées par `\n`. */
export function useItem(state: GameState, itemId: string, getItem: ItemLookup): string {
  const item = getItem(itemId);
  const heal = HEAL_ITEMS[itemId];
  if (heal === undefined) return MESSAGES.noEffect;
  if (state.hero.hp >= state.hero.maxHp) return MESSAGES.fullHp;
  removeItem(state, itemId);
  const gained = healHero(state, heal);
  return `Guilhem utilise « ${item.name} ».\nIl récupère ${gained} PV !`;
}
