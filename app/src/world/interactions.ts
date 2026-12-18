import { chestKey, doorKey, addItem, countItem, healHero, removeItem, type GameState } from '../state/game-state';
import type { ItemDef } from '../content';
import { OPPOSITE, front } from './movement';
import type { NpcRuntime, World } from './world';

export const MESSAGES = {
  locked: 'C’est verrouillé.',
  emptyBag: 'Guilhem ne porte rien.',
  noEffect: 'Cela n’a aucun effet.',
  fullHp: 'Guilhem est déjà en pleine forme.',
} as const;

/** Ce qui se trouve devant le héros, et donc ce que fera la touche A. */
export type ActionContext =
  | { kind: 'npc'; npc: NpcRuntime }
  | { kind: 'chest'; x: number; y: number; item: string }
  | { kind: 'door'; x: number; y: number; keyId: string }
  | { kind: 'readable'; text: string }
  | { kind: 'none' };

export type ActionKind = Exclude<ActionContext['kind'], 'none'>;

/** Libellés d'action : indice affiché près du héros et tableau « En face de… → Action » de la page Commandes. */
export const ACTION_LABELS: Readonly<Record<ActionKind, string>> = {
  npc: 'Parler',
  chest: 'Ouvrir',
  door: 'Ouvrir',
  readable: 'Fouiller',
};

type ItemLookup = (id: string) => ItemDef;

/**
 * Effets chiffrés des objets utilisables. Le champ `effect` des données est du texte libre ;
 * en attendant l'agent rpg-systems, la valeur numérique vit ici (placeholder de sandbox).
 */
const HEAL_ITEMS: Readonly<Record<string, number>> = { potion_d_herbes: 15, baume_d_herbes: 60 };

function target(state: GameState): { x: number; y: number } {
  return front(state.x, state.y, state.facing);
}

/**
 * Résout la case en face du héros. Les escaliers n'en font pas partie : ils se prennent automatiquement
 * en marchant dessus (voir `GameScene.onStepFinished`). Rien d'actionnable (mur nu, sol, coffre déjà vide
 * sans texte) = `none` : la touche A ne fait alors rien.
 */
export function resolveContext(world: World, state: GameState): ActionContext {
  const t = target(state);
  const npc = world.npcAt(t.x, t.y);
  if (npc) return { kind: 'npc', npc };
  const cell = world.cell(t.x, t.y);
  if (!cell) return { kind: 'none' };
  const opened = world.isOpened(t.x, t.y);
  const chest = cell.chest && !opened ? world.level.chests.find((c) => c.x === t.x && c.y === t.y) : undefined;
  if (chest) return { kind: 'chest', x: t.x, y: t.y, item: chest.item };
  if (cell.door && cell.keyId && !opened) return { kind: 'door', x: t.x, y: t.y, keyId: cell.keyId };
  if (cell.text) return { kind: 'readable', text: cell.text };
  return { kind: 'none' };
}

/** Libellé de l'indice contextuel (« Parler », « Ouvrir »…), ou `undefined` s'il n'y a rien à faire. */
export function contextLabel(context: ActionContext): string | undefined {
  return context.kind === 'none' ? undefined : ACTION_LABELS[context.kind];
}

/**
 * Exécute l'action contextuelle (touche A). Renvoie le message à afficher, ou `undefined` si rien ne se passe.
 * Coffre : donne l'objet. Porte : la clé la déverrouille et est consommée, sinon « C'est verrouillé. ».
 */
export function interact(world: World, state: GameState, getItem: ItemLookup): string | undefined {
  const context = resolveContext(world, state);
  switch (context.kind) {
    case 'npc':
      context.npc.facing = OPPOSITE[state.facing]; // le PNJ se tourne vers le héros
      return context.npc.dialogue;
    case 'chest': {
      const item = getItem(context.item);
      state.openedChests.add(chestKey(world.level.id, context.x, context.y));
      addItem(state, item.id);
      return `Guilhem trouve « ${item.name} » !`;
    }
    case 'door':
      if (countItem(state, context.keyId) === 0) return MESSAGES.locked;
      removeItem(state, context.keyId);
      state.openedDoors.add(doorKey(world.level.id, context.x, context.y));
      return `Guilhem déverrouille la porte avec « ${getItem(context.keyId).name} ».`;
    case 'readable':
      return context.text;
    case 'none':
      return undefined;
  }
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
