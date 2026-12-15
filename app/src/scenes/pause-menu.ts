import { SOUND_LEVEL_LABELS } from '../audio/settings';
import type { AudioManager } from '../audio/manager';
import type { Input } from '../core/input';
import { getItem, getLevel, isValidPosition } from '../content';
import type { GameState } from '../state/game-state';
import { readSlots, writeSlot, type SlotNumber, type StorageLike } from '../state/slots';
import { Confirm, drawConfirm } from '../ui/confirm';
import { HelpViewer, drawHelp } from '../ui/help';
import { Menu, type MenuItem } from '../ui/menu';
import { SlotPicker, drawSlotPicker, type PickerPurpose } from '../ui/slot-picker';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import { ADVANCE, LINE_HEIGHT } from '../ui/font-data';
import { MESSAGES, useItem } from '../world/interactions';

export type MenuId = 'status' | 'items' | 'help' | 'sound' | 'save' | 'load' | 'quit';

const ENTRIES: readonly { id: MenuId; label: string }[] = [
  { id: 'status', label: 'Statut' },
  { id: 'items', label: 'Objets' },
  { id: 'help', label: 'Commandes' },
  { id: 'sound', label: 'Son' },
  { id: 'save', label: 'Sauvegarder' },
  { id: 'load', label: 'Charger' },
  { id: 'quit', label: 'Quitter' },
];

export const MENU_MESSAGES = {
  saved: 'Partie sauvegardée.',
  saveFailed: 'La sauvegarde a échoué : stockage indisponible.',
  noStorage: 'Le stockage du navigateur est indisponible.',
  noSave: 'Il n’y a aucune partie sauvegardée.',
  emptySlot: 'Cet emplacement est vide.',
  unreadable: 'Données illisibles : cet emplacement ne peut pas être chargé.',
  confirmQuit: 'Retourner à l’écran titre ? (la progression non sauvegardée sera perdue)',
  confirmLoad: 'Charger cette partie ? (la progression non sauvegardée sera perdue)',
  confirmOverwrite: (slot: SlotNumber) => `Remplacer la sauvegarde de l’emplacement ${slot} ?`,
} as const;

/** Ce que le menu demande à la scène. */
export type PauseOutcome =
  | { kind: 'close' }
  | { kind: 'say'; text: string }
  | { kind: 'load'; state: GameState }
  | { kind: 'quit' };

/** Ce dont le menu a besoin du jeu en cours (injecté : testable sans canvas ni navigateur). */
export interface PauseDeps {
  state: GameState;
  audio: AudioManager;
  storage: StorageLike | undefined;
  now: () => number;
  /** Vrai si la progression a changé depuis la dernière sauvegarde ou le dernier chargement. */
  hasUnsavedProgress: () => boolean;
  markSaved: () => void;
}

type Mode =
  | { kind: 'root' }
  | { kind: 'status' }
  | { kind: 'items'; menu: Menu<string> }
  | { kind: 'help'; viewer: HelpViewer }
  | { kind: 'slots'; picker: SlotPicker }
  | { kind: 'confirm'; confirm: Confirm; onYes: () => PauseOutcome | undefined; back: Mode };

const SUB_X = 112;

/** Libellé de l'entrée « Son » : `Son : 100 %`, `Son : 50 %` ou `Son : coupé`. */
export function soundLabel(audio: AudioManager): string {
  return `Son : ${SOUND_LEVEL_LABELS[audio.level]}`;
}

/** Menu du joueur (Échap / M / X) : fenêtre de commandes à gauche, sous-fenêtres à droite. */
export class PauseMenu {
  readonly root: Menu<MenuId>;
  private mode: Mode = { kind: 'root' };

  constructor(private readonly deps: PauseDeps) {
    const canLoad = readSlots(deps.storage, isValidPosition).some((s) => s.status === 'ok');
    const enabled: Record<MenuId, boolean> = {
      status: true,
      items: deps.state.inventory.length > 0,
      help: true,
      sound: true,
      save: deps.storage !== undefined,
      load: canLoad,
      quit: true,
    };
    const items: MenuItem<MenuId>[] = ENTRIES.map((e) => ({ id: e.id, label: e.id === 'sound' ? soundLabel(deps.audio) : e.label, enabled: enabled[e.id] }));
    this.root = new Menu(items);
  }

  get view(): Mode['kind'] {
    return this.mode.kind;
  }

  /** Message de la boîte de confirmation ouverte (tests). */
  get confirmMessage(): string | undefined {
    return this.mode.kind === 'confirm' ? this.mode.confirm.message : undefined;
  }

  get picker(): SlotPicker | undefined {
    return this.mode.kind === 'slots' ? this.mode.picker : undefined;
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
      case 'slots':
        return this.updateSlots(input, mode.picker);
      case 'confirm':
        return this.updateConfirm(input, mode);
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
        if (this.deps.state.inventory.length === 0) return { kind: 'say', text: MESSAGES.emptyBag };
        const items = this.deps.state.inventory.map((e) => ({ id: e.id, label: `${getItem(e.id).name} ×${e.qty}`, enabled: true }));
        this.mode = { kind: 'items', menu: new Menu(items) };
        return undefined;
      }
      case 'help':
        this.mode = { kind: 'help', viewer: new HelpViewer() };
        return undefined;
      case 'sound':
        this.deps.audio.cycleLevel();
        entry.label = soundLabel(this.deps.audio);
        return undefined;
      case 'save':
        if (!entry.enabled) return { kind: 'say', text: MENU_MESSAGES.noStorage };
        return this.openSlots('save');
      case 'load':
        if (!entry.enabled) return { kind: 'say', text: MENU_MESSAGES.noSave };
        return this.openSlots('load');
      case 'quit':
        return this.ask(MENU_MESSAGES.confirmQuit, () => ({ kind: 'quit' }));
    }
  }

  private updateItems(input: Input, menu: Menu<string>): PauseOutcome | undefined {
    if (input.pressed('up')) menu.move(-1);
    if (input.pressed('down')) menu.move(1);
    if (input.pressed('cancel')) this.mode = { kind: 'root' };
    else if (input.pressed('confirm') && menu.selected) {
      return { kind: 'say', text: useItem(this.deps.state, menu.selected.id, getItem) };
    }
    return undefined;
  }

  private openSlots(purpose: PickerPurpose): undefined {
    const picker = new SlotPicker(purpose, readSlots(this.deps.storage, isValidPosition));
    this.mode = { kind: 'slots', picker };
    return undefined;
  }

  private ask(message: string, onYes: () => PauseOutcome | undefined): undefined {
    this.mode = { kind: 'confirm', confirm: new Confirm(message), onYes, back: this.mode };
    return undefined;
  }

  private updateConfirm(input: Input, mode: Extract<Mode, { kind: 'confirm' }>): PauseOutcome | undefined {
    const answer = mode.confirm.update(input);
    if (answer === 'no') this.mode = mode.back;
    else if (answer === 'yes') return mode.onYes();
    return undefined;
  }

  private updateSlots(input: Input, picker: SlotPicker): PauseOutcome | undefined {
    const result = picker.update(input);
    if (!result) return undefined;
    if (result.kind === 'close') {
      this.mode = { kind: 'root' };
      return undefined;
    }
    const { slot, content } = result;
    if (picker.purpose === 'save') {
      const save = (): PauseOutcome | undefined => this.save(slot, picker);
      if (content.status === 'empty') return save();
      return this.ask(MENU_MESSAGES.confirmOverwrite(slot), save);
    }
    if (content.status === 'empty') picker.notice = MENU_MESSAGES.emptySlot;
    else if (content.status === 'unreadable') picker.notice = MENU_MESSAGES.unreadable;
    else {
      const { state } = content.save;
      const load = (): PauseOutcome => ({ kind: 'load', state });
      return this.deps.hasUnsavedProgress() ? this.ask(MENU_MESSAGES.confirmLoad, load) : load();
    }
    return undefined;
  }

  private save(slot: SlotNumber, picker: SlotPicker): PauseOutcome | undefined {
    if (!writeSlot(this.deps.storage, slot, this.deps.state, this.deps.now())) {
      picker.notice = MENU_MESSAGES.saveFailed;
      this.mode = { kind: 'slots', picker };
      return undefined;
    }
    this.deps.markSaved();
    return { kind: 'say', text: MENU_MESSAGES.saved };
  }

  render(c: CanvasRenderingContext2D): void {
    this.renderMode(c, this.mode);
  }

  private renderMode(c: CanvasRenderingContext2D, mode: Mode): void {
    switch (mode.kind) {
      case 'help':
        return drawHelp(c, mode.viewer);
      case 'slots':
        return drawSlotPicker(c, mode.picker, (id) => getLevel(id).name);
      case 'confirm':
        this.renderMode(c, mode.back); // l'écran reste visible derrière la boîte
        return drawConfirm(c, mode.confirm);
      case 'root':
      case 'status':
      case 'items':
        this.drawRoot(c);
        if (mode.kind === 'status') this.drawStatus(c);
        else if (mode.kind === 'items') this.drawItems(c, mode.menu);
    }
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
    const { hero } = this.deps.state;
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
