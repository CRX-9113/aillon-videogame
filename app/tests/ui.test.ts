import { describe, expect, it } from 'vitest';
import { Dialogue, paginate, wrapText } from '../src/ui/dialogue';
import { Menu } from '../src/ui/menu';

describe('wrapText', () => {
  it('coupe sur les espaces', () => {
    expect(wrapText('un deux trois quatre', 9)).toEqual(['un deux', 'trois', 'quatre']);
  });
  it('coupe un mot trop long', () => {
    expect(wrapText('abcdefghij', 4)).toEqual(['abcd', 'efgh', 'ij']);
  });
  it('texte vide -> aucune ligne', () => {
    expect(wrapText('', 10)).toEqual([]);
  });
});

describe('paginate', () => {
  it('un \\n commence une nouvelle page', () => {
    expect(paginate('Bonjour\nAdieu', 20, 3)).toEqual([['Bonjour'], ['Adieu']]);
  });
  it('découpe un paragraphe long en pages de maxLines lignes', () => {
    const pages = paginate('a b c d e f', 1, 2);
    expect(pages).toEqual([['a', 'b'], ['c', 'd'], ['e', 'f']]);
  });
  it('retourne au moins une page', () => {
    expect(paginate('', 10, 3)).toEqual([['']]);
  });
});

describe('Dialogue', () => {
  const make = (text: string, charsPerTick = 1) => new Dialogue(text, { maxChars: 20, maxLines: 3, charsPerTick });

  it('révèle le texte lettre à lettre puis attend', () => {
    const d = make('abc');
    expect(d.visibleLines()).toEqual(['']);
    d.update();
    expect(d.visibleLines()).toEqual(['a']);
    d.update();
    d.update();
    expect(d.visibleLines()).toEqual(['abc']);
    expect(d.phase).toBe('waiting');
  });
  it('A pendant la frappe affiche toute la page sans la passer', () => {
    const d = make('abcdef');
    d.update();
    d.confirm();
    expect(d.visibleLines()).toEqual(['abcdef']);
    expect(d.phase).toBe('waiting');
    expect(d.page).toBe(0);
  });
  it('A en attente passe à la page suivante puis ferme', () => {
    const d = make('un\ndeux');
    d.confirm();
    d.confirm();
    expect(d.page).toBe(1);
    expect(d.phase).toBe('typing');
    expect(d.visibleLines()).toEqual(['']);
    d.confirm();
    d.confirm();
    expect(d.phase).toBe('closed');
  });
  it('tronque correctement sur plusieurs lignes', () => {
    const d = new Dialogue('aaaa bbbb', { maxChars: 4, maxLines: 3, charsPerTick: 1 });
    for (let i = 0; i < 6; i++) d.update();
    expect(d.visibleLines()).toEqual(['aaaa', 'bb']);
  });
  it('fait clignoter ▼ environ 2 fois par seconde', () => {
    const d = make('a');
    d.update();
    d.update();
    expect(d.phase).toBe('waiting');
    const states: boolean[] = [];
    for (let i = 0; i < 60; i++) {
      states.push(d.arrowVisible);
      d.update();
    }
    expect(states.filter(Boolean).length).toBe(30);
    expect(states[0]).toBe(true);
    expect(states[15]).toBe(false);
  });
  it('la flèche est masquée pendant la frappe', () => {
    expect(make('abcdef', 0.1).arrowVisible).toBe(false);
  });
});

describe('Menu', () => {
  const menu = () => new Menu([
    { id: 'a', label: 'A', enabled: true },
    { id: 'b', label: 'B', enabled: false },
    { id: 'c', label: 'C', enabled: true },
  ]);
  it('boucle vers le bas et vers le haut', () => {
    const m = menu();
    m.move(-1);
    expect(m.selected?.id).toBe('c');
    m.move(1);
    expect(m.selected?.id).toBe('a');
  });
  it('permet de sélectionner une entrée grisée', () => {
    const m = menu();
    m.move(1);
    expect(m.selected).toMatchObject({ id: 'b', enabled: false });
  });
  it('supporte une liste vide', () => {
    const m = new Menu([]);
    m.move(1);
    expect(m.selected).toBeUndefined();
  });
});
