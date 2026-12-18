import { SOUND_LEVEL_LABELS } from '../audio/settings';
import type { SfxEvent } from '../audio/events';
import type { AudioManager } from '../audio/manager';
import { MUSIC_PLAN } from '../audio/music-plan';
import type { Input } from '../core/input';
import { getClue, getItem, getLevel, isValidPosition } from '../content';
import { ACTIVE_COMPANIONS } from '../core/progression';
import { countItem, type GameState } from '../state/game-state';
import { readSlots, writeSlot, type SavedCheckpoints, type SlotNumber, type StorageLike } from '../state/slots';
import { Carnet, drawCarnet } from '../ui/carnet';
import { Confirm, drawConfirm } from '../ui/confirm';
import { HelpViewer, drawHelp } from '../ui/help';
import { Menu, type MenuItem } from '../ui/menu';
import { SlotPicker, drawSlotPicker, type PickerPurpose } from '../ui/slot-picker';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import { ADVANCE, LINE_HEIGHT } from '../ui/font-data';
import { MESSAGES, useItem } from '../world/interactions';

export type MenuId = 'status' | 'team' | 'items' | 'carnet' | 'help' | 'sound' | 'save' | 'load' | 'quit';

const ENTRIES: readonly { id: MenuId; label: string }[] = [
  { id: 'status', label: 'Statut' },
  { id: 'team', label: 'Equipe' },
  { id: 'items', label: 'Objets' },
  { id: 'carnet', label: 'Carnet' },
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
  teamFull: 'Toute l’équipe combat déjà.',
  confirmQuit: 'Retourner à l’écran titre ? (la progression non sauvegardée sera perdue)',
  confirmLoad: 'Charger cette partie ? (la progression non sauvegardée sera perdue)',
  confirmOverwrite: (slot: SlotNumber) => `Remplacer la sauvegarde de l’emplacement ${slot} ?`,
} as const;

/** Ce que le menu demande à la scène. */
export type PauseOutcome =
  | { kind: 'close' }
  | { kind: 'say'; text: string }
  | { kind: 'load'; state: GameState; checkpoints?: SavedCheckpoints }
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
  /** Points de reprise après défaite, écrits avec la partie. */
  checkpoints?: () => SavedCheckpoints;
}

type Mode =
  | { kind: 'root' }
  | { kind: 'status' }
  | { kind: 'items'; menu: Menu<string> }
  | { kind: 'team'; menu: Menu<string>; picked?: number }
  | { kind: 'carnet'; carnet: Carnet }
  | { kind: 'help'; viewer: HelpViewer }
  | { kind: 'slots'; picker: SlotPicker }
  | { kind: 'confirm'; confirm: Confirm; onYes: () => PauseOutcome | undefined; back: Mode; quietYes: boolean };

const SUB_X = 112;

/** Libellé de l'entrée « Son » : `Son : 100 %`, `Son : 50 %` ou `Son : coupé`. */
export function soundLabel(audio: AudioManager): string {
  return `Son : ${SOUND_LEVEL_LABELS[audio.level]}`;
}

/** Menu du joueur (Échap / M / X) : fenêtre de commandes à gauche, sous-fenêtres à droite. */
export class PauseMenu {
  readonly root: Menu<MenuId>;
  private mode: Mode = { kind: 'root' };

  /** `start: 'save'` : ouvre directement le choix d'emplacement (point de sauvegarde de trame) ; fermer renvoie `close`. */
  constructor(
    private readonly deps: PauseDeps,
    private readonly start: 'root' | 'save' = 'root',
  ) {
    const canLoad = readSlots(deps.storage, isValidPosition).some((s) => s.status === 'ok');
    const enabled: Record<MenuId, boolean> = {
      status: true,
      team: deps.state.companions.length > ACTIVE_COMPANIONS,
      items: deps.state.inventory.length > 0,
      carnet: true,
      help: true,
      sound: true,
      save: deps.storage !== undefined,
      load: canLoad,
      quit: true,
    };
    const items: MenuItem<MenuId>[] = ENTRIES.filter((e) => (e.id !== 'carnet' && e.id !== 'team') || deps.state.chapter !== undefined).map((e) => ({ id: e.id, label: e.id === 'sound' ? soundLabel(deps.audio) : e.label, enabled: enabled[e.id] }));
    this.root = new Menu(items);
    if (start === 'save') this.openSlots('save');
  }

  private sfx(kind: SfxEvent['kind']): void {
    this.deps.audio.emit({ kind } as SfxEvent);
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
        if (input.pressed('confirm') || input.pressed('cancel')) {
          this.sfx('menuCancel');
          this.mode = { kind: 'root' };
        }
        return undefined;
      case 'items':
        return this.updateItems(input, mode.menu);
      case 'team':
        return this.updateTeam(input, mode);
      case 'carnet': {
        const { sound, close } = mode.carnet.update(input);
        if (sound) this.sfx(sound);
        if (close) this.mode = { kind: 'root' };
        return undefined;
      }
      case 'help':
        {
          const page = mode.viewer.page;
          if (mode.viewer.update(input) === 'close') {
            this.sfx('menuCancel');
            this.mode = { kind: 'root' };
          } else if (mode.viewer.page !== page) this.sfx('menuMove');
        }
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
    if (input.pressed('up') || input.pressed('down')) this.sfx('menuMove');
    if (input.pressed('cancel') || input.pressed('menu')) {
      this.sfx('menuClose');
      return { kind: 'close' };
    }
    const entry = this.root.selected;
    if (!input.pressed('confirm') || !entry) return undefined;
    if (!entry.enabled || (entry.id === 'items' && this.deps.state.inventory.length === 0)) this.sfx('error');
    else if (entry.id !== 'sound') this.sfx('menuConfirm');
    switch (entry.id) {
      case 'status':
        this.mode = { kind: 'status' };
        return undefined;
      case 'team':
        if (!entry.enabled) return { kind: 'say', text: MENU_MESSAGES.teamFull };
        this.mode = { kind: 'team', menu: new Menu(this.teamItems()) };
        return undefined;
      case 'items': {
        if (this.deps.state.inventory.length === 0) return { kind: 'say', text: MESSAGES.emptyBag };
        const items = this.deps.state.inventory.map((e) => ({ id: e.id, label: `${getItem(e.id).name} ×${e.qty}`, enabled: true }));
        this.mode = { kind: 'items', menu: new Menu(items) };
        return undefined;
      }
      case 'carnet':
        this.mode = { kind: 'carnet', carnet: new Carnet(this.deps.state.clues.map((id) => ({ id, ...getClue(id) }))) };
        return undefined;
      case 'help':
        this.mode = { kind: 'help', viewer: new HelpViewer() };
        return undefined;
      case 'sound':
        this.deps.audio.cycleLevel();
        entry.label = soundLabel(this.deps.audio);
        this.sfx('menuConfirm'); // après le changement : audible au nouveau niveau, muet si « coupé »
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
    if (input.pressed('up') || input.pressed('down')) this.sfx('menuMove');
    if (input.pressed('cancel')) {
      this.sfx('menuCancel');
      this.mode = { kind: 'root' };
    } else if (input.pressed('confirm') && menu.selected) {
      const { state } = this.deps;
      const id = menu.selected.id;
      const before = countItem(state, id);
      const text = useItem(state, id, getItem);
      this.sfx(countItem(state, id) < before ? 'potionUse' : 'error'); // rien consommé = sans effet
      return { kind: 'say', text };
    }
    return undefined;
  }

  private teamItems(picked?: number): MenuItem<string>[] {
    return this.deps.state.companions.map((c, i) => ({
      id: c.id,
      label: `${i === picked ? '*' : ''}${c.name}  ${i < ACTIVE_COMPANIONS ? 'Actif' : 'Reserve'}`,
      enabled: true,
    }));
  }

  /** Équipe : choisir deux compagnons pour échanger leur place ; les trois premiers combattent, les autres restent en réserve. */
  private updateTeam(input: Input, mode: Extract<Mode, { kind: 'team' }>): PauseOutcome | undefined {
    const { menu } = mode;
    if (input.pressed('up')) menu.move(-1);
    if (input.pressed('down')) menu.move(1);
    if (input.pressed('up') || input.pressed('down')) this.sfx('menuMove');
    if (input.pressed('cancel')) {
      this.sfx('menuCancel');
      this.mode = { kind: 'root' };
    } else if (input.pressed('confirm')) {
      this.sfx('menuConfirm');
      const { companions } = this.deps.state;
      const index = menu.index;
      if (mode.picked === undefined) mode.picked = index;
      else {
        const from = mode.picked;
        const a = companions[from];
        const b = companions[index];
        if (a && b && from !== index) [companions[from], companions[index]] = [b, a];
        mode.picked = undefined;
      }
      const next = new Menu(this.teamItems(mode.picked));
      next.index = index;
      mode.menu = next;
    }
    return undefined;
  }

  private openSlots(purpose: PickerPurpose): undefined {
    const picker = new SlotPicker(purpose, readSlots(this.deps.storage, isValidPosition));
    this.mode = { kind: 'slots', picker };
    return undefined;
  }

  /** `quietYes` : « Oui » ne joue pas menu_confirm (l'action qui suit a son propre son, ex. save_ok). */
  private ask(message: string, onYes: () => PauseOutcome | undefined, quietYes = false): undefined {
    this.mode = { kind: 'confirm', confirm: new Confirm(message), onYes, back: this.mode, quietYes };
    return undefined;
  }

  private updateConfirm(input: Input, mode: Extract<Mode, { kind: 'confirm' }>): PauseOutcome | undefined {
    const index = mode.confirm.index;
    const answer = mode.confirm.update(input);
    if (answer === undefined && mode.confirm.index !== index) this.sfx('menuMove');
    if (answer === 'no') {
      this.sfx('menuCancel');
      this.mode = mode.back;
    } else if (answer === 'yes') {
      if (!mode.quietYes) this.sfx('menuConfirm');
      return mode.onYes();
    }
    return undefined;
  }

  private updateSlots(input: Input, picker: SlotPicker): PauseOutcome | undefined {
    const index = picker.index;
    const result = picker.update(input);
    if (!result) {
      if (picker.index !== index) this.sfx('menuMove');
      return undefined;
    }
    if (result.kind === 'close') {
      this.sfx('menuCancel');
      if (this.start === 'save') return { kind: 'close' };
      this.mode = { kind: 'root' };
      return undefined;
    }
    const { slot, content } = result;
    const loadable = content.status === 'ok';
    if (picker.purpose === 'load' && !loadable) this.sfx('error');
    else if (picker.purpose === 'load' || content.status !== 'empty') this.sfx('menuConfirm'); // un emplacement libre sauvegarde aussitôt : save_ok suffit
    if (picker.purpose === 'save') {
      const save = (): PauseOutcome | undefined => this.save(slot, picker);
      if (content.status === 'empty') return save();
      return this.ask(MENU_MESSAGES.confirmOverwrite(slot), save, true);
    }
    if (content.status === 'empty') picker.notice = MENU_MESSAGES.emptySlot;
    else if (content.status === 'unreadable') picker.notice = MENU_MESSAGES.unreadable;
    else {
      const { state, checkpoints } = content.save;
      const load = (): PauseOutcome => ({ kind: 'load', state, ...(checkpoints ? { checkpoints } : {}) });
      return this.deps.hasUnsavedProgress() ? this.ask(MENU_MESSAGES.confirmLoad, load) : load();
    }
    return undefined;
  }

  private save(slot: SlotNumber, picker: SlotPicker): PauseOutcome | undefined {
    if (!writeSlot(this.deps.storage, slot, this.deps.state, this.deps.now(), this.deps.checkpoints?.())) {
      this.sfx('error');
      picker.notice = MENU_MESSAGES.saveFailed;
      this.mode = { kind: 'slots', picker };
      return undefined;
    }
    this.sfx('saveOk');
    this.deps.audio.playJingle(MUSIC_PLAN.jingles.save);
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
      case 'team':
      case 'carnet':
        this.drawRoot(c);
        if (mode.kind === 'status') this.drawStatus(c);
        else if (mode.kind === 'team') this.drawTeam(c, mode.menu);
        else if (mode.kind === 'items') this.drawItems(c, mode.menu);
        else if (mode.kind === 'carnet') drawCarnet(c, mode.carnet);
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
    const { hero, companions } = this.deps.state;
    if (companions.length > 0) return this.drawParty(c);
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

  /** Équipe de plusieurs membres : une fiche compacte (nom, niveau, PV, PM) par personnage, puis la bourse. */
  private drawParty(c: CanvasRenderingContext2D): void {
    const { hero, companions } = this.deps.state;
    const x = SUB_X;
    const y = 8;
    const w = 200;
    const members = [hero, ...companions];
    const per = members.length > 5 ? 2 : 3;
    drawWindow(c, x, y, w, 24 + members.length * per * LINE_HEIGHT);
    members.forEach((m, i) => {
      const ty = y + 10 + i * per * LINE_HEIGHT;
      drawText(c, m.name, x + 12, ty);
      const level = `Niv ${m.level}`;
      drawText(c, level, x + w - 12 - textWidth(level), ty);
      drawText(c, `PV ${m.hp}/${m.maxHp}   PM ${m.mp}/${m.maxMp}`, x + 12, ty + LINE_HEIGHT);
    });
    drawText(c, `Or ${hero.gold}`, x + 12, y + 10 + members.length * per * LINE_HEIGHT - (per === 3 ? LINE_HEIGHT : 0));
  }

  private drawTeam(c: CanvasRenderingContext2D, menu: Menu<string>): void {
    const x = SUB_X;
    const y = 8;
    drawWindow(c, x, y, 196, 40 + menu.items.length * LINE_HEIGHT);
    drawText(c, 'Echanger deux compagnons', x + 8, y + 10);
    menu.items.forEach((item, i) => {
      const ty = y + 28 + i * LINE_HEIGHT;
      if (i === menu.index) drawText(c, '▶', x + 8, ty);
      drawText(c, item.label, x + 8 + ADVANCE * 2, ty);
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
