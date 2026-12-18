import { SCREEN_H, SCREEN_W } from '../core/constants';
import type { Input } from '../core/input';
import type { Scene } from '../core/scene';
import { AMBUSH_INTRO, characterInfo, createAmbush, createScriptedBattle } from '../battle-data';
import { LEVELS, getBook, getItem, getLevel } from '../content';
import { Book } from '../engine/book';
import { ScriptRunner, type Effect } from '../engine/runner';
import type { Command, ScriptRef } from '../engine/types';
import { backgroundFor } from '../render/battle-backdrop';
import { drawWorld } from '../render/world-renderer';
import type { GameState } from '../state/game-state';
import { restoreCheckpoint, takeCheckpoint, type Checkpoint } from '../state/checkpoint';
import { progressSignature, type SavedCheckpoints } from '../state/slots';
import { Dialogue } from '../ui/dialogue';
import { drawHint } from '../ui/hint';
import { drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import { LINE_HEIGHT } from '../ui/font-data';
import { cameraOffset } from '../world/camera';
import { interactionEvent, materialOfLayers } from '../audio/events';
import { MUSIC_PLAN, battleTheme, mapTheme } from '../audio/music-plan';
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
import { MinigameScene } from './minigame-scene';

const FADE_TICKS = 15;
const DIALOGUE_BOX = { x: 8, y: 168, w: 304, h: 64 };
/** Case de la nef de l'abbaye qui déclenche l'embuscade de démonstration (une seule fois par scène). */
export const AMBUSH_TRIGGER = { mapId: 'sandbox_abbaye', x: 11, y: 10 } as const;
const DIALOGUE_OPTIONS = { maxChars: 44, maxLines: 3 };
/** Pas sans rencontre aléatoire après l'arrivée sur une carte ou la fin d'un combat. */
export const SAFE_STEPS = 6;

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
  private book: Book | undefined;
  /** Points de reprise après une défaite (en mémoire seulement) : début de la scène en cours, dernier `sv_…` du chapitre. */
  private sceneStart: Checkpoint;
  private lastSv: Checkpoint | undefined;
  /** Vrai tant que les scripts d'arrivée sur la carte n'ont pas été joués. */
  private pendingEnter = true;
  private safeSteps = SAFE_STEPS;
  /** Musique de la scène (thème de la carte ou commande `music`) : reprise après un combat ; `undefined` = silence. */
  private sceneTheme: string | undefined;
  /** Compte à rebours en cours (en mémoire seulement) : ticks restants, au plus un à la fois. */
  private timer: { left: number; label: string; onExpire: readonly Command[] } | undefined;

  /** `companions` : compagnons présents à l'embuscade de démonstration (Guilhem seul par défaut). */
  constructor(
    private readonly ctx: GameContext,
    private readonly state: GameState,
    private readonly companions: readonly string[] = [],
    /** Générateur des rencontres aléatoires, [0, 1) (injecté en test). */
    private readonly rng: () => number = Math.random,
    /** Points de reprise lus dans une sauvegarde (partie chargée). */
    checkpoints?: SavedCheckpoints,
  ) {
    this.book = state.chapter ? new Book(getBook(state.chapter), state) : undefined;
    this.world = this.loadMap(state.mapId);
    this.walker = createWalker(state.x, state.y, state.facing);
    this.savedSignature = progressSignature(state);
    this.sceneStart = checkpoints?.sceneStart ? takeCheckpoint(checkpoints.sceneStart) : takeCheckpoint(state);
    if (checkpoints?.lastSv) this.lastSv = takeCheckpoint(checkpoints.lastSv);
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
        else if (outcome?.kind === 'load') this.ctx.openGame(outcome.state, outcome.checkpoints);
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
    if (this.timer && this.tickTimer()) return;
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

  /** Décompte le minuteur ; renvoie vrai quand il expire et lance son script. */
  private tickTimer(): boolean {
    const t = this.timer;
    if (!t) return false;
    t.left = Math.max(0, t.left - 1);
    if (t.left > 0 || this.walker.moving) return false;
    this.timer = undefined;
    this.startScript(t.onExpire);
    return true;
  }

  /** Secondes restantes du minuteur (undefined sans minuteur). */
  get timerSeconds(): number | undefined {
    return this.timer ? Math.ceil(this.timer.left / 60) : undefined;
  }

  /**
   * Hook « fin de pas » : appelé à chaque case atteinte. v0 : déclenche les escaliers.
   * Les futures rencontres aléatoires s'y brancheront (tirage par pas, sauf sur escalier).
   */
  private onStepFinished(): void {
    const exit = this.world.exitAt(this.walker.x, this.walker.y);
    if (exit && LEVELS.has(exit.to)) {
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
    if (this.safeSteps > 0) this.safeSteps--;
    else {
      const found = this.book?.rollEncounter(this.state.mapId, this.walker.x, this.walker.y, this.rng);
      if (found) {
        this.startEncounter(found.enemies, found.zone.intro);
        return;
      }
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
    const endMusic = this.startBattleMusic(battle.enemies.map((e) => e.id));
    this.ctx.stack.push(
      new BattleScene(
        this.ctx,
        battle,
        this.state,
        (result) => {
          endMusic(result.outcome);
          this.afterBattle(result);
        },
        AMBUSH_INTRO,
        { background: backgroundFor(this.state.mapId) },
      ),
    );
  }

  /** Rencontre aléatoire : fuite possible, butin d'objets ; une défaite remet l'équipe sur pied sans autre pénalité. */
  startEncounter(enemies: readonly string[], intro = 'Des ennemis surgissent !'): void {
    this.safeSteps = SAFE_STEPS;
    this.syncState();
    const battle = createScriptedBattle(this.state, enemies, { canFlee: true, drops: true });
    const endMusic = this.startBattleMusic(enemies);
    const onEnd = (r: BattleResult) => {
      this.safeSteps = SAFE_STEPS;
      endMusic(r.outcome);
      if (r.outcome !== 'defeat') return;
      for (const m of [this.state.hero, ...this.state.companions]) {
        m.hp = m.maxHp;
        m.mp = m.maxMp;
      }
      this.say("L'équipe reprend connaissance au bord de la route, sonnée mais vivante.");
    };
    this.ctx.stack.push(new BattleScene(this.ctx, battle, this.state, onEnd, intro, { partyRewards: true, background: backgroundFor(this.state.mapId) }));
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
      checkpoints: () => ({ sceneStart: this.sceneStart.state, ...(this.lastSv ? { lastSv: this.lastSv.state } : {}) }),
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
    this.safeSteps = SAFE_STEPS;
    const theme = mapTheme(this.state.chapter, mapId);
    if (theme) this.setSceneTheme(theme);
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

  private setSceneTheme(theme: string | undefined): void {
    this.sceneTheme = theme;
    if (theme) this.ctx.audio.playMusic(theme);
    else this.ctx.audio.stopMusic();
  }

  /**
   * Lance le thème d'un combat et renvoie le rappel de fin : jingle de victoire puis thème de la scène ; reprise du thème de la scène
   * après une fuite ou une défaite ; rien entre deux phases d'un boss (le combat suivant choisit son thème) ni quand la défaite relance le combat.
   */
  private startBattleMusic(enemies: readonly string[], explicit?: string, retries = false): (outcome: BattleResult['outcome']) => void {
    const { audio } = this.ctx;
    audio.playMusic(battleTheme({ chapter: this.state.chapter, mapId: this.state.mapId, enemies, ...(explicit ? { explicit } : {}) }));
    return (outcome) => {
      if (outcome === 'phase' || (outcome === 'defeat' && retries)) return;
      if (outcome === 'victory') audio.playJingle(MUSIC_PLAN.jingles.victory, { then: this.sceneTheme ?? null });
      else if (this.sceneTheme) audio.playMusic(this.sceneTheme);
      else audio.stopMusic();
    };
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
        this.sceneStart = takeCheckpoint(this.state);
      },
      music: (e) => this.setSceneTheme(e.track),
      minigame: (e, done) => this.ctx.stack.push(new MinigameScene(this.ctx, e.game, done)),
      timer: (e) => {
        this.timer = { left: Math.round(e.seconds * 60), label: e.label, onExpire: e.onExpire };
      },
      timerStop: () => {
        this.timer = undefined;
      },
      chapter: (e) => this.enterChapter(e.id),
      npc: (e) => this.applyNpcEffect(e),
      battle: (e, done) => this.startScriptedBattle(e, done),
      save: (_e, done) => {
        this.lastSv = takeCheckpoint(this.state);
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

  private startScriptedBattle(e: Extract<Effect, { kind: 'battle' }>, done: (outcome: 'victory' | 'defeat' | 'flee' | 'phase', bossHp?: number) => void): void {
    this.syncState();
    const battle = createScriptedBattle(this.state, e.enemies, {
      canFlee: e.canFlee,
      drops: e.drops,
      ...(e.enemyHp !== undefined ? { enemyHp: e.enemyHp } : {}),
      ...(e.atkMult !== undefined ? { atkMult: e.atkMult } : {}),
      ...(e.defMult !== undefined ? { defMult: e.defMult } : {}),
      ...(e.phase ? { phase: e.phase } : {}),
    });
    const options = { partyRewards: true, background: backgroundFor(this.state.mapId, e.background), ...(e.noFleeMessage ? { noFleeMessage: e.noFleeMessage } : {}) };
    const endMusic = this.startBattleMusic(e.enemies, e.music, e.onDefeat === 'retry');
    const onEnd = (r: BattleResult) => {
      endMusic(r.outcome);
      if (r.outcome === 'defeat' && e.onDefeat === 'checkpoint') this.returnToCheckpoint();
      else done(r.outcome === 'victory' ? 'victory' : r.outcome === 'defeat' ? 'defeat' : r.outcome === 'phase' ? 'phase' : 'flee', r.bossHp);
    };
    this.ctx.stack.push(new BattleScene(this.ctx, battle, this.state, onEnd, e.intro, options));
  }

  /** Défaite : retour au dernier point `sv_…` du chapitre, sinon au début de la scène ; l'équipe est soignée. */
  private returnToCheckpoint(): void {
    const useSave = this.lastSv !== undefined && this.lastSv.state.chapter === this.state.chapter;
    this.timer = undefined;
    restoreCheckpoint(this.state, useSave && this.lastSv ? this.lastSv : this.sceneStart);
    this.world = this.loadMap(this.state.mapId);
    this.walker = createWalker(this.state.x, this.state.y, this.state.facing);
    this.pendingEnter = !useSave;
    this.sceneStart = takeCheckpoint(this.state);
    this.say(useSave ? 'Battus, les compagnons se réveillent au dernier point sûr, soignés.' : 'Battus, les compagnons se réveillent au début de la scène, soignés.');
  }

  /** Enchaînement de chapitre : la partie continue à la carte de départ du nouveau livre. */
  private enterChapter(id: string): void {
    const book = getBook(id);
    this.state.chapter = id;
    this.book = new Book(book, this.state);
    this.state.flags.delete('done_start');
    const { spawn } = getLevel(book.start.map);
    Object.assign(this.state, { mapId: book.start.map, x: spawn.x, y: spawn.y, facing: 'down' });
    this.world = this.loadMap(book.start.map);
    this.walker = createWalker(spawn.x, spawn.y, 'down');
    this.pendingEnter = true;
    this.lastSv = undefined;
    this.sceneStart = takeCheckpoint(this.state);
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
      this.sceneStart = takeCheckpoint(this.state);
      mode.phase = 'in';
      mode.t = 0;
    } else {
      this.mode = { kind: 'explore' };
    }
  }

  // --- rendu -------------------------------------------------------------------------------

  render(c: CanvasRenderingContext2D): void {
    drawWorld(c, this.ctx.assets, this.world, this.walker, this.state.team?.[0] ?? undefined);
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
    if (this.timer) this.drawTimer(c);
  }

  private drawTimer(c: CanvasRenderingContext2D): void {
    const s = Math.max(0, Math.ceil((this.timer?.left ?? 0) / 60));
    const text = `${this.timer?.label ?? ''} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    drawWindow(c, 8, 8, textWidth(text) + 16, 22);
    drawText(c, text, 16, 14, s <= 10 ? '#ff6060' : '#ffffff');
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
