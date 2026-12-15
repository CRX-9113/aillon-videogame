import { describe, expect, it } from 'vitest';
import { Input } from '../src/core/input';
import { getLevel, isValidPosition } from '../src/content';
import { GameScene } from '../src/scenes/game-scene';
import { MENU_MESSAGES } from '../src/scenes/pause-menu';
import { TITLE_MESSAGES, TitleScene, titleHints } from '../src/scenes/title-scene';
import { addItem, countItem } from '../src/state/game-state';
import { readSlot, readSlots, slotKey, writeSlot, type StorageLike } from '../src/state/slots';
import { FIXED_NOW, makeContext, makeGame, memory } from './helpers';

const failing: StorageLike = {
  getItem: () => null,
  setItem: () => {
    throw new Error('QuotaExceededError');
  },
};


/** Partie avec stockage ; `slots` pré-remplit des emplacements avec un état de départ. */
function setup(...args: [] | [StorageLike | undefined]) {
  const storage = args.length === 0 ? memory() : args[0];
  const ctx = makeContext(storage);
  const game = makeGame({}, ctx);
  ctx.stack.push(game.scene);
  return { ...game, storage, ctx };
}
const menuAt = (game: ReturnType<typeof setup>, index: number) => {
  game.press('Escape');
  for (let i = 0; i < index; i++) game.press('ArrowDown');
};
const SAVE = 4;
const LOAD = 5;
const QUIT = 6;

describe('menu du jeu : entrées', () => {
  it('Statut, Objets, Commandes, Son, Sauvegarder, Charger, Quitter', () => {
    const game = setup();
    game.press('Escape');
    const menu = (game.scene as unknown as { mode: { menu: { root: { items: { label: string }[] } } } }).mode.menu;
    expect(menu.root.items.map((i) => i.label)).toEqual(['Statut', 'Objets', 'Commandes', 'Son : 100 %', 'Sauvegarder', 'Charger', 'Quitter']);
  });
  it('Charger est grisé sans sauvegarde et répond par un message', () => {
    const game = setup();
    menuAt(game, LOAD);
    const root = (game.scene as unknown as { mode: { menu: { root: { selected: { enabled: boolean } } } } }).mode.menu.root;
    expect(root.selected.enabled).toBe(false);
    game.press('Enter');
    expect(game.scene.currentMode).toBe('dialogue');
  });
  it('sans stockage, Sauvegarder est grisé et ne plante pas', () => {
    const game = setup(undefined);
    menuAt(game, SAVE);
    game.press('Enter');
    expect(game.scene.currentMode).toBe('dialogue');
    expect(MENU_MESSAGES.noStorage).toMatch(/indisponible/);
  });
});

describe('sauvegarde manuelle', () => {
  it('écrit dans un emplacement libre sans confirmation, puis « Partie sauvegardée. »', () => {
    const game = setup();
    game.state.hero.gold = 7;
    menuAt(game, SAVE);
    game.press('Enter'); // liste des emplacements
    game.press('ArrowDown'); // emplacement 2
    game.press('Enter');
    expect(game.scene.currentMode).toBe('dialogue');
    expect(MENU_MESSAGES.saved).toBe('Partie sauvegardée.');
    expect(readSlot(game.storage, 2, isValidPosition)).toMatchObject({ status: 'ok', save: { savedAt: FIXED_NOW, state: { hero: { gold: 7 } } } });
    expect(readSlot(game.storage, 1, isValidPosition).status).toBe('empty');
  });
  it('demande confirmation avant d’écraser : Non ne change rien, Oui écrase', () => {
    const storage = memory();
    const game = setup(storage);
    const old = makeGame().state;
    old.hero.gold = 1;
    writeSlot(storage, 1, old, 5);
    game.state.hero.gold = 99;
    menuAt(game, SAVE);
    game.press('Enter');
    game.press('Enter'); // emplacement 1, occupé
    const menu = (game.scene as unknown as { mode: { menu: { view: string; confirmMessage?: string } } }).mode.menu;
    expect(menu.view).toBe('confirm');
    expect(menu.confirmMessage).toBe(MENU_MESSAGES.confirmOverwrite(1));
    game.press('Enter'); // curseur sur Non par défaut
    expect(menu.view).toBe('slots');
    expect(readSlot(storage, 1, isValidPosition)).toMatchObject({ save: { savedAt: 5, state: { hero: { gold: 1 } } } });
    game.press('Enter');
    game.press('ArrowLeft');
    game.press('Enter'); // Oui
    expect(game.scene.currentMode).toBe('dialogue');
    expect(readSlot(storage, 1, isValidPosition)).toMatchObject({ save: { savedAt: FIXED_NOW, state: { hero: { gold: 99 } } } });
  });
  it('écraser un emplacement illisible demande aussi confirmation', () => {
    const storage = memory();
    storage.data.set(slotKey(1), 'corrompu');
    const game = setup(storage);
    menuAt(game, SAVE);
    game.press('Enter');
    game.press('Enter');
    expect((game.scene as unknown as { mode: { menu: { view: string } } }).mode.menu.view).toBe('confirm');
  });
  it('échec d’écriture : message dans la liste, aucun crash, rien d’écrit', () => {
    const game = setup(failing);
    menuAt(game, SAVE);
    game.press('Enter');
    game.press('Enter');
    expect(game.scene.currentMode).toBe('menu');
    const picker = (game.scene as unknown as { mode: { menu: { picker: { notice: string } } } }).mode.menu.picker;
    expect(picker.notice).toBe(MENU_MESSAGES.saveFailed);
  });
  it('il n’y a plus d’autosauvegarde (coffre, escalier, objet)', () => {
    const storage = memory();
    const chest = getLevel('sandbox_hotel').chests.find((c) => c.item === 'potion_d_herbes')!;
    const game = { ...makeGame({ x: chest.x, y: chest.y + 1, facing: 'up' }, makeContext(storage)), storage };
    game.press('Enter');
    expect(countItem(game.state, 'potion_d_herbes')).toBe(1);
    expect(readSlots(game.storage, isValidPosition).map((s) => s.status)).toEqual(['empty', 'empty', 'empty']);
    expect([...(game.storage as ReturnType<typeof memory>).data.keys()]).toEqual([]);
  });
});

describe('chargement depuis le jeu', () => {
  const withSave = () => {
    const storage = memory();
    const saved = makeGame().state;
    saved.hero.gold = 123;
    saved.x = 5;
    saved.y = 7;
    writeSlot(storage, 3, saved, 10);
    return storage;
  };
  it('sans progression non sauvegardée : charge directement et remplace la scène', () => {
    const game = setup(withSave());
    menuAt(game, LOAD);
    game.press('Enter');
    game.press('Enter');
    const scene = game.ctx.stack.top as GameScene;
    expect(scene).not.toBe(game.scene);
    expect(scene).toBeInstanceOf(GameScene);
    expect((scene as unknown as { state: { hero: { gold: number }; x: number } }).state).toMatchObject({ hero: { gold: 123 }, x: 5 });
  });
  it('avec progression non sauvegardée : confirmation, Non reste dans le jeu', () => {
    const game = setup(withSave());
    addItem(game.state, 'potion_d_herbes');
    menuAt(game, LOAD);
    game.press('Enter'); // le curseur démarre sur l’emplacement 3, seule partie lisible
    game.press('Enter');
    const menu = (game.scene as unknown as { mode: { menu: { view: string; confirmMessage?: string } } }).mode.menu;
    expect(menu.view).toBe('confirm');
    expect(menu.confirmMessage).toBe(MENU_MESSAGES.confirmLoad);
    game.press('Enter'); // Non : retour à la liste
    expect(game.ctx.stack.top).toBe(game.scene);
    expect(menu.view).toBe('slots');
    game.press('Enter');
    game.press('ArrowLeft');
    game.press('Enter'); // Oui
    expect(game.ctx.stack.top).not.toBe(game.scene);
  });
  it('après une sauvegarde, plus de confirmation au chargement', () => {
    const game = setup(withSave());
    addItem(game.state, 'potion_d_herbes');
    menuAt(game, SAVE);
    game.press('Enter');
    game.press('Enter'); // emplacement 1 libre
    game.idle(120);
    game.press('Enter');
    expect(game.scene.currentMode).toBe('explore');
    game.press('Escape');
    for (let i = 0; i < LOAD; i++) game.press('ArrowDown');
    game.press('Enter');
    game.press('Enter'); // emplacement 1
    expect(game.ctx.stack.top).not.toBe(game.scene);
  });
  it('emplacement illisible ou libre : message, pas de chargement, pas de crash', () => {
    const storage = withSave();
    storage.data.set(slotKey(2), '{"version":2,');
    const game = setup(storage);
    menuAt(game, LOAD);
    game.press('Enter');
    const picker = () => (game.scene as unknown as { mode: { menu: { picker: { notice: string } } } }).mode.menu.picker;
    game.press('ArrowDown');
    game.press('Enter'); // emplacement 1 : libre
    expect(picker().notice).toBe(MENU_MESSAGES.emptySlot);
    game.press('ArrowDown');
    game.press('Enter'); // emplacement 2 : illisible
    expect(picker().notice).toBe(MENU_MESSAGES.unreadable);
    expect(game.ctx.stack.top).toBe(game.scene);
  });
});

describe('quitter', () => {
  it('confirmation puis retour à l’écran titre ; Non reste dans le jeu', () => {
    const game = setup();
    menuAt(game, QUIT);
    game.press('Enter');
    expect((game.scene as unknown as { mode: { menu: { view: string } } }).mode.menu.view).toBe('confirm');
    game.press('Enter'); // Non
    expect(game.ctx.stack.top).toBe(game.scene);
    game.press('Enter'); // retour sur Quitter déjà sélectionné : nouvelle confirmation
    game.press('ArrowLeft');
    game.press('Enter'); // Oui
    expect(game.ctx.stack.top).toBeInstanceOf(TitleScene);
  });
});

describe('écran titre', () => {
  const title = (storage?: StorageLike) => {
    const ctx = makeContext(storage);
    const scene = new TitleScene(ctx);
    ctx.stack.push(scene);
    return { ctx, scene, input: new Input() };
  };
  const press = (t: ReturnType<typeof title>, ...keys: string[]) => {
    for (const key of keys) {
      t.input.keyDown(key);
      t.ctx.stack.update(t.input);
      t.input.endTick();
      t.input.keyUp(key);
    }
  };
  it('menu : Lancer le jeu, Charger, Commandes ; Charger grisé sans sauvegarde', () => {
    const t = title(memory());
    expect(t.scene.menu.items.map((i) => [i.label, i.enabled])).toEqual([
      ['Lancer le jeu', true],
      ['Charger', false],
      ['Commandes', true],
    ]);
    press(t, 'ArrowDown', 'Enter');
    expect(t.scene.view).toBe('root');
    expect(TITLE_MESSAGES.noSave).toBe('Aucune partie sauvegardée.');
  });
  it('des emplacements tous illisibles laissent Charger grisé', () => {
    const storage = memory();
    storage.data.set(slotKey(1), 'x');
    expect(title(storage).scene.menu.items[1]?.enabled).toBe(false);
  });
  it('Lancer le jeu démarre une nouvelle partie', () => {
    const t = title(memory());
    press(t, 'Enter');
    expect(t.ctx.stack.top).toBeInstanceOf(GameScene);
  });
  it('Commandes ouvre la page d’aide, B la ferme', () => {
    const t = title();
    press(t, 'ArrowDown', 'ArrowDown', 'Enter');
    expect(t.scene.view).toBe('help');
    press(t, 'Escape');
    expect(t.scene.view).toBe('root');
  });
  it('Charger liste les emplacements, charge une partie valide, refuse un slot illisible', () => {
    const storage = memory();
    const saved = makeGame().state;
    saved.hero.gold = 55;
    writeSlot(storage, 2, saved, 1);
    storage.data.set(slotKey(3), 'cassé');
    const t = title(storage);
    press(t, 'ArrowDown', 'Enter');
    expect(t.scene.view).toBe('load');
    expect(t.scene.picker?.selectedSlot).toBe(2); // première partie lisible
    press(t, 'ArrowDown', 'Enter'); // emplacement 3 illisible
    expect(t.scene.picker?.notice).toBe(TITLE_MESSAGES.unreadable);
    expect(t.ctx.stack.top).toBe(t.scene);
    press(t, 'ArrowDown', 'Enter'); // emplacement 1 libre
    expect(t.scene.picker?.notice).toBe(TITLE_MESSAGES.emptySlot);
    press(t, 'ArrowDown', 'Enter'); // emplacement 2
    expect(t.ctx.stack.top).toBeInstanceOf(GameScene);
  });
  it('le rappel des touches vient de la table unique', () => {
    expect(titleHints()).toEqual([
      'Flèches / ZQSD / WASD : se déplacer',
      'Entrée / Espace / E : valider',
      'Esc / Retour / X : annuler',
    ]);
  });
});
