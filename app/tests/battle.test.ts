import { describe, expect, it } from 'vitest';
import { createAmbush } from '../src/battle-data';
import {
  Battle,
  MAX_PARTY,
  addStatus,
  applyRewards,
  buildCharacter,
  buildEnemy,
  computeDamage,
  expForLevel,
  fleeChance,
  labelDuplicates,
  orderBySpeed,
  type BattleEvent,
  type Combatant,
  type Rng,
} from '../src/core/battle';
import { Input } from '../src/core/input';
import { BattleScene } from '../src/scenes/battle-scene';
import { GameScene } from '../src/scenes/game-scene';
import { newGameAt } from '../src/content';
import { addItem, countItem } from '../src/state/game-state';
import { makeContext, heard } from './helpers';

const seq = (...values: number[]): Rng => {
  let i = 0;
  return () => values[i++ % values.length] ?? 0;
};

function fighter(uid: string, side: Combatant['side'], over: Partial<Combatant> = {}): Combatant {
  return { uid, id: uid, name: uid, side, hp: 20, maxHp: 20, mp: 0, maxMp: 0, atk: 10, def: 2, agi: 5, statuses: [], skills: [], ...over };
}

/** Joue tout le tour : ordres déjà donnés, puis `step()` jusqu'au retour à la saisie ou à la fin. */
function resolve(battle: Battle): BattleEvent[] {
  const events: BattleEvent[] = [];
  while (battle.phase === 'resolving') events.push(...battle.step());
  return events;
}

describe('règles de combat', () => {
  it('dégâts = Attaque - Défense avec variation ±10 % et critique x1,5', () => {
    const a = fighter('a', 'party', { atk: 20 });
    const d = fighter('d', 'enemy', { def: 4 });
    expect(computeDamage(a, d, seq(0.5, 0.9))).toEqual({ amount: 16, crit: false });
    expect(computeDamage(a, d, seq(0, 0.9)).amount).toBe(14); // -10 %
    expect(computeDamage(a, d, seq(0.5, 0.01))).toEqual({ amount: 24, crit: true });
    expect(computeDamage(fighter('a', 'party', { atk: 1 }), d, seq(0.5, 0.9)).amount).toBe(1); // minimum 1
  });

  it('le courage augmente l’attaque', () => {
    const a = fighter('a', 'party', { atk: 20 });
    addStatus(a, 'courage', 3);
    expect(computeDamage(a, fighter('d', 'enemy', { def: 0 }), seq(0.5, 0.9)).amount).toBe(25);
  });

  it('l’ordre suit l’Agilité, le camp du joueur gagne les égalités', () => {
    const slow = { actor: fighter('slow', 'party', { agi: 3 }) };
    const fast = { actor: fighter('fast', 'enemy', { agi: 9 }) };
    const tiePlayer = { actor: fighter('p', 'party', { agi: 5 }) };
    const tieEnemy = { actor: fighter('e', 'enemy', { agi: 5 }) };
    const order = orderBySpeed([slow, tieEnemy, fast, tiePlayer], () => 0.5).map((e) => e.actor.uid);
    expect(order).toEqual(['fast', 'p', 'e', 'slow']);
  });

  it('la chance de fuite dépend de l’Agilité et reste bornée', () => {
    const party = [fighter('p', 'party', { agi: 10 })];
    expect(fleeChance(party, [fighter('e', 'enemy', { agi: 10 })])).toBe(0.5);
    expect(fleeChance(party, [fighter('e', 'enemy', { agi: 1 })])).toBeCloseTo(0.95);
    expect(fleeChance(party, [fighter('e', 'enemy', { agi: 100 })])).toBe(0.1);
  });
});

describe('Battle', () => {
  it('refuse une équipe de plus de 4 ou sans ennemi', () => {
    const party = Array.from({ length: MAX_PARTY + 1 }, (_, i) => fighter(`p${i}`, 'party'));
    expect(() => new Battle({ party, enemies: [fighter('e', 'enemy')] })).toThrow(RangeError);
    expect(() => new Battle({ party: [fighter('p', 'party')], enemies: [] })).toThrow(RangeError);
  });

  it('les ordres sont demandés membre par membre, puis le tour se résout par Agilité', () => {
    const hero = fighter('hero', 'party', { agi: 8 });
    const ally = fighter('ally', 'party', { agi: 2 });
    const enemy = fighter('e', 'enemy', { agi: 5, hp: 200, maxHp: 200 });
    const battle = new Battle({ party: [hero, ally], enemies: [enemy], rng: seq(0.5, 0.9) });
    expect(battle.pendingMember).toBe(hero);
    expect(battle.submit({ kind: 'attack', target: 'e' })).toEqual({ ok: true });
    expect(battle.pendingMember).toBe(ally);
    expect(battle.cancelLast()).toBe(true);
    expect(battle.pendingMember).toBe(hero);
    battle.submit({ kind: 'attack', target: 'e' });
    battle.submit({ kind: 'attack', target: 'e' });
    expect(battle.phase).toBe('resolving');
    const attackers = resolve(battle)
      .filter((e) => e.type === 'info')
      .map((e) => e.text.split(' ')[0]);
    expect(attackers).toEqual(['hero', 'e', 'ally']);
    expect(battle.phase).toBe('input');
    expect(battle.turn).toBe(2);
  });

  it('victoire : tous les ennemis à terre, récompenses cumulées, drops tirés', () => {
    const enemies = [
      fighter('e1', 'enemy', { hp: 1, rewards: { exp: 6, deniers: 8, drops: ['potion_d_herbes'] } }),
      fighter('e2', 'enemy', { hp: 1, rewards: { exp: 6, deniers: 8, drops: ['potion_d_herbes'] } }),
    ];
    const battle = new Battle({ party: [fighter('hero', 'party', { atk: 50, agi: 20 })], enemies, rng: seq(0.4) });
    battle.submit({ kind: 'attack', target: 'e1' });
    while (battle.phase === 'resolving') {
      battle.step();
      if (enemies[0]?.hp === 0 && battle.phase === 'resolving') break;
    }
    expect(battle.phase).toBe('resolving'); // e2 vivant : le combat continue
    enemies[1]!.hp = 0;
    const events = battle.step();
    expect(battle.outcome).toBe('victory');
    expect(battle.rewards).toEqual({ exp: 12, deniers: 16, drops: ['potion_d_herbes', 'potion_d_herbes'] });
    expect(events.some((e) => e.type === 'victory')).toBe(true);
  });

  it('défaite : toute l’équipe à terre', () => {
    const hero = fighter('hero', 'party', { hp: 1, agi: 1 });
    const battle = new Battle({ party: [hero], enemies: [fighter('e', 'enemy', { atk: 99, agi: 50 })], rng: seq(0.5, 0.9) });
    battle.submit({ kind: 'attack', target: 'e' });
    const events = resolve(battle);
    expect(battle.outcome).toBe('defeat');
    expect(events.at(-1)?.type).toBe('defeat');
  });

  it('un ennemi à terre ne frappe pas ; sa cible morte est remplacée par un autre membre', () => {
    const [a, b] = [fighter('a', 'party', { hp: 1, agi: 1 }), fighter('b', 'party', { agi: 1 })];
    const e1 = fighter('e1', 'enemy', { atk: 30, agi: 9 });
    const e2 = fighter('e2', 'enemy', { atk: 30, agi: 8 });
    const battle = new Battle({ party: [a, b], enemies: [e1, e2], rng: seq(0, 0.5, 0.9) }); // IA : toujours le 1er vivant
    battle.submit({ kind: 'attack', target: 'e1' });
    battle.submit({ kind: 'attack', target: 'e1' });
    const damaged = resolve(battle).filter((e) => e.type === 'damage');
    expect(a.hp).toBe(0);
    expect(damaged.length).toBeGreaterThanOrEqual(2);
    expect(b.hp).toBeLessThan(20); // e2 a retapé b, pas le mort
  });

  it('fuite : réussie selon l’Agilité, impossible contre un boss', () => {
    const party = [fighter('hero', 'party', { agi: 10 })];
    const battle = new Battle({ party, enemies: [fighter('e', 'enemy', { agi: 10 })], rng: seq(0.1) });
    battle.submit({ kind: 'flee' });
    const events = resolve(battle);
    expect(battle.outcome).toBe('fled');
    expect(events.find((e) => e.type === 'flee')).toMatchObject({ success: true });

    const boss = new Battle({ party: [fighter('hero', 'party')], enemies: [fighter('b', 'enemy')], canFlee: false });
    expect(boss.submit({ kind: 'flee' })).toMatchObject({ ok: false });
    expect(boss.phase).toBe('input');

    const fail = new Battle({ party: [fighter('hero', 'party')], enemies: [fighter('e', 'enemy')], rng: seq(0.99, 0.5, 0.9) });
    fail.submit({ kind: 'flee' });
    resolve(fail);
    expect(fail.outcome).toBeUndefined();
  });

  it('statuts : étourdi passe son tour, saignement coûte des PV et expire', () => {
    const hero = fighter('hero', 'party', { maxHp: 32, hp: 32 });
    const enemy = fighter('e', 'enemy', { hp: 500, maxHp: 500, atk: 1 });
    addStatus(hero, 'stun', 1);
    addStatus(hero, 'bleed', 2);
    const battle = new Battle({ party: [hero], enemies: [enemy], rng: seq(0.5, 0.9) });
    expect(battle.pendingMember).toBeUndefined(); // étourdi : aucun ordre à donner ce tour
    expect(battle.submit({ kind: 'attack', target: 'e' })).toMatchObject({ ok: false });
  });

  it('un membre étourdi n’agit pas, le saignement inflige maxPV/16 par tour puis se termine', () => {
    const hero = fighter('hero', 'party', { maxHp: 32, hp: 32, agi: 1 });
    const enemy = fighter('e', 'enemy', { hp: 500, maxHp: 500, atk: 1, def: 0 });
    const battle = new Battle({ party: [hero, fighter('ally', 'party')], enemies: [enemy], rng: seq(0.5, 0.9) });
    addStatus(hero, 'stun', 1);
    addStatus(hero, 'bleed', 2);
    battle.submit({ kind: 'attack', target: 'e' }); // seul l'allié reçoit un ordre
    expect(battle.phase).toBe('resolving');
    const events = resolve(battle);
    expect(events.some((e) => e.type === 'skip' && e.text.includes('hero'))).toBe(true);
    expect(hero.hp).toBeLessThan(32 - 2 + 1); // 2 PV de saignement + éventuels coups de e
    expect(hero.statuses.some((s) => s.id === 'stun')).toBe(false);
    expect(hero.statuses.find((s) => s.id === 'bleed')?.turns).toBe(1);
  });

  it('un coup qui réveille met fin au sommeil ; onHit inflige un statut', () => {
    const sleeper = fighter('sleeper', 'enemy', { hp: 200, maxHp: 200 });
    const hero = fighter('hero', 'party', { agi: 20 });
    addStatus(sleeper, 'sleep', 3);
    const battle = new Battle({ party: [hero], enemies: [sleeper], rng: seq(0.5, 0.9) });
    battle.submit({ kind: 'attack', target: 'sleeper' });
    resolve(battle);
    expect(sleeper.statuses.some((s) => s.id === 'sleep')).toBe(false);

    const venomous = fighter('v', 'enemy', { onHit: { status: 'poison', chance: 1, turns: 3 }, agi: 20, atk: 3 });
    const target = fighter('hero2', 'party', { hp: 100, maxHp: 100, def: 0 });
    const b2 = new Battle({ party: [target], enemies: [venomous], rng: seq(0.5, 0.9, 0) });
    b2.submit({ kind: 'attack', target: 'v' });
    resolve(b2);
    expect(target.statuses.map((s) => s.id)).toContain('poison');
  });

  it('compétences : coût en PM, Chant de vielle (courage d’équipe), Onguent (soin)', () => {
    const hero = fighter('hero', 'party', { mp: 3, maxMp: 3, skills: ['chant_de_vielle'], agi: 20 });
    const healer = fighter('ave', 'party', { mp: 3, maxMp: 3, skills: ['onguent_d_ibn_rushd'], hp: 5, agi: 19 });
    const battle = new Battle({ party: [hero, healer], enemies: [fighter('e', 'enemy', { atk: 1, hp: 500, maxHp: 500 })], rng: seq(0.5, 0.9) });
    expect(battle.submit({ kind: 'skill', skillId: 'onguent_d_ibn_rushd' })).toMatchObject({ ok: false }); // pas sa compétence
    expect(battle.submit({ kind: 'skill', skillId: 'chant_de_vielle' })).toEqual({ ok: true });
    expect(battle.submit({ kind: 'skill', skillId: 'onguent_d_ibn_rushd', target: 'ave' })).toEqual({ ok: true });
    resolve(battle);
    expect(hero.mp).toBe(1);
    expect(healer.mp).toBe(1);
    expect(healer.hp).toBeGreaterThan(15);
    expect(hero.statuses.some((s) => s.id === 'courage')).toBe(true);
    hero.mp = 0;
    expect(battle.submit({ kind: 'skill', skillId: 'chant_de_vielle' })).toEqual({ ok: false, reason: 'Pas assez de PM.' });
  });

  it('objets : la potion soigne dans la limite des PV max et sort de l’inventaire', () => {
    const hero = fighter('hero', 'party', { hp: 10, maxHp: 20, agi: 20 });
    const inventory = [{ id: 'potion_d_herbes', qty: 1 }];
    const battle = new Battle({ party: [hero], enemies: [fighter('e', 'enemy', { atk: 1 })], inventory, rng: seq(0.5, 0.9) });
    expect(battle.submit({ kind: 'item', itemId: 'cle_du_viguier', target: 'hero' })).toMatchObject({ ok: false });
    expect(battle.submit({ kind: 'item', itemId: 'potion_d_herbes', target: 'hero' })).toEqual({ ok: true });
    const events = resolve(battle);
    expect(events.find((e) => e.type === 'heal')).toMatchObject({ amount: 10 });
    expect(inventory).toEqual([]);
  });

  it('l’IA « weakest » vise le membre le plus blessé', () => {
    const [a, b] = [fighter('a', 'party', { hp: 20, agi: 20 }), fighter('b', 'party', { hp: 3, agi: 20 })];
    const enemy = fighter('e', 'enemy', { ai: 'weakest', atk: 1, hp: 500, maxHp: 500 });
    const battle = new Battle({ party: [a, b], enemies: [enemy], rng: seq(0.5, 0.9) });
    battle.submit({ kind: 'attack', target: 'e' });
    battle.submit({ kind: 'attack', target: 'e' });
    const hit = resolve(battle).filter((e) => e.type === 'damage' && e.targetId !== 'e');
    expect(hit[0]).toMatchObject({ targetId: 'b' });
  });
});

describe('données et récompenses', () => {
  it('les stats null retombent sur les valeurs de repli, les valeurs renseignées priment', () => {
    const hero = buildCharacter({ id: 'guilhem_d_ussel', name: 'G', stats: { hp: null, mp: null, atk: 15, def: null, agi: null } });
    expect(hero).toMatchObject({ maxHp: 30, atk: 15, def: 4, side: 'party' });
    const unknown = buildCharacter({ id: 'inconnu', stats: null });
    expect(unknown.maxHp).toBeGreaterThan(0);
    const enemy = buildEnemy({ id: 'x', name: 'X', tier: 'boss', stats: { hp: 99, atk: null }, rewards: { exp: null, deniers: 3, drops: ['potion_d_herbes'] } }, 'x_1');
    expect(enemy).toMatchObject({ maxHp: 99, atk: 26, rewards: { deniers: 3, drops: ['potion_d_herbes'] } });
    expect(enemy.rewards?.exp).toBeGreaterThan(0);
  });

  it('les doublons sont étiquetés A / B', () => {
    const list = labelDuplicates([buildEnemy({ id: 'cj', name: 'Coupe-jarret' }, 'cj_1'), buildEnemy({ id: 'cj', name: 'Coupe-jarret' }, 'cj_2')]);
    expect(list.map((e) => e.name)).toEqual(['Coupe-jarret A', 'Coupe-jarret B']);
  });

  it('applyRewards : EXP, deniers et niveaux', () => {
    const hero = { level: 1, exp: 0, gold: 0, hp: 10, maxHp: 30, mp: 6, maxMp: 6 };
    expect(expForLevel(2)).toBe(10);
    expect(applyRewards(hero, { exp: 12, deniers: 16, drops: [] })).toBe(1);
    expect(hero).toMatchObject({ level: 2, exp: 12, gold: 16, maxHp: 36, hp: 16 });
  });

  it('l’embuscade de démonstration charge data/ : 2 coupe-jarrets, Guilhem + compagnons optionnels', () => {
    const state = newGameAt('sandbox_abbaye');
    const alone = createAmbush(state);
    expect(alone.party.map((c) => c.id)).toEqual(['guilhem_d_ussel']);
    expect(alone.enemies.map((c) => c.name)).toEqual(['Coupe-jarret du port A', 'Coupe-jarret du port B']);
    expect(alone.party[0]?.hp).toBe(state.hero.hp);
    const team = createAmbush(state, ['averroes', 'hugues_de_fer']);
    expect(team.party.map((c) => c.id)).toEqual(['guilhem_d_ussel', 'hugues_de_fer', 'averroes']);
  });
});

describe('BattleScene', () => {
  function press(scene: BattleScene, input: Input, key: string, ticks = 1): void {
    input.keyDown(key);
    for (let i = 0; i < ticks; i++) {
      scene.update(input);
      input.endTick();
    }
    input.keyUp(key);
  }

  it('menu Attaquer / Compétences / Objets / Fuir, cible, résolution, victoire et récompenses', () => {
    const ctx = makeContext();
    const state = newGameAt('sandbox_abbaye');
    addItem(state, 'potion_d_herbes');
    const hero = fighter('guilhem_d_ussel', 'party', { atk: 99, agi: 99, hp: 12, maxHp: 30, mp: 6, maxMp: 6, name: 'Guilhem' });
    const enemies = [fighter('e1', 'enemy', { hp: 1, rewards: { exp: 12, deniers: 16, drops: [] } }), fighter('e2', 'enemy', { hp: 1, rewards: { exp: 0, deniers: 0, drops: [] } })];
    const battle = new Battle({ party: [hero], enemies, inventory: state.inventory, rng: seq(0.5, 0.9) });
    let ended: string | undefined;
    const scene = new BattleScene(ctx, battle, state, (r) => (ended = r.outcome));
    ctx.stack.push(scene);
    const input = new Input();

    expect(scene.currentMode).toBe('messages');
    press(scene, input, 'Enter', 3);
    while (scene.currentMode === 'messages') press(scene, input, 'Enter');
    expect(scene.currentMode).toBe('command');
    const menu = (scene as unknown as { mode: { menu: { items: { label: string; enabled: boolean }[] } } }).mode.menu;
    expect(menu.items.map((i) => i.label)).toEqual(['Attaquer', 'Compétences', 'Objets', 'Fuir']);
    expect(menu.items.map((i) => i.enabled)).toEqual([true, false, true, true]); // pas de compétence connue

    press(scene, input, 'Enter'); // Attaquer -> choix de la cible
    expect(scene.currentMode).toBe('target');
    press(scene, input, 'Escape'); // retour
    expect(scene.currentMode).toBe('command');
    press(scene, input, 'Enter');
    press(scene, input, 'ArrowDown');
    press(scene, input, 'Enter');
    for (let i = 0; i < 400 && ctx.stack.top === scene; i++) press(scene, input, 'Enter');
    expect(battle.phase === 'input' || battle.phase === 'ended').toBe(true);
    // e1 est encore debout : second tour
    while (ctx.stack.top === scene && scene.currentMode !== 'command') press(scene, input, 'Enter');
    if (ctx.stack.top === scene) {
      press(scene, input, 'Enter');
      press(scene, input, 'Enter');
      for (let i = 0; i < 400 && ctx.stack.top === scene; i++) press(scene, input, 'Enter');
    }
    expect(ended).toBe('victory');
    expect(ctx.stack.size).toBe(0);
    expect(state.hero.exp).toBe(12);
    expect(state.hero.level).toBe(2);
    expect(state.hero.gold).toBe(16);
    expect(heard(ctx)).toContain('bump');
    expect(countItem(state, 'potion_d_herbes')).toBe(1);
  });

  it('l’embuscade se déclenche en marchant sur la case de la nef, une seule fois', () => {
    const ctx = makeContext();
    const state = Object.assign(newGameAt('sandbox_abbaye'), { x: 11, y: 11, facing: 'up' as const });
    const game = new GameScene(ctx, state);
    ctx.stack.push(game);
    const input = new Input();
    input.keyDown('ArrowUp');
    for (let i = 0; i < 40 && ctx.stack.size === 1; i++) {
      ctx.stack.update(input);
      input.endTick();
    }
    expect(ctx.stack.size).toBe(2);
    expect(ctx.stack.top).toBeInstanceOf(BattleScene);
  });
});
