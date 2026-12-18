import { describe, expect, it } from 'vitest';
import { createScriptedBattle, partyFromState } from '../src/battle-data';
import { DosageGame, DOSAGE_SOLUTION } from '../src/core/minigames';
import { getBook, ITEMS, LEVELS, newChapterGame } from '../src/content';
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

describe('chapitre 4', () => {
  it('le livre est cohérent avec les cartes, objets, ennemis et la police', () => {
    expect(validateBook(getBook('ch4'), facts)).toEqual([]);
  });

  it("l'état d'entrée est au château des Baux, niveau 8", () => {
    const state = newChapterGame('ch4');
    expect(state.mapId).toBe('loc_chateau_baux_basse_cour');
    expect(state.hero.level).toBe(8);
    expect(state.flags.has('flag_ch3_termine')).toBe(true);
  });

  it("l'équipe filtre le groupe de combat", () => {
    const state = newChapterGame('ch4');
    state.team = ['guilhem_d_ussel'];
    expect(partyFromState(state)).toHaveLength(1);
    state.team = ['anna_maria', 'guilhem_d_ussel'];
    expect(partyFromState(state).map((p) => p.id)).toEqual(['anna_maria', 'guilhem_d_ussel']);
  });

  it('un combat à phases démarre avec les PV réduits et rend la main', () => {
    const state = newChapterGame('ch4');
    const battle = createScriptedBattle(state, ['rostang_des_baux'], { enemyHp: 0.4, phase: { below: 0.5 } });
    const boss = battle.enemies[0]!;
    expect(boss.hp).toBe(Math.round(boss.maxHp * 0.4));
  });

  it('le dosage se résout avec la bonne combinaison', () => {
    const game = new DosageGame();
    expect(game.test()).toBe(false);
    DOSAGE_SOLUTION.forEach((d, i) => {
      game.selected = i;
      game.adjust(d);
    });
    expect(game.test()).toBe(true);
  });
});
