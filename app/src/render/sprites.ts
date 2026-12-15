import { TILE } from '../core/constants';
import type { Direction } from '../core/input';
import { SHEET_COLUMNS } from '../world/tilesets';

/** Ordre des frames d'une planche de personnage : bas×2, haut×2, gauche×2, droite×2. */
const DIRECTION_ROW: Readonly<Record<Direction, number>> = { down: 0, up: 1, left: 2, right: 3 };

export function spriteFrame(facing: Direction, walkFrame: 0 | 1): number {
  return DIRECTION_ROW[facing] * 2 + walkFrame;
}

export function drawSprite(
  ctx: CanvasRenderingContext2D,
  sheet: HTMLImageElement,
  frame: number,
  x: number,
  y: number,
  scale = 1,
): void {
  ctx.drawImage(sheet, frame * TILE, 0, TILE, TILE, x, y, TILE * scale, TILE * scale);
}

export function drawTile(ctx: CanvasRenderingContext2D, sheet: HTMLImageElement, index: number, x: number, y: number): void {
  const sx = (index % SHEET_COLUMNS) * TILE;
  const sy = Math.floor(index / SHEET_COLUMNS) * TILE;
  ctx.drawImage(sheet, sx, sy, TILE, TILE, x, y, TILE, TILE);
}
