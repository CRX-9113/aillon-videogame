import { Battle, DEFAULT_SKILLS, MAX_PARTY, buildCharacter, buildEnemy, buildSkill, labelDuplicates, type Combatant, type Rng, type SkillDef } from './core/battle';
import { HERO_ID, statsAtLevel } from './core/progression';
import { DEFAULT_CHARACTER_STATS, FALLBACK_CHARACTER_STATS, type BaseStats } from './core/battle/defaults';
import { resolveStats } from './core/battle/factory';
import { equipmentBonuses } from './core/equipment';
import { ITEMS } from './content';
import type { GameState } from './state/game-state';

// Les stats `null` des JSON sont complétées par les valeurs de repli de `core/battle/defaults.ts`.
const enemyFiles = import.meta.glob<unknown>('../../data/enemies/*.json', { eager: true, import: 'default' });
const characterFiles = import.meta.glob<unknown>('../../data/characters/*.json', { eager: true, import: 'default' });
const skillFiles = import.meta.glob<unknown>('../../data/skills/*.json', { eager: true, import: 'default' });

const byId = (files: Record<string, unknown>): Map<string, unknown> =>
  new Map(Object.values(files).flatMap((raw) => (typeof raw === 'object' && raw !== null && 'id' in raw ? [[String((raw as { id: unknown }).id), raw] as const] : [])));

const ENEMIES = byId(enemyFiles);
const CHARACTERS = byId(characterFiles);

export const BATTLE_SKILLS: ReadonlyMap<string, SkillDef> = new Map([
  ...Object.entries(DEFAULT_SKILLS),
  ...Object.values(skillFiles).flatMap((raw) => {
    const skill = buildSkill(raw);
    return skill ? [[skill.id, skill] as const] : [];
  }),
]);

/** Companions pouvant rejoindre le combat de démonstration (ordre d'arrivée dans l'équipe). */
export const AMBUSH_COMPANIONS = ['hugues_de_fer', 'averroes'] as const;

export { HERO_ID };

/** Membre d'équipe depuis `data/characters` (PV/PM courants de la partie pour le héros). */
export function partyMember(id: string, state?: GameState): Combatant {
  const hero = state?.hero;
  return buildCharacter(CHARACTERS.get(id) ?? { id }, hero ? { hp: hero.hp, maxHp: hero.maxHp, mp: hero.mp, maxMp: hero.maxMp } : undefined);
}

export function enemyGroup(ids: readonly string[]): Combatant[] {
  const counts = new Map<string, number>();
  const enemies = ids.map((id) => {
    const n = (counts.get(id) ?? 0) + 1;
    counts.set(id, n);
    return buildEnemy(ENEMIES.get(id) ?? { id, name: id }, `${id}_${n}`);
  });
  return labelDuplicates(enemies);
}

/** Embuscade du chapitre 1 : 2 coupe-jarrets contre Guilhem, éventuellement avec Hugues et/ou Averroès. */
export function createAmbush(state: GameState, companions: readonly string[] = [], rng?: Rng): Battle {
  const wanted = AMBUSH_COMPANIONS.filter((id) => companions.includes(id));
  return new Battle({
    party: [partyMember(HERO_ID, state), ...wanted.map((id) => partyMember(id))],
    enemies: enemyGroup(['coupe_jarret_port', 'coupe_jarret_port']),
    inventory: state.inventory,
    skills: BATTLE_SKILLS,
    ...(rng ? { rng } : {}),
  });
}

export const AMBUSH_INTRO = 'Deux coupe-jarrets surgissent de la pénombre !';

export interface CharacterInfo {
  id: string;
  name: string;
  /** Stats au niveau 1 (repli sur les valeurs par défaut si le JSON a des `null`). */
  base: BaseStats;
}

/** Nom et stats de niveau 1 d'un personnage de `data/characters`. */
export function characterInfo(id: string): CharacterInfo {
  const raw = CHARACTERS.get(id) as { name?: unknown; stats?: unknown } | undefined;
  return {
    id,
    name: typeof raw?.name === 'string' ? raw.name : id,
    base: resolveStats(raw?.stats, DEFAULT_CHARACTER_STATS[id] ?? FALLBACK_CHARACTER_STATS),
  };
}

/** Équipe de la partie en cours : héros puis compagnons, stats du niveau atteint + équipement de l'inventaire, PV/PM courants. */
export function partyFromState(state: GameState): Combatant[] {
  const build = (id: string, level: number, vitals: { hp: number; maxHp: number; mp: number; maxMp: number }): Combatant => {
    const member = partyMember(id);
    const { atk, def, agi } = statsAtLevel(characterInfo(id).base, id, level);
    return Object.assign(member, { atk, def, agi, ...vitals });
  };
  const hero = build(HERO_ID, state.hero.level, state.hero);
  const companion = (c: GameState['companions'][number]): Combatant => Object.assign(build(c.id, c.level, c), { name: c.name });
  let members: Combatant[] | undefined;
  if (state.team) {
    // Équipe scindée : seuls les membres de `state.team` combattent, dans l'ordre de la liste.
    const picked = state.team.flatMap((id) => (id === HERO_ID ? [hero] : state.companions.filter((c) => c.id === id).map(companion)));
    if (picked.length > 0) members = picked.slice(0, MAX_PARTY);
  }
  // Au plus MAX_PARTY combattants : le héros et les premiers compagnons ; les autres restent en réserve.
  members ??= [hero, ...state.companions.slice(0, MAX_PARTY - 1).map(companion)];
  const bonuses = equipmentBonuses(members.map((m) => m.id), state.inventory, (id) => ITEMS.get(id));
  for (const m of members) {
    const b = bonuses.get(m.id);
    if (b) Object.assign(m, { atk: m.atk + b.atk, def: m.def + b.def, agi: m.agi + b.agi });
  }
  return members;
}

export interface ScriptedBattleOptions {
  canFlee?: boolean;
  /** Butin d'objets des ennemis (faux par défaut : les combats scriptés ne donnent que EXP et deniers). */
  drops?: boolean;
  rng?: Rng;
  /** PV de départ du premier ennemi, en fraction de ses PV max (boss qui garde ses blessures d'une phase à l'autre). */
  enemyHp?: number;
  /** Multiplicateur d'Attaque de tous les ennemis (rage). */
  atkMult?: number;
  /** Multiplicateur de Défense du boss seul (phase affaiblie). */
  defMult?: number;
  phase?: { below?: number; turns?: number };
}

/** Combat de trame : équipe de la partie contre un groupe d'ennemis de `data/enemies`. */
export function createScriptedBattle(state: GameState, enemyIds: readonly string[], options: ScriptedBattleOptions = {}): Battle {
  const enemies = enemyGroup(enemyIds);
  const boss = enemies[0];
  if (boss && options.enemyHp !== undefined) boss.hp = Math.max(1, Math.round(boss.maxHp * options.enemyHp));
  if (options.atkMult !== undefined) for (const e of enemies) e.atk = Math.round(e.atk * options.atkMult);
  if (boss && options.defMult !== undefined) boss.def = Math.round(boss.def * options.defMult);
  if (!options.drops) for (const e of enemies) if (e.rewards) e.rewards = { ...e.rewards, drops: [] };
  return new Battle({
    party: partyFromState(state),
    enemies,
    inventory: state.inventory,
    skills: BATTLE_SKILLS,
    canFlee: options.canFlee ?? false,
    ...(options.phase ? { phase: options.phase } : {}),
    ...(options.rng ? { rng: options.rng } : {}),
  });
}
