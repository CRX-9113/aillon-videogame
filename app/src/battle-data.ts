import { Battle, DEFAULT_SKILLS, buildCharacter, buildEnemy, buildSkill, labelDuplicates, type Combatant, type Rng, type SkillDef } from './core/battle';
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

export const HERO_ID = 'guilhem_d_ussel';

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
