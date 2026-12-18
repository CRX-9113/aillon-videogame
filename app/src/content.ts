import { characterInfo, HERO_ID } from './battle-data';
import { EXP_TO_LEVEL, grantExp } from './core/progression';
import type { ChapterBook, ClueDef } from './engine/types';
import { addItem, newGameState, type GameState } from './state/game-state';
import { inLevel, parseLevel, type Level } from './world/level';
import { TILE_INDEX } from './world/tilesets';

export interface ItemDef {
  id: string;
  name: string;
  kind: string;
  effect: string;
}

// Cartes de sandbox et cartes de chapitre prêtes pour le moteur (ch1) ; à compléter pour ch2-5 au fil des chapitres.
const levelFiles = import.meta.glob<unknown>(
  [
    '../../data/levels/sandbox_*.json',
    '../../data/levels/loc_{hotel_viguier,quais_vieux_port,ruelle_embuscade,maison_rdv_vicomte,rue_tanneurs}.json',
    '../../data/levels/loc_{hotel_viguier_ch5,abbaye_saint_victor,rue_tanneurs_ch5,tanneries,tanneries_ch5,ville_basse,apothicaire_ville_basse,taverne_sanglier_borgne}.json',
    '../../data/levels/loc_chateau_baux_*.json',
    '../../data/levels/loc_{armurerie_ville_basse,apothicaire_ville_basse,taverne_sanglier_borgne,ville_basse,ville_basse_entrepots,place_saltimbanques,place_publique,tanneries,entrepot_contrebandiers,caves_contrebandiers_n1,caves_contrebandiers_n2,quai_souterrain}.json',
    '../../data/levels/loc_{porte_marseille,carte_monde_provence,auberge_grand_chemin,camp_ecorcheurs,village_etape,pied_des_baux}.json',
  ],
  { eager: true, import: 'default' },
);
const itemFiles = import.meta.glob<ItemDef>('../../data/items/*.json', { eager: true, import: 'default' });

export const LEVELS: ReadonlyMap<string, Level> = new Map(
  Object.values(levelFiles).map((raw) => {
    const level = parseLevel(raw, TILE_INDEX);
    return [level.id, level] as const;
  }),
);

export const ITEMS: ReadonlyMap<string, ItemDef> = new Map(Object.values(itemFiles).map((item) => [item.id, item] as const));

export function getLevel(id: string): Level {
  const level = LEVELS.get(id);
  if (!level) throw new Error(`Carte inconnue : ${id}`);
  return level;
}

export function getItem(id: string): ItemDef {
  const item = ITEMS.get(id);
  if (!item) throw new Error(`Objet inconnu : ${id}`);
  return item;
}

/** Position utilisable (carte connue, dans les bornes, case non solide) : sert à valider une sauvegarde. */
export function isValidPosition(mapId: string, x: number, y: number): boolean {
  const level = LEVELS.get(mapId);
  return !!level && inLevel(level, x, y) && level.cells[y]?.[x]?.solid === false;
}

/** Nouvelle partie : Guilhem au point de spawn de la carte. */
export function newGameAt(mapId: string): GameState {
  const { spawn } = getLevel(mapId);
  return newGameState(mapId, spawn.x, spawn.y);
}

// Livres de chapitre : un JSON par chapitre dans `src/content/` (format : `engine/types.ts`).
const bookFiles = import.meta.glob<ChapterBook>(['./content/ch*.json', './content/epilogue.json'], { eager: true, import: 'default' });

export const BOOKS: ReadonlyMap<string, ChapterBook> = new Map(Object.values(bookFiles).map((book) => [book.chapter, book] as const));

export function getBook(chapter: string): ChapterBook {
  const book = BOOKS.get(chapter);
  if (!book) throw new Error(`Chapitre inconnu : ${chapter}`);
  return book;
}

/** Fiche d'indice du Carnet, quel que soit le chapitre. */
export function getClue(id: string): ClueDef {
  for (const book of BOOKS.values()) {
    const clue = book.clues[id];
    if (clue) return clue;
  }
  throw new Error(`Indice inconnu : ${id}`);
}

/** Nouvelle partie d'un chapitre : Guilhem niveau 1 (stats de `data/characters`), bourse et sac de départ du livre. */
export function newChapterGame(chapter: string): GameState {
  const book = getBook(chapter);
  const { spawn } = getLevel(book.start.map);
  const state = newGameState(book.start.map, spawn.x, spawn.y, 'down');
  const { name, base } = characterInfo(HERO_ID);
  state.chapter = chapter;
  state.hero = { name, level: 1, hp: base.hp, maxHp: base.hp, mp: base.mp, maxMp: base.mp, gold: book.start.gold ?? 0, exp: 0 };
  for (const item of book.start.items ?? []) addItem(state, item.id, item.qty);
  applyEntryState(state, book.start);
  return state;
}

/** État d'entrée d'un chapitre ultérieur : tous au même niveau, compagnons dans l'ordre du livre, drapeaux et indices acquis. */
function applyEntryState(state: GameState, start: ChapterBook['start']): void {
  const level = start.level ?? 1;
  const exp = EXP_TO_LEVEL[level] ?? 0;
  if (level > 1) grantExp(state.hero, HERO_ID, exp);
  for (const id of start.companions ?? []) {
    const { name, base } = characterInfo(id);
    const member = { id, name, level: 1, exp: 0, hp: base.hp, maxHp: base.hp, mp: base.mp, maxMp: base.mp };
    if (level > 1) grantExp(member, id, exp);
    state.companions.push(member);
  }
  for (const flag of start.flags ?? []) state.flags.add(flag);
  state.clues.push(...(start.clues ?? []));
  if (start.team) state.team = [...start.team];
}
