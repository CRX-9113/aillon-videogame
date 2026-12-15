import { describe, expect, it } from 'vitest';
import { Input } from '../src/core/input';
import { isValidPosition, newGameAt } from '../src/content';
import { readSlots, slotKey, writeSlot } from '../src/state/slots';
import { Confirm } from '../src/ui/confirm';
import { EMPTY_LABEL, SlotPicker, UNREADABLE_LABEL } from '../src/ui/slot-picker';
import { memory } from './helpers';

describe('Confirm', () => {
  const answer = (c: Confirm, keys: string[]) => {
    const input = new Input();
    let result;
    for (const key of keys) {
      input.keyDown(key);
      result = c.update(input);
      input.endTick();
      input.keyUp(key);
    }
    return result;
  };
  it('le curseur démarre sur Non : A seul ne confirme pas', () => {
    const c = new Confirm('Écraser ?');
    expect(c.selected).toBe('no');
    expect(answer(c, ['Enter'])).toBe('no');
  });
  it('gauche puis A répond Oui ; droite revient à Non', () => {
    expect(answer(new Confirm('x'), ['ArrowLeft', 'Enter'])).toBe('yes');
    expect(answer(new Confirm('x'), ['ArrowLeft', 'ArrowRight', 'Enter'])).toBe('no');
  });
  it('B (Échap, X) répond Non même sur Oui', () => {
    const c = new Confirm('x');
    expect(answer(c, ['ArrowLeft', 'Escape'])).toBe('no');
  });
  it('retourne à la ligne les longs messages', () => {
    expect(new Confirm('mot '.repeat(30)).lines.length).toBeGreaterThan(1);
  });
});

describe('SlotPicker', () => {
  const pick = (keys: string[]) => {
    const storage = memory();
    writeSlot(storage, 2, newGameAt('sandbox_hotel'), 1000);
    storage.data.set(slotKey(3), 'corrompu');
    const picker = new SlotPicker('load', readSlots(storage, isValidPosition));
    const input = new Input();
    let result;
    for (const key of keys) {
      input.keyDown(key);
      result = picker.update(input);
      input.endTick();
      input.keyUp(key);
    }
    return { picker, result };
  };
  it('liste les 3 emplacements : libre, valide, illisible', () => {
    expect(pick([]).picker.slots.map((s) => s.status)).toEqual(['empty', 'ok', 'unreadable']);
    expect(EMPTY_LABEL).toBe('Libre');
    expect(UNREADABLE_LABEL).toBe('Données illisibles');
  });
  it('pour charger, le curseur démarre sur la première partie lisible ; pour sauvegarder, sur l’emplacement 1', () => {
    expect(pick([]).picker.selectedSlot).toBe(2);
    const storage = memory();
    const slots = readSlots(storage, isValidPosition);
    expect(new SlotPicker('load', slots).selectedSlot).toBe(1);
    writeSlot(storage, 3, newGameAt('sandbox_hotel'), 1);
    expect(new SlotPicker('save', readSlots(storage, isValidPosition)).selectedSlot).toBe(1);
  });
  it('haut/bas bouclent sur 3 emplacements', () => {
    expect(pick(['ArrowDown']).picker.selectedSlot).toBe(3);
    expect(pick(['ArrowUp']).picker.selectedSlot).toBe(1);
    expect(pick(['ArrowDown', 'ArrowDown', 'ArrowDown']).picker.selectedSlot).toBe(2);
  });
  it('A renvoie l’emplacement et son contenu ; B ferme', () => {
    const r = pick(['Enter']).result;
    expect(r).toMatchObject({ kind: 'pick', slot: 2, content: { status: 'ok' } });
    expect(pick(['Escape']).result).toEqual({ kind: 'close' });
    expect(pick(['ArrowDown', 'Enter']).result).toMatchObject({ kind: 'pick', slot: 3, content: { status: 'unreadable' } });
  });
});
