import { MAX_VOICES, type AudioBackend, type DecodedSound } from './backend';
import { cuesFor, type SfxEvent } from './events';
import { MusicPlayer, type JingleOptions, type MusicLoader, type MusicOptions } from './music';
import {
  loadSettings,
  nextLevel,
  saveSettings,
  settingsForLevel,
  soundLevel,
  type AudioSettings,
  type SettingsStorage,
  type SoundLevel,
} from './settings';
import type { SoundId } from './sound-ids';

/** Un son prêt à jouer : variantes décodées + réglages du manifeste. */
export interface LoadedSound {
  variants: readonly DecodedSound[];
  volume: number;
  pitchJitter: number;
}

export interface PlayOptions {
  /** Multiplicateur de volume (0..1) appliqué en plus de celui du manifeste. */
  volume?: number;
  /** Délai avant le début, en secondes (enchaîner deux sons sans minuterie). */
  delay?: number;
}

export interface AudioManagerOptions {
  /** Tirage dans [0, 1[ : injecté pour des tests déterministes. */
  random?: () => number;
  /** Horloge en ms (limitation de fréquence). */
  now?: () => number;
  maxVoices?: number;
  /** Intervalle minimum entre deux lectures d'un même son, en ms. */
  minIntervalMs?: Partial<Record<SoundId, number>>;
  /** Stockage des réglages (volume, mute) ; sans lui, les réglages ne durent que la session. */
  storage?: SettingsStorage;
  /** Chargeur de pistes de musique ; sans lui, `playMusic` et `playJingle` ne font rien. */
  musicLoader?: MusicLoader;
  music?: Omit<MusicOptions, 'audible'>;
}

/** Sons qui peuvent être déclenchés en rafale (pivoter contre un mur avec la touche maintenue). */
export const DEFAULT_MIN_INTERVALS: Partial<Record<SoundId, number>> = { bump: 350 };

/**
 * Choisit une variante parmi `count` sans jamais renvoyer deux fois de suite la même (si `count` > 1).
 * `last` = variante précédente, `r` = tirage dans [0, 1[.
 */
export function pickVariant(count: number, last: number | undefined, r: number): number {
  if (count <= 1) return 0;
  if (last === undefined || last < 0 || last >= count) return Math.min(Math.floor(r * count), count - 1);
  const index = Math.min(Math.floor(r * (count - 1)), count - 2);
  return index >= last ? index + 1 : index;
}

/** Vitesse de lecture aléatoire : 1 ± `jitter` (0,05 = ± 5 %). */
export function jitteredRate(jitter: number, r: number): number {
  return 1 + (r * 2 - 1) * jitter;
}

/**
 * Moteur d'effets sonores : ne connaît que `AudioBackend`. `play` ne lève jamais et ne fait rien
 * (silence) si le son est inconnu, muet, trop fréquent ou si trop de voix jouent déjà.
 */
export class AudioManager {
  private readonly sounds = new Map<string, LoadedSound>();
  private readonly lastVariant = new Map<string, number>();
  private readonly lastPlayed = new Map<string, number>();
  private readonly random: () => number;
  private readonly now: () => number;
  private readonly maxVoices: number;
  private readonly minIntervals: Partial<Record<SoundId, number>>;
  private voices = 0;
  private volume = 1;
  private muted = false;
  private readonly storage: SettingsStorage | undefined;
  private readonly music: MusicPlayer | undefined;

  constructor(
    private readonly backend: AudioBackend,
    options: AudioManagerOptions = {},
  ) {
    this.random = options.random ?? Math.random;
    this.now = options.now ?? Date.now;
    this.maxVoices = options.maxVoices ?? MAX_VOICES;
    this.minIntervals = options.minIntervalMs ?? DEFAULT_MIN_INTERVALS;
    this.storage = options.storage;
    this.configure(loadSettings(this.storage));
    if (options.musicLoader) {
      this.music = new MusicPlayer(backend, options.musicLoader, { ...options.music, audible: () => !this.muted && this.volume > 0 });
    }
  }

  /** Thème de musique demandé (même s'il charge encore ou si le son est coupé), ou `undefined`. */
  get musicTheme(): string | undefined {
    return this.music?.theme;
  }

  /** Joue un thème en boucle (fondu enchaîné) ; ne relance pas le thème déjà demandé. Ne lève jamais. */
  playMusic(id: string): void {
    try {
      this.music?.play(id);
    } catch (error) {
      console.warn(`[audio] musique « ${id} » impossible :`, error);
    }
  }

  stopMusic(): void {
    try {
      this.music?.stop();
    } catch (error) {
      console.warn('[audio] arrêt de la musique impossible :', error);
    }
  }

  /** Joue un jingle one-shot : la musique baisse puis reprend, ou cède la place à `options.then`. Ne lève jamais. */
  playJingle(id: string, options?: JingleOptions): void {
    void this.music?.playJingle(id, options).catch(() => undefined);
  }

  register(id: string, sound: LoadedSound): void {
    if (sound.variants.length > 0) this.sounds.set(id, sound);
  }

  has(id: string): boolean {
    return this.sounds.has(id);
  }

  /** Nombre de sons (ids) prêts à jouer. */
  get soundCount(): number {
    return this.sounds.size;
  }

  get activeVoices(): number {
    return this.voices;
  }

  /** À appeler au premier geste de l'utilisateur. */
  unlock(): void {
    const pending = this.backend.unlock();
    this.music?.retry();
    // Le contexte reprend de façon asynchrone : relancer le thème demandé une fois la sortie réellement active.
    if (pending) void pending.then(() => this.music?.retry());
  }

  /** Volume maître (0..1) et coupure ; ne lève jamais. */
  configure(settings: { volume: number; muted: boolean }): void {
    this.volume = Math.min(Math.max(Number.isFinite(settings.volume) ? settings.volume : 1, 0), 1);
    this.muted = settings.muted;
    this.backend.setMasterVolume(this.muted ? 0 : this.volume);
    this.music?.retry();
  }

  /** Joue les sons d'un événement du jeu (voir `cuesFor`). */
  emit(event: SfxEvent): void {
    for (const cue of cuesFor(event)) this.play(cue.id, { delay: cue.delay });
  }

  get settings(): AudioSettings {
    return { volume: this.volume, muted: this.muted };
  }

  get level(): SoundLevel {
    return soundLevel(this.settings);
  }

  /** Entrée « Son » du menu : 100 % -> 50 % -> coupé ; applique et persiste. Renvoie le nouveau niveau. */
  cycleLevel(): SoundLevel {
    const level = nextLevel(this.level);
    const settings = settingsForLevel(level);
    this.configure(settings);
    saveSettings(this.storage, settings);
    return level;
  }

  play(id: SoundId, options: PlayOptions = {}): void {
    try {
      this.playUnsafe(id, options);
    } catch (error) {
      console.warn(`[audio] lecture de « ${id} » impossible :`, error);
    }
  }

  private playUnsafe(id: SoundId, options: PlayOptions): void {
    const sound = this.sounds.get(id);
    if (!sound || this.muted || this.volume === 0) return;
    if (this.voices >= this.maxVoices) return;
    const interval = this.minIntervals[id];
    const t = this.now();
    if (interval !== undefined) {
      const last = this.lastPlayed.get(id);
      if (last !== undefined && t - last < interval) return;
    }
    const index = pickVariant(sound.variants.length, this.lastVariant.get(id), this.random());
    const variant = sound.variants[index];
    if (!variant) return;
    const volume = Math.min(Math.max(sound.volume * (options.volume ?? 1), 0), 1);
    const rate = jitteredRate(sound.pitchJitter, this.random());
    this.voices++;
    let ended = false;
    let started = false;
    try {
      started = this.backend.play(variant, { volume, rate, delay: Math.max(options.delay ?? 0, 0) }, () => {
        if (!ended) {
          ended = true;
          this.voices--;
        }
      });
    } catch (error) {
      if (!ended) this.voices--; // ne jamais garder une voix fantôme
      throw error;
    }
    if (!started) {
      ended = true;
      this.voices--;
      return;
    }
    this.lastVariant.set(id, index);
    this.lastPlayed.set(id, t);
  }
}
