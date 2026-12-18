import { describe, expect, it } from 'vitest';
import { getBook, LEVELS, ITEMS, newChapterGame } from '../src/content';
import { validateBook, type WorldFacts } from '../src/engine/validate';
import { newGameState } from '../src/state/game-state';
import { GLYPHS } from '../src/ui/font-data';
import { World } from '../src/world/world';

const idsOf = (files: Record<string, unknown>) => new Set(Object.values(files).map((f) => (f as { id: string }).id));

const facts: WorldFacts = {
  maps: new Map(
    [...LEVELS].map(([id, level]) => {
      const world = new World(level, newGameState(id, 0, 0));
      return [id, { width: level.width, height: level.height, walkable: (x, y) => !world.isSolid(x, y), npcIds: level.npcs.map((n) => n.id) }] as const;
    }),
  ),
  items: new Set(ITEMS.keys()),
  enemies: idsOf(import.meta.glob('../../data/enemies/*.json', { eager: true, import: 'default' })),
  characters: idsOf(import.meta.glob('../../data/characters/*.json', { eager: true, import: 'default' })),
  canDraw: (ch) => GLYPHS.has(ch),
};

describe('chapitre 5 et épilogue', () => {
  it.each(['ch5', 'epilogue'])('le livre %s est cohérent', (id) => {
    expect(validateBook(getBook(id), facts)).toEqual([]);
  });

  it("l'état d'entrée de ch5 (autostart)", () => {
    const s = newChapterGame('ch5');
    expect(s.mapId).toBe('loc_hotel_viguier_ch5');
    expect(s.hero.level).toBe(11);
    expect(s.companions).toHaveLength(6);
    expect(s.flags.has('flag_ch4_termine')).toBe(true);
  });

  it("l'état d'entrée de l'épilogue (autostart)", () => {
    const s = newChapterGame('epilogue');
    expect(s.mapId).toBe('loc_quais_vieux_port');
    expect(s.hero.level).toBe(14);
    expect(s.flags.has('flag_ch5_termine')).toBe(true);
  });

  it('ch5 enchaîne le boss en deux phases puis le jugement', () => {
    const json = JSON.stringify(getBook('ch5'));
    expect(json).toContain('"onPhase"');
    expect(json).toContain('"chapter"');
  });
});
