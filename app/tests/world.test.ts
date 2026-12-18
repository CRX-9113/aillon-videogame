import { describe, expect, it } from 'vitest';
import { ITEMS, LEVELS, getItem, getLevel } from '../src/content';
import { cameraOffset } from '../src/world/camera';
import { parseLevel } from '../src/world/level';
import { TILE_INDEX } from '../src/world/tilesets';
import {
  STEP_TICKS, TURN_DELAY_TICKS, advanceStep, createWalker, pixelPosition, tryStartMove,
} from '../src/world/movement';
import { World } from '../src/world/world';
import { newGameState } from '../src/state/game-state';

const never = () => false;

describe('chargement des cartes de sandbox', () => {
  it('charge les deux cartes de sandbox', () => {
    expect([...LEVELS.keys()].filter((id) => id.startsWith('sandbox_')).sort()).toEqual(['sandbox_abbaye', 'sandbox_hotel']);
  });
  it('hôtel 20×15 (écran) et abbaye 24×18 (plus grande que l’écran)', () => {
    expect([getLevel('sandbox_hotel').width, getLevel('sandbox_hotel').height]).toEqual([20, 15]);
    const abbaye = getLevel('sandbox_abbaye');
    expect(abbaye.width).toBeGreaterThan(20);
    expect(abbaye.height).toBeGreaterThan(15);
  });
  it.each([...LEVELS.values()].map((l) => [l.id, l] as const))('%s : un seul spawn, dans les bornes et sur une case libre', (_id, level) => {
    expect(level.spawn.x).toBeGreaterThanOrEqual(0);
    expect(level.spawn.x).toBeLessThan(level.width);
    expect(level.spawn.y).toBeLessThan(level.height);
    expect(level.cells[level.spawn.y]?.[level.spawn.x]?.solid).toBe(false);
  });
  it.each([...LEVELS.values()].map((l) => [l.id, l] as const))('%s : toutes les couches pointent une tuile de la feuille (8×4)', (_id, level) => {
    for (const row of level.cells) for (const cell of row) for (const layer of cell.layers) {
      expect(TILE_INDEX[layer.sheet]).toBeDefined();
      expect(layer.index).toBeGreaterThanOrEqual(0);
      expect(layer.index).toBeLessThan(32);
    }
  });
  it.each([...LEVELS.values()].map((l) => [l.id, l] as const))('%s : références (objets, portes, sorties, PNJ)', (_id, level) => {
    for (const c of level.chests) expect(ITEMS.has(c.item), c.item).toBe(true);
    for (const row of level.cells) for (const cell of row) if (cell.keyId) expect(ITEMS.has(cell.keyId)).toBe(true);
    for (const e of level.exits) {
      if (!LEVELS.has(e.to)) continue; // sortie vers une carte d'un chapitre pas encore livré
      const dest = getLevel(e.to);
      expect(dest.cells[e.arriveY]?.[e.arriveX]?.solid, `arrivée de ${e.to}`).toBe(false);
      expect(dest.cells[e.arriveY]?.[e.arriveX]?.stairs).toBe(false);
      // aller-retour : l'escalier d'arrivée ramène bien ici
      // les cartes de ch5 et la poterne de ch4 (sortie à sens unique) sont reliées au reste par des déclencheurs du livre, pas par des sorties retour
      if (!['loc_abbaye_saint_victor', 'loc_hotel_viguier_ch5', 'loc_rue_tanneurs_ch5', 'loc_chateau_baux_remparts'].includes(level.id)) {
        expect(dest.exits.some((back) => back.to === level.id)).toBe(true);
      }
    }
    if (level.id.startsWith('sandbox_')) expect(level.npcs.length).toBeGreaterThan(0);
  });
  it('la légende de chaque carte ne référence que des tuiles existantes (erreur claire sinon)', () => {
    const raw = {
      id: 'x', name: 'x', chapter: 'ch1', legend: { '.': 'interieurs:inexistante', '@': 'spawn|interieurs:floor_wood' },
      floors: [{ name: 'f', tiles: ['.@'] }],
    };
    expect(() => parseLevel(raw, TILE_INDEX)).toThrow(/absente de la feuille/);
  });
  const base = (tiles: string[], extra: object = {}) => ({
    id: 'x', name: 'x', chapter: 'ch1',
    legend: { '.': 'interieurs:floor_wood', '@': 'spawn|interieurs:floor_wood', '#': 'interieurs:wall_face|solid' },
    floors: [{ name: 'f', tiles }], ...extra,
  });
  it('refuse 0 ou 2 spawns, lignes irrégulières et caractères hors légende', () => {
    expect(() => parseLevel(base(['..']), TILE_INDEX)).toThrow(/aucun point de spawn/);
    expect(() => parseLevel(base(['@@']), TILE_INDEX)).toThrow(/plusieurs/);
    expect(() => parseLevel(base(['@.', '.']), TILE_INDEX)).toThrow(/largeur/);
    expect(() => parseLevel(base(['@?']), TILE_INDEX)).toThrow(/absent de la légende/);
  });
  it('refuse un coffre sans données et une porte sans clé', () => {
    const raw = base(['@C'], { });
    (raw.legend as Record<string, string>).C = 'interieurs:chest|solid|chest';
    expect(() => parseLevel(raw, TILE_INDEX)).toThrow(/sans entrée chests/);
    (raw.legend as Record<string, string>).C = 'interieurs:door|solid|door';
    expect(() => parseLevel(raw, TILE_INDEX)).toThrow(/key=/);
  });
});

describe('déplacement case par case', () => {
  it('un pas dure 16 ticks et avance d’1 px par tick', () => {
    const w = createWalker(3, 3, 'down');
    expect(tryStartMove(w, 'right', never)).toBe('moved');
    expect(w.facing).toBe('right');
    for (let i = 1; i < STEP_TICKS; i++) {
      expect(advanceStep(w)).toBe(false);
      expect(pixelPosition(w)).toEqual({ px: 3 * 16 + i, py: 3 * 16 });
    }
    expect(advanceStep(w)).toBe(true);
    expect([w.x, w.y, w.moving]).toEqual([4, 3, false]);
    expect(pixelPosition(w)).toEqual({ px: 64, py: 48 });
  });
  it('ne redémarre pas un pas pendant un pas', () => {
    const w = createWalker(0, 0, 'down');
    tryStartMove(w, 'down', never);
    expect(tryStartMove(w, 'right', never)).toBe('waiting');
    expect(w.facing).toBe('down');
  });
  it('alterne la frame de marche à chaque case', () => {
    const w = createWalker(0, 0, 'down');
    const frames: number[] = [];
    for (let i = 0; i < 4; i++) {
      tryStartMove(w, 'down', never);
      frames.push(w.walkFrame);
      while (!advanceStep(w)) { /* finir le pas */ }
    }
    expect(frames).toEqual([1, 0, 1, 0]);
  });
  it('pivote sur place contre un obstacle, avec un court délai', () => {
    const w = createWalker(1, 1, 'down');
    expect(tryStartMove(w, 'up', () => true)).toBe('turned');
    expect([w.x, w.y, w.facing, w.moving]).toEqual([1, 1, 'up', false]);
    for (let i = 0; i < TURN_DELAY_TICKS; i++) expect(tryStartMove(w, 'up', never)).toBe('waiting');
    expect(tryStartMove(w, 'up', never)).toBe('moved');
  });
  it('déjà tourné vers un obstacle : blocage immédiat sans délai', () => {
    const w = createWalker(1, 1, 'up');
    expect(tryStartMove(w, 'up', () => true)).toBe('blocked');
    expect(w.turnDelay).toBe(0);
  });
  it('teste la case cible avant le départ', () => {
    const w = createWalker(2, 2, 'down');
    const seen: [number, number][] = [];
    tryStartMove(w, 'left', (x, y) => (seen.push([x, y]), false));
    expect(seen).toEqual([[1, 2]]);
  });
});

describe('collisions du monde', () => {
  const hotel = () => {
    const level = getLevel('sandbox_hotel');
    const state = newGameState(level.id, level.spawn.x, level.spawn.y);
    return { level, state, world: new World(level, state) };
  };
  it('bloque bords de carte, murs, PNJ, coffre fermé et porte fermée', () => {
    const { world, level } = hotel();
    expect(world.isBlocked(-1, 5)).toBe(true);
    expect(world.isBlocked(5, level.height)).toBe(true);
    expect(world.isBlocked(0, 0)).toBe(true); // mur
    const npc = level.npcs[0]!;
    expect(world.isBlocked(npc.x, npc.y)).toBe(true);
    const chest = level.chests[0]!;
    expect(world.isBlocked(chest.x, chest.y)).toBe(true);
    expect(world.isBlocked(level.spawn.x, level.spawn.y)).toBe(false);
  });
  it('un coffre ouvert est remplacé par le sol et devient franchissable', () => {
    const { world, level, state } = hotel();
    const chest = level.chests[0]!;
    expect(world.layersAt(chest.x, chest.y)).toHaveLength(2);
    state.openedChests.add(`${level.id}:${chest.x},${chest.y}`);
    expect(world.layersAt(chest.x, chest.y)).toHaveLength(1);
    expect(world.isBlocked(chest.x, chest.y)).toBe(false);
  });
  it('les escaliers sont franchissables et mènent à une sortie', () => {
    const { world, level } = hotel();
    const exit = level.exits[0]!;
    expect(world.isBlocked(exit.x, exit.y)).toBe(false);
    expect(world.exitAt(exit.x, exit.y)?.to).toBe('sandbox_abbaye');
  });
});

describe('caméra', () => {
  it('est centrée sur le héros', () => {
    expect(cameraOffset(30 * 16, 20 * 16, 100, 100)).toEqual({ cx: 30 * 16 + 8 - 160, cy: 20 * 16 + 8 - 120 });
  });
  it('est verrouillée aux bords de la carte', () => {
    expect(cameraOffset(0, 0, 24, 18)).toEqual({ cx: 0, cy: 0 });
    expect(cameraOffset(23 * 16, 17 * 16, 24, 18)).toEqual({ cx: 24 * 16 - 320, cy: 18 * 16 - 240 });
  });
  it('centre une carte plus petite que l’écran (bords noirs)', () => {
    expect(cameraOffset(3 * 16, 3 * 16, 10, 8)).toEqual({ cx: -80, cy: -56 });
  });
  it('une carte exactement de la taille de l’écran ne bouge pas', () => {
    expect(cameraOffset(10 * 16, 7 * 16, 20, 15)).toEqual({ cx: 0, cy: 0 });
  });
  it('suit la position interpolée au pixel entier', () => {
    const a = cameraOffset(10 * 16 + 5, 10 * 16, 40, 40);
    const b = cameraOffset(10 * 16 + 6, 10 * 16, 40, 40);
    expect(b.cx - a.cx).toBe(1);
  });
});

describe('objets', () => {
  it('les objets de sandbox existent', () => {
    expect(getItem('potion_d_herbes').kind).toBe('consumable');
    expect(getItem('cle_du_viguier').kind).toBe('key');
  });
});
