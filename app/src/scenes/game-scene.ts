import { SCREEN_H, SCREEN_W } from '../core/constants';
import type { Input } from '../core/input';
import type { Scene } from '../core/scene';
import { getItem, getLevel } from '../content';
import { drawWorld } from '../render/world-renderer';
import type { GameState } from '../state/game-state';
import { writeSave } from '../state/save';
import { Dialogue } from '../ui/dialogue';
import { Menu, type MenuItem } from '../ui/menu';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import { ADVANCE, LINE_HEIGHT } from '../ui/font-data';
import { COMMANDS, MESSAGES, availability, npcInFront, openDoor, search, stairsNearby, useItem, type CommandId } from '../world/interactions';
import type { ExitDef } from '../world/level';
import { OPPOSITE, advanceStep, createWalker, tryStartMove, type Walker } from '../world/movement';
import { World } from '../world/world';
import type { GameContext } from './context';

const FADE_TICKS = 15;
const DIALOGUE_BOX = { x: 8, y: 168, w: 304, h: 64 };
const DIALOGUE_OPTIONS = { maxChars: 44, maxLines: 3 };

type Mode =
  | { kind: 'explore' }
  | { kind: 'menu'; menu: Menu<CommandId> }
  | { kind: 'status'; parent: Menu<CommandId> }
  | { kind: 'items'; parent: Menu<CommandId>; menu: Menu<string> }
  | { kind: 'dialogue'; dialogue: Dialogue }
  | { kind: 'fade'; phase: 'out' | 'in'; t: number; exit: ExitDef };

/** Exploration d'une carte : déplacement, menu de commandes, dialogues, coffres, portes, escaliers. */
export class GameScene implements Scene {
  private world: World;
  private walker: Walker;
  private mode: Mode = { kind: 'explore' };
  private confirmBuffered = false;

  constructor(
    private readonly ctx: GameContext,
    private readonly state: GameState,
  ) {
    this.world = new World(getLevel(state.mapId), state);
    this.walker = createWalker(state.x, state.y, state.facing);
  }

  update(input: Input): void {
    switch (this.mode.kind) {
      case 'explore':
        this.updateExplore(input);
        break;
      case 'menu':
        this.updateMenu(input, this.mode);
        break;
      case 'status':
        if (input.pressed('confirm') || input.pressed('cancel')) this.mode = { kind: 'menu', menu: this.mode.parent };
        break;
      case 'items':
        this.updateItems(input, this.mode);
        break;
      case 'dialogue':
        this.mode.dialogue.update();
        if (input.pressed('confirm')) this.mode.dialogue.confirm();
        if (this.mode.dialogue.phase === 'closed') this.mode = { kind: 'explore' };
        break;
      case 'fade':
        this.updateFade(this.mode);
        break;
    }
  }

  // --- exploration -------------------------------------------------------------------------

  private updateExplore(input: Input): void {
    if (input.pressed('confirm')) this.confirmBuffered = true;
    if (this.walker.moving && advanceStep(this.walker)) this.onStepFinished();
    this.syncState();
    if (this.mode.kind !== 'explore' || this.walker.moving) return;

    if (this.confirmBuffered) {
      this.confirmBuffered = false;
      this.openMenu();
      return;
    }
    const dir = input.heldDirection();
    if (dir) {
      tryStartMove(this.walker, dir, (x, y) => this.world.isBlocked(x, y));
      this.syncState();
    }
  }

  /**
   * Hook « fin de pas » : appelé à chaque case atteinte. v0 : déclenche les escaliers.
   * Les futures rencontres aléatoires s'y brancheront (tirage par pas, sauf sur escalier).
   */
  private onStepFinished(): void {
    const exit = this.world.exitAt(this.walker.x, this.walker.y);
    if (exit) this.mode = { kind: 'fade', phase: 'out', t: 0, exit };
  }

  private syncState(): void {
    this.state.x = this.walker.x;
    this.state.y = this.walker.y;
    this.state.facing = this.walker.facing;
  }

  private autosave(): void {
    this.syncState();
    writeSave(this.ctx.storage, this.state);
  }

  // --- menu de commandes -------------------------------------------------------------------

  private openMenu(): void {
    const can = availability(this.world, this.state);
    const items: MenuItem<CommandId>[] = COMMANDS.map((c) => ({ id: c.id, label: c.label, enabled: can[c.id] }));
    this.autosave(); // position stable : bon moment pour sauvegarder
    this.mode = { kind: 'menu', menu: new Menu(items) };
  }

  private updateMenu(input: Input, mode: { menu: Menu<CommandId> }): void {
    if (input.pressed('up')) mode.menu.move(-1);
    if (input.pressed('down')) mode.menu.move(1);
    if (input.pressed('cancel')) this.mode = { kind: 'explore' };
    else if (input.pressed('confirm') && mode.menu.selected) this.runCommand(mode.menu.selected.id, mode.menu);
  }

  private runCommand(id: CommandId, parent: Menu<CommandId>): void {
    const { state, world } = this;
    switch (id) {
      case 'talk': {
        const npc = npcInFront(world, state);
        if (!npc) return this.say(MESSAGES.nobody);
        npc.facing = OPPOSITE[state.facing]; // le PNJ se tourne vers le héros
        return this.say(npc.dialogue);
      }
      case 'status':
        this.mode = { kind: 'status', parent };
        return;
      case 'items': {
        if (state.inventory.length === 0) return this.say(MESSAGES.emptyBag);
        const items = state.inventory.map((e) => ({ id: e.id, label: `${getItem(e.id).name} ×${e.qty}`, enabled: true }));
        this.mode = { kind: 'items', parent, menu: new Menu(items) };
        return;
      }
      case 'search': {
        const message = search(world, state, getItem);
        this.autosave();
        return this.say(message);
      }
      case 'door': {
        const message = openDoor(world, state, getItem);
        this.autosave();
        return this.say(message);
      }
      case 'stairs': {
        const exit = stairsNearby(world, state);
        if (!exit) return this.say(MESSAGES.noStairs);
        this.mode = { kind: 'fade', phase: 'out', t: 0, exit };
        return;
      }
    }
  }

  private updateItems(input: Input, mode: { parent: Menu<CommandId>; menu: Menu<string> }): void {
    if (input.pressed('up')) mode.menu.move(-1);
    if (input.pressed('down')) mode.menu.move(1);
    if (input.pressed('cancel')) this.mode = { kind: 'menu', menu: mode.parent };
    else if (input.pressed('confirm') && mode.menu.selected) {
      const message = useItem(this.state, mode.menu.selected.id, getItem);
      this.autosave();
      this.say(message);
    }
  }

  private say(text: string): void {
    this.mode = { kind: 'dialogue', dialogue: new Dialogue(text, DIALOGUE_OPTIONS) };
  }

  // --- changement de carte -----------------------------------------------------------------

  private updateFade(mode: { phase: 'out' | 'in'; t: number; exit: ExitDef }): void {
    mode.t++;
    if (mode.t < FADE_TICKS) return;
    if (mode.phase === 'out') {
      const { exit } = mode;
      Object.assign(this.state, { mapId: exit.to, x: exit.arriveX, y: exit.arriveY, facing: exit.facing });
      this.world = new World(getLevel(exit.to), this.state);
      this.walker = createWalker(exit.arriveX, exit.arriveY, exit.facing);
      this.autosave();
      mode.phase = 'in';
      mode.t = 0;
    } else {
      this.mode = { kind: 'explore' };
    }
  }

  // --- rendu -------------------------------------------------------------------------------

  render(c: CanvasRenderingContext2D): void {
    drawWorld(c, this.ctx.assets, this.world, this.walker);
    const mode = this.mode;
    switch (mode.kind) {
      case 'menu':
        this.drawMenu(c, mode.menu);
        break;
      case 'status':
        this.drawMenu(c, mode.parent);
        this.drawStatus(c);
        break;
      case 'items':
        this.drawMenu(c, mode.parent);
        this.drawItems(c, mode.menu);
        break;
      case 'dialogue':
        this.drawDialogue(c, mode.dialogue);
        break;
      case 'fade': {
        const alpha = mode.phase === 'out' ? mode.t / FADE_TICKS : 1 - mode.t / FADE_TICKS;
        c.fillStyle = `rgba(0,0,0,${Math.min(Math.max(alpha, 0), 1)})`;
        c.fillRect(0, 0, SCREEN_W, SCREEN_H);
        break;
      }
      case 'explore':
        break;
    }
  }

  private drawMenu(c: CanvasRenderingContext2D, menu: Menu<CommandId>): void {
    const x = 8;
    const y = 8;
    drawWindow(c, x, y, 84, 16 + menu.items.length * LINE_HEIGHT + 4);
    menu.items.forEach((item, i) => {
      const ty = y + 10 + i * LINE_HEIGHT;
      if (i === menu.index) drawText(c, '▶', x + 8, ty);
      drawText(c, item.label, x + 8 + ADVANCE * 2, ty, item.enabled ? COLORS.text : COLORS.disabled);
    });
  }

  private drawStatus(c: CanvasRenderingContext2D): void {
    const { hero } = this.state;
    const x = 100;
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
    const x = 100;
    const y = 8;
    drawWindow(c, x, y, 200, 16 + menu.items.length * LINE_HEIGHT + 4);
    menu.items.forEach((item, i) => {
      const ty = y + 10 + i * LINE_HEIGHT;
      if (i === menu.index) drawText(c, '▶', x + 8, ty);
      drawText(c, item.label, x + 8 + ADVANCE * 2, ty);
    });
  }

  private drawDialogue(c: CanvasRenderingContext2D, dialogue: Dialogue): void {
    const { x, y, w, h } = DIALOGUE_BOX;
    drawWindow(c, x, y, w, h);
    dialogue.visibleLines().forEach((line, i) => drawText(c, line, x + 16, y + 12 + i * LINE_HEIGHT));
    if (dialogue.arrowVisible) drawText(c, '▼', x + w - 20, y + h - 14);
  }
}
