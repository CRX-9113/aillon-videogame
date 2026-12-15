import { describe, expect, it } from 'vitest';
import { getLevel } from '../src/content';
import { addItem } from '../src/state/game-state';
import { Dialogue } from '../src/ui/dialogue';
import { tileName } from '../src/world/tilesets';
import { TitleScene } from '../src/scenes/title-scene';
import { Input } from '../src/core/input';
import { drive, heard, makeContext, makeGame, memory } from './helpers';

const hotel = getLevel('sandbox_hotel');

/** Cherche une case libre dont la voisine de droite est libre et a un sol dont le nom satisfait `match`. */
function findStep(match: (name: string) => boolean) {
  for (let y = 0; y < hotel.height; y++) {
    for (let x = 0; x < hotel.width - 1; x++) {
      const here = hotel.cells[y]?.[x];
      const next = hotel.cells[y]?.[x + 1];
      const ground = next?.layers[0];
      if (!here || !next || here.solid || next.solid || next.stairs || !ground) continue;
      if (hotel.npcs.some((n) => (n.x === x + 1 || n.x === x) && n.y === y)) continue;
      if (match(tileName(ground.sheet, ground.index) ?? '')) return { x, y };
    }
  }
  throw new Error('aucune case trouvée');
}

describe('câblage : pas', () => {
  it.each([
    ['bois', (n: string) => n === 'floor_wood', 'step_wood'],
    ['tapis', (n: string) => n.startsWith('rug_'), 'step_rug'],
    ['pierre', (n: string) => n.startsWith('floor_stone'), 'step_stone'],
  ])('un pas terminé sur %s joue %s', (_label, match, expected) => {
    const at = findStep(match);
    const game = makeGame({ ...at, facing: 'right' });
    game.press('ArrowRight', 1);
    expect(heard(game.ctx)).toEqual([]); // rien tant que le pas n'est pas terminé
    game.idle(20);
    expect(heard(game.ctx)).toEqual([expected]);
  });
});

describe('câblage : obstacles', () => {
  it('marcher contre un mur joue bump, limité en fréquence', () => {
    // Le spawn est contre un mur en haut : on insiste plusieurs ticks.
    const wall = (() => {
      for (let y = 0; y < hotel.height; y++) {
        for (let x = 0; x < hotel.width; x++) {
          const up = hotel.cells[y - 1]?.[x];
          if (hotel.cells[y]?.[x]?.solid === false && up?.solid && !hotel.npcs.some((n) => n.x === x && n.y === y)) return { x, y };
        }
      }
      throw new Error('pas de mur');
    })();
    const game = makeGame({ ...wall, facing: 'up' });
    game.press('ArrowUp', 30);
    const bumps = heard(game.ctx).filter((id) => id === 'bump');
    expect(bumps.length).toBeGreaterThanOrEqual(1);
    expect(bumps.length).toBeLessThanOrEqual(2); // 30 ticks << 2 x 350 ms réels
    expect(heard(game.ctx).filter((id) => id.startsWith('step_'))).toEqual([]);
  });
  it('marcher contre un PNJ joue bump', () => {
    const npc = hotel.npcs[0]!;
    const game = makeGame({ x: npc.x, y: npc.y + 1, facing: 'up' });
    game.press('ArrowUp', 3);
    expect(heard(game.ctx)).toContain('bump');
  });
});

describe('câblage : portes, coffres, dialogues', () => {
  it('porte verrouillée sans clé : door_locked', () => {
    const game = makeGame({ x: 13, y: 11, facing: 'right' });
    game.press('Enter');
    expect(heard(game.ctx)).toEqual(['door_locked']);
  });
  it('porte avec la clé : door_unlock puis door_open (enchaînés)', () => {
    const game = makeGame({ x: 13, y: 11, facing: 'right' });
    addItem(game.state, 'cle_du_viguier');
    game.press('Enter');
    expect(heard(game.ctx)).toEqual(['door_unlock', 'door_open']);
  });
  it('coffre : chest_open puis item_get', () => {
    const chest = hotel.chests[0]!;
    const game = makeGame({ x: chest.x, y: chest.y + 1, facing: 'up' });
    game.press('Enter');
    expect(heard(game.ctx)).toEqual(['chest_open', 'item_get']);
  });
  it('A sur un PNJ ne joue rien de plus que les lettres du dialogue', () => {
    const npc = hotel.npcs[0]!;
    const game = makeGame({ x: npc.x, y: npc.y + 1, facing: 'up' });
    game.press('Enter');
    expect(heard(game.ctx)).toEqual([]);
    game.idle(6);
    expect(new Set(heard(game.ctx))).toEqual(new Set(['text_blip']));
  });
  it('dialogue : text_advance au changement de page, pas de blip pendant que le texte est accéléré', () => {
    const game = makeGame({ x: 13, y: 11, facing: 'right' });
    addItem(game.state, 'cle_du_viguier');
    game.press('Enter'); // message de déverrouillage (1 page ou plus)
    game.ctx.audio.configure({ volume: 1, muted: false });
    const before = heard(game.ctx).length;
    game.press('Enter'); // accélère
    expect(heard(game.ctx).length).toBe(before);
    game.press('Enter'); // page suivante ou fermeture
    expect(heard(game.ctx).slice(before)).toContain('text_advance');
  });
});

describe('dialogue : blips', () => {
  it('une lettre sur deux, jamais sur les espaces', () => {
    const d = new Dialogue('Ha ha ha', { maxChars: 44, maxLines: 3, charsPerTick: 1 });
    let blips = 0;
    for (let i = 0; i < 20; i++) blips += d.update();
    expect(blips).toBe(3); // 6 lettres
  });
  it('redémarre le compte à chaque page et ne fait pas de blip en accéléré', () => {
    const d = new Dialogue('abc\ndef', { maxChars: 44, maxLines: 3, charsPerTick: 1 });
    expect(d.update() + d.update()).toBe(1); // a, b
    expect(d.confirm()).toBe('skip');
    expect(d.update()).toBe(0);
    expect(d.confirm()).toBe('page');
    let blips = 0;
    for (let i = 0; i < 5; i++) blips += d.update();
    expect(blips).toBe(1); // d, e, f : compte repartant à 0 -> blip sur e seulement
    expect(d.confirm()).toBe('close');
    expect(d.confirm()).toBeUndefined();
  });
});

describe('câblage : menus', () => {
  it('ouverture, curseur, validation, annulation, fermeture', () => {
    const game = makeGame();
    game.press('Escape');
    expect(heard(game.ctx)).toEqual(['menu_open']);
    game.press('ArrowDown');
    expect(heard(game.ctx).at(-1)).toBe('menu_move');
    game.press('ArrowDown');
    game.press('Enter'); // Commandes
    expect(heard(game.ctx).at(-1)).toBe('menu_confirm');
    game.press('x'); // fermer l'aide
    expect(heard(game.ctx).at(-1)).toBe('menu_cancel');
    game.press('Escape');
    expect(heard(game.ctx).at(-1)).toBe('menu_close');
    expect(game.scene.currentMode).toBe('explore');
  });
  it('Objets avec un sac vide : error', () => {
    const game = makeGame();
    game.press('Escape');
    game.press('ArrowDown');
    game.press('Enter');
    expect(heard(game.ctx).at(-1)).toBe('error');
  });
  it('entrée « Son » : change le niveau, le persiste et rejoue au nouveau niveau', () => {
    const storage = memory();
    const game = makeGame({}, makeContext(storage));
    game.press('Escape');
    game.press('ArrowDown', 1);
    game.press('ArrowDown', 1);
    game.press('ArrowDown', 1); // Son
    game.press('Enter');
    expect(game.ctx.audio.level).toBe('half');
    expect(JSON.parse(storage.data.get('marseille1198.audio.v1') ?? '{}')).toMatchObject({ volume: 0.5, muted: false });
    game.press('Enter');
    expect(game.ctx.audio.level).toBe('off');
    const count = heard(game.ctx).length;
    game.press('Enter');
    expect(game.ctx.audio.level).toBe('full');
    expect(heard(game.ctx).length).toBe(count + 1); // menu_confirm audible de nouveau
  });
  it('potion utilisée : potion_use ; sans effet (déjà en pleine forme) : error', () => {
    for (const [hp, expected] of [[1, 'potion_use'], [null, 'error']] as const) {
      const game = makeGame({}, makeContext(memory()));
      addItem(game.state, 'potion_d_herbes');
      game.state.hero.hp = hp ?? game.state.hero.maxHp;
      game.press('Escape');
      game.press('ArrowDown');
      game.press('Enter'); // Objets
      game.press('Enter'); // utiliser la potion
      expect(heard(game.ctx).at(-1)).toBe(expected);
    }
  });
  it('sauvegarde sur un emplacement libre : save_ok (sans menu_confirm en double)', () => {
    const game = makeGame({}, makeContext(memory()));
    game.press('Escape');
    for (let i = 0; i < 4; i++) game.press('ArrowDown');
    game.press('Enter'); // Sauvegarder -> choix d'emplacement
    game.press('Enter'); // emplacement 1 libre
    expect(heard(game.ctx).slice(-2)).toEqual(['menu_confirm', 'save_ok']);
    expect(heard(game.ctx).filter((id) => id === 'save_ok')).toHaveLength(1);
  });
  it('sauvegarde impossible (stockage qui refuse) : error', () => {
    const failing = {
      getItem: () => null,
      setItem: () => {
        throw new Error('quota');
      },
    };
    const game = makeGame({}, makeContext(failing));
    game.press('Escape');
    for (let i = 0; i < 4; i++) game.press('ArrowDown');
    game.press('Enter');
    game.press('Enter');
    expect(heard(game.ctx).at(-1)).toBe('error');
    expect(heard(game.ctx)).not.toContain('save_ok');
  });
});

describe('câblage : escalier et écran titre', () => {
  it('escalier : stairs_step puis transition_fade, sans son de pas', () => {
    const exit = hotel.exits[0]!;
    const game = makeGame({ x: exit.x - 1, y: exit.y, facing: 'right' });
    const before = heard(game.ctx).length;
    game.press('ArrowRight', 1);
    game.idle(20);
    expect(heard(game.ctx).slice(before)).toEqual(['stairs_step', 'transition_fade']);
  });
  it('écran titre : curseur, validation, entrée grisée', () => {
    const ctx = makeContext(memory());
    const title = new TitleScene(ctx);
    const input = new Input();
    drive(title, input, ['ArrowDown']);
    expect(heard(ctx)).toEqual(['menu_move']);
    drive(title, input, ['Enter']); // Charger grisé (aucune partie)
    expect(heard(ctx)).toEqual(['menu_move', 'error']);
    drive(title, input, ['ArrowDown', 'Enter']);
    expect(heard(ctx).slice(-2)).toEqual(['menu_move', 'menu_confirm']);
  });
});
