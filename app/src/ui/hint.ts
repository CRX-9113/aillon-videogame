import { SCREEN_H, SCREEN_W, TILE } from '../core/constants';
import { ADVANCE } from './font-data';
import { COLORS, drawText, textWidth } from './text';
import { drawWindow } from './window';

const PAD_X = 8;
const HEIGHT = 18;
const GAP = 2;

export interface HintBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Texte de l'indice : le curseur ▶ suivi du libellé. */
export function hintText(label: string): string {
  return `▶ ${label}`;
}

/**
 * Cadre de l'indice contextuel : centré au-dessus du héros (`heroX`,`heroY` = coin haut-gauche de sa tuile
 * à l'écran), retourné sous ses pieds s'il n'y a pas la place, et toujours entièrement visible.
 */
export function hintBox(label: string, heroX: number, heroY: number): HintBox {
  const w = hintText(label).length * ADVANCE + PAD_X * 2;
  const x = Math.min(Math.max(Math.round(heroX + TILE / 2 - w / 2), 0), SCREEN_W - w);
  const above = heroY - HEIGHT - GAP;
  const y = above >= 0 ? above : Math.min(heroY + TILE + GAP, SCREEN_H - HEIGHT);
  return { x, y, w, h: HEIGHT };
}

export function drawHint(c: CanvasRenderingContext2D, label: string, heroX: number, heroY: number): void {
  const box = hintBox(label, heroX, heroY);
  drawWindow(c, box.x, box.y, box.w, box.h);
  drawText(c, hintText(label), box.x + Math.floor((box.w - textWidth(hintText(label))) / 2), box.y + 5, COLORS.text);
}
