import type { Direction } from './input';

/** Logique pure des mini-jeux du chapitre 4 (aucun canvas) ; `scenes/minigame-scene.ts` les met en scène. */

export type Rng = () => number;

// --- spectacle : suivre les flèches -----------------------------------------------------------

export const RHYTHM = { notes: 12, window: 54, gap: 14, needed: 8 } as const;
const DIRS: readonly Direction[] = ['up', 'down', 'left', 'right'];

/** Une flèche à la fois, `window` ticks pour la jouer ; réussi si `needed` notes sur `notes`. Aucun échec définitif : on rejoue le morceau. */
export class RhythmGame {
  readonly sequence: Direction[];
  index = 0;
  hits = 0;
  /** Ticks restants pour la flèche courante ; négatif : pause entre deux notes. */
  timer: number = RHYTHM.window;
  /** Résultat de la dernière note, pour l'affichage. */
  last: 'hit' | 'miss' | undefined;

  constructor(rng: Rng = Math.random) {
    this.sequence = Array.from({ length: RHYTHM.notes }, () => DIRS[Math.floor(rng() * DIRS.length)] ?? 'up');
  }

  get done(): boolean {
    return this.index >= RHYTHM.notes;
  }

  get won(): boolean {
    return this.done && this.hits >= RHYTHM.needed;
  }

  get current(): Direction | undefined {
    return this.timer > 0 ? this.sequence[this.index] : undefined;
  }

  /** Un tick ; `pressed` : direction appuyée à ce tick. */
  tick(pressed: Direction | null): void {
    if (this.done) return;
    if (this.timer <= 0) {
      if (++this.timer > 0) this.advance();
      return;
    }
    if (pressed) {
      this.last = pressed === this.sequence[this.index] ? 'hit' : 'miss';
      if (this.last === 'hit') this.hits++;
      this.timer = -RHYTHM.gap;
    } else if (--this.timer <= 0) {
      this.last = 'miss';
      this.timer = -RHYTHM.gap;
    }
  }

  private advance(): void {
    this.index++;
    this.timer = RHYTHM.window;
  }
}

// --- archerie : viseur oscillant ---------------------------------------------------------------

export const ARCHERY = {
  volleys: 3,
  /** Le viseur va de −100 à +100 ; `needed` : points à atteindre sur la manche. */
  rounds: [
    { name: 'Cibles', speed: 2.2, needed: 16 },
    { name: 'Duel du champion', speed: 3.4, needed: 22 },
  ],
} as const;

/** Points d'un tir selon l'écart au centre (0–100) : 10 au centre, 0 hors cible. */
export function arrowScore(offset: number): number {
  const d = Math.abs(offset);
  if (d <= 8) return 10;
  if (d <= 22) return 8;
  if (d <= 40) return 5;
  if (d <= 60) return 2;
  return 0;
}

/** Deux manches de 3 volées : on doit atteindre `needed` points à chacune (la 2e est le score du champion à battre). Reprise de la manche ratée. */
export class ArcheryGame {
  round = 0;
  volley = 0;
  /** Position du viseur, −100…100. */
  pos = 0;
  scores: number[] = [];
  /** Issue de la manche qui vient de finir, tant qu'on ne l'a pas validée. */
  roundResult: 'won' | 'lost' | undefined;
  private dir = 1;

  get params(): (typeof ARCHERY.rounds)[number] {
    return ARCHERY.rounds[Math.min(this.round, ARCHERY.rounds.length - 1)] as (typeof ARCHERY.rounds)[number];
  }

  get total(): number {
    return this.scores.reduce((a, b) => a + b, 0);
  }

  get won(): boolean {
    return this.round >= ARCHERY.rounds.length;
  }

  tick(): void {
    if (this.roundResult || this.won) return;
    this.pos += this.dir * this.params.speed;
    if (Math.abs(this.pos) >= 100) {
      this.pos = Math.sign(this.pos) * 100;
      this.dir = -this.dir;
    }
  }

  /** Tire ; renvoie les points marqués. */
  shoot(): number {
    if (this.roundResult || this.won) return 0;
    const points = arrowScore(this.pos);
    this.scores.push(points);
    if (++this.volley >= ARCHERY.volleys) this.roundResult = this.total >= this.params.needed ? 'won' : 'lost';
    return points;
  }

  /** Passe à la manche suivante, ou recommence la manche ratée. */
  nextRound(): void {
    if (this.roundResult === 'won') this.round++;
    this.roundResult = undefined;
    this.volley = 0;
    this.scores = [];
    this.pos = 0;
    this.dir = 1;
  }
}

// --- dosage : poudre par tonneau ------------------------------------------------------------------

/** Pour la poudre de Nedjm : doses par tonneau (chaque tonneau 0–9) et longueur de mèche. */
export const DOSAGE_SOLUTION: readonly number[] = [3, 6, 2, 4];
export const DOSAGE_LABELS: readonly string[] = ['Tonneau 1', 'Tonneau 2', 'Tonneau 3', 'Meche'];

export type DoseHint = 'trop' | 'juste' | 'peu';

/** Énigme de dosage : essais illimités, chaque réglage reçoit « trop », « juste » ou « pas assez ». */
export class DosageGame {
  readonly doses: number[] = DOSAGE_SOLUTION.map(() => 0);
  selected = 0;
  hints: DoseHint[] | undefined;
  attempts = 0;

  constructor(private readonly solution: readonly number[] = DOSAGE_SOLUTION) {}

  select(delta: number): void {
    this.selected = (this.selected + delta + this.doses.length) % this.doses.length;
  }

  adjust(delta: number): void {
    this.doses[this.selected] = Math.min(9, Math.max(0, (this.doses[this.selected] ?? 0) + delta));
    this.hints = undefined;
  }

  /** Teste le réglage : renvoie vrai s'il est exact. */
  test(): boolean {
    this.attempts++;
    this.hints = this.doses.map((d, i) => {
      const goal = this.solution[i] ?? 0;
      return d === goal ? 'juste' : d > goal ? 'trop' : 'peu';
    });
    return this.hints.every((h) => h === 'juste');
  }
}
