import type { Rewards } from './types';

/** Partie de `Hero` que les récompenses modifient. */
export interface Progress {
  level: number;
  exp: number;
  gold: number;
  hp: number;
  maxHp: number;
  maxMp: number;
  mp: number;
}

export const MAX_LEVEL = 99;
const HP_PER_LEVEL = 6;
const MP_PER_LEVEL = 1;

/** EXP cumulée requise pour atteindre un niveau [invention] : 0, 10, 30, 60, 100... */
export function expForLevel(level: number): number {
  return 5 * (level - 1) * level;
}

/** Ajoute EXP et deniers ; chaque niveau gagné augmente PV et PM max (et rend autant de PV/PM). Renvoie le nombre de niveaux gagnés. */
export function applyRewards(hero: Progress, rewards: Rewards): number {
  hero.exp += rewards.exp;
  hero.gold += rewards.deniers;
  let gained = 0;
  while (hero.level < MAX_LEVEL && hero.exp >= expForLevel(hero.level + 1)) {
    hero.level++;
    hero.maxHp += HP_PER_LEVEL;
    hero.hp += HP_PER_LEVEL;
    hero.maxMp += MP_PER_LEVEL;
    hero.mp += MP_PER_LEVEL;
    gained++;
  }
  return gained;
}
