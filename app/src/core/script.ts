import type { Input } from './input';

interface TimedKey {
  tick: number;
  down: boolean;
  key: string;
}

const START_DELAY_TICKS = 30;
const GAP_TICKS = 14;
const DEFAULT_HOLD_TICKS = 4;

/**
 * Entrées scriptées pour les captures d'écran automatisées (`?keys=ArrowRight:16,Enter,wait:60`).
 * Chaque élément est `touche[:ticks maintenus]` ou `wait:ticks` ; on rejoue une touche après l'autre.
 */
export class KeyScript {
  private readonly timeline: TimedKey[] = [];
  private tick = 0;
  private cursor = 0;

  constructor(spec: string) {
    let at = START_DELAY_TICKS;
    for (const part of spec.split(',').filter(Boolean)) {
      const [name = '', holdText] = part.split(':');
      const hold = holdText === undefined ? DEFAULT_HOLD_TICKS : Number.parseInt(holdText, 10);
      if (name === 'wait') {
        at += Number.isFinite(hold) ? hold : 0;
        continue;
      }
      const key = name === 'Space' ? ' ' : name;
      this.timeline.push({ tick: at, down: true, key }, { tick: at + (Number.isFinite(hold) ? hold : DEFAULT_HOLD_TICKS), down: false, key });
      at += (Number.isFinite(hold) ? hold : DEFAULT_HOLD_TICKS) + GAP_TICKS;
    }
    this.timeline.sort((a, b) => a.tick - b.tick);
  }

  /** À appeler une fois par tick, avant la mise à jour de la scène. */
  update(input: Input): void {
    for (let next = this.timeline[this.cursor]; next && next.tick <= this.tick; next = this.timeline[this.cursor]) {
      if (next.down) input.keyDown(next.key);
      else input.keyUp(next.key);
      this.cursor++;
    }
    this.tick++;
  }
}
