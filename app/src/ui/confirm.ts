import type { Input } from '../core/input';
import { SCREEN_H, SCREEN_W } from '../core/constants';
import { wrapText } from './dialogue';
import { ADVANCE, LINE_HEIGHT } from './font-data';
import { drawText } from './text';
import { drawWindow } from './window';

export type ConfirmAnswer = 'yes' | 'no';

const CHARS_PER_LINE = 36;

/**
 * Boîte de confirmation Oui / Non. Le curseur démarre sur Non : un double appui sur A n'écrase rien.
 * B (annuler) répond Non.
 */
export class Confirm {
  readonly lines: readonly string[];
  /** 0 = Oui, 1 = Non. */
  index = 1;

  constructor(readonly message: string) {
    this.lines = wrapText(message, CHARS_PER_LINE);
  }

  get selected(): ConfirmAnswer {
    return this.index === 0 ? 'yes' : 'no';
  }

  /** Renvoie la réponse quand le joueur a tranché. */
  update(input: Input): ConfirmAnswer | undefined {
    if (input.pressed('cancel')) return 'no';
    if (input.pressed('left') || input.pressed('up')) this.index = 0;
    if (input.pressed('right') || input.pressed('down')) this.index = 1;
    return input.pressed('confirm') ? this.selected : undefined;
  }
}

export function drawConfirm(c: CanvasRenderingContext2D, confirm: Confirm): void {
  const w = CHARS_PER_LINE * ADVANCE + 32;
  const h = 28 + confirm.lines.length * LINE_HEIGHT + LINE_HEIGHT + 8;
  const x = Math.floor((SCREEN_W - w) / 2);
  const y = Math.floor((SCREEN_H - h) / 2);
  drawWindow(c, x, y, w, h);
  confirm.lines.forEach((line, i) => drawText(c, line, x + 16, y + 12 + i * LINE_HEIGHT));
  const ay = y + 12 + confirm.lines.length * LINE_HEIGHT + 8;
  const choices = [
    { label: 'Oui', x: x + 56 },
    { label: 'Non', x: x + w - 56 - 3 * ADVANCE },
  ];
  choices.forEach((choice, i) => {
    if (i === confirm.index) drawText(c, '▶', choice.x - 12, ay);
    drawText(c, choice.label, choice.x, ay);
  });
}
