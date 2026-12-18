import {
  DEFAULT_CHARACTER_STATS,
  DEFAULT_ENEMY_REWARDS,
  DEFAULT_ENEMY_STATS,
  DEFAULT_SKILLS,
  FALLBACK_CHARACTER_STATS,
  type BaseStats,
} from './defaults';
import type { Combatant, EnemyAi, SkillDef } from './types';

type Raw = Record<string, unknown>;

const asRecord = (value: unknown): Raw => (typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Raw) : {});
const asString = (value: unknown, fallback: string): string => (typeof value === 'string' && value !== '' ? value : fallback);
const asNumber = (value: unknown): number | undefined => (typeof value === 'number' && Number.isFinite(value) ? value : undefined);

/** Stats du JSON, champ par champ : un `null` (ou un champ absent) retombe sur la valeur de repli. */
export function resolveStats(rawStats: unknown, fallback: BaseStats): BaseStats {
  const raw = asRecord(rawStats);
  const pick = (key: keyof BaseStats): number => {
    const n = asNumber(raw[key]);
    return n !== undefined && n >= 0 ? n : fallback[key];
  };
  return { hp: Math.max(1, pick('hp')), mp: pick('mp'), atk: pick('atk'), def: pick('def'), agi: pick('agi') };
}

function blank(uid: string, id: string, name: string, side: Combatant['side'], s: BaseStats): Combatant {
  return { uid, id, name, side, hp: s.hp, maxHp: s.hp, mp: s.mp, maxMp: s.mp, atk: s.atk, def: s.def, agi: s.agi, statuses: [], skills: [] };
}

/** Ennemi depuis un JSON de `data/enemies` (`uid` : identifiant unique dans le combat). */
export function buildEnemy(raw: unknown, uid: string): Combatant {
  const data = asRecord(raw);
  const tier = asString(data['tier'], 'base');
  const stats = resolveStats(data['stats'], DEFAULT_ENEMY_STATS[tier] ?? DEFAULT_ENEMY_STATS['base']!);
  const enemy = blank(uid, asString(data['id'], uid), asString(data['name'], 'Ennemi'), 'enemy', stats);
  const rewards = asRecord(data['rewards']);
  const drops = Array.isArray(rewards['drops']) ? rewards['drops'].filter((d): d is string => typeof d === 'string') : [];
  enemy.rewards = {
    exp: asNumber(rewards['exp']) ?? DEFAULT_ENEMY_REWARDS.exp,
    deniers: asNumber(rewards['deniers']) ?? DEFAULT_ENEMY_REWARDS.deniers,
    drops,
  };
  const ai = data['ai'];
  enemy.stealable = drops;
  enemy.ai = ai === 'weakest' || ai === 'random' ? (ai as EnemyAi) : 'random';
  return enemy;
}

/** Plusieurs ennemis du même type : `Coupe-jarret du port A`, `... B`. */
export function labelDuplicates(enemies: Combatant[]): Combatant[] {
  for (const enemy of enemies) {
    const same = enemies.filter((e) => e.id === enemy.id);
    if (same.length > 1) enemy.name = `${enemy.name} ${String.fromCharCode(65 + same.indexOf(enemy))}`;
  }
  return enemies;
}

/** PV/PM courants d'un héros déjà en partie (l'état de jeu prime sur les stats de base). */
export interface CurrentVitals {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
}

export function buildCharacter(raw: unknown, current?: CurrentVitals): Combatant {
  const data = asRecord(raw);
  const id = asString(data['id'], 'inconnu');
  const stats = resolveStats(data['stats'], DEFAULT_CHARACTER_STATS[id] ?? FALLBACK_CHARACTER_STATS);
  const member = blank(id, id, asString(data['name'], id), 'party', stats);
  const skills = Array.isArray(data['skills']) ? data['skills'].filter((s): s is string => typeof s === 'string') : [];
  Object.assign(member, { skills });
  if (current) Object.assign(member, { hp: current.hp, maxHp: current.maxHp, mp: current.mp, maxMp: current.maxMp });
  return member;
}

/** Compétence depuis `data/skills` : le JSON donne le nom ; type, cible, coût (`null`) et puissance retombent sur les valeurs par défaut. */
export function buildSkill(raw: unknown): SkillDef | undefined {
  const data = asRecord(raw);
  const id = asString(data['id'], '');
  const base = DEFAULT_SKILLS[id];
  if (!base) return undefined; // type sans règle de combat (ex. `steal`)
  return { ...base, name: asString(data['name'], base.name), mpCost: asNumber(data['mp_cost']) ?? base.mpCost };
}
