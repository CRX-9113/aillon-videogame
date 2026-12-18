import type { Direction } from '../core/input';

/**
 * Format des scripts de chapitre (JSON dans `src/content/<chapitre>.json`).
 * Tout est donnée : le moteur (`runner.ts`, `book.ts`) n'a aucune connaissance d'un chapitre en particulier.
 */

/**
 * Condition : `flag_x`, `!flag_x`, `item:<objet>`, `clue:<indice>`, `party:<personnage>`, `gold:<n>` (au moins n deniers)
 * (préfixe `!` = négation).
 * Un tableau est un ET ; `{ "or": [...] }` un OU ; `{ "not": c }` une négation.
 */
export type Condition = string | readonly Condition[] | { or: readonly Condition[] } | { not: Condition };


/** Un script : suite de commandes, ou id d'un script nommé du livre. */
export type ScriptRef = string | readonly Command[];

export interface ChoiceOption {
  label: string;
  /** Commandes jouées si ce choix est retenu. */
  do?: readonly Command[];
  /** Après `do`, la question est reposée (ex. « NON » qui renvoie vers « OUI »). */
  again?: boolean;
}

export type Command =
  /** Boîte de dialogue : `speaker` s'affiche dans une étiquette ; un `\n` dans `text` = nouvelle page. */
  | { op: 'say'; speaker?: string; text: string }
  /** Message système (sans locuteur). */
  | { op: 'system'; text: string }
  /** Écran noir et texte défilant (cinématique). */
  | { op: 'card'; text: string }
  | { op: 'choice'; prompt: string; options: readonly ChoiceOption[] }
  | { op: 'set'; flag: string }
  | { op: 'clear'; flag: string }
  | { op: 'if'; when: Condition; then?: readonly Command[]; else?: readonly Command[] }
  /** Joue un script nommé. */
  | { op: 'run'; script: string }
  | { op: 'end' }
  /** Recrute un compagnon (niveau moyen de l'équipe − 1, minimum 1). */
  | { op: 'join'; id: string }
  | { op: 'leave'; id: string }
  /** Ajoute un indice au Carnet (une seule fois) : message, EXP d'enquête, drapeau `clue_…` implicite via `clue:`. */
  | { op: 'clue'; id: string }
  | { op: 'give'; item: string; qty?: number; silent?: boolean }
  | { op: 'take'; item: string; qty?: number }
  | { op: 'gold'; amount: number; text?: string }
  | { op: 'exp'; amount: number }
  | { op: 'heal' }
  /** Combat scripté ; `drops` : butin d'objets des ennemis (faux par défaut). */
  | {
      op: 'battle';
      enemies: readonly string[];
      intro: string;
      canFlee?: boolean;
      noFleeMessage?: string;
      drops?: boolean;
      onVictory?: readonly Command[];
      /**
       * Défaite : `checkpoint` (défaut) ramène au dernier point `sv_…` du chapitre, ou au début de la scène, équipe soignée ;
       * `retry` recommence le combat, équipe remise comme avant ; `continue` poursuit le script.
       */
      onDefeat?: 'checkpoint' | 'retry' | 'continue';
      /** Thème du combat (id de piste) ; sinon boss/carte/chapitre, voir `audio/music-plan.ts`. */
      music?: string;
      /** Fond du combat (`quais`, `ruelle`, `interieur`, `abbaye`, `route`, `chateau`, `tanneries`, `caves`) ; sinon déduit de la carte courante. */
      background?: string;
      retryMessage?: string;
      onFlee?: readonly Command[];
      /** Boss en phases : PV de départ du premier ennemi (fraction ; ignorés si une phase précédente a laissé ses PV, qui se reportent), rage (× Attaque), fin de phase (PV sous `below`, ou après `turns` tours). */
      enemyHp?: number;
      atkMult?: number;
      /** Multiplicateur de Défense du boss (premier ennemi), ex. 0,7 = −30 %. */
      defMult?: number;
      phase?: { below?: number; turns?: number };
      /** Joué quand la phase prend fin (le script enchaîne avec le combat suivant). */
      onPhase?: readonly Command[];
    }
  /** Équipe qui joue et combat (ids, Guilhem compris s'il en fait partie ; le premier est dessiné) ; sans `ids`, tout le monde. */
  | { op: 'team'; ids?: readonly string[] }
  /** Mini-jeu : `rhythm` (spectacle), `archery` (tir à l'arc), `dosage` (énigme). `retry` : on recommence jusqu'à la réussite. */
  | { op: 'minigame'; game: 'rhythm' | 'archery' | 'dosage'; onWin?: readonly Command[]; onFail?: readonly Command[]; retry?: boolean }
  /** Compte à rebours en secondes ; à zéro, `onExpire` est joué (en exploration). Remplace le précédent. */
  | { op: 'timer'; seconds: number; label: string; onExpire: readonly Command[] }
  | { op: 'timerStop' }
  | { op: 'fade'; to: 'black' | 'clear'; ticks?: number }
  | { op: 'wait'; ticks: number }
  /** Change de carte (à jouer sous un fondu au noir). */
  | { op: 'teleport'; map: string; at: readonly [number, number]; facing?: Direction }
  /** Point de sauvegarde : pose `sv_…`, propose un emplacement. */
  | { op: 'save'; id: string; prompt: string; declined?: string }
  | { op: 'sfx'; event: 'itemGet' | 'saveOk' | 'error' | 'menuConfirm' | 'bump' | 'stairs' }
  | { op: 'night'; on: boolean }
  /** Musique de fond : `track` (id d'une piste de `assets/audio/music/`, ex. `bgm_ch1_quais`) ou `stop: true`. Reste jusqu'au prochain changement de carte. */
  | { op: 'music'; track?: string; stop?: boolean }
  /** Jingle one-shot : la musique baisse pendant sa lecture puis reprend. */
  | { op: 'jingle'; track: string }
  | { op: 'showNpc'; id: string; at?: readonly [number, number]; facing?: Direction }
  | { op: 'hideNpc'; id: string }
  | { op: 'moveNpc'; id: string; to: readonly [number, number]; facing?: Direction }
  | { op: 'faceNpc'; id: string; facing: Direction }
  /** Marque un coffre comme ouvert sans rien donner. */
  | { op: 'openChest'; map: string; at: readonly [number, number] }
  /** Marque une porte comme déverrouillée sans consommer de clé. */
  | { op: 'openDoor'; map: string; at: readonly [number, number] }
  /** Enchaîne avec le chapitre suivant : la partie continue (équipe, objets, drapeaux), à la carte de départ du livre cible. */
  | { op: 'chapter'; id: string };

export type CommandOp = Command['op'];

export interface ClueDef {
  title: string;
  /** Texte du Carnet (paraphrase, courte). */
  text: string;
  /** EXP d'enquête ; 8 par défaut. */
  exp?: number;
}

export interface TalkRule {
  when?: Condition;
  run: ScriptRef;
}

export interface NpcRule {
  /** Présence sur la carte (toujours présent par défaut). */
  visible?: Condition;
  /** Premier `when` vrai : ce script remplace le dialogue statique du JSON de la carte. */
  talk?: readonly TalkRule[];
}

/** PNJ ajouté par le livre (absent du JSON de la carte). */
export interface AddedNpc extends NpcRule {
  id: string;
  at: readonly [number, number];
  sprite: string;
  facing?: Direction;
  /** Texte si aucune règle `talk` ne s'applique. */
  dialogue?: string;
}

export interface EnterHook {
  id?: string;
  when?: Condition;
  /** Ne joue qu'une fois (drapeau `done_<id>`) ; `id` requis. */
  once?: boolean;
  run: ScriptRef;
}

export interface Trigger {
  id: string;
  /** Une case `[x, y]`, ou un rectangle `[x0, y0, x1, y1]`. */
  at: readonly number[];
  when?: Condition;
  once?: boolean;
  run: ScriptRef;
}

/** Remplace l'interaction par défaut (texte, coffre, porte) de la case visée. */
export interface CellRule {
  at: readonly [number, number];
  when?: Condition;
  run: ScriptRef;
}

/** Tant que `when` est faux, la case est infranchissable ; la poussée contre elle joue `blocked`. */
export interface Guard {
  at: readonly [number, number];
  when: Condition;
  blocked: ScriptRef;
}

/** Zone de rencontres aléatoires : tirage à chaque pas dans le rectangle `at` ([x0, y0, x1, y1]). */
export interface EncounterZone {
  id: string;
  at: readonly [number, number, number, number];
  /** Probabilité par pas, entre 0 et 1. */
  rate: number;
  /** Un groupe d'ennemis est tiré au hasard parmi ceux-ci. */
  groups: readonly (readonly string[])[];
  when?: Condition;
  intro?: string;
}

export interface MapScripts {
  encounters?: readonly EncounterZone[];
  onEnter?: readonly EnterHook[];
  triggers?: readonly Trigger[];
  npcs?: Readonly<Record<string, NpcRule>>;
  addNpcs?: readonly AddedNpc[];
  cells?: readonly CellRule[];
  guards?: readonly Guard[];
}

export interface StartState {
  map: string;
  gold?: number;
  items?: readonly { id: string; qty: number }[];
  /** État d'entrée d'un chapitre ultérieur (`?autostart=chN`) : niveau de l'équipe, compagnons, drapeaux, indices. */
  level?: number;
  companions?: readonly string[];
  flags?: readonly string[];
  clues?: readonly string[];
  /** Équipe active à l'entrée (ids) ; absent = tout le monde. */
  team?: readonly string[];
  /** Script joué au premier affichage (cinématique d'ouverture). */
  script?: ScriptRef;
}

export interface ChapterBook {
  chapter: string;
  title: string;
  start: StartState;
  clues: Readonly<Record<string, ClueDef>>;
  scripts: Readonly<Record<string, readonly Command[]>>;
  maps: Readonly<Record<string, MapScripts>>;
}
