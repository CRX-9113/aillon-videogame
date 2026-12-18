import { SCREEN_H, SCREEN_W } from '../core/constants';
import type { Input } from '../core/input';
import type { Scene } from '../core/scene';
import { AMBUSH_INTRO, createAmbush } from '../battle-data';
import { getItem, getLevel } from '../content';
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
import { advanceStep, createWalker, pixelPosition, tryStartMove, type Walker } from '../world/movement';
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

  /** `companions` : compagnons présents à l'embuscade de démonstration (Guilhem seul par défaut). */
  constructor(
    private readonly ctx: GameContext,
    private readonly state: GameState,
    private readonly companions: readonly string[] = [],
  ) {
    this.world = new World(getLevel(state.mapId), state);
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

    // Les appuis pendant un pas sont gardés en mémoire et traités à l'arrêt, à la case.
    if (this.menuBuffered) {
      this.confirmBuffered = this.menuBuffered = false;
      this.ctx.audio.emit({ kind: 'menuOpen' });
      this.mode = { kind: 'menu', menu: new PauseMenu(this.pauseDeps()) };
      return;
    }
    if (this.confirmBuffered) {
      this.confirmBuffered = false;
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
      const result = tryStartMove(this.walker, dir, (x, y) => this.world.isBlocked(x, y));
      if (result === 'blocked' || result === 'turned') this.ctx.audio.emit({ kind: 'bump' });
      this.syncState();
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

  // --- changement de carte -----------------------------------------------------------------

  private updateFade(mode: { phase: 'out' | 'in'; t: number; exit: ExitDef }): void {
    mode.t++;
    if (mode.t < FADE_TICKS) return;
    if (mode.phase === 'out') {
      const { exit } = mode;
      Object.assign(this.state, { mapId: exit.to, x: exit.arriveX, y: exit.arriveY, facing: exit.facing });
      this.world = new World(getLevel(exit.to), this.state);
      this.walker = createWalker(exit.arriveX, exit.arriveY, exit.facing);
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
    const label = contextLabel(resolveContext(this.world, this.state));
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
