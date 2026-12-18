import type { Direction } from '../core/input';

export interface TileRef {
  sheet: string;
  index: number;
}

/** Une case de carte : couches empilées (sol puis objet) + comportements issus des flags de la légende. */
export interface Cell {
  layers: TileRef[];
  solid: boolean;
  chest: boolean;
  door: boolean;
  stairs: boolean;
  /** Porte : id de l'objet-clé qui la déverrouille. */
  keyId?: string;
  /** Texte affiché par « Fouiller » devant cette case. */
  text?: string;
}

export interface NpcDef {
  id: string;
  x: number;
  y: number;
  sprite: string;
  facing: Direction;
  dialogue: string;
}

export interface ChestDef {
  x: number;
  y: number;
  item: string;
}

export interface ExitDef {
  to: string;
  x: number;
  y: number;
  arriveX: number;
  arriveY: number;
  facing: Direction;
}

export interface Level {
  id: string;
  name: string;
  width: number;
  height: number;
  /** cells[y][x] */
  cells: Cell[][];
  spawn: { x: number; y: number };
  npcs: NpcDef[];
  chests: ChestDef[];
  exits: ExitDef[];
}

export type TileIndex = Readonly<Record<string, ReadonlyMap<string, number>>>;

const DIRECTIONS: readonly string[] = ['up', 'down', 'left', 'right'];

type Obj = Record<string, unknown>;

function fail(levelId: string, message: string): never {
  throw new Error(`Carte « ${levelId} » : ${message}`);
}

function asObject(value: unknown, levelId: string, what: string): Obj {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) fail(levelId, `${what} doit être un objet`);
  return value as Obj;
}

function asString(value: unknown, levelId: string, what: string): string {
  if (typeof value !== 'string' || value === '') fail(levelId, `${what} doit être une chaîne non vide`);
  return value;
}

function asPoint(value: unknown, levelId: string, what: string): [number, number] {
  if (!Array.isArray(value) || value.length !== 2 || !value.every((n) => Number.isInteger(n))) {
    fail(levelId, `${what} doit être [x, y] (entiers)`);
  }
  return [value[0] as number, value[1] as number];
}

function asFacing(value: unknown, levelId: string, what: string): Direction {
  if (typeof value !== 'string' || !DIRECTIONS.includes(value)) fail(levelId, `${what} doit être up/down/left/right`);
  return value as Direction;
}

function parseLayers(spec: string, levelId: string, tiles: TileIndex): TileRef[] {
  return spec.split('+').map((part) => {
    const [sheet, name] = part.split(':');
    const names = sheet ? tiles[sheet] : undefined;
    if (!sheet || !name || !names) fail(levelId, `tuile « ${part} » : feuille inconnue`);
    const index = names.get(name);
    if (index === undefined) fail(levelId, `tuile « ${part} » : absente de la feuille « ${sheet} »`);
    return { sheet, index };
  });
}

/**
 * Entrée de légende : `couche[+couche…][|flag…]`, couche = `feuille:tuile`.
 * Flags : `solid`, `chest`, `door`, `stairs`, `key=<objet>`, `text=<message>`.
 * Cas spécial `spawn|<couche de sol>` : point d'apparition du héros.
 */
function parseCell(char: string, spec: string, levelId: string, tiles: TileIndex): { cell: Cell; spawn: boolean } {
  const [head = '', ...flags] = spec.split('|');
  const spawn = head === 'spawn';
  const layers = parseLayers(spawn ? asString(flags.shift(), levelId, `légende « ${char} » (sol du spawn)`) : head, levelId, tiles);
  const cell: Cell = { layers, solid: false, chest: false, door: false, stairs: false };
  for (const flag of flags) {
    if (flag === 'solid') cell.solid = true;
    else if (flag === 'chest') cell.chest = true;
    else if (flag === 'door') cell.door = true;
    else if (flag === 'stairs') cell.stairs = true;
    else if (flag.startsWith('key=')) cell.keyId = flag.slice(4);
    else if (flag.startsWith('text=')) cell.text = flag.slice(5);
    else fail(levelId, `légende « ${char} » : flag inconnu « ${flag} »`);
  }
  if (cell.door && !cell.keyId) fail(levelId, `légende « ${char} » : une porte demande key=<objet>`);
  return { cell, spawn };
}

/** Transforme un JSON de `data/levels/` (conforme au schéma) en carte jouable ; lève une erreur claire sinon. */
export function parseLevel(raw: unknown, tiles: TileIndex): Level {
  const root = asObject(raw, '?', 'la carte');
  const id = asString(root.id, '?', 'id');
  const legend = asObject(root.legend, id, 'legend');
  const floors = root.floors;
  if (!Array.isArray(floors) || floors.length === 0) fail(id, 'floors vide');
  const floor = asObject(floors[0], id, 'floors[0]'); // v0 : un seul étage par carte
  const rows = floor.tiles;
  if (!Array.isArray(rows) || rows.length === 0) fail(id, 'tiles vide');

  const parsed = new Map<string, { cell: Cell; spawn: boolean }>();
  for (const [char, spec] of Object.entries(legend)) {
    parsed.set(char, parseCell(char, asString(spec, id, `légende « ${char} »`), id, tiles));
  }

  const width = String(rows[0]).length;
  let spawn: { x: number; y: number } | undefined;
  const cells: Cell[][] = rows.map((row, y) => {
    if (typeof row !== 'string' || row.length !== width) fail(id, `ligne ${y} : largeur ≠ ${width}`);
    return [...row].map((char, x) => {
      const entry = parsed.get(char);
      if (!entry) fail(id, `caractère « ${char} » en (${x}, ${y}) absent de la légende`);
      if (entry.spawn) {
        if (spawn) fail(id, 'plusieurs points de spawn');
        spawn = { x, y };
      }
      return { ...entry.cell, layers: [...entry.cell.layers] };
    });
  });
  if (!spawn) fail(id, 'aucun point de spawn');
  const height = cells.length;
  const cellAt = (x: number, y: number, what: string): Cell => {
    const cell = cells[y]?.[x];
    if (!cell) fail(id, `${what} hors de la carte`);
    return cell;
  };

  const npcs: NpcDef[] = ((floor.npcs as unknown[] | undefined) ?? []).map((n, i) => {
    const o = asObject(n, id, `npcs[${i}]`);
    const [x, y] = asPoint(o.at, id, `npcs[${i}].at`);
    if (cellAt(x, y, `PNJ ${i}`).solid) fail(id, `PNJ ${i} placé sur une case solide`);
    return {
      id: asString(o.id, id, `npcs[${i}].id`),
      x,
      y,
      sprite: asString(o.sprite, id, `npcs[${i}].sprite`),
      facing: asFacing(o.facing ?? 'down', id, `npcs[${i}].facing`),
      dialogue: o.dialogue === undefined ? '' : asString(o.dialogue, id, `npcs[${i}].dialogue`),
    };
  });

  const chests: ChestDef[] = ((floor.chests as unknown[] | undefined) ?? []).map((c, i) => {
    const o = asObject(c, id, `chests[${i}]`);
    const [x, y] = asPoint(o.at, id, `chests[${i}].at`);
    if (!cellAt(x, y, `coffre ${i}`).chest) fail(id, `coffre ${i} : la case (${x}, ${y}) n'a pas le flag chest`);
    return { x, y, item: asString(o.item, id, `chests[${i}].item`) };
  });
  cells.forEach((row, y) => row.forEach((cell, x) => {
    if (cell.chest && !chests.some((c) => c.x === x && c.y === y)) fail(id, `case coffre (${x}, ${y}) sans entrée chests`);
  }));

  const exits: ExitDef[] = ((root.exits as unknown[] | undefined) ?? []).map((e, i) => {
    const o = asObject(e, id, `exits[${i}]`);
    const [x, y] = asPoint(o.at, id, `exits[${i}].at`);
    // Sortie sans `arrive` (destination hors carte, ex. poterne du ch4) : retombe sur sa propre case ; la partie la gère par script.
    const [arriveX, arriveY] = o.arrive === undefined ? [x, y] : asPoint(o.arrive, id, `exits[${i}].arrive`);
    if (!cellAt(x, y, `sortie ${i}`).stairs) fail(id, `sortie ${i} : la case (${x}, ${y}) n'a pas le flag stairs`);
    return { to: asString(o.to, id, `exits[${i}].to`), x, y, arriveX, arriveY, facing: asFacing(o.facing, id, `exits[${i}].facing`) };
  });
  cells.forEach((row, y) => row.forEach((cell, x) => {
    if (cell.stairs && !exits.some((e) => e.x === x && e.y === y)) fail(id, `case escalier (${x}, ${y}) sans sortie`);
  }));

  return { id, name: asString(root.name, id, 'name'), width, height, cells, spawn, npcs, chests, exits };
}

export function inLevel(level: Level, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < level.width && y < level.height;
}
