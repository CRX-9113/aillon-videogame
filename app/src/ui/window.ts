import { COLORS } from './text';

/** Fenêtre rétro : bordure blanche de 2 px aux coins coupés, fond bleu nuit. */
export function drawWindow(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number): void {
  ctx.fillStyle = COLORS.border;
  ctx.fillRect(x + 1, y, w - 2, h);
  ctx.fillRect(x, y + 1, w, h - 2);
  ctx.fillStyle = COLORS.windowBg;
  ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
}
