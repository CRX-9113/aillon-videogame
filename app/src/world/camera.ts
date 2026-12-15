import { SCREEN_H, SCREEN_W, TILE } from '../core/constants';

function axis(center: number, mapPixels: number, screen: number): number {
  if (mapPixels <= screen) return Math.round((mapPixels - screen) / 2); // carte plus petite : centrée (bords noirs)
  return Math.min(Math.max(Math.round(center - screen / 2), 0), mapPixels - screen);
}

/**
 * Décalage de caméra (coin haut-gauche de l'écran en pixels de carte), centré sur le héros
 * (`px`,`py` = coin haut-gauche de sa tuile), arrondi au pixel et verrouillé aux bords de la carte.
 */
export function cameraOffset(px: number, py: number, mapW: number, mapH: number): { cx: number; cy: number } {
  return {
    cx: axis(px + TILE / 2, mapW * TILE, SCREEN_W),
    cy: axis(py + TILE / 2, mapH * TILE, SCREEN_H),
  };
}
