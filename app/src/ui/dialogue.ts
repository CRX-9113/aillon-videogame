import { BlipCounter } from '../audio/events';

/** Découpe un texte en lignes de `maxChars` caractères maximum (retour à la ligne sur les espaces). */
export function wrapText(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    let rest = word;
    while (rest.length > maxChars) {
      if (line) {
        lines.push(line);
        line = '';
      }
      lines.push(rest.slice(0, maxChars));
      rest = rest.slice(maxChars);
    }
    if (!line) line = rest;
    else if (line.length + 1 + rest.length <= maxChars) line += ` ${rest}`;
    else {
      lines.push(line);
      line = rest;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Pagination : chaque `\n` du texte commence une nouvelle page ; un paragraphe trop long
 * est coupé en pages de `maxLines` lignes.
 */
export function paginate(text: string, maxChars: number, maxLines: number): string[][] {
  const pages: string[][] = [];
  for (const paragraph of text.split('\n')) {
    const lines = wrapText(paragraph, maxChars);
    for (let i = 0; i < lines.length; i += maxLines) pages.push(lines.slice(i, i + maxLines));
  }
  return pages.length > 0 ? pages : [['']];
}

export interface DialogueOptions {
  maxChars: number;
  maxLines: number;
  /** Caractères révélés par tick (0,5 = 30 car./s à 60 Hz). */
  charsPerTick?: number;
}

export const DEFAULT_CHARS_PER_TICK = 0.5;
const BLINK_PERIOD_TICKS = 30;

export type DialoguePhase = 'typing' | 'waiting' | 'closed';

/** Résultat d'un appui sur A : texte affiché d'un coup, page suivante, ou fermeture. */
export type ConfirmResult = 'skip' | 'page' | 'close';

/**
 * Machine à états d'un dialogue : `typing` (texte lettre à lettre) -> `waiting` (▼ clignotant)
 * -> page suivante ou `closed`. Aucune dépendance au DOM.
 */
export class Dialogue {
  readonly pages: string[][];
  private pageIndex = 0;
  private revealed = 0;
  private blink = 0;
  private readonly speed: number;
  private readonly blips = new BlipCounter();
  phase: DialoguePhase = 'typing';

  constructor(text: string, options: DialogueOptions) {
    this.pages = paginate(text, options.maxChars, options.maxLines);
    this.speed = options.charsPerTick ?? DEFAULT_CHARS_PER_TICK;
  }

  get page(): number {
    return this.pageIndex;
  }

  private get pageLength(): number {
    return (this.pages[this.pageIndex] ?? []).reduce((n, l) => n + l.length, 0);
  }

  /** Avance d'un tick ; renvoie le nombre de `text_blip` à jouer (une lettre sur deux, jamais sur un espace). */
  update(): number {
    let blips = 0;
    if (this.phase === 'typing') {
      const before = Math.floor(this.revealed);
      this.revealed = Math.min(this.revealed + this.speed, this.pageLength);
      blips = this.blips.feed((this.pages[this.pageIndex] ?? []).join('').slice(before, Math.floor(this.revealed)));
      if (this.revealed >= this.pageLength) {
        this.phase = 'waiting';
        this.blink = 0;
      }
    } else if (this.phase === 'waiting') {
      this.blink++;
    }
    return blips;
  }

  /** Touche A : accélère (affiche toute la page) puis passe à la page suivante ou ferme. */
  confirm(): ConfirmResult | undefined {
    if (this.phase === 'typing') {
      this.revealed = this.pageLength;
      this.phase = 'waiting';
      this.blink = 0;
      return 'skip';
    }
    if (this.phase !== 'waiting') return undefined;
    if (this.pageIndex + 1 < this.pages.length) {
      this.pageIndex++;
      this.revealed = 0;
      this.blips.reset();
      this.phase = 'typing';
      return 'page';
    }
    this.phase = 'closed';
    return 'close';
  }

  /** Lignes de la page courante, tronquées au nombre de caractères déjà révélés. */
  visibleLines(): string[] {
    let left = Math.floor(this.revealed);
    return (this.pages[this.pageIndex] ?? []).map((line) => {
      const shown = line.slice(0, Math.max(left, 0));
      left -= line.length;
      return shown;
    });
  }

  /** ▼ clignotant (~2 Hz), visible uniquement quand le texte attend une validation. */
  get arrowVisible(): boolean {
    return this.phase === 'waiting' && Math.floor(this.blink / (BLINK_PERIOD_TICKS / 2)) % 2 === 0;
  }
}
