import { describe, expect, it } from 'vitest';
import { Input } from '../src/core/input';
import { buttonKeysText, moveKeysText } from '../src/core/keys';
import { GLYPHS } from '../src/ui/font-data';
import { HELP_BOX, HELP_COLUMN_CHARS, HELP_MAX_LINES, HelpViewer, helpPages } from '../src/ui/help';
import { ACTION_LABELS } from '../src/world/interactions';
import { makeGame } from './helpers';

const flat = (): string[] => helpPages().flatMap((p) => p.lines.flatMap((l) => (typeof l === 'string' ? [l] : [...l])));

describe('pages Commandes', () => {
  it('les noms de touches viennent de la table partagée', () => {
    const text = flat().join('\n');
    expect(text).toContain(moveKeysText());
    expect(text).toContain(buttonKeysText('confirm'));
    expect(text).toContain(buttonKeysText('menu'));
    expect(text).toContain(buttonKeysText('cancel'));
  });
  it('le tableau « En face de… → Action » reprend les libellés d’action du jeu', () => {
    const rows = helpPages()[1]!.lines.filter((l): l is readonly [string, string] => typeof l !== 'string');
    const actions = rows.map((r) => r[1]);
    for (const label of Object.values(ACTION_LABELS)) expect(actions.some((a) => a.startsWith(label))).toBe(true);
    expect(rows.find((r) => r[0] === 'Escalier')?.[1]).toBe('Automatique');
  });
  it('tout tient dans la fenêtre et la police sait tout dessiner', () => {
    const innerChars = Math.floor((HELP_BOX.w - 24) / 6);
    for (const page of helpPages()) {
      expect(page.lines.length, page.title).toBeLessThanOrEqual(HELP_MAX_LINES);
      for (const line of page.lines) {
        if (typeof line === 'string') expect(line.length).toBeLessThanOrEqual(innerChars);
        else {
          expect(line[0].length).toBeLessThan(HELP_COLUMN_CHARS);
          expect(HELP_COLUMN_CHARS + line[1].length).toBeLessThanOrEqual(innerChars);
        }
      }
    }
    for (const ch of new Set(flat().join('') + helpPages().map((p) => p.title).join(''))) {
      expect(GLYPHS.has(ch), `glyphe manquant : ${ch}`).toBe(true);
    }
  });
});

describe('HelpViewer', () => {
  const press = (viewer: HelpViewer, key: string) => {
    const input = new Input();
    input.keyDown(key);
    return viewer.update(input);
  };
  it('tourne les pages sans boucler', () => {
    const v = new HelpViewer();
    press(v, 'ArrowUp');
    expect(v.page).toBe(0);
    press(v, 'ArrowDown');
    expect(v.page).toBe(1);
    press(v, 'ArrowRight');
    press(v, 'ArrowRight');
    expect(v.page).toBe(v.pages.length - 1);
    press(v, 'ArrowLeft');
    expect(v.page).toBe(v.pages.length - 2);
  });
  it('A avance puis ferme à la dernière page ; B ferme à tout moment', () => {
    const v = new HelpViewer();
    for (let i = 0; i < v.pages.length - 1; i++) expect(press(v, 'Enter')).toBeUndefined();
    expect(press(v, 'Enter')).toBe('close');
    expect(press(new HelpViewer(), 'x')).toBe('close');
    expect(press(new HelpViewer(), 'Escape')).toBe('close');
  });
});

describe('Commandes dans le menu', () => {
  it('s’ouvre depuis le menu, se parcourt et revient au menu', () => {
    const game = makeGame();
    game.press('Escape');
    game.press('ArrowDown');
    game.press('ArrowDown'); // Statut, Objets, Commandes
    game.press('Enter');
    expect(game.scene.currentMode).toBe('menu');
    game.press('ArrowDown');
    game.press('x');
    expect(game.scene.currentMode).toBe('menu');
    game.press('x');
    expect(game.scene.currentMode).toBe('explore');
  });
});
