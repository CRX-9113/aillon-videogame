import { TILE } from '../core/constants';
import type { Direction } from '../core/input';
import { SHEET_COLUMNS } from '../world/tilesets';

/** Ordre des frames d'une planche de personnage : bas×2, haut×2, gauche×2, droite×2. */
const DIRECTION_ROW: Readonly<Record<Direction, number>> = { down: 0, up: 1, left: 2, right: 3 };

export function spriteFrame(facing: Direction, walkFrame: 0 | 1): number {
  return DIRECTION_ROW[facing] * 2 + walkFrame;
}

/**
 * Frame réellement présente dans la planche. Beaucoup de PNJ n'ont que 2 frames (face) : une direction
 * sans frame (haut, gauche, droite) retombe sur la frame de face de même phase au lieu d'un rectangle vide.
 */
export function usableFrame(frame: number, sheetWidth: number): number {
  const count = Math.max(1, Math.floor(sheetWidth / TILE));
  if (frame < count) return frame;
  return frame % 2 < count ? frame % 2 : 0;
}

export function drawSprite(
  ctx: CanvasRenderingContext2D,
  sheet: HTMLImageElement,
  frame: number,
  x: number,
  y: number,
  scale = 1,
): void {
  ctx.drawImage(sheet, usableFrame(frame, sheet.width) * TILE, 0, TILE, TILE, x, y, TILE * scale, TILE * scale);
}

export function drawTile(ctx: CanvasRenderingContext2D, sheet: HTMLImageElement, index: number, x: number, y: number): void {
  const sx = (index % SHEET_COLUMNS) * TILE;
  const sy = Math.floor(index / SHEET_COLUMNS) * TILE;
  ctx.drawImage(sheet, sx, sy, TILE, TILE, x, y, TILE, TILE);
}

/** Planche « HD » (`assets/sprites-hd/`) : 3 colonnes (marche A, immobile, marche B) × 4 lignes (bas, gauche, droite, haut) de 24×32 px. */
export const HD_FRAME_W = 24;
export const HD_FRAME_H = 32;
const HD_ROW: Readonly<Record<Direction, number>> = { down: 0, left: 1, right: 2, up: 3 };

export function hdFrameCell(facing: Direction, walking: boolean, walkFrame: 0 | 1): { col: number; row: number } {
  return { col: walking ? (walkFrame === 0 ? 0 : 2) : 1, row: HD_ROW[facing] };
}

/** Dessine un personnage HD : centré sur la case, pieds sur son bord bas (la tête dépasse sur la case du dessus). */
export function drawHdSprite(
  ctx: CanvasRenderingContext2D,
  sheet: HTMLImageElement,
  facing: Direction,
  walking: boolean,
  walkFrame: 0 | 1,
  x: number,
  y: number,
): void {
  const { col, row } = hdFrameCell(facing, walking, walkFrame);
  ctx.drawImage(sheet, col * HD_FRAME_W, row * HD_FRAME_H, HD_FRAME_W, HD_FRAME_H, x - (HD_FRAME_W - TILE) / 2, y + TILE - HD_FRAME_H, HD_FRAME_W, HD_FRAME_H);
}
