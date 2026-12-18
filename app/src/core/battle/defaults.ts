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
  onguent_d_ibn_rushd: { id: 'onguent_d_ibn_rushd', name: "Onguent d'Ibn Rushd", kind: 'heal', target: 'ally', mpCost: 2, power: 15, atkScale: 2 },
  grand_onguent: { id: 'grand_onguent', name: 'Grand onguent', kind: 'heal', target: 'party', mpCost: 18, power: 25, atkScale: 3 },
  ballade_apaisante: { id: 'ballade_apaisante', name: 'Ballade apaisante', kind: 'heal', target: 'party', mpCost: 14, power: 20, atkScale: 2 },
  antidote_d_averroes: { id: 'antidote_d_averroes', name: "Antidote d'Averroès", kind: 'cure', target: 'ally', mpCost: 4, power: 0, cure: ['poison', 'bleed', 'burn'] },
  analyse_d_averroes: { id: 'analyse_d_averroes', name: "Analyse d'Averroès", kind: 'utility', target: 'enemy', mpCost: 3, power: 0, effect: 'analyse' },
  estocade: { id: 'estocade', name: 'Estocade', kind: 'attack', target: 'enemy', mpCost: 5, power: 1.6 },
  croc_en_jambe: { id: 'croc_en_jambe', name: 'Croc-en-jambe', kind: 'attack', target: 'enemy', mpCost: 4, power: 0.8, inflict: { status: 'stun', chance: 0.6, turns: 1 } },
  lame_de_danseuse: { id: 'lame_de_danseuse', name: 'Lame de danseuse', kind: 'attack', target: 'enemy', mpCost: 6, power: 0.8, hits: 2 },
  coup_de_bouclier: { id: 'coup_de_bouclier', name: 'Coup de bouclier', kind: 'attack', target: 'enemy', mpCost: 4, power: 1.2, inflict: { status: 'stun', chance: 0.4, turns: 1 } },
  tir_precis: { id: 'tir_precis', name: 'Tir précis', kind: 'attack', target: 'enemy', mpCost: 4, power: 1.5, critMult: 3 },
  tir_multiple: { id: 'tir_multiple', name: 'Tir multiple', kind: 'attack', target: 'all_enemies', mpCost: 9, power: 0.8 },
  feu_persan: { id: 'feu_persan', name: 'Feu persan', kind: 'attack', target: 'all_enemies', mpCost: 10, power: 2, inflict: { status: 'burn', chance: 0.3, turns: 3 }, consumes: 'feu_persan' },
  vol_a_la_tire: { id: 'vol_a_la_tire', name: 'Vol à la tire', kind: 'steal', target: 'enemy', mpCost: 3, power: 0 },
  diversion: { id: 'diversion', name: 'Diversion', kind: 'debuff', target: 'all_enemies', mpCost: 5, power: 0, inflict: { status: 'slow', chance: 1, turns: 3 } },
  illusion_de_bateleur: { id: 'illusion_de_bateleur', name: 'Illusion de bateleur', kind: 'debuff', target: 'all_enemies', mpCost: 8, power: 0, inflict: { status: 'stun', chance: 0.5, turns: 1 } },
  provocation: { id: 'provocation', name: 'Provocation', kind: 'debuff', target: 'all_enemies', mpCost: 2, power: 0, effect: 'taunt' },
  garde_de_hugues: { id: 'garde_de_hugues', name: 'Garde de Hugues', kind: 'buff', target: 'ally', mpCost: 3, power: 0, effect: 'guard' },
  franchissement: { id: 'franchissement', name: 'Franchissement', kind: 'utility', target: 'self', mpCost: 0, power: 0, effect: 'flee' },
  fumee_persane: { id: 'fumee_persane', name: 'Fumée persane', kind: 'utility', target: 'party', mpCost: 12, power: 0, effect: 'flee' },
};

export const GUARD_DEF_MULT = 1.5;
export const SLOW_AGI_MULT = 0.7;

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
