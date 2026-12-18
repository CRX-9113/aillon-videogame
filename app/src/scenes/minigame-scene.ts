import { SCREEN_H, SCREEN_W } from '../core/constants';
import type { Direction, Input } from '../core/input';
import {
  ARCHERY,
  ArcheryGame,
  DOSAGE_LABELS,
  DosageGame,
  RHYTHM,
  RhythmGame,
} from '../core/minigames';
import type { Scene } from '../core/scene';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import type { GameContext } from './context';

export type MinigameKind = 'rhythm' | 'archery' | 'dosage';

const ARROWS: Record<Direction, string> = { up: '↑', down: '↓', left: '←', right: '→' };
const DIRS: readonly Direction[] = ['up', 'down', 'left', 'right'];

const center = (c: CanvasRenderingContext2D, text: string, y: number, color: string = COLORS.text): void =>
  drawText(c, text, Math.floor((SCREEN_W - textWidth(text)) / 2), y, color);

/** Mini-jeux du chapitre 4 : s'empile sur l'exploration et rend `won` à `onEnd`. */
export class MinigameScene implements Scene {
  private rhythm = new RhythmGame();
  private readonly archery = new ArcheryGame();
  private readonly dosage = new DosageGame();
  private phase: 'intro' | 'play' | 'result' = 'intro';
  private message = '';
  private flash = 0;
  private finished = false;

  constructor(
    private readonly ctx: GameContext,
    private readonly kind: MinigameKind,
    private readonly onEnd: (won: boolean) => void,
  ) {}

  update(input: Input): void {
    if (this.finished) return;
    if (this.flash > 0) this.flash--;
    if (this.phase === 'intro') {
      if (input.pressed('confirm')) this.phase = 'play';
      return;
    }
    if (this.phase === 'result') {
      if (input.pressed('confirm')) this.close(this.kind === 'rhythm' ? this.rhythm.won : this.kind === 'archery' ? this.archery.won : true);
      return;
    }
    if (this.kind === 'rhythm') this.updateRhythm(input);
    else if (this.kind === 'archery') this.updateArchery(input);
    else this.updateDosage(input);
  }

  private close(won: boolean): void {
    this.finished = true;
    this.ctx.stack.pop();
    this.onEnd(won);
  }

  private updateRhythm(input: Input): void {
    const game = this.rhythm;
    const pressed = DIRS.find((d) => input.pressed(d)) ?? null;
    game.tick(pressed);
    if (!game.done) return;
    this.message = game.won ? 'Le public applaudit !' : 'Le public reste froid... on recommence !';
    // Pas d'échec définitif : un morceau raté se rejoue.
    if (game.won) this.phase = 'result';
    else this.restartRhythm();
  }

  private restartRhythm(): void {
    this.phase = 'intro';
    this.rhythm = new RhythmGame();
  }

  private updateArchery(input: Input): void {
    const game = this.archery;
    if (game.roundResult) {
      if (input.pressed('confirm')) {
        game.nextRound();
        if (game.won) {
          this.phase = 'result';
          this.message = 'Victoire au concours !';
        }
      }
      return;
    }
    game.tick();
    if (input.pressed('confirm')) {
      const points = game.shoot();
      this.flash = 20;
      this.message = points >= 10 ? 'Au centre !' : points > 0 ? `${points} points` : 'Dans le vide...';
    }
  }

  private updateDosage(input: Input): void {
    const game = this.dosage;
    if (input.pressed('up')) game.select(-1);
    else if (input.pressed('down')) game.select(1);
    else if (input.pressed('left')) game.adjust(-1);
    else if (input.pressed('right')) game.adjust(1);
    else if (input.pressed('confirm')) {
      if (game.test()) {
        this.phase = 'result';
        this.message = 'Le melange est parfait.';
      }
    }
  }

  // --- rendu -------------------------------------------------------------------------------

  render(c: CanvasRenderingContext2D): void {
    c.fillStyle = '#10142c';
    c.fillRect(0, 0, SCREEN_W, SCREEN_H);
    drawWindow(c, 8, 8, SCREEN_W - 16, SCREEN_H - 16);
    if (this.phase === 'intro') return this.drawIntro(c);
    if (this.kind === 'rhythm') this.drawRhythm(c);
    else if (this.kind === 'archery') this.drawArchery(c);
    else this.drawDosage(c);
    if (this.phase === 'result') {
      center(c, this.message, SCREEN_H - 40, COLORS.accent);
      center(c, 'A : continuer', SCREEN_H - 26);
    }
  }

  private drawIntro(c: CanvasRenderingContext2D): void {
    const lines: Record<MinigameKind, string[]> = {
      rhythm: ['Le spectacle', '', 'Appuyez sur la fleche indiquee', 'avant que le temps ne s\'ecoule.', `Reussissez ${RHYTHM.needed} notes sur ${RHYTHM.notes}.`],
      archery: ['Le concours d\'archerie', '', 'A : tirer quand le viseur est au centre.', `${ARCHERY.volleys} volees par manche, deux manches.`, 'La seconde : battre le champion.'],
      dosage: ['La poudriere', '', 'Haut/Bas : choisir. Gauche/Droite : regler.', 'A : essayer. Essais illimites.', 'Trop, juste ou pas assez : suivez les indices.'],
    };
    (this.message ? [this.message, '', ...lines[this.kind].slice(2)] : lines[this.kind]).forEach((l, i) => center(c, l, 50 + i * 16, i === 0 ? COLORS.accent : COLORS.text));
    center(c, 'A : commencer', SCREEN_H - 30);
  }

  private drawRhythm(c: CanvasRenderingContext2D): void {
    const g = this.rhythm;
    center(c, `Notes ${Math.min(g.index + 1, RHYTHM.notes)} / ${RHYTHM.notes}   Reussies : ${g.hits}`, 24);
    const cur = g.current;
    if (cur) {
      drawText(c, ARROWS[cur], SCREEN_W / 2 - 8, 90, COLORS.accent, 3);
      const w = Math.floor(((SCREEN_W - 80) * g.timer) / RHYTHM.window);
      c.fillStyle = COLORS.accent;
      c.fillRect(40, 150, w, 6);
    } else if (g.last) center(c, g.last === 'hit' ? 'Bien !' : 'Rate...', 100, g.last === 'hit' ? COLORS.accent : COLORS.disabled);
  }

  private drawArchery(c: CanvasRenderingContext2D): void {
    const g = this.archery;
    center(c, `${g.params.name} - volee ${Math.min(g.volley + 1, ARCHERY.volleys)} / ${ARCHERY.volleys}`, 24);
    center(c, `Points : ${g.total} / ${g.params.needed}`, 40);
    const x0 = 40;
    const w = SCREEN_W - 80;
    c.fillStyle = '#3a2a1a';
    c.fillRect(x0, 100, w, 16);
    const zone = (half: number, color: string) => {
      c.fillStyle = color;
      c.fillRect(x0 + (w * (100 - half)) / 200, 100, (w * half) / 100, 16);
    };
    zone(60, '#8a3a2a');
    zone(40, '#e8e8e8');
    zone(22, '#3a5ea8');
    zone(8, '#d9a441');
    const px = x0 + ((g.pos + 100) / 200) * w;
    c.fillStyle = '#ff4040';
    c.fillRect(px - 1, 92, 3, 32);
    if (this.flash > 0) center(c, this.message, 140, COLORS.accent);
    if (g.roundResult) {
      center(c, g.roundResult === 'won' ? 'Manche reussie !' : 'Manche manquee : on recommence.', 160, COLORS.accent);
      center(c, 'A : continuer', 180);
    }
  }

  private drawDosage(c: CanvasRenderingContext2D): void {
    const g = this.dosage;
    center(c, `Essais : ${g.attempts}`, 24);
    DOSAGE_LABELS.forEach((label, i) => {
      const y = 56 + i * 24;
      const on = i === g.selected;
      drawText(c, `${on ? '>' : ' '} ${label}`, 48, y, on ? COLORS.accent : COLORS.text);
      drawText(c, `< ${g.doses[i]} >`, 170, y, on ? COLORS.accent : COLORS.text);
      const hint = g.hints?.[i];
      if (hint) drawText(c, hint === 'juste' ? 'juste' : hint === 'trop' ? 'trop' : 'pas assez', 230, y, hint === 'juste' ? COLORS.accent : COLORS.disabled);
    });
  }
}
