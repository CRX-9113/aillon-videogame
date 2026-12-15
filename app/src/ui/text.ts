import { ADVANCE, GLYPH_H, GLYPH_W, glyphFor } from './font-data';

export const COLORS = {
  text: '#ffffff',
  disabled: '#7c8199',
  border: '#ffffff',
  windowBg: '#0a1030',
  accent: '#d9a441',
} as const;

const glyphCache = new Map<string, HTMLCanvasElement>();

/** Dessine un glyphe pixel par pixel dans un petit canvas (mis en cache par caractère + couleur). */
function glyphCanvas(ch: string, color: string): HTMLCanvasElement {
  const key = `${color}${ch}`;
  let canvas = glyphCache.get(key);
  if (canvas) return canvas;
  canvas = document.createElement('canvas');
  canvas.width = GLYPH_W;
  canvas.height = GLYPH_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible');
  ctx.fillStyle = color;
  glyphFor(ch).forEach((bits, y) => {
    for (let x = 0; x < GLYPH_W; x++) {
      if (bits & (1 << (GLYPH_W - 1 - x))) ctx.fillRect(x, y, 1, 1);
    }
  });
  glyphCache.set(key, canvas);
  return canvas;
}

export function textWidth(text: string, scale = 1): number {
  return text.length * ADVANCE * scale;
}

/** Texte bitmap : les pixels sont posés un à un, sans antialiasing. `scale` entier. */
export function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string = COLORS.text,
  scale = 1,
): void {
  let cx = x;
  for (const ch of text) {
    if (ch !== ' ') ctx.drawImage(glyphCanvas(ch, color), cx, y, GLYPH_W * scale, GLYPH_H * scale);
    cx += ADVANCE * scale;
  }
}
