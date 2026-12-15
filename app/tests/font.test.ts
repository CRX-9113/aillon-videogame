import { describe, expect, it } from 'vitest';
import { ADVANCE, FALLBACK_GLYPH, GLYPHS, GLYPH_H, GLYPH_W, glyphFor } from '../src/ui/font-data';

const REQUIRED =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789' +
  " !?.,:;-'\"()/+=%×" +
  'éèêàâçùûôîïœ«»’…▶▼';

describe('police bitmap', () => {
  it('définit tous les caractères requis', () => {
    for (const ch of REQUIRED) expect(GLYPHS.has(ch), `glyphe manquant : ${ch}`).toBe(true);
  });
  it('chaque glyphe a 8 lignes tenant sur 5 bits', () => {
    for (const [ch, rows] of GLYPHS) {
      expect(rows.length, ch).toBe(GLYPH_H);
      for (const bits of rows) expect(bits >= 0 && bits < 1 << GLYPH_W, ch).toBe(true);
    }
  });
  it('les lettres visibles ne sont pas vides et sont distinctes entre elles', () => {
    const seen = new Map<string, string>();
    for (const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789éèêàâçùûôîïœ') {
      const key = (GLYPHS.get(ch) ?? []).join(',');
      expect(key.replace(/[0,]/g, ''), ch).not.toBe('');
      expect(seen.get(key), `${ch} identique à ${seen.get(key)}`).toBeUndefined();
      seen.set(key, ch);
    }
  });
  it('un accent ajoute des pixels à la lettre de base', () => {
    expect(glyphFor('é')).not.toEqual(glyphFor('e'));
    expect(glyphFor('é').slice(2)).toEqual(glyphFor('e').slice(2));
  });
  it('un caractère inconnu retombe sur « ? »', () => {
    expect(glyphFor('☃')).toBe(FALLBACK_GLYPH);
    expect(ADVANCE).toBeGreaterThan(GLYPH_W);
  });
});
