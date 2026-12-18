import { describe, expect, it } from 'vitest';
import { getBook, getClue, ITEMS, LEVELS, newChapterGame } from '../src/content';
import { applyPartyRewards, CLUE_EXP, levelForExp } from '../src/core/progression';
import type { Command } from '../src/engine/types';
import { validateBook, type WorldFacts } from '../src/engine/validate';
import { newGameState } from '../src/state/game-state';
import { restoreCheckpoint, takeCheckpoint } from '../src/state/checkpoint';
import { GLYPHS } from '../src/ui/font-data';
import { World } from '../src/world/world';
import { makeContext, makeGame } from './helpers';

const filesOf = (files: Record<string, unknown>) => Object.values(files) as { id: string; rewards?: { exp: number } }[];
const enemyFiles = filesOf(import.meta.glob('../../data/enemies/*.json', { eager: true, import: 'default' }));
const characters = new Set(filesOf(import.meta.glob('../../data/characters/*.json', { eager: true, import: 'default' })).map((f) => f.id));
const enemyExp = (id: string): number => enemyFiles.find((e) => e.id === id)?.rewards?.exp ?? 0;

const facts: WorldFacts = {
  maps: new Map(
    [...LEVELS].map(([id, level]) => {
      const world = new World(level, newGameState(id, 0, 0));
      return [id, { width: level.width, height: level.height, walkable: (x, y) => !world.isSolid(x, y), npcIds: level.npcs.map((n) => n.id) }] as const;
    }),
  ),
  items: new Set(ITEMS.keys()),
  enemies: new Set(enemyFiles.map((e) => e.id)),
  characters,
  canDraw: (ch) => GLYPHS.has(ch),
};

/** EXP promise par un script : ennemis des combats scriptés (victoire), indices, EXP directe. */
function expOf(commands: readonly Command[]): number {
  let total = 0;
  for (const c of commands) {
    if (c.op === 'battle') total += c.enemies.reduce((n, e) => n + enemyExp(e), 0) + expOf(c.onVictory ?? []);
    else if (c.op === 'clue') total += getClue(c.id).exp ?? CLUE_EXP;
    else if (c.op === 'exp') total += c.amount;
    else if (c.op === 'if') total += expOf(c.then ?? []);
    else if (c.op === 'choice') for (const o of c.options) total += expOf(o.do ?? []);
  }
  return total;
}

const ANNEX = ['caves_entree', 'borgne_combat'];
const sumScripts = (names: string[]) => names.reduce((n, id) => n + expOf(getBook('ch2').scripts[id] ?? []), 0);

describe('chapitre 2', () => {
  it('le livre est cohérent avec les cartes, objets, ennemis et la police', () => {
    expect(validateBook(getBook('ch2'), facts)).toEqual([]);
  });

  it('la trame mène au niveau 5, l’annexe au niveau 6', () => {
    const book = getBook('ch2');
    const main = sumScripts(Object.keys(book.scripts).filter((id) => !ANNEX.includes(id)));
    const state = newChapterGame('ch2');
    expect(levelForExp(state.hero.exp + main)).toBe(5);
    expect(levelForExp(state.hero.exp + main + sumScripts(ANNEX))).toBe(6);
  });

  it('commence au niveau 3 avec Hugues et Averroès', () => {
    const state = newChapterGame('ch2');
    expect(state.hero.level).toBe(3);
    expect(state.companions.map((c) => c.id)).toEqual(['hugues_de_fer', 'averroes']);
  });
});

describe('chapitre 1 → 2', () => {
  it('l’embuscade rapporte assez d’EXP pour le niveau 2', () => {
    const script = getBook('ch1').scripts.embuscade ?? [];
    expect(levelForExp(expOf(script))).toBeGreaterThanOrEqual(2);
  });

  it('la fin du chapitre 1 enchaîne sur le chapitre 2', () => {
    const script = getBook('ch1').scripts.nuit_viguier ?? [];
    expect(script.at(-1)).toEqual({ op: 'chapter', id: 'ch2' });
  });
});

describe('chaînage des chapitres', () => {
  it('ch2 → ch3 et ch3 → ch4 passent par la commande chapter', () => {
    expect(JSON.stringify(getBook('ch2').scripts)).toContain('{"op":"chapter","id":"ch3"}');
    expect(JSON.stringify(getBook('ch3').scripts.fin_chapitre)).toContain('{"op":"chapter","id":"ch4"}');
  });
});

describe('défaite, équipe et réserve', () => {
  it('le point de reprise restaure la progression et soigne l’équipe, sans toucher au temps de jeu', () => {
    const state = newChapterGame('ch2');
    const point = takeCheckpoint(state);
    state.hero.gold = 0;
    state.hero.hp = 1;
    state.flags.add('flag_perdu');
    state.companions[0]!.hp = 0;
    state.playTicks = 99;
    restoreCheckpoint(state, point);
    expect(state.hero.gold).toBe(150);
    expect(state.hero.hp).toBe(state.hero.maxHp);
    expect(state.flags.has('flag_perdu')).toBe(false);
    expect(state.companions[0]!.hp).toBe(state.companions[0]!.maxHp);
    expect(state.playTicks).toBe(99);
  });

  it('la réserve gagne la moitié de l’EXP de combat', () => {
    const state = newChapterGame('ch3');
    const before = state.companions.map((c) => c.exp);
    applyPartyRewards(state, { exp: 21, deniers: 0, drops: [] });
    const gains = state.companions.map((c, i) => c.exp - before[i]!);
    expect(gains).toEqual([21, 21, 21, 10, 10, 10]);
  });

  it('le menu Equipe échange un actif et un réserviste', () => {
    const state = newChapterGame('ch3');
    state.flags.add('done_start');
    const ctx = makeContext();
    const game = makeGame(state, ctx, state.mapId);
    ctx.stack.push(game.scene);
    const order = () => game.state.companions.map((c) => c.id);
    const [a, , , d] = order();
    game.press('Escape');
    game.press('ArrowDown');
    game.press('Enter');
    game.press('Enter');
    for (let i = 0; i < 3; i++) game.press('ArrowDown');
    game.press('Enter');
    expect(order()[0]).toBe(d);
    expect(order()[3]).toBe(a);
  });
});
