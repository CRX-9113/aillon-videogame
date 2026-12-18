import { describe, expect, it } from 'vitest';
import { MockBackend, type DecodedSound } from '../src/audio/backend';
import { AudioManager } from '../src/audio/manager';
import { MusicPlayer } from '../src/audio/music';
import { MUSIC_TRACKS } from '../src/audio/music-files';
import { battleTheme, mapTheme, planTracks } from '../src/audio/music-plan';
import { BOOKS } from '../src/content';
import type { ChapterBook, Command } from '../src/engine/types';
import { validateBook, type WorldFacts } from '../src/engine/validate';

const sound: DecodedSound = { duration: 6 };
const loader = async (id: string) => (id.startsWith('bgm_') ? sound : undefined);
const flush = () => new Promise((r) => setTimeout(r, 0));

function setup(audible = () => true) {
  const backend = new MockBackend();
  const player = new MusicPlayer(backend, loader, { audible });
  return { backend, player };
}

describe('MusicPlayer', () => {
  it('ne relance pas le thème déjà en cours', async () => {
    const { backend, player } = setup();
    player.play('bgm_a');
    await flush();
    player.play('bgm_a');
    await flush();
    expect(backend.music).toHaveLength(1);
    expect(backend.music[0]?.params).toMatchObject({ loop: true, gain: 0.5 });
  });

  it('enchaîne en fondu puis s\'arrête', async () => {
    const { backend, player } = setup();
    player.play('bgm_a');
    await flush();
    player.play('bgm_b');
    await flush();
    expect(backend.music).toHaveLength(2);
    expect(backend.music[0]?.stoppedWith).toBe(0.6);
    expect(backend.music[1]?.params.fadeIn).toBe(0.6);
    player.stop();
    expect(backend.music[1]?.stopped).toBe(true);
    expect(player.theme).toBeUndefined();
  });

  it('reste silencieux sans exception si la piste est inconnue', async () => {
    const { backend, player } = setup();
    player.play('inconnu');
    await flush();
    expect(backend.music).toHaveLength(0);
  });

  it('ne charge rien tant que le son est coupé, puis reprend', async () => {
    let on = false;
    const { backend, player } = setup(() => on);
    player.play('bgm_a');
    await flush();
    expect(backend.music).toHaveLength(0);
    on = true;
    player.retry();
    await flush();
    expect(backend.music).toHaveLength(1);
  });

  it('jingle : baisse la musique puis la remonte', async () => {
    const { backend, player } = setup();
    player.play('bgm_a');
    await flush();
    await player.playJingle('bgm_j');
    expect(backend.music[0]?.gain).toBe(0);
    backend.music[1]?.end();
    expect(backend.music[0]?.gain).toBe(0.5);
  });

  it('jingle avec then : coupe le thème et enchaîne à la fin', async () => {
    const { backend, player } = setup();
    player.play('bgm_a');
    await flush();
    await player.playJingle('bgm_j', { then: 'bgm_b' });
    expect(backend.music[0]?.stopped).toBe(true);
    backend.music[1]?.end();
    await flush();
    expect(backend.music[2]?.params.loop).toBe(true);
    expect(player.theme).toBe('bgm_b');
  });
});

describe('AudioManager musique', () => {
  it('muet : aucune lecture ; le son rétabli, le thème démarre', async () => {
    const backend = new MockBackend();
    const audio = new AudioManager(backend, { musicLoader: loader, random: () => 0.5 });
    audio.configure({ volume: 1, muted: true });
    audio.playMusic('bgm_a');
    await flush();
    expect(backend.music).toHaveLength(0);
    audio.configure({ volume: 1, muted: false });
    await flush();
    expect(backend.music).toHaveLength(1);
  });
});

describe('plan de musique', () => {
  it('toutes les pistes du plan existent', () => {
    expect(planTracks().filter((t) => !MUSIC_TRACKS.has(t))).toEqual([]);
  });

  it('thèmes de combat : explicite > ennemi > chapitre', () => {
    expect(battleTheme({ chapter: 'ch4', mapId: 'x', enemies: ['rostang_des_baux'] })).toBe('bgm_ch4_rostang');
    expect(battleTheme({ chapter: 'ch4', mapId: 'x', enemies: ['rostang_des_baux'], explicit: 'bgm_ch4_fuite' })).toBe('bgm_ch4_fuite');
    expect(MUSIC_TRACKS.has(battleTheme({ chapter: 'ch3', mapId: 'x', enemies: [] }))).toBe(true);
  });

  it('carte inconnue : pas de thème', () => {
    expect(mapTheme('ch1', 'carte_qui_n_existe_pas')).toBeUndefined();
  });
});

function tracksOf(commands: readonly Command[], out: string[]): void {
  for (const c of commands) {
    if (c.op === 'music' && c.track) out.push(c.track);
    else if (c.op === 'jingle') out.push(c.track);
    else if (c.op === 'battle') {
      if (c.music) out.push(c.music);
      tracksOf(c.onVictory ?? [], out);
    } else if (c.op === 'if') tracksOf([...(c.then ?? []), ...(c.else ?? [])], out);
    else if (c.op === 'choice') for (const o of c.options) tracksOf(o.do ?? [], out);
  }
}

describe('contenu', () => {
  it('toutes les pistes référencées par les livres existent', () => {
    const used: string[] = [];
    for (const book of BOOKS.values()) {
      for (const script of Object.values(book.scripts)) tracksOf(script, used);
    }
    expect(used.length).toBeGreaterThan(20);
    expect(used.filter((t) => !MUSIC_TRACKS.has(t))).toEqual([]);
  });
});

describe('validateBook music/jingle', () => {
  const facts: WorldFacts = {
    maps: new Map(),
    items: new Set(),
    enemies: new Set(['garde']),
    characters: new Set(),
    canDraw: () => true,
    tracks: new Set(['bgm_ok']),
  };
  const bookWith = (...commands: Command[]): ChapterBook => ({
    chapter: 'ch1',
    title: 't',
    start: { map: 'm', x: 0, y: 0 } as ChapterBook['start'],
    clues: {},
    scripts: { s: commands },
    maps: {},
  });
  const errorsFor = (...commands: Command[]) => validateBook(bookWith(...commands), facts).filter((e) => /music|jingle|piste|track/i.test(e));

  it('accepte des pistes connues', () => {
    expect(errorsFor({ op: 'music', track: 'bgm_ok' }, { op: 'music', stop: true }, { op: 'jingle', track: 'bgm_ok' })).toEqual([]);
  });

  it('refuse piste inconnue, music vide et jingle inconnu', () => {
    expect(errorsFor({ op: 'music', track: 'nope' })).not.toEqual([]);
    expect(errorsFor({ op: 'music' })).not.toEqual([]);
    expect(errorsFor({ op: 'jingle', track: 'nope' })).not.toEqual([]);
    expect(errorsFor({ op: 'battle', enemies: ['garde'], intro: 'x', music: 'nope' })).not.toEqual([]);
  });
});
