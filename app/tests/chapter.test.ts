import { describe, expect, it } from 'vitest';
import { getBook, getClue, newChapterGame, ITEMS, LEVELS } from '../src/content';
import { CLUE_EXP, EXP_TO_LEVEL, levelForExp } from '../src/core/progression';
import { evaluate } from '../src/engine/conditions';
import { ScriptRunner, type Effect, type RunnerDeps } from '../src/engine/runner';
import type { ChapterBook, Command } from '../src/engine/types';
import { validateBook, type WorldFacts } from '../src/engine/validate';
import { newGameState, setFlag } from '../src/state/game-state';
import { parseSave, serializeSave } from '../src/state/slots';
import { GLYPHS } from '../src/ui/font-data';
import { World } from '../src/world/world';

const idsOf = (files: Record<string, unknown>) => new Set(Object.values(files).map((f) => (f as { id: string }).id));
const enemies = idsOf(import.meta.glob('../../data/enemies/*.json', { eager: true, import: 'default' }));
const characters = idsOf(import.meta.glob('../../data/characters/*.json', { eager: true, import: 'default' }));

const facts: WorldFacts = {
  maps: new Map(
    [...LEVELS].map(([id, level]) => {
      const world = new World(level, newGameState(id, 0, 0));
      return [id, { width: level.width, height: level.height, walkable: (x, y) => !world.isSolid(x, y), npcIds: level.npcs.map((n) => n.id) }] as const;
    }),
  ),
  items: new Set(ITEMS.keys()),
  enemies,
  characters,
  canDraw: (ch) => GLYPHS.has(ch),
};

const deps: RunnerDeps = {
  itemName: (id) => id,
  characterName: (id) => id,
  companionBase: () => ({ hp: 30, mp: 5 }),
};

const emptyBook = (scripts: ChapterBook['scripts'] = {}): ChapterBook => ({
  chapter: 'test',
  title: 't',
  start: { map: 'sandbox_hotel' },
  clues: { c1: { title: 'Un', text: 'indice' } },
  scripts,
  maps: {},
});

function play(script: readonly Command[], answers: number[] = [], book = emptyBook()) {
  const state = newGameState('sandbox_hotel', 0, 0);
  const runner = new ScriptRunner(state, book, deps, script);
  const effects: Effect[] = [];
  for (let e = runner.next(); e || !runner.finished; e = runner.next()) {
    if (!e) break;
    effects.push(e);
    if (e.kind === 'choice') runner.choose(answers.shift() ?? 0);
  }
  return { state, effects, runner };
}

describe('chapitre 1 (données)', () => {
  it('le livre est cohérent avec les cartes, objets, ennemis et la police', () => {
    // `porte_derobee` n'existe pas dans data/items : la porte Z reste verrouillée (hors livre).
    expect(validateBook(getBook('ch1'), facts)).toEqual([]);
  });

  it('le validateur repère les références cassées', () => {
    const bad: ChapterBook = {
      ...emptyBook({ s: [{ op: 'give', item: 'nope' }, { op: 'clue', id: 'zz' }, { op: 'say', text: '☺' }, { op: 'battle', enemies: ['x'], intro: 'a' }] }),
      maps: { loc_quais_vieux_port: { guards: [{ at: [999, 0], when: 'jamais_pose', blocked: 'absent' }] } },
    };
    const errors = validateBook(bad, facts).join('\n');
    for (const needle of ['objet inconnu', 'indice inconnu', 'absent de la police', 'ennemi inconnu', 'hors de', 'script inconnu']) expect(errors).toContain(needle);
  });

  it('chaque indice a une fiche lisible', () => {
    for (const id of Object.keys(getBook('ch1').clues)) expect(getClue(id).title.length).toBeGreaterThan(0);
  });
});

describe('conditions', () => {
  it('évalue drapeaux, négation, ET, OU, objets, indices et équipe', () => {
    const s = newChapterGame('ch1');
    setFlag(s, 'a');
    s.clues.push('c1');
    expect(evaluate(s, undefined)).toBe(true);
    expect(evaluate(s, 'a')).toBe(true);
    expect(evaluate(s, '!a')).toBe(false);
    expect(evaluate(s, ['a', 'clue:c1'])).toBe(true);
    expect(evaluate(s, ['a', 'b'])).toBe(false);
    expect(evaluate(s, { or: ['b', 'a'] })).toBe(true);
    expect(evaluate(s, { not: 'b' })).toBe(true);
    expect(evaluate(s, 'item:potion_d_herbes')).toBe(true);
    expect(evaluate(s, 'party:averroes')).toBe(false);
  });
});

describe('ScriptRunner', () => {
  it('rejoue la question après un choix « again »', () => {
    const { effects, state } = play(
      [
        { op: 'choice', prompt: '?', options: [{ label: 'Oui' }, { label: 'Non', again: true, do: [{ op: 'say', text: 'Non refusé' }] }] },
        { op: 'set', flag: 'fini' },
      ],
      [1, 0],
    );
    expect(effects.filter((e) => e.kind === 'choice')).toHaveLength(2);
    expect(effects.some((e) => e.kind === 'say' && e.text === 'Non refusé')).toBe(true);
    expect(state.flags.has('fini')).toBe(true);
  });

  it('recrute un compagnon une seule fois et note un indice une seule fois avec son EXP', () => {
    const { state } = play([{ op: 'join', id: 'averroes' }, { op: 'join', id: 'averroes' }, { op: 'clue', id: 'c1' }, { op: 'clue', id: 'c1' }]);
    expect(state.companions.filter((c) => c.id === 'averroes')).toHaveLength(1);
    expect(state.clues).toEqual(['c1']);
    expect(state.hero.exp).toBe(CLUE_EXP);
  });

  it('branche sur les conditions et exécute les scripts nommés', () => {
    const book = emptyBook({ sub: [{ op: 'set', flag: 'sub_ok' }] });
    const { state } = play([{ op: 'if', when: '!x', then: [{ op: 'run', script: 'sub' }], else: [{ op: 'set', flag: 'faux' }] }, { op: 'end' }, { op: 'set', flag: 'apres_fin' }], [], book);
    expect(state.flags.has('sub_ok')).toBe(true);
    expect(state.flags.has('faux') || state.flags.has('apres_fin')).toBe(false);
  });

  it('un combat attend le résultat et rejoue la victoire ; une défaite relance le combat', () => {
    const state = newGameState('sandbox_hotel', 0, 0);
    const cmds: Command[] = [{ op: 'battle', enemies: ['coupe_jarret_port'], intro: 'x', onVictory: [{ op: 'set', flag: 'gagne' }] }];
    const runner = new ScriptRunner(state, emptyBook(), deps, cmds);
    expect(runner.next()?.kind).toBe('battle');
    expect(runner.next()).toBeNull();
    runner.resolveBattle('defeat');
    expect(runner.next()?.kind).toBe('battle');
    runner.resolveBattle('victory');
    runner.next();
    expect(state.flags.has('gagne')).toBe(true);
  });

  it('pose le drapeau d’un point de sauvegarde sv_*', () => {
    const { state, effects } = play([{ op: 'save', id: 'sv_test', prompt: 'ok ?' }]);
    expect(effects[0]?.kind).toBe('save');
    expect(state.flags.has('sv_test')).toBe(true);
  });
});

describe('progression et sauvegarde', () => {
  it('les niveaux suivent la table d’EXP', () => {
    expect(levelForExp(0)).toBe(1);
    expect(levelForExp(EXP_TO_LEVEL[2]!)).toBe(2);
    expect(levelForExp(EXP_TO_LEVEL[2]! - 1)).toBe(1);
  });

  it('drapeaux, indices et compagnons survivent à une sauvegarde ; une ancienne sauvegarde reste lisible', () => {
    const { state } = play([{ op: 'join', id: 'hugues_de_fer' }, { op: 'clue', id: 'c1' }, { op: 'set', flag: 'f' }]);
    state.chapter = 'ch1';
    const back = parseSave(serializeSave(state, 1), () => true)!;
    expect(back.state.chapter).toBe('ch1');
    expect(back.state.flags.has('f')).toBe(true);
    expect(back.state.clues).toEqual(['c1']);
    expect(back.state.companions.map((c) => c.id)).toEqual(['hugues_de_fer']);

    const old = JSON.parse(serializeSave(state, 1)) as Record<string, unknown>;
    const inner = (old.state ?? old) as Record<string, unknown>;
    for (const k of ['chapter', 'flags', 'clues', 'companions']) delete inner[k];
    const legacy = parseSave(JSON.stringify(old), () => true);
    expect(legacy?.state.companions).toEqual([]);
  });
});
