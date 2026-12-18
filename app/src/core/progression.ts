import type { BaseStats } from './battle/defaults';
import type { Rewards } from './battle/types';
import type { GameState } from '../state/game-state';

/**
 * Progression des chapitres : courbe d'EXP et croissances de `factory/rpg/ch1/balance.md` [invention].
 * (La sandbox garde sa courbe de démonstration, `core/battle/rewards.ts`.)
 */
export const EXP_TO_LEVEL: readonly number[] = [0, 0, 15, 50, 120, 230, 400, 700, 1000, 1450, 2050, 2800, 3700, 4600, 5400];
export const MAX_LEVEL = EXP_TO_LEVEL.length - 1;

/** EXP d'enquête par indice ajouté au Carnet (balance.md). */
export const CLUE_EXP = 8;

/** Croissance par niveau (PV, PM, Attaque, Défense, Agilité) ; stats de base = niveau 1 dans `data/characters/`. */
export const GROWTH: Readonly<Record<string, BaseStats>> = {
  guilhem_d_ussel: { hp: 14, mp: 3, atk: 3, def: 2, agi: 1 },
  hugues_de_fer: { hp: 18, mp: 1, atk: 2, def: 3, agi: 1 },
  averroes: { hp: 10, mp: 5, atk: 2, def: 2, agi: 1 },
  robert_de_locksley: { hp: 11, mp: 2, atk: 4, def: 1, agi: 2 },
  bartolomeo: { hp: 10, mp: 2, atk: 2, def: 1, agi: 2 },
  anna_maria: { hp: 9, mp: 2, atk: 3, def: 1, agi: 2 },
  nedjm_arslan: { hp: 9, mp: 4, atk: 2, def: 1, agi: 2 },
};
const NO_GROWTH: BaseStats = { hp: 8, mp: 2, atk: 2, def: 2, agi: 1 };

export const growthOf = (id: string): BaseStats => GROWTH[id] ?? NO_GROWTH;

/** Stats au niveau demandé : base (niveau 1) + croissance × (niveau − 1). */
export function statsAtLevel(base: BaseStats, id: string, level: number): BaseStats {
  const g = growthOf(id);
  const n = Math.max(0, level - 1);
  return { hp: base.hp + g.hp * n, mp: base.mp + g.mp * n, atk: base.atk + g.atk * n, def: base.def + g.def * n, agi: base.agi + g.agi * n };
}

export function levelForExp(exp: number): number {
  let level = 1;
  while (level < MAX_LEVEL && exp >= (EXP_TO_LEVEL[level + 1] ?? Infinity)) level++;
  return level;
}

/** Ce que l'EXP modifie chez un héros ou un compagnon. */
export interface Member {
  level: number;
  exp: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
}

/** Ajoute de l'EXP ; chaque niveau gagné augmente PV/PM max (et rend autant). Renvoie les niveaux gagnés. */
export function grantExp(member: Member, id: string, exp: number): number {
  member.exp += exp;
  const g = growthOf(id);
  let gained = 0;
  while (member.level < MAX_LEVEL && member.level < levelForExp(member.exp)) {
    member.level++;
    member.maxHp += g.hp;
    member.hp += g.hp;
    member.maxMp += g.mp;
    member.mp += g.mp;
    gained++;
  }
  return gained;
}

export const HERO_ID = 'guilhem_d_ussel';

/** Niveau moyen de l'équipe (héros compris), arrondi à l'entier inférieur. */
export function averageLevel(state: GameState): number {
  const levels = [state.hero.level, ...state.companions.map((c) => c.level)];
  return Math.floor(levels.reduce((a, b) => a + b, 0) / levels.length);
}

/** Niveau d'un compagnon qui rejoint : niveau moyen de l'équipe − 1, au minimum 1 (combat-plan §3.1). */
export function joiningLevel(state: GameState): number {
  return Math.max(1, averageLevel(state) - 1);
}

/** EXP à tous les membres ; renvoie les messages de montée de niveau. */
export function grantPartyExp(state: GameState, exp: number): string[] {
  const messages: string[] = [];
  if (grantExp(state.hero, HERO_ID, exp) > 0) messages.push(`${state.hero.name} passe au niveau ${state.hero.level} !`);
  for (const c of state.companions) {
    if (grantExp(c, c.id, exp) > 0) messages.push(`${c.name} passe au niveau ${c.level} !`);
  }
  return messages;
}

/** Compagnons qui combattent avec Guilhem (le héros occupe la quatrième place) ; les suivants forment la réserve. */
export const ACTIVE_COMPANIONS = 3;

/** Récompenses de combat : EXP à l'équipe active, moitié moins à la réserve, deniers à la bourse. */
export function applyPartyRewards(state: GameState, rewards: Rewards): string[] {
  state.hero.gold += rewards.deniers;
  const messages: string[] = [];
  // Équipe scindée (`state.team`) : seuls ses membres touchent la pleine part.
  const full = (id: string, i: number): boolean => (state.team ? state.team.includes(id) : i < ACTIVE_COMPANIONS);
  const heroExp = state.team && !state.team.includes(HERO_ID) ? Math.floor(rewards.exp / 2) : rewards.exp;
  if (grantExp(state.hero, HERO_ID, heroExp) > 0) messages.push(`${state.hero.name} passe au niveau ${state.hero.level} !`);
  state.companions.forEach((c, i) => {
    const exp = full(c.id, i) ? rewards.exp : Math.floor(rewards.exp / 2);
    if (grantExp(c, c.id, exp) > 0) messages.push(`${c.name} passe au niveau ${c.level} !`);
  });
  return messages;
}
