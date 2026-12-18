/** Son décodé, opaque pour le moteur (un `AudioBuffer` avec le backend Web Audio). */
export interface DecodedSound {
  readonly duration: number;
}

export interface PlayParams {
  /** Gain de la voix, 0..1 (volume du manifeste × option de l'appelant). */
  volume: number;
  /** Vitesse de lecture (1 = normale) : sert à varier légèrement la hauteur. */
  rate: number;
  /** Délai avant le début, en secondes. */
  delay: number;
}

/**
 * Tout ce que le moteur demande au monde audio. Le moteur (`AudioManager`) ne touche jamais Web Audio
 * directement : les tests passent un backend factice.
 */
export interface AudioBackend {
  /** Débloque la sortie (politique d'autoplay) ; à appeler depuis un geste de l'utilisateur. Idempotent. */
  /** Peut renvoyer une promesse résolue quand la sortie tourne réellement (le contexte reprend de façon asynchrone). */
  unlock(): void | Promise<void>;
  /** Décode un fichier ; `undefined` si le format est illisible (jamais d'exception). */
  decode(data: ArrayBuffer): Promise<DecodedSound | undefined>;
  /**
   * Joue un son. Renvoie faux si rien n'a été lancé (sortie non débloquée, erreur).
   * `onEnded` est appelé une fois la voix terminée.
   */
  play(sound: DecodedSound, params: PlayParams, onEnded: () => void): boolean;
  /** Volume maître, 0..1. */
  setMasterVolume(volume: number): void;
  /**
   * Lance une piste de musique (boucle ou one-shot) sur le canal musique, sous le volume maître.
   * Renvoie `undefined` si rien n'a été lancé (sortie non débloquée, erreur) ; `onEnded` est appelé quand la voix s'arrête.
   */
  playMusic(sound: DecodedSound, params: MusicParams, onEnded: () => void): MusicVoice | undefined;
}

export interface MusicParams {
  /** Gain final de la piste, 0..1. */
  gain: number;
  loop: boolean;
  /** Durée du fondu d'entrée, en secondes (0 = net). */
  fadeIn: number;
}

/** Voix de musique en cours : le moteur ne règle que son gain et son arrêt. */
export interface MusicVoice {
  /** Amène le gain à `gain` en `seconds` secondes. */
  setGain(gain: number, seconds: number): void;
  /** Arrête la voix après un fondu de `seconds` secondes (0 = net). Idempotent. */
  stop(seconds: number): void;
}

/** Backend muet : tout est ignoré. Sert quand Web Audio n'existe pas. */
export class NullBackend implements AudioBackend {
  unlock(): void {}
  decode(): Promise<DecodedSound | undefined> {
    return Promise.resolve(undefined);
  }
  play(): boolean {
    return false;
  }
  setMasterVolume(): void {}
  playMusic(): undefined {
    return undefined;
  }
}

/**
 * Backend factice pour les tests : « décode » chaque fichier en un son d'une seconde, enregistre les lectures
 * et laisse le test terminer les voix à la main.
 */
export class MockBackend implements AudioBackend {
  unlocked = false;
  masterVolume = 1;
  /** Octets reçus à décoder (ordre d'appel). */
  decoded: ArrayBuffer[] = [];
  /** Un décodage qui renvoie `undefined` si cette fonction renvoie faux pour les octets donnés. */
  canDecode: (data: ArrayBuffer) => boolean = () => true;
  plays: { sound: DecodedSound; params: PlayParams }[] = [];
  /** Vrai : chaque voix se termine aussitôt ; faux : le test les termine avec `endAll`. */
  autoEnd = true;
  private ends: (() => void)[] = [];

  unlock(): void {
    this.unlocked = true;
  }
  decode(data: ArrayBuffer): Promise<DecodedSound | undefined> {
    this.decoded.push(data);
    return Promise.resolve(this.canDecode(data) ? { duration: 1 } : undefined);
  }
  play(sound: DecodedSound, params: PlayParams, onEnded: () => void): boolean {
    this.plays.push({ sound, params });
    if (this.autoEnd) onEnded();
    else this.ends.push(onEnded);
    return true;
  }
  setMasterVolume(volume: number): void {
    this.masterVolume = volume;
  }
  /** Pistes de musique lancées (ordre d'appel), avec leurs voix. */
  music: MockMusicVoice[] = [];
  /** Faux : `playMusic` ne lance rien (sortie non débloquée). */
  musicAvailable = true;
  playMusic(sound: DecodedSound, params: MusicParams, onEnded: () => void): MusicVoice | undefined {
    if (!this.musicAvailable) return undefined;
    const voice = new MockMusicVoice(sound, params, onEnded);
    this.music.push(voice);
    return voice;
  }
  /** Termine toutes les voix en cours. */
  endAll(): void {
    const ends = this.ends;
    this.ends = [];
    ends.forEach((end) => end());
  }
}

/** Voix de musique factice : garde le dernier gain demandé et le fondu de sortie. */
export class MockMusicVoice implements MusicVoice {
  gain: number;
  /** Durée du fondu d'arrêt demandé ; `undefined` tant que la voix n'est pas arrêtée. */
  stoppedWith: number | undefined;
  constructor(
    readonly sound: DecodedSound,
    readonly params: MusicParams,
    private readonly onEnded: () => void,
  ) {
    this.gain = params.gain;
  }
  get stopped(): boolean {
    return this.stoppedWith !== undefined;
  }
  setGain(gain: number): void {
    this.gain = gain;
  }
  stop(seconds: number): void {
    this.stoppedWith ??= seconds;
  }
  /** Fin naturelle d'un one-shot. */
  end(): void {
    this.onEnded();
  }
}

/** Voix simultanées maximum côté moteur (au-delà, les nouveaux sons sont ignorés). */
export const MAX_VOICES = 8;

/** Backend Web Audio réel : `AudioContext` créé au premier geste, gain maître, une source par voix. */
export class WebAudioBackend implements AudioBackend {
  private ctx: AudioContext | undefined;
  private master: GainNode | undefined;
  private masterVolume = 1;
  /** Décodage hors ligne : n'exige ni geste ni contexte démarré (donc pas d'avertissement d'autoplay). */
  private decoder: BaseAudioContext | undefined;

  /** État du contexte (`suspended`, `running`…) ou `none` avant le premier geste : diagnostic. */
  get state(): string {
    return this.ctx?.state ?? 'none';
  }

  static isSupported(): boolean {
    return typeof AudioContext !== 'undefined' && typeof OfflineAudioContext !== 'undefined';
  }

  unlock(): Promise<void> | undefined {
    try {
      if (!this.ctx) {
        this.ctx = new AudioContext();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.masterVolume;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') return this.ctx.resume().catch(() => undefined);
    } catch (error) {
      console.warn('[audio] impossible de démarrer le contexte audio :', error);
    }
    return undefined;
  }

  async decode(data: ArrayBuffer): Promise<DecodedSound | undefined> {
    try {
      this.decoder ??= new OfflineAudioContext(2, 1, 44100);
      return await this.decoder.decodeAudioData(data);
    } catch {
      return undefined;
    }
  }

  play(sound: DecodedSound, params: PlayParams, onEnded: () => void): boolean {
    const { ctx, master } = this;
    if (!ctx || !master || ctx.state !== 'running') return false;
    try {
      const source = ctx.createBufferSource();
      source.buffer = sound as AudioBuffer;
      source.playbackRate.value = params.rate;
      const gain = ctx.createGain();
      gain.gain.value = params.volume;
      source.connect(gain).connect(master);
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
        onEnded();
      };
      source.start(ctx.currentTime + params.delay);
      return true;
    } catch {
      return false;
    }
  }

  setMasterVolume(volume: number): void {
    this.masterVolume = volume;
    if (this.master) this.master.gain.value = volume;
  }

  playMusic(sound: DecodedSound, params: MusicParams, onEnded: () => void): MusicVoice | undefined {
    const { ctx, master } = this;
    // Un contexte « suspended » accepte déjà la piste : elle démarre quand il reprend (la reprise est asynchrone).
    if (!ctx || !master || ctx.state === 'closed') return undefined;
    try {
      const source = ctx.createBufferSource();
      source.buffer = sound as AudioBuffer;
      source.loop = params.loop;
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(params.fadeIn > 0 ? 0 : params.gain, now);
      if (params.fadeIn > 0) gain.gain.linearRampToValueAtTime(params.gain, now + params.fadeIn);
      source.connect(gain).connect(master);
      let stopped = false;
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
        onEnded();
      };
      source.start(now);
      return {
        setGain: (target, seconds) => {
          try {
            const t = ctx.currentTime;
            gain.gain.cancelScheduledValues(t);
            gain.gain.setValueAtTime(gain.gain.value, t);
            gain.gain.linearRampToValueAtTime(target, t + Math.max(seconds, 0.01));
          } catch {
            // contexte fermé : rien à régler
          }
        },
        stop: (seconds) => {
          if (stopped) return;
          stopped = true;
          try {
            const t = ctx.currentTime;
            gain.gain.cancelScheduledValues(t);
            gain.gain.setValueAtTime(gain.gain.value, t);
            gain.gain.linearRampToValueAtTime(0, t + Math.max(seconds, 0.01));
            source.stop(t + Math.max(seconds, 0.01));
          } catch {
            // déjà arrêtée
          }
        },
      };
    } catch {
      return undefined;
    }
  }
}
