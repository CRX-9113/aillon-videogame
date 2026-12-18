import { SCREEN_H, SCREEN_W } from '../core/constants';
import type { Input } from '../core/input';
import type { Scene } from '../core/scene';
import { getLevel, isValidPosition, newChapterGame } from '../content';
import { readSlots, type SlotContent } from '../state/slots';
import { BUTTON_KEYS, buttonKeysText, keyLabel, moveKeysText } from '../core/keys';
import { HelpViewer, drawHelp } from '../ui/help';
import { Menu } from '../ui/menu';
import { SlotPicker, drawSlotPicker } from '../ui/slot-picker';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import { drawSprite, spriteFrame } from '../render/sprites';
import type { GameContext } from './context';

export const TITLE_THEME = 'bgm_title';

export type TitleChoice = 'start' | 'load' | 'help';

export const TITLE_MESSAGES = {
  noSave: 'Aucune partie sauvegardée.',
  emptySlot: 'Cet emplacement est vide.',
  unreadable: 'Données illisibles : cet emplacement ne peut pas être chargé.',
} as const;

/** Rappel des touches, construit depuis la table unique `core/keys.ts`. */
export function titleHints(): string[] {
  return [
    `${moveKeysText()} : se déplacer`,
    `${buttonKeysText('confirm')} : valider`,
    `${BUTTON_KEYS.cancel.map(keyLabel).join(' / ')} : annuler`,
  ];
}

type Mode = { kind: 'root' } | { kind: 'help'; viewer: HelpViewer } | { kind: 'load'; picker: SlotPicker };

/** Quelques étoiles à positions fixes (générateur congruentiel : même ciel à chaque lancement). */
function makeStars(count: number): { x: number; y: number; bright: boolean }[] {
  let seed = 1198;
  const next = (): number => (seed = (seed * 1103515245 + 12345) & 0x7fffffff);
  return Array.from({ length: count }, () => ({ x: (next() >> 8) % SCREEN_W, y: (next() >> 8) % 130, bright: (next() >> 8) % 4 === 0 }));
}
const STARS = makeStars(48);

export class TitleScene implements Scene {
  readonly menu: Menu<TitleChoice>;
  private mode: Mode = { kind: 'root' };
  private notice = '';

  constructor(private readonly ctx: GameContext) {
    const hasSave = readSlots(ctx.storage, isValidPosition).some((s) => s.status === 'ok');
    this.menu = new Menu<TitleChoice>([
      { id: 'start', label: 'Lancer le jeu', enabled: true },
      { id: 'load', label: 'Charger', enabled: hasSave },
      { id: 'help', label: 'Commandes', enabled: true },
    ]);
    ctx.audio.playMusic(TITLE_THEME);
  }

  get view(): Mode['kind'] {
    return this.mode.kind;
  }

  get picker(): SlotPicker | undefined {
    return this.mode.kind === 'load' ? this.mode.picker : undefined;
  }

  update(input: Input): void {
    const mode = this.mode;
    if (mode.kind === 'help') {
      const page = mode.viewer.page;
      if (mode.viewer.update(input) === 'close') {
        this.ctx.audio.emit({ kind: 'menuCancel' });
        this.mode = { kind: 'root' };
      } else if (mode.viewer.page !== page) this.ctx.audio.emit({ kind: 'menuMove' });
    } else if (mode.kind === 'load') {
      const index = mode.picker.index;
      const result = mode.picker.update(input);
      if (result?.kind === 'close') {
        this.ctx.audio.emit({ kind: 'menuCancel' });
        this.mode = { kind: 'root' };
      } else if (result?.kind === 'pick') this.pick(mode.picker, result.content);
      else if (mode.picker.index !== index) this.ctx.audio.emit({ kind: 'menuMove' });
    } else this.updateRoot(input);
  }

  private pick(picker: SlotPicker, content: SlotContent): void {
    this.ctx.audio.emit({ kind: content.status === 'ok' ? 'menuConfirm' : 'error' });
    if (content.status === 'ok') this.openGame(() => this.ctx.openGame(content.save.state, content.save.checkpoints));
    else picker.notice = content.status === 'empty' ? TITLE_MESSAGES.emptySlot : TITLE_MESSAGES.unreadable;
  }

  /** Coupe la musique du titre : la partie lance ensuite le thème de sa carte (ou le silence). */
  private openGame(open: () => void): void {
    this.ctx.audio.stopMusic();
    open();
  }

  private updateRoot(input: Input): void {
    if (input.pressed('up')) this.menu.move(-1);
    if (input.pressed('down')) this.menu.move(1);
    if (input.pressed('up') || input.pressed('down')) {
      this.notice = '';
      this.ctx.audio.emit({ kind: 'menuMove' });
    }
    if (!input.pressed('confirm')) return;
    const choice = this.menu.selected;
    this.ctx.audio.emit({ kind: choice?.enabled ? 'menuConfirm' : 'error' });
    if (choice?.id === 'start') this.openGame(() => this.ctx.openGame(newChapterGame('ch1')));
    else if (choice?.id === 'help') this.mode = { kind: 'help', viewer: new HelpViewer() };
    else if (choice?.id === 'load') {
      if (choice.enabled) this.mode = { kind: 'load', picker: new SlotPicker('load', readSlots(this.ctx.storage, isValidPosition)) };
      else this.notice = TITLE_MESSAGES.noSave;
    }
  }

  render(c: CanvasRenderingContext2D): void {
    const mode = this.mode;
    c.fillStyle = '#0a1030';
    c.fillRect(0, 0, SCREEN_W, SCREEN_H);
    if (mode.kind === 'help') return drawHelp(c, mode.viewer);
    if (mode.kind === 'load') return drawSlotPicker(c, mode.picker, (id) => getLevel(id).name);
    const backdrop = this.ctx.assets.backgrounds?.title;
    if (backdrop) c.drawImage(backdrop, 0, 0, SCREEN_W, SCREEN_H);
    else {
      for (const s of STARS) {
        c.fillStyle = s.bright ? '#efe6d0' : '#5a6aa0';
        c.fillRect(s.x, s.y, 1, 1);
      }
      c.fillStyle = '#2b7f86'; // la mer, au loin
      c.fillRect(0, 126, SCREEN_W, 2);
    }

    const title = 'Marseille, 1198';
    const subtitle = 'Le Chant du Troubadour';
    drawText(c, title, Math.floor((SCREEN_W - textWidth(title, 3)) / 2), 26, COLORS.accent, 3);
    drawText(c, subtitle, Math.floor((SCREEN_W - textWidth(subtitle, 2)) / 2), 60, '#efe6d0', 2);

    if (!backdrop) {
      const hero = this.ctx.assets.sprites.guilhem_d_ussel;
      if (hero) drawSprite(c, hero, spriteFrame('down', 0), SCREEN_W / 2 - 16, 90, 2);
    }

    drawWindow(c, 92, 130, 136, 68);
    this.menu.items.forEach((item, i) => {
      const y = 140 + i * 16;
      if (i === this.menu.index) drawText(c, '▶', 104, y, COLORS.text);
      drawText(c, item.label, 116, y, item.enabled ? COLORS.text : COLORS.disabled);
    });

    if (this.notice) drawText(c, this.notice, Math.floor((SCREEN_W - textWidth(this.notice)) / 2), 202, COLORS.accent);
    else titleHints().forEach((line, i) => drawText(c, line, Math.floor((SCREEN_W - textWidth(line)) / 2), 204 + i * 11, COLORS.disabled));
  }
}
