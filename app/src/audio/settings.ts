/** Réglages du son, persistés dans `localStorage` (clé versionnée). */
export interface AudioSettings {
  /** Volume maître, 0..1. */
  volume: number;
  muted: boolean;
}

export interface SettingsStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const SETTINGS_KEY = 'marseille1198.audio.v1';
export const SETTINGS_VERSION = 1;
export const DEFAULT_SETTINGS: Readonly<AudioSettings> = { volume: 1, muted: false };

/** Les trois positions de l'entrée « Son » du menu. */
export type SoundLevel = 'full' | 'half' | 'off';

export const SOUND_LEVEL_LABELS: Readonly<Record<SoundLevel, string>> = { full: '100 %', half: '50 %', off: 'coupé' };

export function soundLevel(settings: AudioSettings): SoundLevel {
  if (settings.muted || settings.volume <= 0) return 'off';
  return settings.volume < 0.75 ? 'half' : 'full';
}

/** Son : 100 % -> 50 % -> coupé -> 100 %. */
export function nextLevel(level: SoundLevel): SoundLevel {
  return level === 'full' ? 'half' : level === 'half' ? 'off' : 'full';
}

/** Réglages d'un niveau ; « coupé » garde le volume précédent pour mémoire de l'état mute. */
export function settingsForLevel(level: SoundLevel): AudioSettings {
  return level === 'full' ? { volume: 1, muted: false } : level === 'half' ? { volume: 0.5, muted: false } : { volume: 1, muted: true };
}

/** Lecture tolérante : stockage absent, qui lève, JSON cassé, autre version ou valeurs folles = réglages par défaut. */
export function loadSettings(storage: SettingsStorage | undefined): AudioSettings {
  try {
    const raw = storage?.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return { ...DEFAULT_SETTINGS };
    const { version, volume, muted } = data as Record<string, unknown>;
    if (version !== SETTINGS_VERSION) return { ...DEFAULT_SETTINGS };
    return {
      volume: typeof volume === 'number' && Number.isFinite(volume) ? Math.min(Math.max(volume, 0), 1) : DEFAULT_SETTINGS.volume,
      muted: muted === true,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

/** Écrit les réglages ; faux si le stockage est absent ou refuse l'écriture (le réglage reste actif pour la session). */
export function saveSettings(storage: SettingsStorage | undefined, settings: AudioSettings): boolean {
  if (!storage) return false;
  try {
    storage.setItem(SETTINGS_KEY, JSON.stringify({ version: SETTINGS_VERSION, volume: settings.volume, muted: settings.muted }));
    return true;
  } catch {
    return false;
  }
}
