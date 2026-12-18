import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { battleUrls } from '../src/assets';
import { BACKGROUND_IDS, DEFAULT_BACKGROUND, backgroundFor } from '../src/render/battle-backdrop';
import { hdFrameCell, spriteFrame, usableFrame } from '../src/render/sprites';

const pngSize = (path: string) => {
  const b = readFileSync(path);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
};

describe('frames de PNJ sans planche complète', () => {
  it('une planche de face (2 frames) retombe sur la face de même phase pour haut/gauche/droite', () => {
    for (const dir of ['down', 'up', 'left', 'right'] as const) {
      for (const walk of [0, 1] as const) expect(usableFrame(spriteFrame(dir, walk), 32)).toBe(walk);
    }
  });
  it('une planche d’une seule frame donne toujours la frame 0 ; une planche complète est inchangée', () => {
    expect(usableFrame(spriteFrame('right', 1), 16)).toBe(0);
    expect(usableFrame(spriteFrame('right', 1), 128)).toBe(7);
  });
  it('tout sprite de PNJ du dépôt a des frames utilisables dans les 4 directions', () => {
    for (const file of ['apothicaire', 'vieux_pecheur', 'garde_port', 'constance']) {
      const { w } = pngSize(`../assets/sprites/${file}.png`);
      for (const dir of ['down', 'up', 'left', 'right'] as const) expect(usableFrame(spriteFrame(dir, 0), w)).toBeLessThan(w / 16);
    }
  });
});

describe('fonds et sprites de combat', () => {
  it('chaque fond déclaré existe en PNG 320×96', () => {
    for (const id of BACKGROUND_IDS) {
      expect(existsSync(`../assets/backgrounds/${id}.png`), id).toBe(true);
      expect(pngSize(`../assets/backgrounds/${id}.png`)).toEqual({ w: 320, h: 96 });
    }
  });
  it('le fond vient du champ explicite, sinon de la carte, sinon du défaut', () => {
    expect(backgroundFor('loc_quais_vieux_port')).toBe('quais');
    expect(backgroundFor('loc_chateau_baux_donjon')).toBe('chateau');
    expect(backgroundFor('loc_quais_vieux_port', 'abbaye')).toBe('abbaye');
    expect(backgroundFor('loc_quais_vieux_port', 'inconnu')).toBe('quais');
    expect(backgroundFor('carte_inconnue')).toBe(DEFAULT_BACKGROUND);
    expect(backgroundFor(undefined)).toBe(DEFAULT_BACKGROUND);
  });
  it('le sprite _v2 prime sur _battle et est indexé par id d’ennemi', () => {
    const urls = battleUrls({ coupe_jarret_port_battle: 'a', coupe_jarret_port_battle_v2: 'b', loup_garrigue_battle: 'c', guilhem_d_ussel: 'd' });
    expect(urls).toEqual({ coupe_jarret_port: 'b', loup_garrigue: 'c' });
    expect(battleUrls({ x_battle_v2: 'b', x_battle: 'a' })).toEqual({ x: 'b' });
  });

  it('planche HD : immobile = colonne centrale, marche = colonnes extérieures, une ligne par direction', () => {
    expect(hdFrameCell('down', false, 1)).toEqual({ col: 1, row: 0 });
    expect(hdFrameCell('left', true, 0)).toEqual({ col: 0, row: 1 });
    expect(hdFrameCell('right', true, 1)).toEqual({ col: 2, row: 2 });
    expect(hdFrameCell('up', false, 0)).toEqual({ col: 1, row: 3 });
  });
});
