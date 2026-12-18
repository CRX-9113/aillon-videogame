import type { Input } from '../core/input';
import { wrapText } from './dialogue';
import { ADVANCE, LINE_HEIGHT } from './font-data';
import { COLORS, drawText } from './text';
import { drawWindow } from './window';

export interface CarnetEntry {
  id: string;
  title: string;
  text: string;
}

const X = 112;
const Y = 8;
const W = 200;
const ROWS = 12;
const CHARS = Math.floor((W - 24) / ADVANCE);

export type CarnetSound = 'menuMove' | 'menuConfirm' | 'menuCancel';

/** Carnet d'enquête : liste des indices (du plus ancien au plus récent) puis fiche détaillée de l'indice choisi. */
export class Carnet {
  index = 0;
  /** Première ligne visible de la liste. */
  top = 0;
  detail = false;

  constructor(readonly entries: readonly CarnetEntry[]) {}

  get selected(): CarnetEntry | undefined {
    return this.entries[this.index];
  }

  /** Renvoie le son à jouer, et `close` quand on quitte le Carnet. */
  update(input: Input): { sound?: CarnetSound; close?: boolean } {
    if (this.detail) {
      if (input.pressed('cancel') || input.pressed('confirm')) {
        this.detail = false;
        return { sound: 'menuCancel' };
      }
      return {};
    }
    if (input.pressed('cancel')) return { sound: 'menuCancel', close: true };
    const n = this.entries.length;
    if (n > 0 && (input.pressed('up') || input.pressed('down'))) {
      this.index = (this.index + (input.pressed('down') ? 1 : -1) + n) % n;
      if (this.index < this.top) this.top = this.index;
      if (this.index >= this.top + ROWS) this.top = this.index - ROWS + 1;
      return { sound: 'menuMove' };
    }
    if (input.pressed('confirm') && n > 0) {
      this.detail = true;
      return { sound: 'menuConfirm' };
    }
    return {};
  }

  /** Lignes de la fiche détaillée. */
  detailLines(): string[] {
    return wrapText(this.selected?.text ?? '', CHARS);
  }
}

export function drawCarnet(c: CanvasRenderingContext2D, carnet: Carnet): void {
  if (carnet.detail && carnet.selected) {
    const lines = carnet.detailLines();
    drawWindow(c, X, Y, W, 40 + lines.length * LINE_HEIGHT);
    drawText(c, carnet.selected.title.slice(0, CHARS), X + 12, Y + 10, COLORS.text);
    lines.forEach((line, i) => drawText(c, line, X + 12, Y + 28 + i * LINE_HEIGHT));
    return;
  }
  const visible = carnet.entries.slice(carnet.top, carnet.top + ROWS);
  drawWindow(c, X, Y, W, 20 + Math.max(1, visible.length) * LINE_HEIGHT + 4);
  if (visible.length === 0) drawText(c, 'Aucun indice.', X + 12, Y + 10, COLORS.disabled);
  visible.forEach((entry, i) => {
    const ty = Y + 10 + i * LINE_HEIGHT;
    if (carnet.top + i === carnet.index) drawText(c, '▶', X + 8, ty);
    drawText(c, entry.title.slice(0, CHARS - 2), X + 8 + ADVANCE * 2, ty);
  });
}
