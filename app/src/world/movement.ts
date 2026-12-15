import { TILE } from '../core/constants';
import type { Direction } from '../core/input';

/** Un pas = 16 ticks à 60 Hz (≈ 0,27 s par case), 1 px par tick : pas besoin d'interpolation de rendu. */
export const STEP_TICKS = TILE;
/** Délai quand on se tourne contre un obstacle (le héros pivote sur place). */
export const TURN_DELAY_TICKS = 4;

export const DELTAS: Readonly<Record<Direction, { dx: number; dy: number }>> = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
};

export const OPPOSITE: Readonly<Record<Direction, Direction>> = { up: 'down', down: 'up', left: 'right', right: 'left' };

export function front(x: number, y: number, facing: Direction): { x: number; y: number } {
  const { dx, dy } = DELTAS[facing];
  return { x: x + dx, y: y + dy };
}

/** Entité qui marche sur la grille : position en cases, orientation, progression du pas en cours. */
export interface Walker {
  x: number;
  y: number;
  facing: Direction;
  moving: boolean;
  /** 0..STEP_TICKS ; pixels déjà parcourus vers la case cible. */
  progress: number;
  /** Alterne 0/1 à chaque pas ; le sprite immobile reste sur la frame 0. */
  walkFrame: 0 | 1;
  /** Ticks restants avant de pouvoir repartir après un pivot contre un obstacle. */
  turnDelay: number;
}

export function createWalker(x: number, y: number, facing: Direction): Walker {
  return { x, y, facing, moving: false, progress: 0, walkFrame: 0, turnDelay: 0 };
}

export type MoveResult = 'moved' | 'turned' | 'blocked' | 'waiting';

/**
 * Tente de démarrer un pas dans `dir` (walker à l'arrêt). Un appui change toujours l'orientation ;
 * si la case cible est bloquée on pivote sur place avec un court délai, sinon le pas démarre.
 * La collision est testée sur la case cible AVANT le départ (aucune collision pendant le pas).
 */
export function tryStartMove(w: Walker, dir: Direction, isBlocked: (x: number, y: number) => boolean): MoveResult {
  if (w.moving) return 'waiting';
  if (w.turnDelay > 0) {
    w.turnDelay--;
    return 'waiting';
  }
  const turning = w.facing !== dir;
  w.facing = dir;
  const target = front(w.x, w.y, dir);
  if (isBlocked(target.x, target.y)) {
    if (turning) w.turnDelay = TURN_DELAY_TICKS;
    return turning ? 'turned' : 'blocked';
  }
  w.moving = true;
  w.progress = 0;
  w.walkFrame = w.walkFrame === 0 ? 1 : 0;
  return 'moved';
}

/** Avance le pas en cours d'un tick ; renvoie vrai quand le walker vient d'arriver sur sa case cible. */
export function advanceStep(w: Walker): boolean {
  if (!w.moving) return false;
  w.progress++;
  if (w.progress < STEP_TICKS) return false;
  const target = front(w.x, w.y, w.facing);
  w.x = target.x;
  w.y = target.y;
  w.moving = false;
  w.progress = 0;
  return true;
}

/** Position en pixels (coin haut-gauche de la tuile) incluant le décalage du pas en cours. */
export function pixelPosition(w: Walker): { px: number; py: number } {
  const { dx, dy } = DELTAS[w.facing];
  const offset = w.moving ? w.progress : 0;
  return { px: w.x * TILE + dx * offset, py: w.y * TILE + dy * offset };
}
