import type { EnemyAi, SkillDef } from './types';

export interface BaseStats {
  hp: number;
  mp: number;
  atk: number;
  def: number;
  agi: number;
}

/**
 * VALEURS DE REPLI [invention] : les stats de `data/characters` et `data/enemies` peuvent être `null`
 * (équilibrage en cours). Elles ne servent que dans ce cas et seront remplacées par les données.
 */
export const DEFAULT_CHARACTER_STATS: Readonly<Record<string, BaseStats>> = {
  guilhem_d_ussel: { hp: 30, mp: 6, atk: 12, def: 4, agi: 8 },
  hugues_de_fer: { hp: 40, mp: 0, atk: 11, def: 7, agi: 4 },
  averroes: { hp: 24, mp: 10, atk: 6, def: 3, agi: 6 },
};
export const FALLBACK_CHARACTER_STATS: BaseStats = { hp: 24, mp: 4, atk: 9, def: 4, agi: 6 };

export const DEFAULT_ENEMY_STATS: Readonly<Record<string, BaseStats>> = {
  base: { hp: 20, mp: 0, atk: 12, def: 3, agi: 5 },
  dungeon: { hp: 40, mp: 0, atk: 16, def: 6, agi: 7 },
  mini_boss: { hp: 90, mp: 0, atk: 20, def: 9, agi: 8 },
  boss: { hp: 180, mp: 0, atk: 26, def: 12, agi: 10 },
};

export const DEFAULT_ENEMY_REWARDS = { exp: 4, deniers: 5 } as const;

export const DEFAULT_ENEMY_AI: EnemyAi = 'random';

/** Compétences connues ; le JSON de `data/skills` en complète le nom, `mp_cost: null` retombe sur ces valeurs. */
export const DEFAULT_SKILLS: Readonly<Record<string, SkillDef>> = {
  chant_de_vielle: { id: 'chant_de_vielle', name: 'Chant de vielle', kind: 'buff', target: 'party', mpCost: 2, power: 0 },
  onguent_d_ibn_rushd: { id: 'onguent_d_ibn_rushd', name: "Onguent d'Ibn Rushd", kind: 'heal', target: 'ally', mpCost: 2, power: 15 },
};

/** Effets des objets utilisables en combat : soin d'un allié, ou `zone` = dégâts fixes à tous les ennemis (+ brûlure). */
export interface ItemEffect {
  heal: number;
  zone?: { damage: number; burnChance: number };
}

export const ITEM_EFFECTS: Readonly<Record<string, ItemEffect>> = {
  potion_d_herbes: { heal: 15 },
  baume_d_herbes: { heal: 60 },
  feu_persan: { heal: 0, zone: { damage: 40, burnChance: 0.3 } },
};

export const COURAGE_TURNS = 3;
export const COURAGE_ATK_MULT = 1.25;
