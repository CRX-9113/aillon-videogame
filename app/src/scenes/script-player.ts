import type { AudioManager } from '../audio/manager';
import { SCREEN_H, SCREEN_W } from '../core/constants';
import type { Input } from '../core/input';
import type { Effect, ScriptRunner } from '../engine/runner';
import { Dialogue } from '../ui/dialogue';
import { ADVANCE, LINE_HEIGHT } from '../ui/font-data';
import { Menu } from '../ui/menu';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';

const BOX = { x: 8, y: 168, w: 304, h: 64 };
const DIALOGUE_OPTIONS = { maxChars: 44, maxLines: 3 };
const CARD_OPTIONS = { maxChars: 38, maxLines: 8, charsPerTick: 0.7 };

/** Ce que le lecteur demande à la scène d'exploration (carte, PNJ, combat, sauvegarde). */
export interface ScriptHost {
  teleport(effect: Extract<Effect, { kind: 'teleport' }>): void;
  /** Change la musique de la scène (`track` absent = silence). */
  music(effect: Extract<Effect, { kind: 'music' }>): void;
  npc(effect: Extract<Effect, { kind: 'npc' }>): void;
  /** Lance le combat ; `done` est appelé à son issue. */
  battle(effect: Extract<Effect, { kind: 'battle' }>, done: (outcome: 'victory' | 'defeat' | 'flee' | 'phase', bossHp?: number) => void): void;
  /** Lance un mini-jeu ; `done(true)` s'il est réussi. */
  minigame(effect: Extract<Effect, { kind: 'minigame' }>, done: (won: boolean) => void): void;
  /** Compte à rebours (en exploration) ; remplace le précédent. */
  timer(effect: Extract<Effect, { kind: 'timer' }>): void;
  timerStop(): void;
  /** Enchaîne avec un autre chapitre (la partie continue). */
  chapter(effect: Extract<Effect, { kind: 'chapter' }>): void;
  /** Propose un emplacement de sauvegarde ; `done(true)` si la partie a été sauvegardée. */
  save(effect: Extract<Effect, { kind: 'save' }>, done: (saved: boolean) => void): void;
}

type Mode =
  | { kind: 'pull' }
  | { kind: 'dialogue'; dialogue: Dialogue; speaker: string | undefined; choice?: { menu: Menu<string> } }
  | { kind: 'card'; dialogue: Dialogue }
  | { kind: 'fade'; from: number; to: number; t: number; ticks: number }
  | { kind: 'wait'; left: number }
  | { kind: 'external' };

/** Joue les effets d'un `ScriptRunner` : dialogues, choix, cartons, fondus, combats et sauvegardes. */
export class ScriptPlayer {
  private mode: Mode = { kind: 'pull' };
  /** Opacité du voile noir (0 = scène visible) ; persiste entre un fondu au noir et le fondu inverse. */
  private veil = 0;
  private done = false;

  constructor(
    private readonly runner: ScriptRunner,
    private readonly host: ScriptHost,
    private readonly audio: AudioManager,
  ) {}

  get finished(): boolean {
    return this.done;
  }

  get currentMode(): Mode['kind'] {
    return this.mode.kind;
  }

  update(input: Input): void {
    const mode = this.mode;
    switch (mode.kind) {
      case 'pull':
        this.pull();
        break;
      case 'dialogue':
        this.updateDialogue(mode, input);
        break;
      case 'card':
        this.updateText(mode.dialogue, input);
        if (mode.dialogue.phase === 'closed') this.mode = { kind: 'pull' };
        break;
      case 'fade':
        mode.t++;
        this.veil = mode.from + (mode.to - mode.from) * Math.min(1, mode.t / mode.ticks);
        if (mode.t >= mode.ticks) this.mode = { kind: 'pull' };
        break;
      case 'wait':
        if (--mode.left <= 0) this.mode = { kind: 'pull' };
        break;
      case 'external':
        break;
    }
  }

  private pull(): void {
    const effect = this.runner.next();
    if (!effect) {
      this.veil = 0;
      this.done = true;
      return;
    }
    switch (effect.kind) {
      case 'say':
        this.mode = { kind: 'dialogue', dialogue: new Dialogue(effect.text, DIALOGUE_OPTIONS), speaker: effect.speaker };
        break;
      case 'card':
        this.mode = { kind: 'card', dialogue: new Dialogue(effect.text, CARD_OPTIONS) };
        break;
      case 'choice': {
        const menu = new Menu(effect.options.map((label, i) => ({ id: String(i), label, enabled: true })));
        this.mode = { kind: 'dialogue', dialogue: new Dialogue(effect.prompt, DIALOGUE_OPTIONS), speaker: undefined, choice: { menu } };
        break;
      }
      case 'fade':
        this.mode = { kind: 'fade', from: this.veil, to: effect.to === 'black' ? 1 : 0, t: 0, ticks: Math.max(1, effect.ticks) };
        break;
      case 'wait':
        this.mode = { kind: 'wait', left: effect.ticks };
        break;
      case 'sfx':
        this.audio.emit({ kind: effect.event } as Parameters<AudioManager['emit']>[0]);
        break;
      case 'music':
        this.host.music(effect);
        break;
      case 'jingle':
        this.audio.playJingle(effect.track);
        break;
      case 'teleport':
        this.host.teleport(effect);
        break;
      case 'npc':
        this.host.npc(effect);
        break;
      case 'chapter':
        this.host.chapter(effect);
        break;
      case 'battle':
        this.mode = { kind: 'external' };
        this.host.battle(effect, (outcome, bossHp) => {
          this.runner.resolveBattle(outcome, bossHp);
          this.mode = { kind: 'pull' };
        });
        break;
      case 'minigame':
        this.mode = { kind: 'external' };
        this.host.minigame(effect, (won) => {
          this.runner.resolveMinigame(won);
          this.mode = { kind: 'pull' };
        });
        break;
      case 'timer':
        this.host.timer(effect);
        break;
      case 'timerStop':
        this.host.timerStop();
        break;
      case 'save':
        this.mode = { kind: 'external' };
        this.host.save(effect, (saved) => {
          const text = saved ? 'Partie sauvegardée.' : effect.declined;
          this.mode = text ? { kind: 'dialogue', dialogue: new Dialogue(text, DIALOGUE_OPTIONS), speaker: undefined } : { kind: 'pull' };
        });
        break;
    }
  }

  private updateText(dialogue: Dialogue, input: Input): void {
    for (let i = dialogue.update(); i > 0; i--) this.audio.emit({ kind: 'textBlip' });
    if (input.pressed('confirm')) {
      const result = dialogue.confirm();
      if (result === 'page' || result === 'close') this.audio.emit({ kind: 'textAdvance' });
    }
  }

  private updateDialogue(mode: Extract<Mode, { kind: 'dialogue' }>, input: Input): void {
    const { choice, dialogue } = mode;
    if (!choice) {
      this.updateText(dialogue, input);
      if (dialogue.phase === 'closed') this.mode = { kind: 'pull' };
      return;
    }
    // Choix : l'invite s'affiche d'abord entièrement (A l'accélère), puis le curseur répond.
    if (dialogue.phase !== 'waiting' || dialogue.page + 1 < dialogue.pages.length) {
      this.updateText(dialogue, input);
      return;
    }
    if (input.pressed('up') || input.pressed('down')) {
      choice.menu.move(input.pressed('down') ? 1 : -1);
      this.audio.emit({ kind: 'menuMove' });
    }
    if (input.pressed('confirm')) {
      this.audio.emit({ kind: 'menuConfirm' });
      this.runner.choose(choice.menu.index);
      this.mode = { kind: 'pull' };
    }
  }

  render(c: CanvasRenderingContext2D): void {
    if (this.veil > 0) {
      c.fillStyle = `rgba(0,0,0,${Math.min(this.veil, 1)})`;
      c.fillRect(0, 0, SCREEN_W, SCREEN_H);
    }
    const mode = this.mode;
    if (mode.kind === 'card') {
      c.fillStyle = '#000';
      c.fillRect(0, 0, SCREEN_W, SCREEN_H);
      const lines = mode.dialogue.visibleLines();
      lines.forEach((line, i) => drawText(c, line, Math.floor((SCREEN_W - 38 * ADVANCE) / 2), 40 + i * LINE_HEIGHT * 1.5));
      if (mode.dialogue.arrowVisible) drawText(c, '▼', SCREEN_W - 24, SCREEN_H - 20);
    } else if (mode.kind === 'dialogue') {
      this.drawDialogue(c, mode);
    }
  }

  private drawDialogue(c: CanvasRenderingContext2D, mode: Extract<Mode, { kind: 'dialogue' }>): void {
    if (mode.speaker) {
      const w = textWidth(mode.speaker) + 24;
      drawWindow(c, BOX.x, BOX.y - 18, w, 24);
      drawText(c, mode.speaker, BOX.x + 12, BOX.y - 12, COLORS.text);
    }
    drawWindow(c, BOX.x, BOX.y, BOX.w, BOX.h);
    mode.dialogue.visibleLines().forEach((line, i) => drawText(c, line, BOX.x + 16, BOX.y + 12 + i * LINE_HEIGHT));
    const { choice, dialogue } = mode;
    if (choice && dialogue.phase === 'waiting' && dialogue.page + 1 >= dialogue.pages.length) {
      const widest = Math.max(...choice.menu.items.map((o) => textWidth(o.label)));
      const w = widest + 40;
      const h = choice.menu.items.length * LINE_HEIGHT + 20;
      const x = BOX.x + BOX.w - w;
      const y = BOX.y - h + 2;
      drawWindow(c, x, y, w, h);
      choice.menu.items.forEach((o, i) => {
        const ty = y + 10 + i * LINE_HEIGHT;
        if (i === choice.menu.index) drawText(c, '▶', x + 8, ty);
        drawText(c, o.label, x + 8 + ADVANCE * 2, ty);
      });
    } else if (!choice && dialogue.arrowVisible) {
      drawText(c, '▼', BOX.x + BOX.w - 20, BOX.y + BOX.h - 14);
    }
  }
}
