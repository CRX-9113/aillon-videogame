import { describe, expect, it } from 'vitest';
import { createScriptedBattle, partyFromState } from '../src/battle-data';
import { Battle, type BattleEvent, type Combatant, type Rng } from '../src/core/battle';
import { isValidPosition, ITEMS, newChapterGame, newGameAt } from '../src/content';
import { equipmentBonuses } from '../src/core/equipment';
import { ScriptRunner, type Effect } from '../src/engine/runner';
import type { ChapterBook, Command } from '../src/engine/types';
import { addItem, newGameState } from '../src/state/game-state';
import { takeCheckpoint } from '../src/state/checkpoint';
import { parseSave, serializeSave } from '../src/state/slots';

const seq = (...values: number[]): Rng => {
  let i = 0;
  return () => values[i++ % values.length] ?? 0;
};

function fighter(uid: string, side: Combatant['side'], over: Partial<Combatant> = {}): Combatant {
  return { uid, id: uid, name: uid, side, hp: 100, maxHp: 100, mp: 20, maxMp: 20, atk: 10, def: 2, agi: 5, statuses: [], skills: [], ...over };
}

function resolve(battle: Battle): BattleEvent[] {
  const events: BattleEvent[] = [];
  while (battle.phase === 'resolving') events.push(...battle.step());
  return events;
}

describe('boss à phases', () => {
  const book: ChapterBook = {
    chapter: 'test',
    title: 't',
    start: { map: 'sandbox_hotel' },
    clues: {},
    maps: {},
    scripts: {
      p1: [{ op: 'battle', enemies: ['rostang_des_baux'], intro: 'a', phase: { turns: 1 }, enemyHp: 0.9, onPhase: [{ op: 'run', script: 'p2' }] }],
      p2: [{ op: 'battle', enemies: ['rostang_des_baux'], intro: 'b', enemyHp: 0.8, defMult: 0.7 }],
    },
  };
  const deps = { itemName: (id: string) => id, characterName: (id: string) => id, companionBase: () => ({ hp: 30, mp: 5 }) };

  const battles = (script: readonly Command[], bossHp: number): Extract<Effect, { kind: 'battle' }>[] => {
    const runner = new ScriptRunner(newGameState('sandbox_hotel', 0, 0), book, deps, script);
    const first = runner.next() as Extract<Effect, { kind: 'battle' }>;
    expect(first.phase).toEqual({ turns: 1 });
    runner.resolveBattle('phase', bossHp);
    return [first, runner.next() as Extract<Effect, { kind: 'battle' }>];
  };

  it('les PV du boss restants à la fin d’une phase priment sur enemyHp de la suivante', () => {
    const [, second] = battles(book.scripts.p1 as Command[], 0.55);
    expect(second?.enemyHp).toBe(0.55);
    expect(second?.defMult).toBe(0.7);
  });

  it('le report ne survit pas à un combat qui n’est pas une fin de phase', () => {
    const runner = new ScriptRunner(newGameState('sandbox_hotel', 0, 0), book, deps, book.scripts.p2 as Command[]);
    runner.next();
    runner.resolveBattle('victory', 0.1);
    const again = new ScriptRunner(newGameState('sandbox_hotel', 0, 0), book, deps, book.scripts.p2 as Command[]);
    expect((again.next() as Extract<Effect, { kind: 'battle' }>).enemyHp).toBe(0.8);
  });

  it('defMult réduit la Défense du boss seul', () => {
    const state = newChapterGame('ch5');
    const plain = createScriptedBattle(state, ['aurelien', 'homme_corporation_aguerri']);
    const weak = createScriptedBattle(state, ['aurelien', 'homme_corporation_aguerri'], { defMult: 0.7 });
    expect(weak.enemies[0]!.def).toBe(Math.round(plain.enemies[0]!.def * 0.7));
    expect(weak.enemies[1]!.def).toBe(plain.enemies[1]!.def);
  });
});

describe('équipement', () => {
  it('lit les bonus depuis data/items et les applique aux stats de combat', () => {
    const state = newChapterGame('ch3');
    const before = partyFromState(state)[0]!;
    addItem(state, 'epee_longue');
    addItem(state, 'gambison_matelasse');
    const after = partyFromState(state)[0]!;
    expect(after.atk).toBe(before.atk + 6);
    expect(after.def).toBe(before.def + 3);
  });

  it('respecte les porteurs désignés et n’équipe qu’un membre par exemplaire', () => {
    const inventory = [{ id: 'arc_renforce', qty: 1 }, { id: 'gantelet_des_baux', qty: 1 }];
    const bonuses = equipmentBonuses(['guilhem_d_ussel', 'hugues_de_fer', 'robert_de_locksley'], inventory, (id) => ITEMS.get(id));
    expect(bonuses.get('robert_de_locksley')).toEqual({ atk: 7, def: 0, agi: 0 });
    expect(bonuses.get('guilhem_d_ussel')).toEqual({ atk: 6, def: 8, agi: 0 });
    expect(bonuses.get('hugues_de_fer')).toEqual({ atk: 0, def: 0, agi: 0 });
  });

  it('les costumes de quête n’ont pas de stats', () => {
    expect(equipmentBonuses(['guilhem_d_ussel'], [{ id: 'deguisement_menestrel', qty: 1 }], (id) => ITEMS.get(id)).get('guilhem_d_ussel')).toEqual({ atk: 0, def: 0, agi: 0 });
  });
});

describe('compétences', () => {
  const foes = () => [fighter('e1', 'enemy', { def: 0, stealable: ['potion_d_herbes'] }), fighter('e2', 'enemy', { def: 0 })];

  it('tir multiple touche tous les ennemis ; lame de danseuse frappe deux fois', () => {
    const archer = fighter('a', 'party', { skills: ['tir_multiple', 'lame_de_danseuse'], agi: 99 });
    const battle = new Battle({ party: [archer], enemies: foes(), rng: seq(0.5, 0.9) });
    battle.submit({ kind: 'skill', skillId: 'tir_multiple' });
    const hits = resolve(battle).filter((e) => e.type === 'damage' && e.targetId !== 'a');
    expect(hits).toHaveLength(2);
    battle.submit({ kind: 'skill', skillId: 'lame_de_danseuse', target: 'e1' });
    const events = resolve(battle).filter((e) => e.type === 'damage' && e.targetId === 'e1');
    expect(events).toHaveLength(2);
  });

  it('vol à la tire : une tentative par ennemi, butin dans l’inventaire', () => {
    const thief = fighter('t', 'party', { skills: ['vol_a_la_tire'], agi: 99 });
    const inventory: { id: string; qty: number }[] = [];
    const battle = new Battle({ party: [thief], enemies: foes(), inventory, rng: seq(0.1) });
    battle.submit({ kind: 'skill', skillId: 'vol_a_la_tire', target: 'e1' });
    resolve(battle);
    expect(inventory).toEqual([{ id: 'potion_d_herbes', qty: 1 }]);
    battle.submit({ kind: 'skill', skillId: 'vol_a_la_tire', target: 'e1' });
    resolve(battle);
    expect(inventory[0]!.qty).toBe(1);
  });

  it('feu persan consomme l’objet et se refuse sans lui', () => {
    const nedjm = fighter('n', 'party', { skills: ['feu_persan'], agi: 99 });
    const inventory = [{ id: 'feu_persan', qty: 1 }];
    const battle = new Battle({ party: [nedjm], enemies: foes(), inventory, rng: seq(0.5, 0.9) });
    expect(battle.submit({ kind: 'skill', skillId: 'feu_persan' })).toEqual({ ok: true });
    resolve(battle);
    expect(inventory).toHaveLength(0);
    expect(battle.submit({ kind: 'skill', skillId: 'feu_persan' })).toMatchObject({ ok: false });
  });

  it('garde de Hugues détourne les coups visant l’allié ; provocation attire tous les coups', () => {
    const hugues = fighter('h', 'party', { skills: ['garde_de_hugues', 'provocation'], agi: 99, def: 50 });
    const anna = fighter('anna', 'party', { agi: 98 });
    const battle = new Battle({ party: [hugues, anna], enemies: [fighter('e', 'enemy', { agi: 1 })], rng: seq(0.5, 0.9) });
    battle.submit({ kind: 'skill', skillId: 'garde_de_hugues', target: 'anna' });
    battle.submit({ kind: 'attack', target: 'e' });
    resolve(battle);
    expect(anna.hp).toBe(100);
    expect(hugues.hp).toBeLessThan(100);

    const taunt = new Battle({ party: [fighter('h2', 'party', { skills: ['provocation'], agi: 99 }), fighter('x', 'party')], enemies: [fighter('e', 'enemy', { agi: 1 })], rng: seq(0.9, 0.9) });
    taunt.submit({ kind: 'skill', skillId: 'provocation' });
    taunt.submit({ kind: 'attack', target: 'e' });
    resolve(taunt);
    expect(taunt.party[1]!.hp).toBe(100);
    expect(taunt.party[0]!.hp).toBeLessThan(100);
  });

  it('soins à l’Attaque, antidote et fuite garantie (sauf combat sans fuite)', () => {
    const healer = fighter('h', 'party', { mp: 60, atk: 10, skills: ['grand_onguent', 'antidote_d_averroes', 'fumee_persane'], agi: 99 });
    const hurt = fighter('p', 'party', { hp: 10, statuses: [{ id: 'poison', turns: 3 }] });
    const battle = new Battle({ party: [healer, hurt], enemies: [fighter('e', 'enemy', { atk: 0 })], rng: seq(0.5, 0.9) });
    healer.hp = 10;
    battle.submit({ kind: 'skill', skillId: 'grand_onguent' });
    battle.submit({ kind: 'attack', target: 'e' });
    resolve(battle);
    expect(healer.hp).toBe(65); // 25 + 3 × 10
    battle.submit({ kind: 'skill', skillId: 'antidote_d_averroes', target: 'p' });
    battle.submit({ kind: 'attack', target: 'e' });
    resolve(battle);
    expect(hurt.statuses.some((s) => s.id === 'poison')).toBe(false);

    const locked = new Battle({ party: [healer], enemies: [fighter('e', 'enemy')], canFlee: false });
    expect(locked.submit({ kind: 'skill', skillId: 'fumee_persane' })).toMatchObject({ ok: false });
    const open = new Battle({ party: [healer], enemies: [fighter('e', 'enemy')] });
    open.submit({ kind: 'skill', skillId: 'fumee_persane' });
    resolve(open);
    expect(open.outcome).toBe('fled');
  });
});

describe('point de reprise après chargement', () => {
  it('les points de reprise sont écrits avec la partie et relus', () => {
    const state = newChapterGame('ch2');
    const sceneStart = takeCheckpoint(state).state;
    state.hero.gold = 7;
    state.flags.add('sv_test');
    const lastSv = takeCheckpoint(state).state;
    const save = parseSave(serializeSave(state, 1, { sceneStart, lastSv }), isValidPosition);
    expect(save?.checkpoints?.lastSv?.flags.has('sv_test')).toBe(true);
    expect(save?.checkpoints?.lastSv?.hero.gold).toBe(7);
    expect(save?.checkpoints?.sceneStart?.flags.has('sv_test')).toBe(false);
  });

  it('une sauvegarde sans points de reprise reste lisible', () => {
    const save = parseSave(serializeSave(newGameAt('sandbox_hotel'), 1), isValidPosition);
    expect(save?.checkpoints).toBeUndefined();
  });
});
