import { TICKS_PER_SECOND } from './constants';

const STEP_MS = 1000 / TICKS_PER_SECOND;
/** Au-delà, on jette le surplus (onglet en arrière-plan) plutôt que de rattraper des centaines de pas. */
const MAX_FRAME_MS = 250;

/**
 * Accumulateur à pas fixe : `advance(frameMs)` renvoie le nombre de pas de 1/60 s à simuler.
 * Le mouvement avance de 1 px par pas, il n'y a donc pas d'interpolation de rendu à gérer.
 */
export class FixedStepAccumulator {
  private acc = 0;

  advance(frameMs: number): number {
    this.acc += Math.min(Math.max(frameMs, 0), MAX_FRAME_MS);
    let steps = 0;
    while (this.acc >= STEP_MS) {
      this.acc -= STEP_MS;
      steps++;
    }
    return steps;
  }
}

/** Lance la boucle `requestAnimationFrame` : `update` à 60 Hz fixe, `render` une fois par frame. */
export function startLoop(update: () => void, render: () => void): void {
  const acc = new FixedStepAccumulator();
  let last = performance.now();
  const frame = (now: number): void => {
    const steps = acc.advance(now - last);
    last = now;
    for (let i = 0; i < steps; i++) update();
    render();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/**
 * Variante pilotée par `setInterval` pour les captures d'écran en Chrome headless : avec
 * `--virtual-time-budget`, `requestAnimationFrame` n'avance presque pas alors que les timers si.
 */
export function startTimerLoop(update: () => void, render: () => void): void {
  setInterval(() => {
    update();
    render();
  }, STEP_MS);
}
