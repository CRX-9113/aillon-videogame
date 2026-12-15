import { BUTTON_KEYS, MOVE_SCHEMES, type ButtonAction } from './keys';

export type Direction = 'up' | 'down' | 'left' | 'right';
export type Action = Direction | ButtonAction;

const DIRECTIONS: readonly Direction[] = ['up', 'down', 'left', 'right'];

/** Touche -> actions, construit depuis la table de `keys.ts` (une touche peut porter plusieurs actions). */
const KEY_ACTIONS: ReadonlyMap<string, readonly Action[]> = (() => {
  const map = new Map<string, Action[]>();
  const bind = (key: string, action: Action): void => {
    const actions = map.get(key) ?? [];
    if (!actions.includes(action)) map.set(key, [...actions, action]); // « s » est dans ZQSD et WASD
  };
  for (const scheme of MOVE_SCHEMES) {
    for (const dir of DIRECTIONS) bind(scheme.keys[dir], dir);
  }
  for (const [action, keys] of Object.entries(BUTTON_KEYS) as [ButtonAction, readonly string[]][]) {
    for (const key of keys) bind(key, action);
  }
  return map;
})();

export function isDirection(a: Action): a is Direction {
  return DIRECTIONS.includes(a as Direction);
}

/**
 * État des entrées. Les événements clavier alimentent `keyDown`/`keyUp` ;
 * la boucle appelle `endTick()` après chaque `update` pour vider les fronts montants.
 * Un « appui » (`pressed`) est un front montant : pas de répétition automatique.
 */
export class Input {
  /** Touches physiques enfoncées (par valeur de `key`), pour gérer plusieurs touches par action. */
  private keys = new Set<string>();
  /** Directions maintenues, la plus récente en dernier. */
  private heldOrder: Direction[] = [];
  private pressedNow = new Set<Action>();

  /** Touche reconnue par le jeu ? (le navigateur ne doit alors pas la traiter : défilement, etc.) */
  handles(key: string): boolean {
    return KEY_ACTIONS.has(key);
  }

  keyDown(key: string, repeat = false): void {
    const actions = KEY_ACTIONS.get(key);
    if (!actions || repeat || this.keys.has(key)) return;
    this.keys.add(key);
    for (const action of actions) {
      this.pressedNow.add(action);
      if (isDirection(action)) this.heldOrder.push(action);
    }
  }

  keyUp(key: string): void {
    const actions = KEY_ACTIONS.get(key);
    if (!actions || !this.keys.delete(key)) return;
    for (const action of actions) {
      if (isDirection(action) && !this.isStillHeld(action)) {
        this.heldOrder = this.heldOrder.filter((d) => d !== action);
      }
    }
  }

  /** Perte de focus : on relâche tout pour éviter un héros qui marche seul. */
  releaseAll(): void {
    this.keys.clear();
    this.heldOrder = [];
  }

  pressed(action: Action): boolean {
    return this.pressedNow.has(action);
  }

  /** Dernière direction enfoncée encore maintenue, ou null. */
  heldDirection(): Direction | null {
    return this.heldOrder[this.heldOrder.length - 1] ?? null;
  }

  endTick(): void {
    this.pressedNow.clear();
  }

  private isStillHeld(action: Direction): boolean {
    for (const key of this.keys) if (KEY_ACTIONS.get(key)?.includes(action)) return true;
    return false;
  }
}
