import type { Input } from '../core/input';
import { SLOT_NUMBERS, summarizeSave, type SlotContent, type SlotNumber } from '../state/slots';
import { LINE_HEIGHT } from './font-data';
import { COLORS, drawText } from './text';
import { drawWindow } from './window';

export type PickerPurpose = 'save' | 'load';

export type PickerResult = { kind: 'close' } | { kind: 'pick'; slot: SlotNumber; content: SlotContent };

export const UNREADABLE_LABEL = 'Données illisibles';
export const EMPTY_LABEL = 'Libre';

const TITLES: Readonly<Record<PickerPurpose, string>> = { save: 'Sauvegarder', load: 'Charger' };

/** Liste des 3 emplacements : haut/bas pour choisir, A pour valider, B pour revenir. */
export class SlotPicker {
  index = 0;
  /** Message d'erreur ou d'information affiché en bas, effacé à la prochaine touche. */
  notice = '';

  constructor(
    readonly purpose: PickerPurpose,
    readonly slots: readonly SlotContent[],
  ) {
    // Pour charger, le curseur démarre sur la première partie lisible.
    if (purpose === 'load') this.index = Math.max(0, slots.findIndex((s) => s.status === 'ok'));
  }

  get selectedSlot(): SlotNumber {
    return SLOT_NUMBERS[this.index] ?? 1;
  }

  update(input: Input): PickerResult | undefined {
    if (input.pressed('cancel') || input.pressed('menu')) return { kind: 'close' };
    const n = SLOT_NUMBERS.length;
    if (input.pressed('up')) this.index = (this.index + n - 1) % n;
    if (input.pressed('down')) this.index = (this.index + 1) % n;
    if (input.pressed('up') || input.pressed('down')) this.notice = '';
    const content = this.slots[this.index];
    if (!input.pressed('confirm') || !content) return undefined;
    this.notice = '';
    return { kind: 'pick', slot: this.selectedSlot, content };
  }
}

/** Nom du lieu d'une carte (injecté pour garder l'UI indépendante du contenu). */
export type PlaceName = (mapId: string) => string;

export function drawSlotPicker(c: CanvasRenderingContext2D, picker: SlotPicker, placeName: PlaceName): void {
  const x = 8;
  const y = 8;
  drawWindow(c, x, y, 304, 224);
  drawText(c, TITLES[picker.purpose], x + 12, y + 10, COLORS.accent);
  picker.slots.forEach((content, i) => {
    const top = y + 30 + i * 50;
    const selected = i === picker.index;
    const usable = content.status === 'ok' || picker.purpose === 'save';
    if (selected) drawText(c, '▶', x + 10, top);
    const label = `Emplacement ${SLOT_NUMBERS[i]}`;
    const color = usable ? COLORS.text : COLORS.disabled;
    if (content.status === 'ok') {
      const summary = summarizeSave(content.save, placeName(content.save.state.mapId));
      drawText(c, `${label} - ${summary.place}`, x + 24, top, color);
      drawText(c, summary.stats, x + 24, top + LINE_HEIGHT, COLORS.text);
      drawText(c, summary.when, x + 24, top + LINE_HEIGHT * 2, COLORS.disabled);
    } else {
      drawText(c, label, x + 24, top, color);
      drawText(c, content.status === 'empty' ? EMPTY_LABEL : UNREADABLE_LABEL, x + 24, top + LINE_HEIGHT, COLORS.disabled);
    }
  });
  if (picker.notice) drawText(c, picker.notice, x + 12, y + 224 - 30, COLORS.accent);
  drawText(c, 'A : choisir   B : retour', x + 12, y + 224 - 16, COLORS.disabled);
}
