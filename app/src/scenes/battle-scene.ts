import { getItem } from '../content';
import { SCREEN_H, SCREEN_W } from '../core/constants';
import { Battle, ITEM_EFFECTS, applyRewards, sfxForBattleEvent, type BattleAction, type BattleEvent, type BattleOutcome, type Combatant, type Rewards } from '../core/battle';
import type { Input } from '../core/input';
import type { Scene } from '../core/scene';
import { HERO_ID, applyPartyRewards } from '../core/progression';
import { addItem, type GameState } from '../state/game-state';
import { Dialogue } from '../ui/dialogue';
import { ADVANCE, LINE_HEIGHT } from '../ui/font-data';
import { Menu, type MenuItem } from '../ui/menu';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import { DEFAULT_BACKGROUND } from '../render/battle-backdrop';
import type { GameContext } from './context';

const MESSAGE_BOX = { x: 8, y: 168, w: 304, h: 64 };
const COMMAND_BOX = { x: 8, y: 168, w: 92, h: 64 };
const SIDE_BOX = { x: 104, y: 168, w: 208, h: 64 };
const PARTY_BOX_Y = 100;
const MESSAGE_OPTIONS = { maxChars: 44, maxLines: 3, charsPerTick: 1 };
/** Un message qui attend est validé tout seul après ce délai (A l'accélère). */
const AUTO_ADVANCE_TICKS = 40;
const FLASH_TICKS = 16;
const LIST_ROWS = 4;
const BATTLE_SPRITE = 32;

type CommandId = 'attack' | 'skills' | 'items' | 'flee';

const COMMANDS: readonly { id: CommandId; label: string }[] = [
  { id: 'attack', label: 'Attaquer' },
  { id: 'skills', label: 'Compétences' },
  { id: 'items', label: 'Objets' },
  { id: 'flee', label: 'Fuir' },
];

const STATUS_SHORT = { stun: 'étourdi', bleed: 'saigne', poison: 'poison', sleep: 'endormi', burn: 'brûlure', courage: 'courage', slow: 'ralenti', taunt: 'défi', guard: 'garde' } as const;

interface QueuedMessage {
  text: string;
  event?: BattleEvent;
}

type Mode =
  | { kind: 'messages'; queue: QueuedMessage[]; dialogue: Dialogue | undefined; waited: number }
  | { kind: 'command'; menu: Menu<CommandId> }
  | { kind: 'list'; purpose: 'skills' | 'items'; menu: Menu<string> }
  | { kind: 'target'; menu: Menu<string>; build: (uid: string) => BattleAction }
  | { kind: 'done' };

export interface BattleOptions {
  /** Combat de chapitre : EXP à toute l'équipe (compagnons compris) et PV/PM de tous reportés sur la partie. */
  partyRewards?: boolean;
  /** Message affiché si le joueur tente de fuir un combat où c'est impossible. */
  noFleeMessage?: string;
  /** Id du fond (`render/battle-backdrop.ts`) ; fond uni si l'image manque. */
  background?: string;
}

export interface BattleResult {
  outcome: BattleOutcome;
  rewards?: Rewards;
  /** Fraction de PV restante du premier ennemi (le boss), à reporter sur la phase suivante. */
  bossHp?: number;
}

/**
 * Scène de combat : s'empile sur l'exploration. Toute la règle est dans `Battle` ; ici : menus
 * (Attaquer / Compétences / Objets / Fuir), boîtes de dialogue, sons et dessin.
 * Applique les récompenses à `state` puis appelle `onEnd` et se retire de la pile.
 */
export class BattleScene implements Scene {
  private mode: Mode;
  private notice: string | undefined;
  /** Ce que le joueur voit : PV/PM mis à jour message par message, pas d'un coup à la résolution. */
  private readonly shown = new Map<string, { hp: number; mp: number }>();
  private readonly flash = new Map<string, number>();
  private tick = 0;
  private result: BattleResult | undefined;

  constructor(
    private readonly ctx: GameContext,
    readonly battle: Battle,
    private readonly state: GameState,
    private readonly onEnd: (result: BattleResult) => void,
    intro = 'Des ennemis surgissent !',
    private readonly options: BattleOptions = {},
  ) {
    for (const c of battle.all) this.shown.set(c.uid, { hp: c.hp, mp: c.mp });
    this.mode = { kind: 'messages', queue: [{ text: intro }], dialogue: undefined, waited: 0 };
  }

  get currentMode(): Mode['kind'] {
    return this.mode.kind;
  }

  update(input: Input): void {
    this.tick++;
    for (const [uid, t] of this.flash) {
      if (t <= 1) this.flash.delete(uid);
      else this.flash.set(uid, t - 1);
    }
    const mode = this.mode;
    switch (mode.kind) {
      case 'messages':
        this.updateMessages(mode, input);
        break;
      case 'command':
        this.updateCommand(mode.menu, input);
        break;
      case 'list':
        this.updateList(mode, input);
        break;
      case 'target':
        this.updateTarget(mode, input);
        break;
      case 'done':
        break;
    }
  }

  // --- messages et résolution ------------------------------------------------------------------

  private updateMessages(mode: Extract<Mode, { kind: 'messages' }>, input: Input): void {
    if (!mode.dialogue) {
      const next = mode.queue.shift();
      if (!next) {
        this.afterMessages();
        return;
      }
      this.display(next);
      mode.dialogue = new Dialogue(next.text, MESSAGE_OPTIONS);
      mode.waited = 0;
    }
    const dialogue = mode.dialogue;
    for (let i = dialogue.update(); i > 0; i--) this.ctx.audio.emit({ kind: 'textBlip' });
    if (dialogue.phase === 'waiting') mode.waited++;
    if (input.pressed('confirm') || mode.waited >= AUTO_ADVANCE_TICKS) {
      const result = dialogue.confirm();
      if (result === 'page') mode.waited = 0;
    }
    if (dialogue.phase === 'closed') mode.dialogue = undefined;
  }

  /** File vide : exécute la prochaine action, rend la main au joueur ou termine le combat. */
  private afterMessages(): void {
    const { battle } = this;
    if (battle.phase === 'resolving') {
      const events = battle.step();
      this.mode = { kind: 'messages', queue: this.toMessages(events), dialogue: undefined, waited: 0 };
      return;
    }
    if (battle.phase === 'input') {
      this.openCommand();
      return;
    }
    this.finish();
  }

  private toMessages(events: readonly BattleEvent[]): QueuedMessage[] {
    const messages: QueuedMessage[] = [];
    for (const event of events) {
      messages.push({ text: event.text, event });
      if (event.type === 'victory') messages.push(...this.grantRewards(event.rewards));
    }
    return messages;
  }

  /** Reporte les PV/PM du héros, applique les récompenses à la partie et renvoie les messages correspondants. */
  private grantRewards(rewards: Rewards): QueuedMessage[] {
    this.syncHero();
    const { hero } = this.state;
    hero.hp = Math.max(1, hero.hp);
    const messages: QueuedMessage[] = [{ text: `${rewards.exp} points d'expérience.` }, { text: `${rewards.deniers} deniers.` }];
    for (const drop of rewards.drops) {
      addItem(this.state, drop);
      messages.push({ text: `Vous trouvez : ${getItem(drop).name}.` });
    }
    if (this.options.partyRewards) {
      for (const c of this.state.companions) c.hp = Math.max(1, c.hp);
      for (const text of applyPartyRewards(this.state, { ...rewards, drops: [] })) messages.push({ text });
    } else {
      const levels = applyRewards(hero, rewards);
      if (levels > 0) messages.push({ text: `${hero.name} passe au niveau ${hero.level} !` });
    }
    return messages;
  }

  /** Effets visibles et sonores d'un message au moment où il apparaît. */
  private display(message: QueuedMessage): void {
    const { event } = message;
    if (!event) return;
    const sfx = sfxForBattleEvent(event);
    if (sfx) this.ctx.audio.emit(sfx);
    switch (event.type) {
      case 'damage':
      case 'heal': {
        const entry = this.shown.get(event.targetId);
        if (entry) entry.hp = event.hpAfter;
        if (event.type === 'damage') this.flash.set(event.targetId, FLASH_TICKS);
        break;
      }
      case 'info': {
        const entry = event.actorId === undefined ? undefined : this.shown.get(event.actorId);
        if (entry && event.mpAfter !== undefined) entry.mp = event.mpAfter;
        break;
      }
      default:
        break;
    }
  }

  private finish(): void {
    if (this.mode.kind === 'done') return;
    this.mode = { kind: 'done' };
    const { battle } = this;
    const outcome = battle.outcome ?? 'fled';
    if (outcome !== 'victory') this.syncHero();
    const boss = battle.enemies[0];
    const result: BattleResult = { outcome, ...(battle.rewards ? { rewards: battle.rewards } : {}), ...(boss ? { bossHp: boss.hp / boss.maxHp } : {}) };
    this.result = result;
    this.ctx.stack.pop();
    this.onEnd(result);
  }

  get finished(): BattleResult | undefined {
    return this.result;
  }

  /** PV/PM du héros (premier de l'équipe) reportés sur la partie. */
  private syncHero(): void {
    for (const member of this.battle.party) {
      if (member.id === HERO_ID) {
        this.state.hero.hp = Math.min(member.hp, this.state.hero.maxHp);
        this.state.hero.mp = Math.min(member.mp, this.state.hero.maxMp);
      } else if (this.options.partyRewards) {
        const c = this.state.companions.find((m) => m.id === member.id);
        if (!c) continue;
        c.hp = Math.min(member.hp, c.maxHp);
        c.mp = Math.min(member.mp, c.maxMp);
      }
    }
  }

  // --- saisie des ordres -----------------------------------------------------------------------

  private openCommand(): void {
    const actor = this.battle.pendingMember;
    if (!actor) return;
    const items: MenuItem<CommandId>[] = COMMANDS.map((c) => ({
      id: c.id,
      label: c.label,
      enabled:
        c.id === 'skills' ? this.battle.skillsOf(actor).length > 0 : c.id === 'items' ? this.battle.availableItems().length > 0 : c.id === 'flee' ? this.battle.canFlee : true,
    }));
    this.mode = { kind: 'command', menu: new Menu(items) };
  }

  private updateCommand(menu: Menu<CommandId>, input: Input): void {
    const actor = this.battle.pendingMember;
    if (!actor) return;
    if (this.moveCursor(menu, input)) return;
    if (input.pressed('cancel')) {
      this.notice = undefined;
      if (this.battle.cancelLast()) this.ctx.audio.emit({ kind: 'menuCancel' });
      this.openCommand();
      return;
    }
    if (!input.pressed('confirm')) return;
    const choice = menu.selected;
    if (!choice) return;
    if (!choice.enabled) {
      this.reject(choice.id === 'flee' ? (this.options.noFleeMessage ?? 'Impossible de fuir ce combat !') : choice.id === 'skills' ? 'Aucune compétence.' : "Rien dans l'inventaire utilisable ici.");
      return;
    }
    this.ctx.audio.emit({ kind: 'menuConfirm' });
    this.notice = undefined;
    switch (choice.id) {
      case 'attack': {
        const living = this.battle.enemies.filter((e) => e.hp > 0);
        const only = living.length === 1 ? living[0] : undefined;
        if (only) this.submit({ kind: 'attack', target: only.uid });
        else this.openTarget(living, (uid) => ({ kind: 'attack', target: uid }));
        break;
      }
      case 'skills': {
        const entries: MenuItem[] = this.battle.skillsOf(actor).map((s) => ({ id: s.id, label: `${s.name} (${s.mpCost} PM)`, enabled: actor.mp >= s.mpCost }));
        this.mode = { kind: 'list', purpose: 'skills', menu: new Menu(entries) };
        break;
      }
      case 'items': {
        const entries: MenuItem[] = this.battle.availableItems().map((e) => ({ id: e.id, label: `${getItem(e.id).name} x${e.qty}`, enabled: true }));
        this.mode = { kind: 'list', purpose: 'items', menu: new Menu(entries) };
        break;
      }
      case 'flee':
        this.submit({ kind: 'flee' });
        break;
    }
  }

  private updateList(mode: Extract<Mode, { kind: 'list' }>, input: Input): void {
    const actor = this.battle.pendingMember;
    if (!actor) return;
    if (this.moveCursor(mode.menu, input)) return;
    if (input.pressed('cancel')) {
      this.ctx.audio.emit({ kind: 'menuCancel' });
      this.openCommand();
      return;
    }
    const choice = mode.menu.selected;
    if (!input.pressed('confirm') || !choice) return;
    if (!choice.enabled) {
      this.reject('Pas assez de PM.');
      return;
    }
    this.ctx.audio.emit({ kind: 'menuConfirm' });
    if (mode.purpose === 'items') {
      if (ITEM_EFFECTS[choice.id]?.zone) this.submit({ kind: 'item', itemId: choice.id, target: '' });
      else this.openTarget(this.battle.party.filter((c) => c.hp > 0), (uid) => ({ kind: 'item', itemId: choice.id, target: uid }));
      return;
    }
    const skill = this.battle.skills.get(choice.id);
    if (!skill) return;
    if (skill.target === 'party' || skill.target === 'self' || skill.target === 'all_enemies') this.submit({ kind: 'skill', skillId: skill.id });
    else if (skill.target === 'ally') this.openTarget(this.battle.party.filter((c) => c.hp > 0), (uid) => ({ kind: 'skill', skillId: skill.id, target: uid }));
    else this.openTarget(this.battle.enemies.filter((c) => c.hp > 0), (uid) => ({ kind: 'skill', skillId: skill.id, target: uid }));
  }

  private openTarget(targets: readonly Combatant[], build: (uid: string) => BattleAction): void {
    const entries: MenuItem[] = targets.map((t) => ({ id: t.uid, label: t.side === 'party' ? `${t.name} ${this.shown.get(t.uid)?.hp ?? t.hp}/${t.maxHp}` : t.name, enabled: true }));
    this.mode = { kind: 'target', menu: new Menu(entries), build };
  }

  private updateTarget(mode: Extract<Mode, { kind: 'target' }>, input: Input): void {
    if (this.moveCursor(mode.menu, input)) return;
    if (input.pressed('cancel')) {
      this.ctx.audio.emit({ kind: 'menuCancel' });
      this.openCommand();
      return;
    }
    const choice = mode.menu.selected;
    if (input.pressed('confirm') && choice) {
      this.ctx.audio.emit({ kind: 'menuConfirm' });
      this.submit(mode.build(choice.id));
    }
  }

  private moveCursor(menu: Menu<string>, input: Input): boolean {
    const delta = input.pressed('up') ? -1 : input.pressed('down') ? 1 : 0;
    if (delta === 0) return false;
    menu.move(delta);
    this.ctx.audio.emit({ kind: 'menuMove' });
    return true;
  }

  private reject(reason: string): void {
    this.notice = reason;
    this.ctx.audio.emit({ kind: 'error' });
  }

  private submit(action: BattleAction): void {
    const result = this.battle.submit(action);
    if (!result.ok) {
      this.reject(result.reason);
      this.openCommand();
      return;
    }
    this.notice = undefined;
    if (this.battle.phase === 'resolving') this.mode = { kind: 'messages', queue: [], dialogue: undefined, waited: 0 };
    else this.openCommand();
  }

  // --- rendu -----------------------------------------------------------------------------------

  render(c: CanvasRenderingContext2D): void {
    c.fillStyle = '#10142a';
    c.fillRect(0, 0, SCREEN_W, SCREEN_H);
    const backdrop = this.ctx.assets.backgrounds?.[this.options.background ?? DEFAULT_BACKGROUND];
    if (backdrop) c.drawImage(backdrop, 0, 0);
    c.fillStyle = backdrop ? 'rgba(16, 20, 42, 0.78)' : '#1c2244';
    c.fillRect(0, 84, SCREEN_W, 12);
    this.drawEnemies(c);
    this.drawPartyWindow(c);
    const mode = this.mode;
    switch (mode.kind) {
      case 'messages':
        this.drawMessage(c, mode.dialogue);
        break;
      case 'command':
        this.drawCommand(c, mode.menu);
        break;
      case 'list':
        this.drawCommand(c, undefined);
        this.drawList(c, mode.menu);
        break;
      case 'target':
        this.drawCommand(c, undefined);
        this.drawList(c, mode.menu);
        break;
      case 'done':
        break;
    }
  }

  private drawEnemies(c: CanvasRenderingContext2D): void {
    const { enemies } = this.battle;
    enemies.forEach((enemy, i) => {
      if ((this.shown.get(enemy.uid)?.hp ?? 0) <= 0) return;
      const cx = Math.round(((i + 0.5) * SCREEN_W) / enemies.length);
      const flashing = (this.flash.get(enemy.uid) ?? 0) % 4 >= 2;
      const sheet = this.ctx.assets.battleSprites?.[enemy.id];
      if (!flashing) {
        if (sheet) {
          const size = BATTLE_SPRITE * (enemies.length > 4 ? 1 : 2);
          const frames = Math.max(1, Math.floor(sheet.width / BATTLE_SPRITE));
          const frame = frames > 1 ? Math.floor(this.tick / 30) % frames : 0;
          c.drawImage(sheet, frame * BATTLE_SPRITE, 0, BATTLE_SPRITE, BATTLE_SPRITE, cx - size / 2, 82 - size, size, size);
        } else drawSilhouette(c, cx, 74, i);
      }
      drawText(c, enemy.name, cx - Math.floor(textWidth(enemy.name) / 2), 88);
    });
  }

  private drawPartyWindow(c: CanvasRenderingContext2D): void {
    const { party } = this.battle;
    const h = 12 + party.length * LINE_HEIGHT;
    drawWindow(c, 8, PARTY_BOX_Y, 304, h);
    party.forEach((member, i) => {
      const y = PARTY_BOX_Y + 8 + i * LINE_HEIGHT;
      const shown = this.shown.get(member.uid) ?? { hp: member.hp, mp: member.mp };
      const color = shown.hp <= 0 ? COLORS.disabled : shown.hp * 4 <= member.maxHp ? COLORS.accent : COLORS.text;
      drawText(c, member.name, 18, y, color);
      drawText(c, `PV ${shown.hp}/${member.maxHp}`, 128, y, color);
      drawText(c, `PM ${shown.mp}`, 196, y, color);
      const status = member.statuses[0];
      if (status && shown.hp > 0) drawText(c, STATUS_SHORT[status.id], 244, y, COLORS.accent);
    });
  }

  private drawMessage(c: CanvasRenderingContext2D, dialogue: Dialogue | undefined): void {
    const { x, y, w, h } = MESSAGE_BOX;
    drawWindow(c, x, y, w, h);
    if (!dialogue) return;
    dialogue.visibleLines().forEach((line, i) => drawText(c, line, x + 16, y + 12 + i * LINE_HEIGHT));
    if (dialogue.arrowVisible) drawText(c, '▼', x + w - 20, y + h - 14);
  }

  /** Fenêtre de commandes (curseur seulement quand elle est active) et rappel de qui agit. */
  private drawCommand(c: CanvasRenderingContext2D, menu: Menu<CommandId> | undefined): void {
    drawWindow(c, COMMAND_BOX.x, COMMAND_BOX.y, COMMAND_BOX.w, COMMAND_BOX.h);
    const active = this.mode.kind === 'command' ? this.mode.menu : undefined;
    const shownMenu = menu ?? active;
    COMMANDS.forEach((command, i) => {
      const y = COMMAND_BOX.y + 8 + i * LINE_HEIGHT;
      const enabled = shownMenu?.items[i]?.enabled ?? true;
      if (menu && i === menu.index) drawText(c, '▶', COMMAND_BOX.x + 6, y);
      drawText(c, command.label, COMMAND_BOX.x + 6 + ADVANCE * 2, y, enabled ? COLORS.text : COLORS.disabled);
    });
    if (this.mode.kind !== 'command') return;
    drawWindow(c, SIDE_BOX.x, SIDE_BOX.y, SIDE_BOX.w, SIDE_BOX.h);
    const actor = this.battle.pendingMember;
    if (actor) drawText(c, `Que fait ${actor.name} ?`, SIDE_BOX.x + 12, SIDE_BOX.y + 10);
    if (this.notice) drawText(c, this.notice, SIDE_BOX.x + 12, SIDE_BOX.y + 10 + 2 * LINE_HEIGHT, COLORS.accent);
  }

  private drawList(c: CanvasRenderingContext2D, menu: Menu<string>): void {
    drawWindow(c, SIDE_BOX.x, SIDE_BOX.y, SIDE_BOX.w, SIDE_BOX.h);
    const first = Math.min(Math.max(0, menu.index - LIST_ROWS + 1), Math.max(0, menu.items.length - LIST_ROWS));
    menu.items.slice(first, first + LIST_ROWS).forEach((item, row) => {
      const y = SIDE_BOX.y + 8 + row * LINE_HEIGHT;
      if (first + row === menu.index) drawText(c, '▶', SIDE_BOX.x + 6, y);
      drawText(c, item.label, SIDE_BOX.x + 6 + ADVANCE * 2, y, item.enabled ? COLORS.text : COLORS.disabled);
    });
    if (first > 0) drawText(c, '▲', SIDE_BOX.x + SIDE_BOX.w - 16, SIDE_BOX.y + 8);
    if (first + LIST_ROWS < menu.items.length) drawText(c, '▼', SIDE_BOX.x + SIDE_BOX.w - 16, SIDE_BOX.y + SIDE_BOX.h - 16);
    if (this.notice) drawText(c, this.notice, SIDE_BOX.x + 12, SIDE_BOX.y + SIDE_BOX.h - 14, COLORS.accent);
  }
}

const TINTS = ['#4a3f5c', '#5c3f3f', '#3f5c4a', '#5c523f'] as const;

/** Silhouette provisoire de brigand capuchonné, pour un ennemi sans sprite de combat (`assets/sprites/<id>_battle[_v2].png`). */
function drawSilhouette(c: CanvasRenderingContext2D, cx: number, baseY: number, variant: number): void {
  c.fillStyle = TINTS[variant % TINTS.length] ?? TINTS[0];
  c.fillRect(cx - 7, baseY - 44, 14, 12);
  c.fillRect(cx - 12, baseY - 32, 24, 32);
  c.fillRect(cx - 16, baseY - 30, 4, 18);
  c.fillRect(cx + 12, baseY - 30, 4, 18);
  c.fillStyle = '#c8ccd8';
  c.fillRect(cx + 18, baseY - 40, 2, 22);
  c.fillStyle = '#d9a441';
  c.fillRect(cx - 4, baseY - 38, 3, 2);
  c.fillRect(cx + 1, baseY - 38, 3, 2);
}
