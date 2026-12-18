import { BUTTON_KEYS, buttonKeysText, keyLabel, moveKeysText } from '../core/keys';
import type { Input } from '../core/input';
import { ACTION_LABELS } from '../world/interactions';
import { LINE_HEIGHT } from './font-data';
import { wrapText } from './dialogue';
import { COLORS, drawText, textWidth } from './text';
import { drawWindow } from './window';

/** Ligne de page : texte (déjà découpé), ligne vide (''), ou paire « colonne gauche / colonne droite ». */
export type HelpLine = string | readonly [left: string, right: string];

export interface HelpPage {
  title: string;
  lines: readonly HelpLine[];
}

export const HELP_BOX = { x: 8, y: 8, w: 304, h: 224 };
const PADDING = 12;
/** Colonne droite des paires : 18 caractères. */
export const HELP_COLUMN_CHARS = 18;
const TEXT_CHARS = Math.floor((HELP_BOX.w - PADDING * 2) / 6);
export const HELP_MAX_LINES = 13;

function text(content: string): HelpLine[] {
  return wrapText(content, TEXT_CHARS);
}

/**
 * Pages de la fenêtre « Commandes ». Les noms de touches viennent de `core/keys.ts` et les libellés d'action
 * de `world/interactions.ts` : le texte reste vrai si on change les touches ou les actions.
 */
export function helpPages(): HelpPage[] {
  const confirm = buttonKeysText('confirm');
  return [
    {
      title: 'Déplacement et boutons',
      lines: [
        ['Se déplacer', moveKeysText()],
        ['A (action)', confirm],
        ['Menu', buttonKeysText('menu')],
        ['B (annuler)', buttonKeysText('cancel')],
        '',
        ...text('En exploration, A agit sur ce qui est en face de Guilhem.'),
        ...text('Dans les menus et les dialogues, A valide ; B revient en arrière.'),
      ],
    },
    {
      title: 'Action contextuelle (A)',
      lines: [
        ['En face de...', 'Action'],
        ['Personnage', ACTION_LABELS.npc],
        ['Coffre', ACTION_LABELS.chest],
        ['Porte verrouillée', `${ACTION_LABELS.door} (clé requise)`],
        ['Décor lisible', ACTION_LABELS.readable],
        ['Escalier', 'Automatique'],
        ['Rien', 'Rien ne se passe'],
        '',
        ...text(`Un indice « ▶ ${ACTION_LABELS.npc} » apparaît près de Guilhem quand une action est possible.`),
      ],
    },
    {
      title: 'Escaliers, sauvegarde et son',
      lines: [
        ...text('Les escaliers sont automatiques : il suffit de marcher dessus.'),
        '',
        ...text('Sauvegarder (menu) : 3 emplacements, avec confirmation avant d’écraser.'),
        ...text('Charger (menu) : reprend une partie sauvegardée.'),
        ...text('Quitter (menu) : retour à l’écran titre.'),
        ...text('Il n’y a pas de sauvegarde automatique : pensez à sauvegarder.'),
        '',
        ...text('Son (menu) : 100 % / 50 % / coupé, retenu d’une partie à l’autre.'),
      ],
    },
  ];
}

/** Fenêtre « Commandes » paginée : haut/bas/gauche/droite tournent les pages, A avance puis ferme, B ferme. */
export class HelpViewer {
  readonly pages: readonly HelpPage[] = helpPages();
  page = 0;

  /** Renvoie `'close'` quand le joueur quitte la fenêtre. */
  update(input: Input): 'close' | undefined {
    if (input.pressed('cancel') || input.pressed('menu')) return 'close';
    if (input.pressed('down') || input.pressed('right')) this.turn(1);
    if (input.pressed('up') || input.pressed('left')) this.turn(-1);
    if (input.pressed('confirm')) {
      if (this.page === this.pages.length - 1) return 'close';
      this.turn(1);
    }
    return undefined;
  }

  private turn(delta: 1 | -1): void {
    this.page = Math.min(Math.max(this.page + delta, 0), this.pages.length - 1);
  }
}

export function drawHelp(c: CanvasRenderingContext2D, viewer: HelpViewer): void {
  const { x, y, w, h } = HELP_BOX;
  const page = viewer.pages[viewer.page];
  if (!page) return;
  drawWindow(c, x, y, w, h);
  drawText(c, page.title, x + PADDING, y + 10, COLORS.accent);
  page.lines.forEach((line, i) => {
    const ty = y + 30 + i * LINE_HEIGHT;
    if (typeof line === 'string') drawText(c, line, x + PADDING, ty);
    else {
      drawText(c, line[0], x + PADDING, ty);
      drawText(c, line[1], x + PADDING + HELP_COLUMN_CHARS * 6, ty);
    }
  });
  const footer = `Page ${viewer.page + 1}/${viewer.pages.length}`;
  drawText(c, footer, x + PADDING, y + h - 16, COLORS.disabled);
  const close = `Haut/Bas : page   ${keyLabel(BUTTON_KEYS.cancel[0] ?? '')} : fermer`;
  drawText(c, close, x + w - PADDING - textWidth(close), y + h - 16, COLORS.disabled);
}
