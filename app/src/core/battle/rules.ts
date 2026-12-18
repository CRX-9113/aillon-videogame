import { COURAGE_ATK_MULT, GUARD_DEF_MULT, SLOW_AGI_MULT } from './defaults';
import type { Combatant, EnemyAi, Rng, Side, StatusEffect, StatusId } from './types';

export const MAX_PARTY = 4;
export const MAX_ENEMIES = 6;
export const CRIT_CHANCE = 1 / 16;
export const CRIT_MULTIPLIER = 1.5;
/** Variation des dégâts : ±10 %. */
export const DAMAGE_VARIANCE = 0.1;
/** Aléa de l'ordre des tours : l'initiative vaut Agilité × [0,9 ; 1,1]. */
export const INITIATIVE_VARIANCE = 0.1;

export const isAlive = (c: Combatant): boolean => c.hp > 0;

export function hasStatus(c: Combatant, id: StatusId): boolean {
  return c.statuses.some((s) => s.id === id);
}

/** Ajoute ou prolonge un statut (jamais sur un mort) ; renvoie vrai si le statut était absent. */
export function addStatus(c: Combatant, id: StatusId, turns: number, forUid?: string): boolean {
  if (!isAlive(c)) return false;
  const existing: StatusEffect | undefined = c.statuses.find((s) => s.id === id);
  if (existing) {
    existing.turns = Math.max(existing.turns, turns);
    if (forUid !== undefined) existing.for = forUid;
    return false;
  }
  c.statuses.push({ id, turns, ...(forUid !== undefined ? { for: forUid } : {}) });
  return true;
}

export function removeStatus(c: Combatant, id: StatusId): void {
  c.statuses = c.statuses.filter((s) => s.id !== id);
}

/** Étourdi ou endormi : ne peut pas agir. */
export const isIncapacitated = (c: Combatant): boolean => hasStatus(c, 'stun') || hasStatus(c, 'sleep');

export function effectiveAtk(c: Combatant): number {
  return hasStatus(c, 'courage') ? c.atk * COURAGE_ATK_MULT : c.atk;
}

export const effectiveDef = (c: Combatant): number => (hasStatus(c, 'guard') ? c.def * GUARD_DEF_MULT : c.def);

export const effectiveAgi = (c: Combatant): number => (hasStatus(c, 'slow') ? c.agi * SLOW_AGI_MULT : c.agi);

/** Dégâts = max(1, (Attaque × puissance − Défense) × variation ±10 %), puis ×1,5 en critique (1/16). */
export function computeDamage(attacker: Combatant, defender: Combatant, rng: Rng, power = 1, critMult = 1): { amount: number; crit: boolean } {
  const variance = 1 - DAMAGE_VARIANCE + 2 * DAMAGE_VARIANCE * rng();
  const crit = rng() < CRIT_CHANCE * critMult;
  const base = Math.max(1, Math.round((effectiveAtk(attacker) * power - effectiveDef(defender)) * variance));
  return { amount: crit ? Math.max(1, Math.round(base * CRIT_MULTIPLIER)) : base, crit };
}

/** Ordre de résolution : Agilité (± aléa léger) décroissante ; à égalité, le camp du joueur d'abord. */
export function orderBySpeed<T extends { actor: Combatant }>(entries: readonly T[], rng: Rng): T[] {
  return entries
    .map((entry, index) => ({
      entry,
      index,
      initiative: effectiveAgi(entry.actor) * (1 - INITIATIVE_VARIANCE + 2 * INITIATIVE_VARIANCE * rng()),
    }))
    .sort((a, b) => b.initiative - a.initiative || sideRank(a.entry.actor.side) - sideRank(b.entry.actor.side) || a.index - b.index)
    .map((e) => e.entry);
}

const sideRank = (side: Side): number => (side === 'party' ? 0 : 1);

function averageAgi(list: readonly Combatant[]): number {
  const alive = list.filter(isAlive);
  return alive.length === 0 ? 0 : alive.reduce((sum, c) => sum + c.agi, 0) / alive.length;
}

/** Chance de fuite : 50 % à Agilité égale, ±5 points par point d'écart, bornée à 10-95 %. */
export function fleeChance(party: readonly Combatant[], enemies: readonly Combatant[]): number {
  return Math.min(0.95, Math.max(0.1, 0.5 + (averageAgi(party) - averageAgi(enemies)) * 0.05));
}

/** IA ennemie simple : choisit la cible d'une attaque parmi les membres vivants de l'équipe. */
export function chooseTarget(ai: EnemyAi, party: readonly Combatant[], rng: Rng): Combatant | undefined {
  const alive = party.filter(isAlive);
  if (alive.length === 0) return undefined;
  const taunter = alive.find((c) => hasStatus(c, 'taunt'));
  if (taunter) return taunter;
  if (ai === 'weakest') return alive.reduce((low, c) => (c.hp < low.hp ? c : low));
  return alive[Math.min(alive.length - 1, Math.floor(rng() * alive.length))];
}

/** Dégâts de fin de tour d'un statut (0 si le statut n'en inflige pas). */
export function statusDamage(c: Combatant, id: StatusId): number {
  const fraction: Partial<Record<StatusId, number>> = { bleed: 16, poison: 8, burn: 10 };
  const divisor = fraction[id];
  return divisor === undefined ? 0 : Math.max(1, Math.floor(c.maxHp / divisor));
}

/** Messages d'apparition et de fin de chaque statut. */
export const STATUS_TEXT: Readonly<Record<StatusId, { start: (name: string) => string; end: (name: string) => string }>> = {
  stun: { start: (n) => `${n} est étourdi !`, end: (n) => `${n} reprend ses esprits.` },
  bleed: { start: (n) => `${n} saigne !`, end: (n) => `${n} ne saigne plus.` },
  poison: { start: (n) => `${n} est empoisonné !`, end: (n) => `${n} n'est plus empoisonné.` },
  sleep: { start: (n) => `${n} s'endort !`, end: (n) => `${n} se réveille.` },
  burn: { start: (n) => `${n} est en feu !`, end: (n) => `${n} n'est plus en feu.` },
  courage: { start: (n) => `${n} est plein de courage !`, end: (n) => `Le courage de ${n} retombe.` },
  slow: { start: (n) => `${n} est ralenti !`, end: (n) => `${n} retrouve son allure.` },
  taunt: { start: (n) => `${n} attire tous les regards !`, end: (n) => `${n} n'attire plus les coups.` },
  guard: { start: (n) => `${n} se tient en garde !`, end: (n) => `${n} baisse sa garde.` },
};
