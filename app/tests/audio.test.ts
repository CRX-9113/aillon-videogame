import { describe, expect, it, vi } from 'vitest';
import { MockBackend, NullBackend, MAX_VOICES, type DecodedSound } from '../src/audio/backend';
import { BlipCounter, CHAIN_DELAYS, cuesFor, interactionEvent, materialFromTileName, materialOfLayers, type SfxEvent } from '../src/audio/events';
import { loadSfx, describeReport, type SfxSource } from '../src/audio/loader';
import { AudioManager, jitteredRate, pickVariant } from '../src/audio/manager';
import { parseManifest } from '../src/audio/manifest';
import {
  DEFAULT_SETTINGS,
  SETTINGS_KEY,
  loadSettings,
  nextLevel,
  saveSettings,
  settingsForLevel,
  soundLevel,
} from '../src/audio/settings';
import { SOUND_IDS } from '../src/audio/sound-ids';
import { tileName } from '../src/world/tilesets';
import { getLevel } from '../src/content';
import { memory } from './helpers';

const bytes = (n: number): ArrayBuffer => new Uint8Array(n).buffer;
const sound = (): DecodedSound => ({ duration: 0.2 });

describe('table événement -> son', () => {
  it('un pas joue le son du matériau d’arrivée', () => {
    expect(cuesFor({ kind: 'step', material: 'stone' })).toEqual([{ id: 'step_stone' }]);
    expect(cuesFor({ kind: 'step', material: 'wood' })).toEqual([{ id: 'step_wood' }]);
    expect(cuesFor({ kind: 'step', material: 'rug' })).toEqual([{ id: 'step_rug' }]);
  });
  it('déduit le matériau du nom de tuile de la légende', () => {
    expect(materialFromTileName('floor_wood')).toBe('wood');
    expect(materialFromTileName('rug_top')).toBe('rug');
    expect(materialFromTileName('rug_center')).toBe('rug');
    expect(materialFromTileName('floor_stone_a')).toBe('stone');
    expect(materialFromTileName('floor_stone_b')).toBe('stone');
    expect(materialFromTileName('floor_abbey')).toBe('stone');
    expect(materialFromTileName('quelque_chose_d_inconnu')).toBe('stone');
    expect(materialFromTileName(undefined)).toBe('stone');
  });
  it('le matériau d’une case vient de sa couche de sol, pas de l’objet posé dessus', () => {
    const names: Record<number, string> = { 1: 'floor_wood', 2: 'chest' };
    expect(materialOfLayers([1, 2], (i) => names[i])).toBe('wood');
    expect(materialOfLayers([], () => 'rug_top')).toBe('stone');
  });
  it('les tuiles réelles de la légende des cartes ont le bon matériau', () => {
    const seen = new Set<string>();
    for (const id of ['sandbox_hotel', 'sandbox_abbaye']) {
      for (const row of getLevel(id).cells) {
        for (const cell of row) {
          const ground = cell.layers[0];
          const name = ground && tileName(ground.sheet, ground.index);
          if (name) seen.add(name);
        }
      }
    }
    expect(seen).toContain('floor_wood');
    expect([...seen].filter((n) => n.startsWith('rug_')).length).toBeGreaterThan(0);
    for (const name of seen) {
      const expected = name === 'floor_wood' ? 'wood' : name.startsWith('rug_') ? 'rug' : 'stone';
      expect(materialFromTileName(name)).toBe(expected);
    }
  });
  it('clé sur la porte : déverrouille puis ouvre ; sans clé : verrouillée', () => {
    expect(cuesFor({ kind: 'doorUnlock' })).toEqual([{ id: 'door_unlock' }, { id: 'door_open', delay: CHAIN_DELAYS.doorOpenAfterUnlock }]);
    expect(cuesFor({ kind: 'doorLocked' })).toEqual([{ id: 'door_locked' }]);
    expect(interactionEvent('door', true)).toEqual({ kind: 'doorUnlock' });
    expect(interactionEvent('door', false)).toEqual({ kind: 'doorLocked' });
  });
  it('coffre : ouverture puis objet obtenu ; PNJ et décor : pas de son d’interaction', () => {
    expect(cuesFor({ kind: 'chestOpen' }).map((c) => c.id)).toEqual(['chest_open', 'item_get']);
    expect(interactionEvent('chest', false)).toEqual({ kind: 'chestOpen' });
    expect(interactionEvent('npc', false)).toBeUndefined();
    expect(interactionEvent('readable', false)).toBeUndefined();
    expect(interactionEvent('none', false)).toBeUndefined();
  });
  it('escalier : stairs_step puis transition_fade', () => {
    expect(cuesFor({ kind: 'stairs' }).map((c) => c.id)).toEqual(['stairs_step', 'transition_fade']);
  });
  it('chaque événement simple a son son, et les 23 ids du contrat sont atteignables', () => {
    const events: SfxEvent[] = [
      { kind: 'step', material: 'stone' }, { kind: 'step', material: 'wood' }, { kind: 'step', material: 'rug' },
      { kind: 'bump' }, { kind: 'doorUnlock' }, { kind: 'doorLocked' }, { kind: 'doorClose' },
      { kind: 'chestOpen' }, { kind: 'chestClose' }, { kind: 'menuMove' }, { kind: 'menuConfirm' },
      { kind: 'menuCancel' }, { kind: 'menuOpen' }, { kind: 'menuClose' }, { kind: 'textBlip' },
      { kind: 'textAdvance' }, { kind: 'itemGet' }, { kind: 'potionUse' }, { kind: 'stairs' },
      { kind: 'saveOk' }, { kind: 'error' },
    ];
    const ids = new Set(events.flatMap((e) => cuesFor(e).map((c) => c.id)));
    expect([...ids].sort()).toEqual([...SOUND_IDS].sort());
  });
});

describe('text_blip : une lettre visible sur deux, jamais sur un espace', () => {
  it('compte les lettres, ignore les espaces', () => {
    const blips = new BlipCounter();
    expect(blips.feed('Bon')).toBe(1); // B o n -> 2e lettre
    expect(blips.feed(' ')).toBe(0);
    expect(blips.feed('jour')).toBe(2); // n(3) j(4)* o(5) u(6)*  -> 4e et 6e
    blips.reset();
    expect(blips.feed('   a')).toBe(0);
    expect(blips.feed('b')).toBe(1);
  });
  it('« Ha ha » : 4 lettres, 2 blips, quelle que soit la façon de révéler', () => {
    const a = new BlipCounter();
    const b = new BlipCounter();
    const text = 'Ha ha';
    expect([...text].reduce((n, ch) => n + a.feed(ch), 0)).toBe(2);
    expect(b.feed(text)).toBe(2);
  });
});

describe('choix de variante', () => {
  it('ne répète jamais deux fois de suite la même, pour tout tirage', () => {
    for (const count of [2, 3, 5]) {
      for (let last = 0; last < count; last++) {
        for (let k = 0; k < 100; k++) {
          const picked = pickVariant(count, last, k / 100);
          expect(picked).not.toBe(last);
          expect(picked).toBeGreaterThanOrEqual(0);
          expect(picked).toBeLessThan(count);
        }
      }
    }
  });
  it('couvre toutes les autres variantes et gère 1 variante ou aucun historique', () => {
    expect(new Set([0, 0.34, 0.67, 0.99].map((r) => pickVariant(4, 2, r)))).toEqual(new Set([0, 1, 3]));
    expect(pickVariant(1, 0, 0.9)).toBe(0);
    expect(pickVariant(3, undefined, 0.99)).toBe(2);
    expect(pickVariant(3, undefined, 0)).toBe(0);
  });
  it('le gestionnaire alterne bien les variantes à la lecture', () => {
    const backend = new MockBackend();
    let r = 0;
    const audio = new AudioManager(backend, { random: () => (r = (r + 0.37) % 1), minIntervalMs: {} });
    const variants = [{ duration: 1 }, { duration: 2 }, { duration: 3 }];
    audio.register('step_stone', { variants, volume: 1, pitchJitter: 0 });
    for (let i = 0; i < 30; i++) audio.play('step_stone');
    const played = backend.plays.map((p) => p.sound);
    for (let i = 1; i < played.length; i++) expect(played[i]).not.toBe(played[i - 1]);
    expect(new Set(played).size).toBe(3);
  });
  it('variation de hauteur : bornes de pitchJitter', () => {
    expect(jitteredRate(0.1, 0)).toBeCloseTo(0.9);
    expect(jitteredRate(0.1, 0.5)).toBeCloseTo(1);
    expect(jitteredRate(0.1, 1)).toBeCloseTo(1.1);
    expect(jitteredRate(0, 0.7)).toBe(1);
  });
});

describe('AudioManager avec backend factice', () => {
  const make = (options = {}) => {
    const backend = new MockBackend();
    const audio = new AudioManager(backend, { random: () => 0.5, ...options });
    audio.register('menu_move', { variants: [sound()], volume: 0.8, pitchJitter: 0.1 });
    return { backend, audio };
  };

  it('joue avec le volume du manifeste × l’option, et la hauteur tirée', () => {
    const { backend, audio } = make();
    audio.play('menu_move', { volume: 0.5, delay: 0.2 });
    expect(backend.plays).toHaveLength(1);
    expect(backend.plays[0]?.params).toEqual({ volume: 0.4, rate: 1, delay: 0.2 });
  });
  it('un son inconnu ou non chargé est ignoré sans erreur', () => {
    const { backend, audio } = make();
    expect(() => audio.play('error')).not.toThrow();
    expect(backend.plays).toHaveLength(0);
  });
  it('mute et volume 0 : silence ; le volume maître part au backend', () => {
    const { backend, audio } = make();
    audio.configure({ volume: 0.5, muted: false });
    expect(backend.masterVolume).toBe(0.5);
    audio.configure({ volume: 1, muted: true });
    expect(backend.masterVolume).toBe(0);
    audio.play('menu_move');
    audio.configure({ volume: 0, muted: false });
    audio.play('menu_move');
    expect(backend.plays).toHaveLength(0);
    audio.configure({ volume: 1, muted: false });
    audio.play('menu_move');
    expect(backend.plays).toHaveLength(1);
  });
  it('limite de voix simultanées : au-delà, les nouveaux sons sont ignorés, puis la place se libère', () => {
    const { backend, audio } = make();
    backend.autoEnd = false;
    for (let i = 0; i < MAX_VOICES + 5; i++) audio.play('menu_move');
    expect(backend.plays).toHaveLength(MAX_VOICES);
    expect(audio.activeVoices).toBe(MAX_VOICES);
    backend.endAll();
    expect(audio.activeVoices).toBe(0);
    audio.play('menu_move');
    expect(backend.plays).toHaveLength(MAX_VOICES + 1);
  });
  it('bump : limité en fréquence', () => {
    let t = 1000;
    const { backend, audio } = make({ now: () => t });
    audio.register('bump', { variants: [sound()], volume: 1, pitchJitter: 0 });
    audio.play('bump');
    t += 100;
    audio.play('bump');
    expect(backend.plays).toHaveLength(1);
    t += 300;
    audio.play('bump');
    expect(backend.plays).toHaveLength(2);
  });
  it('un backend qui refuse de jouer (sortie bloquée) ne compte pas de voix', () => {
    const backend = new MockBackend();
    backend.play = () => false;
    const audio = new AudioManager(backend);
    audio.register('menu_move', { variants: [sound()], volume: 1, pitchJitter: 0 });
    audio.play('menu_move');
    expect(audio.activeVoices).toBe(0);
  });
  it('une erreur du backend ne remonte jamais', () => {
    const backend = new MockBackend();
    backend.play = () => {
      throw new Error('boum');
    };
    const audio = new AudioManager(backend);
    audio.register('menu_move', { variants: [sound()], volume: 1, pitchJitter: 0 });
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(() => audio.play('menu_move')).not.toThrow();
    expect(audio.activeVoices).toBe(0);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
  it('emit joue la chaîne de l’événement avec ses délais', () => {
    const { backend, audio } = make();
    for (const id of ['door_unlock', 'door_open'] as const) audio.register(id, { variants: [{ duration: id.length }], volume: 1, pitchJitter: 0 });
    audio.emit({ kind: 'doorUnlock' });
    expect(backend.plays.map((p) => p.params.delay)).toEqual([0, CHAIN_DELAYS.doorOpenAfterUnlock]);
  });
  it('unlock est transmis au backend ; le backend nul ne fait rien', () => {
    const { backend, audio } = make();
    audio.unlock();
    expect(backend.unlocked).toBe(true);
    const nul = new AudioManager(new NullBackend());
    nul.register('menu_move', { variants: [sound()], volume: 1, pitchJitter: 0 });
    expect(() => {
      nul.unlock();
      nul.play('menu_move');
    }).not.toThrow();
    expect(nul.activeVoices).toBe(0);
  });
});

describe('manifeste', () => {
  const valid = JSON.stringify({
    version: 1,
    sounds: { step_stone: { files: ['a.wav', 'b.wav'], volume: 0.7, pitchJitter: 0.05 }, bump: { files: ['c.wav'] } },
  });
  it('lit les sons, avec valeurs par défaut', () => {
    const { sounds, warnings } = parseManifest(valid);
    expect(warnings).toEqual([]);
    expect(sounds.get('step_stone')).toEqual({ files: ['a.wav', 'b.wav'], volume: 0.7, pitchJitter: 0.05 });
    expect(sounds.get('bump')).toEqual({ files: ['c.wav'], volume: 1, pitchJitter: 0 });
  });
  it('borne volume et pitchJitter', () => {
    const { sounds } = parseManifest(JSON.stringify({ version: 1, sounds: { bump: { files: ['c.wav'], volume: 3, pitchJitter: 0.9 } } }));
    expect(sounds.get('bump')).toMatchObject({ volume: 1, pitchJitter: 0.15 });
  });
  it('tolère manifeste absent, JSON cassé, mauvaise forme, entrées invalides : jamais d’exception', () => {
    expect(parseManifest(undefined).sounds.size).toBe(0);
    expect(parseManifest('{pas du json').sounds.size).toBe(0);
    expect(parseManifest('42').sounds.size).toBe(0);
    expect(parseManifest('null').sounds.size).toBe(0);
    expect(parseManifest('{"version":1}').sounds.size).toBe(0);
    expect(parseManifest('{"version":1,"sounds":[]}').sounds.size).toBe(0);
    const partial = parseManifest('{"version":1,"sounds":{"a":{"files":[]},"b":null,"c":{"files":[1,"ok.wav"]}}}');
    expect([...partial.sounds.keys()]).toEqual(['c']);
    expect(partial.sounds.get('c')?.files).toEqual(['ok.wav']);
    expect(partial.warnings).toHaveLength(2);
  });
  it('signale une version inattendue mais lit quand même', () => {
    const { sounds, warnings } = parseManifest(valid.replace('"version":1', '"version":2'));
    expect(sounds.size).toBe(2);
    expect(warnings[0]).toMatch(/version/);
  });
});

describe('chargement tolérant', () => {
  const manifestText = JSON.stringify({
    version: 1,
    sounds: {
      step_stone: { files: ['s1.wav', 's2.wav'] },
      bump: { files: ['absent.wav'] },
      error: { files: ['casse.wav', 's1.wav'] },
      menu_move: { files: ['reseau.wav'] },
    },
  });
  const source: SfxSource = {
    manifestText,
    fileUrls: { 's1.wav': '/s1', 's2.wav': '/s2', 'casse.wav': '/casse', 'reseau.wav': '/reseau' },
  };
  const fetcher = async (url: string): Promise<ArrayBuffer> => {
    if (url === '/reseau') throw new Error('404');
    return bytes(url === '/casse' ? 1 : 8);
  };

  it('saute les fichiers absents, illisibles ou injoignables et enregistre le reste', async () => {
    const backend = new MockBackend();
    backend.canDecode = (data) => data.byteLength > 1;
    const audio = new AudioManager(backend);
    const report = await loadSfx(audio, backend, source, fetcher);
    expect(report.manifestFound).toBe(true);
    expect(report.declared).toBe(4);
    expect(report.loaded).toBe(2); // step_stone et error (via s1.wav)
    expect(report.files).toBe(2);
    expect(report.missingFiles).toEqual(['absent.wav']);
    expect(report.failedFiles.sort()).toEqual(['casse.wav', 'reseau.wav']);
    expect(audio.has('step_stone')).toBe(true);
    expect(audio.has('error')).toBe(true);
    expect(audio.has('bump')).toBe(false);
    expect(audio.has('menu_move')).toBe(false);
    audio.play('bump');
    audio.play('menu_move');
    expect(backend.plays).toHaveLength(0);
    expect(describeReport(report)).toMatch(/2\/4 sons prêts/);
  });
  it('un fichier partagé n’est décodé qu’une fois', async () => {
    const backend = new MockBackend();
    const audio = new AudioManager(backend);
    await loadSfx(audio, backend, { manifestText, fileUrls: source.fileUrls }, fetcher);
    expect(backend.decoded.filter((d) => d.byteLength === 8)).toHaveLength(2); // s1 (1 fois) + s2
  });
  it('sans manifeste : rapport vide, jeu silencieux, aucune exception', async () => {
    const backend = new MockBackend();
    const audio = new AudioManager(backend);
    const report = await loadSfx(audio, backend, { manifestText: undefined, fileUrls: {} }, fetcher);
    expect(report.manifestFound).toBe(false);
    expect(report.loaded).toBe(0);
    expect(audio.soundCount).toBe(0);
    expect(describeReport(report)).toMatch(/silencieux/);
    expect(() => audio.play('step_stone')).not.toThrow();
  });
  it('un décodeur qui lève est traité comme un fichier illisible', async () => {
    const backend = new MockBackend();
    backend.decode = () => Promise.reject(new Error('décodage'));
    const audio = new AudioManager(backend);
    const report = await loadSfx(audio, backend, source, fetcher);
    expect(report.loaded).toBe(0);
    expect(report.failedFiles).toContain('s1.wav');
  });
});

describe('réglages persistés', () => {
  it('valeurs par défaut sans stockage ou sans clé', () => {
    expect(loadSettings(undefined)).toEqual(DEFAULT_SETTINGS);
    expect(loadSettings(memory())).toEqual(DEFAULT_SETTINGS);
  });
  it('écrit et relit sous la clé versionnée', () => {
    const storage = memory();
    expect(saveSettings(storage, { volume: 0.5, muted: true })).toBe(true);
    expect(SETTINGS_KEY).toBe('marseille1198.audio.v1');
    expect(JSON.parse(storage.data.get(SETTINGS_KEY) ?? '')).toEqual({ version: 1, volume: 0.5, muted: true });
    expect(loadSettings(storage)).toEqual({ volume: 0.5, muted: true });
  });
  it('tolère JSON cassé, autre version, valeurs folles, stockage qui lève', () => {
    const storage = memory();
    for (const raw of ['{cassé', 'null', '7', '{"version":2,"volume":0.1,"muted":true}', '{"version":1,"volume":"fort","muted":"oui"}']) {
      storage.data.set(SETTINGS_KEY, raw);
      expect(loadSettings(storage)).toEqual(DEFAULT_SETTINGS);
    }
    storage.data.set(SETTINGS_KEY, '{"version":1,"volume":9,"muted":false}');
    expect(loadSettings(storage).volume).toBe(1);
    storage.data.set(SETTINGS_KEY, '{"version":1,"volume":-3,"muted":false}');
    expect(loadSettings(storage).volume).toBe(0);
    const throwing = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };
    expect(loadSettings(throwing)).toEqual(DEFAULT_SETTINGS);
    expect(saveSettings(throwing, DEFAULT_SETTINGS)).toBe(false);
    expect(saveSettings(undefined, DEFAULT_SETTINGS)).toBe(false);
  });
  it('niveaux : 100 % -> 50 % -> coupé -> 100 %', () => {
    expect(nextLevel('full')).toBe('half');
    expect(nextLevel('half')).toBe('off');
    expect(nextLevel('off')).toBe('full');
    for (const level of ['full', 'half', 'off'] as const) expect(soundLevel(settingsForLevel(level))).toBe(level);
  });
  it('le gestionnaire applique, persiste et restaure le niveau d’une session à l’autre', () => {
    const storage = memory();
    const backend = new MockBackend();
    const audio = new AudioManager(backend, { storage });
    expect(audio.level).toBe('full');
    expect(audio.cycleLevel()).toBe('half');
    expect(backend.masterVolume).toBe(0.5);
    expect(audio.cycleLevel()).toBe('off');
    expect(backend.masterVolume).toBe(0);
    const next = new MockBackend();
    const reopened = new AudioManager(next, { storage });
    expect(reopened.level).toBe('off');
    expect(next.masterVolume).toBe(0);
    expect(reopened.cycleLevel()).toBe('full');
    expect(loadSettings(storage)).toEqual({ volume: 1, muted: false });
  });
  it('sans stockage ou avec stockage qui lève, le réglage vaut pour la session', () => {
    const audio = new AudioManager(new MockBackend(), {
      storage: {
        getItem: () => null,
        setItem: () => {
          throw new Error('quota');
        },
      },
    });
    expect(audio.cycleLevel()).toBe('half');
    expect(audio.level).toBe('half');
  });
});
