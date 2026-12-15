import type { Direction } from '../core/input';
import { chestKey, doorKey, type GameState } from '../state/game-state';
import { inLevel, type Cell, type ExitDef, type Level, type NpcDef, type TileRef } from './level';

export interface NpcRuntime extends NpcDef {
  facing: Direction;
}

/** Carte + état dynamique (coffres/portes ouverts, orientation des PNJ) ; la source de vérité des collisions. */
export class World {
  readonly npcs: NpcRuntime[];

  constructor(
    readonly level: Level,
    private readonly state: GameState,
  ) {
    this.npcs = level.npcs.map((n) => ({ ...n }));
  }

  cell(x: number, y: number): Cell | undefined {
    return this.level.cells[y]?.[x];
  }

  isOpened(x: number, y: number): boolean {
    const cell = this.cell(x, y);
    if (!cell) return false;
    if (cell.chest) return this.state.openedChests.has(chestKey(this.level.id, x, y));
    if (cell.door) return this.state.openedDoors.has(doorKey(this.level.id, x, y));
    return false;
  }

  /**
   * Couches à dessiner. Il n'existe pas de tuile « coffre ouvert » ni « porte ouverte » dans `interieurs` :
   * une fois ouverts, on ne garde que la couche de sol (le coffre disparaît, la porte laisse un passage).
   */
  layersAt(x: number, y: number): readonly TileRef[] {
    const cell = this.cell(x, y);
    if (!cell) return [];
    return this.isOpened(x, y) ? cell.layers.slice(0, 1) : cell.layers;
  }

  isSolid(x: number, y: number): boolean {
    const cell = this.cell(x, y);
    return !!cell && cell.solid && !this.isOpened(x, y);
  }

  npcAt(x: number, y: number): NpcRuntime | undefined {
    return this.npcs.find((n) => n.x === x && n.y === y);
  }

  /** Bord de carte, tuile solide, coffre fermé, porte fermée ou PNJ. */
  isBlocked(x: number, y: number): boolean {
    return !inLevel(this.level, x, y) || this.isSolid(x, y) || this.npcAt(x, y) !== undefined;
  }

  exitAt(x: number, y: number): ExitDef | undefined {
    return this.level.exits.find((e) => e.x === x && e.y === y);
  }
}
