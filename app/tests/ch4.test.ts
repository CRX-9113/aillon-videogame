import { describe, expect, it } from 'vitest';
import { createScriptedBattle, partyFromState } from '../src/battle-data';
import { DosageGame, DOSAGE_SOLUTION } from '../src/core/minigames';
import { getBook, getClue, ITEMS, LEVELS, newChapterGame } from '../src/content';
import { CLUE_EXP, levelForExp } from '../src/core/progression';
import type { Command } from '../src/engine/types';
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

  it("l'état d'entrée est au château des Baux, niveau 9", () => {
    const state = newChapterGame('ch4');
    expect(state.mapId).toBe('loc_chateau_baux_basse_cour');
    expect(state.hero.level).toBe(9);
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

describe('chapitre 4 : niveau face à Rostang et sortie', () => {
  const enemyExp = new Map(
    Object.values(import.meta.glob('../../data/enemies/*.json', { eager: true, import: 'default' })).map((e) => {
      const { id, rewards } = e as { id: string; rewards?: { exp: number } };
      return [id, rewards?.exp ?? 0] as const;
    }),
  );
  const expOf = (cmds: readonly Command[]): number =>
    cmds.reduce((n, c) => {
      if (c.op === 'battle') return n + c.enemies.reduce((m, e) => m + (enemyExp.get(e) ?? 0), 0) + expOf(c.onVictory ?? []);
      if (c.op === 'clue') return n + (getClue(c.id).exp ?? CLUE_EXP);
      if (c.op === 'exp') return n + c.amount;
      if (c.op === 'choice') return n + Math.max(0, ...c.options.map((o) => expOf(o.do ?? [])));
      return n;
    }, 0);

  it('Guilhem atteint le niveau 11 avant le duel contre Rostang', () => {
    const before = ['s3_spectacle', 's4_concours', 's5_capture', 's6_coffre', 's7_gardes', 's7_incendie', 's8_roncelin'];
    const book = getBook('ch4');
    const state = newChapterGame('ch4');
    const total = state.hero.exp + before.reduce((n, id) => n + expOf(book.scripts[id] ?? []), 0);
    expect(levelForExp(total)).toBeGreaterThanOrEqual(11);
  });

  it('la poterne mène à une carte existante', () => {
    const exit = LEVELS.get('loc_chateau_baux_remparts')?.exits.find((e) => e.x === 23 && e.y === 5);
    expect(exit && LEVELS.has(exit.to)).toBe(true);
  });
});
