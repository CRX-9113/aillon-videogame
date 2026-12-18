import type { BaseStats } from './battle/defaults';

export type StatBonus = Pick<BaseStats, 'atk' | 'def' | 'agi'>;

interface EquipmentItem {
  id: string;
  kind: string;
  effect: string;
}

type Slot = 'weapon' | 'body' | 'hands';

const STAT_PATTERNS: readonly (readonly [keyof StatBonus, RegExp])[] = [
  ['atk', /Attaque \+(\d+)/],
  ['def', /Défense \+(\d+)/],
  ['agi', /Agilité \+(\d+)/],
];

/** Mentions de personnages dans le texte d'effet (« pour Guilhem ou Hugues ») ; aucune mention = tout le monde. */
const HOLDERS: readonly (readonly [string, RegExp])[] = [
  ['guilhem_d_ussel', /Guilhem/],
  ['hugues_de_fer', /Hugues/],
  ['averroes', /Averro[eè]s/],
  ['robert_de_locksley', /Locksley/],
  ['bartolomeo', /Bartolomeo/],
  ['anna_maria', /Anna/],
  ['nedjm_arslan', /Nedjm/],
];

export interface Gear {
  id: string;
  slot: Slot;
  bonus: StatBonus;
  /** Porteurs désignés ; absent = tout membre peut le porter. */
  holders?: readonly string[];
}

/** Lit l'équipement depuis les champs `kind` et `effect` de `data/items` ; undefined si l'objet n'est ni une arme ni une armure. */
export function parseGear(item: EquipmentItem): Gear | undefined {
  if (item.kind !== 'weapon' && item.kind !== 'armor') return undefined;
  const bonus: StatBonus = { atk: 0, def: 0, agi: 0 };
  for (const [stat, re] of STAT_PATTERNS) bonus[stat] = Number(re.exec(item.effect)?.[1] ?? 0);
  const holders = HOLDERS.filter(([, re]) => re.test(item.effect)).map(([id]) => id);
  const slot: Slot = item.kind === 'weapon' ? 'weapon' : /gantelet/i.test(item.id) ? 'hands' : 'body';
  return { id: item.id, slot, bonus, ...(holders.length > 0 ? { holders } : {}) };
}

const score = (b: StatBonus): number => b.atk + b.def + b.agi;

/**
 * Équipement automatique : chaque membre, dans l'ordre de l'équipe, porte le meilleur exemplaire disponible
 * de chaque emplacement (arme, armure, gants) parmi les objets de l'inventaire ; un exemplaire n'équipe qu'un membre.
 */
export function equipmentBonuses(memberIds: readonly string[], inventory: readonly { id: string; qty: number }[], lookup: (id: string) => EquipmentItem | undefined): Map<string, StatBonus> {
  const stock = new Map<string, number>();
  const pool: Gear[] = [];
  for (const { id, qty } of inventory) {
    const item = lookup(id);
    const gear = item && parseGear(item);
    if (!gear || qty <= 0) continue;
    stock.set(id, qty);
    pool.push(gear);
  }
  const result = new Map<string, StatBonus>();
  for (const member of memberIds) {
    const total: StatBonus = { atk: 0, def: 0, agi: 0 };
    for (const slot of ['weapon', 'body', 'hands'] as const) {
      const best = pool
        .filter((g) => g.slot === slot && (stock.get(g.id) ?? 0) > 0 && (!g.holders || g.holders.includes(member)))
        .sort((a, b) => score(b.bonus) - score(a.bonus))[0];
      if (!best) continue;
      stock.set(best.id, (stock.get(best.id) ?? 0) - 1);
      total.atk += best.bonus.atk;
      total.def += best.bonus.def;
      total.agi += best.bonus.agi;
    }
    result.set(member, total);
  }
  return result;
}
