export type Direction = 'up' | 'down' | 'left' | 'right';
export type Action = Direction | 'confirm' | 'cancel';

/**
 * Association touche -> action, sur `KeyboardEvent.key` (indépendant de la disposition) :
 * flèches + WASD + ZQSD pour bouger ; Entrée/Espace/E = A ; Échap/Retour arrière/X = B.
 * Aucune lettre n'est partagée entre mouvement et actions.
 */
const KEY_ACTIONS: Record<string, Action> = {
  ArrowUp: 'up', w: 'up', z: 'up',
  ArrowDown: 'down', s: 'down',
  ArrowLeft: 'left', a: 'left', q: 'left',
  ArrowRight: 'right', d: 'right',
  Enter: 'confirm', ' ': 'confirm', e: 'confirm',
  Escape: 'cancel', Backspace: 'cancel', x: 'cancel',
};

const DIRECTIONS: readonly Direction[] = ['up', 'down', 'left', 'right'];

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
    return key in KEY_ACTIONS;
  }

  keyDown(key: string, repeat = false): void {
    const action = KEY_ACTIONS[key];
    if (!action || repeat || this.keys.has(key)) return;
    this.keys.add(key);
    this.pressedNow.add(action);
    if (isDirection(action)) this.heldOrder.push(action);
  }

  keyUp(key: string): void {
    const action = KEY_ACTIONS[key];
    if (!action || !this.keys.delete(key)) return;
    if (isDirection(action) && !this.isStillHeld(action)) {
      this.heldOrder = this.heldOrder.filter((d) => d !== action);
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

  /** Direction pressée ce tick (pour les menus), priorité à la plus récente. */
  pressedDirection(): Direction | null {
    for (const d of DIRECTIONS) if (this.pressedNow.has(d)) return d;
    return null;
  }

  endTick(): void {
    this.pressedNow.clear();
  }

  private isStillHeld(action: Direction): boolean {
    for (const key of this.keys) if (KEY_ACTIONS[key] === action) return true;
    return false;
  }
}
