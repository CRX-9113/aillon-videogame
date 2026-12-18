import { describe, expect, it } from 'vitest';
import { createScriptedBattle, partyFromState } from '../src/battle-data';
import { Battle, MAX_PARTY } from '../src/core/battle';
import { getBook, getLevel, ITEMS, LEVELS, newChapterGame } from '../src/content';
import { evaluate } from '../src/engine/conditions';
import { Book } from '../src/engine/book';
import { validateBook, type WorldFacts } from '../src/engine/validate';
import { newGameState } from '../src/state/game-state';
import { addItem } from '../src/state/game-state';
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

describe('chapitre 3', () => {
  it('le livre est cohérent avec les cartes, objets, ennemis et la police', () => {
    expect(validateBook(getBook('ch3'), facts)).toEqual([]);
  });

  it("l'état d'entrée donne équipe, niveau, drapeaux et objets ; au plus 4 combattants", () => {
    const state = newChapterGame('ch3');
    expect(state.mapId).toBe('loc_porte_marseille');
    expect(state.hero.level).toBe(5);
    expect(state.companions).toHaveLength(6);
    expect(state.companions.every((c) => c.level === 5)).toBe(true);
    expect(state.flags.has('flag_ch2_termine')).toBe(true);
    expect(state.hero.gold).toBe(250);
    expect(partyFromState(state)).toHaveLength(MAX_PARTY);
  });

  it('la condition gold:N compare les deniers', () => {
    const state = newGameState('x', 0, 0);
    state.hero.gold = 35;
    expect(evaluate(state, 'gold:35')).toBe(true);
    expect(evaluate(state, 'gold:36')).toBe(false);
  });

  it('les rencontres aléatoires dépendent de la zone et du tirage', () => {
    const state = newChapterGame('ch3');
    const book = new Book(getBook('ch3'), state);
    const low = () => 0;
    expect(book.rollEncounter('loc_carte_monde_provence', 4, 15, low)?.enemies).toEqual(['loup_garrigue', 'loup_garrigue']);
    expect(book.rollEncounter('loc_carte_monde_provence', 4, 15, () => 0.99)).toBeUndefined();
    expect(book.rollEncounter('loc_carte_monde_provence', 26, 5, low)).toBeUndefined();
    expect(book.rollEncounter('loc_porte_marseille', 6, 6, low)).toBeUndefined();
  });

  it('le feu persan blesse tous les ennemis et se consomme', () => {
    const state = newChapterGame('ch3');
    addItem(state, 'feu_persan', 1);
    const battle: Battle = createScriptedBattle(state, ['ecorcheur', 'ecorcheur'], { canFlee: false, drops: false });
    const hp = battle.enemies.map((e) => e.hp);
    expect(battle.availableItems().some((i) => i.id === 'feu_persan')).toBe(true);
    expect(battle.submit({ kind: 'item', itemId: 'feu_persan', target: '' })).toEqual({ ok: true });
    while (battle.pendingMember) battle.submit({ kind: 'attack', target: battle.enemies[0]?.uid ?? '' });
    while (battle.phase === 'resolving') battle.step();
    expect(battle.enemies.every((e, i) => e.hp <= (hp[i] ?? 0) - 40)).toBe(true);
    expect(battle.availableItems().some((i) => i.id === 'feu_persan')).toBe(false);
  });

  it('la carte du monde existe', () => {
    expect(getLevel('loc_carte_monde_provence').width).toBeGreaterThan(20);
  });
});
