import type { GameState } from '../state/game-state';
import { evaluate } from './conditions';
import type { AddedNpc, CellRule, ChapterBook, EncounterZone, EnterHook, Guard, MapScripts, ScriptRef, Trigger } from './types';

const doneFlag = (id: string): string => `done_${id}`;

/** Interroge les scripts d'un chapitre selon l'état de la partie (aucun effet de bord, sauf `claim`). */
export class Book {
  constructor(
    readonly data: ChapterBook,
    private readonly state: GameState,
  ) {}

  private map(mapId: string): MapScripts {
    return this.data.maps[mapId] ?? {};
  }

  /** Scripts à jouer à l'arrivée sur la carte, dans l'ordre du livre. */
  enterHooks(mapId: string): EnterHook[] {
    return (this.map(mapId).onEnter ?? []).filter((h) => this.available(h.id, h.once, h.when));
  }

  triggerAt(mapId: string, x: number, y: number): Trigger | undefined {
    return (this.map(mapId).triggers ?? []).find((t) => within(t.at, x, y) && this.available(t.id, t.once, t.when));
  }

  /** Rencontre aléatoire à tirer sur cette case : zone applicable, groupe choisi, ou rien. `rng` renvoie [0, 1). */
  rollEncounter(mapId: string, x: number, y: number, rng: () => number): { zone: EncounterZone; enemies: readonly string[] } | undefined {
    const zone = (this.map(mapId).encounters ?? []).find((z) => within(z.at, x, y) && evaluate(this.state, z.when));
    if (!zone || zone.groups.length === 0 || rng() >= zone.rate) return undefined;
    const enemies = zone.groups[Math.min(zone.groups.length - 1, Math.floor(rng() * zone.groups.length))];
    return enemies ? { zone, enemies } : undefined;
  }

  /** Dialogue scripté d'un PNJ (premier `talk` dont la condition est vraie). */
  talk(mapId: string, npcId: string): ScriptRef | undefined {
    const rules = this.map(mapId).npcs?.[npcId]?.talk ?? this.addedNpc(mapId, npcId)?.talk;
    return rules?.find((r) => evaluate(this.state, r.when))?.run;
  }

  cell(mapId: string, x: number, y: number): CellRule | undefined {
    return (this.map(mapId).cells ?? []).find((c) => c.at[0] === x && c.at[1] === y && evaluate(this.state, c.when));
  }

  /** Garde active sur la case : tant que sa condition est fausse, on ne passe pas. */
  guardAt(mapId: string, x: number, y: number): Guard | undefined {
    return (this.map(mapId).guards ?? []).find((g) => g.at[0] === x && g.at[1] === y && !evaluate(this.state, g.when));
  }

  addedNpcs(mapId: string): readonly AddedNpc[] {
    return this.map(mapId).addNpcs ?? [];
  }

  private addedNpc(mapId: string, id: string): AddedNpc | undefined {
    return this.addedNpcs(mapId).find((n) => n.id === id);
  }

  /** Visibilité d'un PNJ : un `showNpc`/`hideNpc` joué par un script l'emporte sur la condition du livre. */
  npcVisible(mapId: string, npcId: string): boolean {
    if (this.state.flags.has(`npc_off_${npcId}`)) return false;
    if (this.state.flags.has(`npc_on_${npcId}`)) return true;
    const rule = this.map(mapId).npcs?.[npcId] ?? this.addedNpc(mapId, npcId);
    return evaluate(this.state, rule?.visible);
  }

  /** Marque un script `once` comme joué. */
  claim(id: string | undefined, once: boolean | undefined): void {
    if (once && id) this.state.flags.add(doneFlag(id));
  }

  private available(id: string | undefined, once: boolean | undefined, when: EnterHook['when']): boolean {
    if (once && id && this.state.flags.has(doneFlag(id))) return false;
    return evaluate(this.state, when);
  }
}

function within(at: readonly number[], x: number, y: number): boolean {
  if (at.length === 2) return at[0] === x && at[1] === y;
  const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = at;
  return x >= x0 && x <= x1 && y >= y0 && y <= y1;
}
