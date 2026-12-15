import type { Input } from '../core/input';
import { getItem } from '../content';
import type { GameState } from '../state/game-state';
import { HelpViewer, drawHelp } from '../ui/help';
import { Menu, type MenuItem } from '../ui/menu';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import { ADVANCE, LINE_HEIGHT } from '../ui/font-data';
import { MESSAGES, useItem } from '../world/interactions';

export type MenuId = 'status' | 'items' | 'help';

const ENTRIES: readonly { id: MenuId; label: string }[] = [
  { id: 'status', label: 'Statut' },
  { id: 'items', label: 'Objets' },
  { id: 'help', label: 'Commandes' },
];

/** Ce que le menu demande à la scène : se fermer, ou afficher un message dans la boîte de dialogue. */
export type PauseOutcome = { kind: 'close' } | { kind: 'say'; text: string };

type Mode =
  | { kind: 'root' }
  | { kind: 'status' }
  | { kind: 'items'; menu: Menu<string> }
  | { kind: 'help'; viewer: HelpViewer };

const SUB_X = 112;

/** Menu du joueur (Échap / M / X) : fenêtre de commandes à gauche, sous-fenêtres à droite. */
export class PauseMenu {
  readonly root: Menu<MenuId>;
  private mode: Mode = { kind: 'root' };

  constructor(private readonly state: GameState) {
    const items: MenuItem<MenuId>[] = ENTRIES.map((e) => ({
      id: e.id,
      label: e.label,
      enabled: e.id !== 'items' || state.inventory.length > 0,
    }));
    this.root = new Menu(items);
  }

  get view(): Mode['kind'] {
    return this.mode.kind;
  }

  update(input: Input): PauseOutcome | undefined {
    const mode = this.mode;
    switch (mode.kind) {
      case 'root':
        return this.updateRoot(input);
      case 'status':
        if (input.pressed('confirm') || input.pressed('cancel')) this.mode = { kind: 'root' };
        return undefined;
      case 'items':
        return this.updateItems(input, mode.menu);
      case 'help':
        if (mode.viewer.update(input) === 'close') this.mode = { kind: 'root' };
        return undefined;
    }
  }

  private updateRoot(input: Input): PauseOutcome | undefined {
    if (input.pressed('up')) this.root.move(-1);
    if (input.pressed('down')) this.root.move(1);
    if (input.pressed('cancel') || input.pressed('menu')) return { kind: 'close' };
    const entry = this.root.selected;
    if (!input.pressed('confirm') || !entry) return undefined;
    switch (entry.id) {
      case 'status':
        this.mode = { kind: 'status' };
        return undefined;
      case 'items': {
        if (this.state.inventory.length === 0) return { kind: 'say', text: MESSAGES.emptyBag };
        const items = this.state.inventory.map((e) => ({ id: e.id, label: `${getItem(e.id).name} ×${e.qty}`, enabled: true }));
        this.mode = { kind: 'items', menu: new Menu(items) };
        return undefined;
      }
      case 'help':
        this.mode = { kind: 'help', viewer: new HelpViewer() };
        return undefined;
    }
  }

  private updateItems(input: Input, menu: Menu<string>): PauseOutcome | undefined {
    if (input.pressed('up')) menu.move(-1);
    if (input.pressed('down')) menu.move(1);
    if (input.pressed('cancel')) this.mode = { kind: 'root' };
    else if (input.pressed('confirm') && menu.selected) {
      return { kind: 'say', text: useItem(this.state, menu.selected.id, getItem) };
    }
    return undefined;
  }

  render(c: CanvasRenderingContext2D): void {
    const mode = this.mode;
    if (mode.kind === 'help') return drawHelp(c, mode.viewer);
    this.drawRoot(c);
    if (mode.kind === 'status') this.drawStatus(c);
    else if (mode.kind === 'items') this.drawItems(c, mode.menu);
  }

  private drawRoot(c: CanvasRenderingContext2D): void {
    const x = 8;
    const y = 8;
    drawWindow(c, x, y, 96, 16 + this.root.items.length * LINE_HEIGHT + 4);
    this.root.items.forEach((item, i) => {
      const ty = y + 10 + i * LINE_HEIGHT;
      if (i === this.root.index) drawText(c, '▶', x + 8, ty);
      drawText(c, item.label, x + 8 + ADVANCE * 2, ty, item.enabled ? COLORS.text : COLORS.disabled);
    });
  }

  private drawStatus(c: CanvasRenderingContext2D): void {
    const { hero } = this.state;
    const x = SUB_X;
    const y = 8;
    const w = 168;
    drawWindow(c, x, y, w, 100);
    drawText(c, hero.name, x + 12, y + 10);
    const rows: [string, string][] = [
      ['Niveau', String(hero.level)],
      ['PV', `${hero.hp}/${hero.maxHp}`],
      ['PM', `${hero.mp}/${hero.maxMp}`],
      ['Or', String(hero.gold)],
      ['EXP', String(hero.exp)],
    ];
    rows.forEach(([label, value], i) => {
      const ty = y + 28 + i * LINE_HEIGHT;
      drawText(c, label, x + 12, ty);
      drawText(c, value, x + w - 12 - textWidth(value), ty);
    });
  }

  private drawItems(c: CanvasRenderingContext2D, menu: Menu<string>): void {
    const x = SUB_X;
    const y = 8;
    drawWindow(c, x, y, 196, 16 + menu.items.length * LINE_HEIGHT + 4);
    menu.items.forEach((item, i) => {
      const ty = y + 10 + i * LINE_HEIGHT;
      if (i === menu.index) drawText(c, '▶', x + 8, ty);
      drawText(c, item.label, x + 8 + ADVANCE * 2, ty);
    });
  }
}
