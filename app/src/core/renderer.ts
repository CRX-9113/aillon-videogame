import { SCREEN_H, SCREEN_W } from './constants';

/** Facteur d'échelle ENTIER (au moins 1) qui fait tenir 320×240 dans la fenêtre. */
export function computeScale(windowW: number, windowH: number): number {
  return Math.max(1, Math.floor(Math.min(windowW / SCREEN_W, windowH / SCREEN_H)));
}

/**
 * Le canvas garde 320×240 pixels logiques ; sa taille CSS est un multiple entier
 * (le centrage et le fond noir sont assurés par le CSS de la page).
 */
export function fitCanvas(canvas: HTMLCanvasElement): void {
  const scale = computeScale(window.innerWidth, window.innerHeight);
  canvas.style.width = `${SCREEN_W * scale}px`;
  canvas.style.height = `${SCREEN_H * scale}px`;
}

export function create2dContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible');
  ctx.imageSmoothingEnabled = false;
  return ctx;
}
