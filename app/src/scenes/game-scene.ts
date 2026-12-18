import { SCREEN_H, SCREEN_W } from '../core/constants';
import type { Input } from '../core/input';
import type { Scene } from '../core/scene';
import { AMBUSH_INTRO, characterInfo, createAmbush, createScriptedBattle } from '../battle-data';
import { getBook, getItem, getLevel } from '../content';
import { Book } from '../engine/book';
import { ScriptRunner, type Effect } from '../engine/runner';
import type { Command, ScriptRef } from '../engine/types';
import { drawWorld } from '../render/world-renderer';
import type { GameState } from '../state/game-state';
import { progressSignature } from '../state/slots';
import { Dialogue } from '../ui/dialogue';
import { drawHint } from '../ui/hint';
import { drawText } from '../ui/text';
import { drawWindow } from '../ui/window';
import { LINE_HEIGHT } from '../ui/font-data';
import { cameraOffset } from '../world/camera';
import { interactionEvent, materialOfLayers } from '../audio/events';
import { tileName } from '../world/tilesets';
import { countItem } from '../state/game-state';
import { contextLabel, interact, resolveContext } from '../world/interactions';
import type { ExitDef } from '../world/level';
import { OPPOSITE, advanceStep, createWalker, front, pixelPosition, tryStartMove, type Walker } from '../world/movement';
import { ScriptPlayer, type ScriptHost } from './script-player';
import { World } from '../world/world';
import type { GameContext } from './context';
import { BattleScene, type BattleResult } from './battle-scene';
import { PauseMenu, type PauseDeps } from './pause-menu';

const FADE_TICKS = 15;
const DIALOGUE_BOX = { x: 8, y: 168, w: 304, h: 64 };
/** Case de la nef de l'abbaye qui déclenche l'embuscade de démonstration (une seule fois par scène). */
export const AMBUSH_TRIGGER = { mapId: 'sandbox_abbaye', x: 11, y: 10 } as const;
const DIALOGUE_OPTIONS = { maxChars: 44, maxLines: 3 };

type Mode =
  | { kind: 'explore' }
  | { kind: 'menu'; menu: PauseMenu }
  | { kind: 'dialogue'; dialogue: Dialogue }
  | { kind: 'script'; player: ScriptPlayer }
  | { kind: 'save'; menu: PauseMenu; player: ScriptPlayer; done: (saved: boolean) => void }
  | { kind: 'fade'; phase: 'out' | 'in'; t: number; exit: ExitDef };

/** Exploration d'une carte : déplacement, action contextuelle (A), menu (Échap/M/X), dialogues, escaliers. */
export class GameScene implements Scene {
  private world: World;
  private walker: Walker;
  private mode: Mode = { kind: 'explore' };
  private confirmBuffered = false;
  private menuBuffered = false;
  /** Signature de la progression à la dernière sauvegarde ou au dernier chargement. */
  private savedSignature: string;
  private ambushDone = false;
  /** Livre du chapitre en cours (absent en sandbox). */
  private readonly book: Book | undefined;
  /** Vrai tant que les scripts d'arrivée sur la carte n'ont pas été joués. */
  private pendingEnter = true;

  /** `companions` : compagnons présents à l'embuscade de démonstration (Guilhem seul par défaut). */
  constructor(
    private readonly ctx: GameContext,
    private readonly state: GameState,
    private readonly companions: readonly string[] = [],
  ) {
    this.book = state.chapter ? new Book(getBook(state.chapter), state) : undefined;
    this.world = this.loadMap(state.mapId);
    this.walker = createWalker(state.x, state.y, state.facing);
    this.savedSignature = progressSignature(state);
  }

  get currentMode(): Mode['kind'] {
    return this.mode.kind;
  }

  update(input: Input): void {
    this.state.playTicks++;
    switch (this.mode.kind) {
      case 'explore':
        this.updateExplore(input);
        break;
      case 'menu': {
        const outcome = this.mode.menu.update(input);
        if (outcome?.kind === 'close') this.mode = { kind: 'explore' };
        else if (outcome?.kind === 'say') this.say(outcome.text);
        else if (outcome?.kind === 'load') this.ctx.openGame(outcome.state);
        else if (outcome?.kind === 'quit') this.ctx.openTitle();
        break;
      }
      case 'script':
        this.mode.player.update(input);
        if (this.mode.player.finished) this.endScript();
        break;
      case 'save':
        this.updateSave(this.mode, input);
        break;
      case 'dialogue':
        for (let i = this.mode.dialogue.update(); i > 0; i--) this.ctx.audio.emit({ kind: 'textBlip' });
        if (input.pressed('confirm')) {
          const result = this.mode.dialogue.confirm();
          if (result === 'page' || result === 'close') this.ctx.audio.emit({ kind: 'textAdvance' });
        }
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
    if (input.pressed('menu')) this.menuBuffered = true;
    if (this.walker.moving && advanceStep(this.walker)) this.onStepFinished();
    this.syncState();
    if (this.mode.kind !== 'explore' || this.walker.moving) return;
    if (this.pendingEnter && this.playEnterScripts()) return;

    // Les appuis pendant un pas sont gardés en mémoire et traités à l'arrêt, à la case.
    if (this.menuBuffered) {
      this.confirmBuffered = this.menuBuffered = false;
      this.ctx.audio.emit({ kind: 'menuOpen' });
      this.mode = { kind: 'menu', menu: new PauseMenu(this.pauseDeps()) };
      return;
    }
    if (this.confirmBuffered) {
      this.confirmBuffered = false;
      if (this.playScriptedInteraction()) return;
      const context = resolveContext(this.world, this.state);
      const hasKey = context.kind === 'door' && countItem(this.state, context.keyId) > 0;
      const message = interact(this.world, this.state, getItem);
      if (message !== undefined) {
        const event = interactionEvent(context.kind, hasKey);
        if (event) this.ctx.audio.emit(event);
        this.say(message);
        return;
      }
    }
    const dir = input.heldDirection();
    if (dir) {
      const ahead = front(this.walker.x, this.walker.y, dir);
      const guard = this.book?.guardAt(this.state.mapId, ahead.x, ahead.y);
      const result = tryStartMove(this.walker, dir, (x, y) => this.world.isBlocked(x, y));
      if (result === 'blocked' || result === 'turned') this.ctx.audio.emit({ kind: 'bump' });
      this.syncState();
      if (result === 'blocked' && guard) this.startScript(guard.blocked);
    }
  }

  /**
   * Hook « fin de pas » : appelé à chaque case atteinte. v0 : déclenche les escaliers.
   * Les futures rencontres aléatoires s'y brancheront (tirage par pas, sauf sur escalier).
   */
  private onStepFinished(): void {
    const exit = this.world.exitAt(this.walker.x, this.walker.y);
    if (exit) {
      this.ctx.audio.emit({ kind: 'stairs' });
      this.mode = { kind: 'fade', phase: 'out', t: 0, exit };
      return;
    }
    const trigger = this.book?.triggerAt(this.state.mapId, this.walker.x, this.walker.y);
    if (trigger) {
      this.book?.claim(trigger.id, trigger.once);
      this.startScript(trigger.run);
      return;
    }
    if (this.shouldAmbush()) {
      this.startAmbush();
      return;
    }
    const material = materialOfLayers(this.world.layersAt(this.walker.x, this.walker.y), (l) => tileName(l.sheet, l.index));
    this.ctx.audio.emit({ kind: 'step', material });
  }

  private shouldAmbush(): boolean {
    return !this.ambushDone && this.state.mapId === AMBUSH_TRIGGER.mapId && this.walker.x === AMBUSH_TRIGGER.x && this.walker.y === AMBUSH_TRIGGER.y;
  }

  /** Empile le combat de démonstration ; au retour, une défaite remet Guilhem sur pied (pas de point de sauvegarde en sandbox). */
  startAmbush(): void {
    this.ambushDone = true;
    this.syncState();
    const battle = createAmbush(this.state, this.companions);
    this.ctx.stack.push(new BattleScene(this.ctx, battle, this.state, (result) => this.afterBattle(result), AMBUSH_INTRO));
  }

  private afterBattle(result: BattleResult): void {
    if (result.outcome !== 'defeat') return;
    this.state.hero.hp = this.state.hero.maxHp;
    this.state.hero.mp = this.state.hero.maxMp;
    this.say('Guilhem reprend connaissance, sonné. Les coupe-jarrets ont disparu avec leur butin... mais il a gardé ses deniers.');
  }

  private syncState(): void {
    this.state.x = this.walker.x;
    this.state.y = this.walker.y;
    this.state.facing = this.walker.facing;
  }

  private pauseDeps(): PauseDeps {
    return {
      state: this.state,
      audio: this.ctx.audio,
      storage: this.ctx.storage,
      now: this.ctx.now,
      hasUnsavedProgress: () => progressSignature(this.state) !== this.savedSignature,
      markSaved: () => {
        this.savedSignature = progressSignature(this.state);
      },
    };
  }

  private say(text: string): void {
    this.mode = { kind: 'dialogue', dialogue: new Dialogue(text, DIALOGUE_OPTIONS) };
  }

  // --- scripts de chapitre -----------------------------------------------------------------

  /** Charge la carte, y ajoute les PNJ du livre, applique leur visibilité et les gardes. */
  private loadMap(mapId: string): World {
    const world = new World(getLevel(mapId), this.state);
    const { book } = this;
    if (book) {
      for (const n of book.addedNpcs(mapId)) {
        world.addNpc({ id: n.id, x: n.at[0], y: n.at[1], sprite: n.sprite, facing: n.facing ?? 'down', dialogue: n.dialogue ?? '...' });
      }
      world.syncNpcs((id) => book.npcVisible(mapId, id));
      world.blocker = (x, y) => book.guardAt(this.state.mapId, x, y) !== undefined;
    }
    return world;
  }

  private refreshNpcs(): void {
    this.world.syncNpcs((id) => this.book?.npcVisible(this.state.mapId, id) ?? true);
  }

  private scriptDeps() {
    return {
      itemName: (id: string) => getItem(id).name,
      characterName: (id: string) => characterInfo(id).name,
      companionBase: (id: string) => characterInfo(id).base,
    };
  }

  /** Joue un script du livre ; la scène revient à l'exploration quand il se termine. */
  startScript(ref: ScriptRef): void {
    if (!this.book) return;
    this.syncState();
    const runner = new ScriptRunner(this.state, this.book.data, this.scriptDeps(), ref);
    const player: ScriptPlayer = new ScriptPlayer(runner, this.scriptHost(() => player), this.ctx.audio);
    this.mode = { kind: 'script', player };
  }

  private endScript(): void {
    this.mode = { kind: 'explore' };
    this.refreshNpcs();
    this.confirmBuffered = this.menuBuffered = false;
  }

  /** Scripts d'arrivée (ouverture du chapitre, puis hooks de la carte) joués d'une traite. Renvoie vrai si un script démarre. */
  private playEnterScripts(): boolean {
    this.pendingEnter = false;
    const { book } = this;
    if (!book) return false;
    const cmds: Command[] = [];
    const add = (ref: ScriptRef) => (typeof ref === 'string' ? cmds.push({ op: 'run', script: ref }) : cmds.push(...ref));
    const { start } = book.data;
    if (start.script !== undefined && !this.state.flags.has('done_start')) {
      this.state.flags.add('done_start');
      add(start.script);
    }
    for (const hook of book.enterHooks(this.state.mapId)) {
      book.claim(hook.id, hook.once);
      add(hook.run);
    }
    if (cmds.length === 0) return false;
    this.startScript(cmds);
    return true;
  }

  private hasScriptedCell(): boolean {
    const t = front(this.state.x, this.state.y, this.state.facing);
    return this.book?.cell(this.state.mapId, t.x, t.y) !== undefined;
  }

  /** Dialogue de PNJ ou fouille de case définis par le livre : ils remplacent l'interaction par défaut. */
  private playScriptedInteraction(): boolean {
    const { book } = this;
    if (!book) return false;
    const t = front(this.state.x, this.state.y, this.state.facing);
    const npc = this.world.npcAt(t.x, t.y);
    if (npc) {
      const talk = book.talk(this.state.mapId, npc.id);
      if (talk === undefined) return false;
      npc.facing = OPPOSITE[this.state.facing];
      this.startScript(talk);
      return true;
    }
    const cell = book.cell(this.state.mapId, t.x, t.y);
    if (!cell) return false;
    this.startScript(cell.run);
    return true;
  }

  private scriptHost(player: () => ScriptPlayer): ScriptHost {
    return {
      teleport: (e) => {
        Object.assign(this.state, { mapId: e.map, x: e.x, y: e.y, facing: e.facing ?? this.state.facing });
        this.world = this.loadMap(e.map);
        this.walker = createWalker(e.x, e.y, this.state.facing);
        this.pendingEnter = true;
      },
      npc: (e) => this.applyNpcEffect(e),
      battle: (e, done) => this.startScriptedBattle(e, done),
      save: (_e, done) => {
        this.mode = { kind: 'save', menu: new PauseMenu(this.pauseDeps(), 'save'), player: player(), done };
      },
    };
  }

  private applyNpcEffect(e: Extract<Effect, { kind: 'npc' }>): void {
    this.refreshNpcs();
    const npc = this.world.npcById(e.id);
    if (!npc) return;
    if (e.at) [npc.x, npc.y] = e.at;
    if (e.facing) npc.facing = e.facing;
  }

  private startScriptedBattle(e: Extract<Effect, { kind: 'battle' }>, done: (outcome: 'victory' | 'defeat' | 'flee') => void): void {
    this.syncState();
    const battle = createScriptedBattle(this.state, e.enemies, { canFlee: e.canFlee, drops: e.drops });
    const options = { partyRewards: true, ...(e.noFleeMessage ? { noFleeMessage: e.noFleeMessage } : {}) };
    const onEnd = (r: BattleResult) => done(r.outcome === 'victory' ? 'victory' : r.outcome === 'defeat' ? 'defeat' : 'flee');
    this.ctx.stack.push(new BattleScene(this.ctx, battle, this.state, onEnd, e.intro, options));
  }

  private updateSave(mode: Extract<Mode, { kind: 'save' }>, input: Input): void {
    const outcome = mode.menu.update(input);
    if (!outcome) return;
    if (outcome.kind !== 'close' && outcome.kind !== 'say') return;
    this.mode = { kind: 'script', player: mode.player };
    mode.done(outcome.kind === 'say');
  }

  // --- changement de carte -----------------------------------------------------------------

  private updateFade(mode: { phase: 'out' | 'in'; t: number; exit: ExitDef }): void {
    mode.t++;
    if (mode.t < FADE_TICKS) return;
    if (mode.phase === 'out') {
      const { exit } = mode;
      Object.assign(this.state, { mapId: exit.to, x: exit.arriveX, y: exit.arriveY, facing: exit.facing });
      this.world = this.loadMap(exit.to);
      this.walker = createWalker(exit.arriveX, exit.arriveY, exit.facing);
      this.pendingEnter = true;
      mode.phase = 'in';
      mode.t = 0;
    } else {
      this.mode = { kind: 'explore' };
    }
  }

  // --- rendu -------------------------------------------------------------------------------

  render(c: CanvasRenderingContext2D): void {
    drawWorld(c, this.ctx.assets, this.world, this.walker);
    if (this.state.flags.has('env_night')) {
      c.fillStyle = 'rgba(8,10,48,0.5)';
      c.fillRect(0, 0, SCREEN_W, SCREEN_H);
    }
    const mode = this.mode;
    switch (mode.kind) {
      case 'script':
        mode.player.render(c);
        break;
      case 'save':
        mode.menu.render(c);
        break;
      case 'menu':
        mode.menu.render(c);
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
        this.drawContextHint(c);
        break;
    }
  }

  /** Indice discret (« ▶ Parler »…) au-dessus du héros arrêté devant quelque chose d'actionnable. */
  private drawContextHint(c: CanvasRenderingContext2D): void {
    if (this.walker.moving) return;
    const label = this.hasScriptedCell() ? 'Fouiller' : contextLabel(resolveContext(this.world, this.state));
    if (label === undefined) return;
    const { px, py } = pixelPosition(this.walker);
    const { cx, cy } = cameraOffset(px, py, this.world.level.width, this.world.level.height);
    drawHint(c, label, px - cx, py - cy);
  }

  private drawDialogue(c: CanvasRenderingContext2D, dialogue: Dialogue): void {
    const { x, y, w, h } = DIALOGUE_BOX;
    drawWindow(c, x, y, w, h);
    dialogue.visibleLines().forEach((line, i) => drawText(c, line, x + 16, y + 12 + i * LINE_HEIGHT));
    if (dialogue.arrowVisible) drawText(c, '▼', x + w - 20, y + h - 14);
  }
}
