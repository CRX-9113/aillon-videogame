/** Générateur pseudo-aléatoire dans [0, 1) : injecté pour rendre les combats déterministes en test. */
export type Rng = () => number;

export type Side = 'party' | 'enemy';

/** Étourdi, Saignement, Poison, Sommeil, Brûlure, Courage (buff d'attaque), Ralenti (Agilité −30 %), Provocation (attire les coups ennemis), Garde (protège un allié, Défense +50 %). */
export type StatusId = 'stun' | 'bleed' | 'poison' | 'sleep' | 'burn' | 'courage' | 'slow' | 'taunt' | 'guard';

export interface StatusEffect {
  id: StatusId;
  /** Tours restants (décrémentés en fin de tour). */
  turns: number;
  /** `guard` : uid de l'allié protégé. */
  for?: string;
}

/** IA ennemie : cible au hasard, ou le membre le plus blessé. */
export type EnemyAi = 'random' | 'weakest';

export interface Rewards {
  exp: number;
  deniers: number;
  drops: string[];
}

/** Récompenses d'un ennemi : `drops` = objets possibles, chacun tiré à pile ou face. */
export interface EnemyRewards {
  exp: number;
  deniers: number;
  drops: readonly string[];
}

export interface Combatant {
  /** Identifiant unique dans le combat (deux coupe-jarrets : `coupe_jarret_port_1`, `_2`). */
  uid: string;
  /** Identifiant des données (`coupe_jarret_port`, `guilhem_d_ussel`). */
  id: string;
  name: string;
  side: Side;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  atk: number;
  def: number;
  agi: number;
  statuses: StatusEffect[];
  /** Compétences utilisables (ids de `SkillDef`). */
  skills: readonly string[];
  /** Ennemis seulement. */
  ai?: EnemyAi;
  rewards?: EnemyRewards;
  /** Objets que le vol à la tire peut dérober (indépendants du butin de fin de combat). */
  stealable?: readonly string[];
  /** Vrai une fois qu'un vol a été tenté sur cet ennemi (une tentative par ennemi). */
  stealTried?: boolean;
  /** Statut infligé par les coups de ce combattant. */
  onHit?: { status: StatusId; chance: number; turns: number };
}

export interface SkillDef {
  id: string;
  name: string;
  kind: 'attack' | 'heal' | 'buff' | 'debuff' | 'cure' | 'steal' | 'utility';
  target: 'enemy' | 'ally' | 'party' | 'all_enemies' | 'self';
  mpCost: number;
  /** attack : multiplicateur d'Attaque ; heal : PV rendus (avant `atkScale`). */
  power: number;
  /** attack : nombre de coups (1 par défaut). */
  hits?: number;
  /** attack : multiplicateur de la chance de coup critique. */
  critMult?: number;
  /** heal : PV supplémentaires = `atkScale` × Attaque du lanceur. */
  atkScale?: number;
  /** Statut infligé à chaque cible touchée (attack, debuff). */
  inflict?: { status: StatusId; chance: number; turns: number };
  /** cure : statuts guéris. */
  cure?: readonly StatusId[];
  /** Objet consommé à chaque usage (le lancement est refusé sans lui). */
  consumes?: string;
  /** utility/buff/debuff : effet particulier. */
  effect?: 'flee' | 'analyse' | 'guard' | 'taunt';
}

export type BattleAction =
  | { kind: 'attack'; target: string }
  | { kind: 'skill'; skillId: string; target?: string }
  | { kind: 'item'; itemId: string; target: string }
  | { kind: 'flee' };

export type BattleEvent =
  | { type: 'info'; text: string; actorId?: string; mpAfter?: number }
  | { type: 'damage'; text: string; targetId: string; amount: number; crit: boolean; hpAfter: number }
  | { type: 'heal'; text: string; targetId: string; amount: number; hpAfter: number }
  | { type: 'status'; text: string; targetId: string; status: StatusId; applied: boolean }
  | { type: 'buff'; text: string }
  | { type: 'down'; text: string; targetId: string }
  | { type: 'skip'; text: string }
  | { type: 'flee'; text: string; success: boolean }
  | { type: 'victory'; text: string; rewards: Rewards }
  | { type: 'defeat'; text: string };

export type BattlePhase = 'input' | 'resolving' | 'ended';
/** `phase` : le combat est coupé à la fin d'une phase de boss (le script enchaîne avec la suivante). */
export type BattleOutcome = 'victory' | 'defeat' | 'fled' | 'phase';

export interface InventoryLike {
  id: string;
  qty: number;
}
