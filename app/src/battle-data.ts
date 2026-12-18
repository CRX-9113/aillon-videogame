import { Battle, DEFAULT_SKILLS, buildCharacter, buildEnemy, buildSkill, labelDuplicates, type Combatant, type Rng, type SkillDef } from './core/battle';
import { HERO_ID, statsAtLevel } from './core/progression';
import { DEFAULT_CHARACTER_STATS, FALLBACK_CHARACTER_STATS, type BaseStats } from './core/battle/defaults';
import { resolveStats } from './core/battle/factory';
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

/** Équipe de la partie en cours : héros puis compagnons, stats du niveau atteint, PV/PM courants. */
export function partyFromState(state: GameState): Combatant[] {
  const build = (id: string, level: number, vitals: { hp: number; maxHp: number; mp: number; maxMp: number }): Combatant => {
    const member = partyMember(id);
    const { atk, def, agi } = statsAtLevel(characterInfo(id).base, id, level);
    return Object.assign(member, { atk, def, agi, ...vitals });
  };
  return [
    build(HERO_ID, state.hero.level, state.hero),
    ...state.companions.map((c) => Object.assign(build(c.id, c.level, c), { name: c.name })),
  ];
}

export interface ScriptedBattleOptions {
  canFlee?: boolean;
  /** Butin d'objets des ennemis (faux par défaut : les combats scriptés ne donnent que EXP et deniers). */
  drops?: boolean;
  rng?: Rng;
}

/** Combat de trame : équipe de la partie contre un groupe d'ennemis de `data/enemies`. */
export function createScriptedBattle(state: GameState, enemyIds: readonly string[], options: ScriptedBattleOptions = {}): Battle {
  const enemies = enemyGroup(enemyIds);
  if (!options.drops) for (const e of enemies) if (e.rewards) e.rewards = { ...e.rewards, drops: [] };
  return new Battle({
    party: partyFromState(state),
    enemies,
    inventory: state.inventory,
    skills: BATTLE_SKILLS,
    canFlee: options.canFlee ?? false,
    ...(options.rng ? { rng: options.rng } : {}),
  });
}
