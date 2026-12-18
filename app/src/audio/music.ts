import type { AudioBackend, DecodedSound, MusicVoice } from './backend';

/** Charge et décode une piste par son id ; `undefined` si elle est inconnue ou illisible (jamais d'exception). */
export type MusicLoader = (id: string) => Promise<DecodedSound | undefined>;

export interface MusicOptions {
  /** Gain des thèmes, 0..1 (sous le volume maître). */
  volume?: number;
  /** Gain des jingles, 0..1. */
  jingleVolume?: number;
  /** Fondu enchaîné entre deux thèmes, en secondes. */
  crossfade?: number;
  /** Fondu de baisse/remontée de la musique autour d'un jingle, en secondes. */
  duckFade?: number;
  /** Faux : ni chargement ni lecture (son coupé) ; la demande est gardée et reprise par `retry`. */
  audible?: () => boolean;
}

export const MUSIC_VOLUME = 0.5;
export const JINGLE_VOLUME = 0.6;
export const CROSSFADE_SECONDS = 0.6;

export interface JingleOptions {
  /**
   * Absent : la musique est mise en sourdine pendant le jingle puis reprend là où elle en était.
   * Un id : la musique s'arrête, et ce thème démarre à la fin du jingle. `null` : silence à la fin.
   */
  then?: string | null;
}

/**
 * Lecteur de musique : un seul thème à la fois (en boucle, fondu enchaîné), jamais relancé s'il joue déjà ;
 * les jingles sont des one-shots. Ne lève jamais : un thème absent ou une sortie bloquée donnent du silence.
 */
export class MusicPlayer {
  private readonly volume: number;
  private readonly jingleVolume: number;
  private readonly crossfade: number;
  private readonly duckFade: number;
  private readonly audible: () => boolean;
  /** Thème voulu (même si son chargement est en cours ou la sortie encore bloquée). */
  private requested: string | undefined;
  private current: { id: string; voice: MusicVoice } | undefined;
  /** Invalide les chargements de thème périmés. */
  private generation = 0;
  private jingle: { id: string; voice: MusicVoice } | undefined;
  private jingleGeneration = 0;
  private ducked = false;
  /** Thème à lancer à la fin du jingle en cours ; effacé si le jeu choisit une autre musique entre-temps. */
  private pendingThen: { id: string | null } | undefined;

  constructor(
    private readonly backend: AudioBackend,
    private readonly load: MusicLoader,
    options: MusicOptions = {},
  ) {
    this.volume = options.volume ?? MUSIC_VOLUME;
    this.jingleVolume = options.jingleVolume ?? JINGLE_VOLUME;
    this.crossfade = options.crossfade ?? CROSSFADE_SECONDS;
    this.duckFade = options.duckFade ?? 0.3;
    this.audible = options.audible ?? (() => true);
  }

  /** Thème demandé (en cours de chargement ou en lecture). */
  get theme(): string | undefined {
    return this.requested;
  }

  /** Thème réellement en lecture. */
  get playing(): string | undefined {
    return this.current?.id;
  }

  get jingleId(): string | undefined {
    return this.jingle?.id;
  }

  /** Joue ce thème en boucle ; sans effet s'il est déjà celui demandé. */
  play(id: string): void {
    this.pendingThen = undefined;
    if (id === this.requested) return;
    this.requested = id;
    this.generation++;
    if (this.audible()) void this.start(id, this.generation);
  }

  /** Coupe la musique (fondu de sortie). */
  stop(): void {
    this.pendingThen = undefined;
    this.requested = undefined;
    this.generation++;
    this.fadeOutCurrent();
  }

  /** À rappeler quand la sortie se débloque ou que le son est rétabli : lance le thème demandé s'il ne joue pas. */
  retry(): void {
    if (this.requested !== undefined && this.requested !== this.current?.id && this.audible()) {
      this.generation++;
      void this.start(this.requested, this.generation);
    }
  }

  /** Joue un jingle (one-shot) par-dessus ou à la place de la musique, voir `JingleOptions`. */
  async playJingle(id: string, options: JingleOptions = {}): Promise<void> {
    try {
      await this.jingleUnsafe(id, options);
    } catch (error) {
      console.warn(`[audio] jingle « ${id} » impossible :`, error);
      if (options.then !== undefined) this.switchTo(options.then);
    }
  }

  private async jingleUnsafe(id: string, options: JingleOptions): Promise<void> {
    if (this.jingle?.id === id) return;
    if (!this.audible()) {
      if (options.then !== undefined) this.switchTo(options.then);
      return;
    }
    const ticket = ++this.jingleGeneration;
    const sound = await this.safeLoad(id);
    if (ticket !== this.jingleGeneration) return;
    if (!sound) {
      if (options.then !== undefined) this.switchTo(options.then);
      return;
    }
    this.jingle?.voice.stop(0.05);
    this.jingle = undefined;
    if (options.then !== undefined) {
      this.pendingThen = { id: options.then };
      this.requested = undefined;
      this.generation++;
      this.current?.voice.stop(this.duckFade);
      this.current = undefined;
    } else if (!this.ducked) {
      this.ducked = true;
      this.current?.voice.setGain(0, this.duckFade);
    }
    const voice: MusicVoice | undefined = this.backend.playMusic(sound, { gain: this.jingleVolume, loop: false, fadeIn: 0 }, () => {
      if (voice && this.jingle?.voice === voice) {
        this.jingle = undefined;
        this.afterJingle(options);
      }
    });
    if (voice) this.jingle = { id, voice };
    else if (options.then !== undefined) this.switchTo(options.then);
    else this.afterJingle(options);
  }

  private afterJingle(options: JingleOptions): void {
    if (options.then !== undefined) {
      const pending = this.pendingThen;
      this.pendingThen = undefined;
      if (pending && pending.id === options.then) this.switchTo(options.then);
      return;
    }
    if (this.ducked) {
      this.ducked = false;
      this.current?.voice.setGain(this.volume, this.duckFade);
    }
  }

  private switchTo(id: string | null): void {
    if (id === null) this.stop();
    else this.play(id);
  }

  private fadeOutCurrent(): void {
    this.current?.voice.stop(this.crossfade);
    this.current = undefined;
  }

  private async safeLoad(id: string): Promise<DecodedSound | undefined> {
    try {
      return await this.load(id);
    } catch {
      return undefined;
    }
  }

  private async start(id: string, generation: number): Promise<void> {
    const sound = await this.safeLoad(id);
    if (generation !== this.generation) return;
    if (!sound) {
      this.fadeOutCurrent();
      return;
    }
    try {
      const previous = this.current;
      const voice = this.backend.playMusic(sound, { gain: this.ducked ? 0 : this.volume, loop: true, fadeIn: this.crossfade }, () => {
        if (this.current?.voice === voice) this.current = undefined;
      });
      if (!voice) return; // sortie pas encore débloquée : `retry` relancera
      previous?.voice.stop(this.crossfade);
      this.current = { id, voice };
    } catch (error) {
      console.warn(`[audio] musique « ${id} » impossible :`, error);
    }
  }
}

/** Chargeur de pistes avec cache : une piste n'est téléchargée et décodée qu'à sa première demande. */
export function createMusicLoader(
  backend: AudioBackend,
  urls: Readonly<Record<string, string>>,
  fetcher: (url: string) => Promise<ArrayBuffer>,
): MusicLoader {
  const cache = new Map<string, Promise<DecodedSound | undefined>>();
  return (id) => {
    const cached = cache.get(id);
    if (cached) return cached;
    const url = urls[id];
    const pending = (async () => {
      if (url === undefined) {
        console.info(`[audio] piste inconnue : ${id}`);
        return undefined;
      }
      try {
        const sound = await backend.decode(await fetcher(url));
        if (!sound) console.info(`[audio] piste illisible : ${id}`);
        return sound;
      } catch {
        console.info(`[audio] piste introuvable : ${id}`);
        cache.delete(id); // une panne réseau passagère ne doit pas rendre la piste muette pour la session
        return undefined;
      }
    })();
    cache.set(id, pending);
    return pending;
  };
}
