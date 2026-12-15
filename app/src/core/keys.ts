import type { Direction } from './input';

/**
 * Table unique des touches du jeu : `Input` s'en sert pour reconnaître les entrées, et les écrans d'aide
 * (page « Commandes », rappel de l'accueil) pour afficher les noms de touches. Changer une touche ici
 * suffit donc à garder le texte affiché vrai.
 * Les valeurs sont des `KeyboardEvent.key` (indépendantes de la disposition du clavier).
 */

export type ButtonAction = 'confirm' | 'cancel' | 'menu';

/** Les trois schémas de déplacement ; chacun fournit une touche par direction. */
export const MOVE_SCHEMES: readonly { name: string; keys: Readonly<Record<Direction, string>> }[] = [
  { name: 'Flèches', keys: { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' } },
  { name: 'ZQSD', keys: { up: 'z', down: 's', left: 'q', right: 'd' } },
  { name: 'WASD', keys: { up: 'w', down: 's', left: 'a', right: 'd' } },
];

/**
 * A = `confirm` (action contextuelle, valider, faire défiler le texte) ;
 * B = `cancel` (annuler, retour dans les menus) ; `menu` ouvre le menu en exploration.
 * Échap et X servent à la fois de B et d'ouverture du menu, car l'écran dit lequel des deux s'applique.
 * Aucune lettre n'est partagée entre mouvement (Z Q S D W A) et boutons.
 */
export const BUTTON_KEYS: Readonly<Record<ButtonAction, readonly string[]>> = {
  confirm: ['Enter', ' ', 'e'],
  cancel: ['Escape', 'Backspace', 'x'],
  menu: ['Escape', 'm', 'x'],
};

const KEY_LABELS: Readonly<Record<string, string>> = {
  Enter: 'Entrée',
  ' ': 'Espace',
  Escape: 'Esc',
  Backspace: 'Retour',
};

/** Nom lisible d'une touche (police sans capitales accentuées : « Esc »). */
export function keyLabel(key: string): string {
  return KEY_LABELS[key] ?? key.toUpperCase();
}

/** « Entrée / Espace / E » pour un bouton. */
export function buttonKeysText(action: ButtonAction): string {
  return BUTTON_KEYS[action].map(keyLabel).join(' / ');
}

/** « Flèches / ZQSD / WASD ». */
export function moveKeysText(): string {
  return MOVE_SCHEMES.map((s) => s.name).join(' / ');
}
