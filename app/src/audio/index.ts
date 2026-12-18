import { NullBackend, WebAudioBackend, type AudioBackend } from './backend';
import { browserFetcher, describeReport, loadSfx, type LoadReport } from './loader';
import { AudioManager } from './manager';
import { createMusicLoader } from './music';
import { MUSIC_URLS } from './music-files';
import type { SettingsStorage } from './settings';
import { bundledSfxSource } from './sfx-files';
import { SOUND_IDS, type SoundId } from './sound-ids';

export interface AudioSystem {
  manager: AudioManager;
  backend: AudioBackend;
  /** Résolu une fois le chargement terminé (jamais rejeté). */
  ready: Promise<LoadReport | undefined>;
}

/**
 * Démarre l'audio : manager + backend Web Audio (ou muet si indisponible) et chargement des sons en arrière-plan.
 * Le jeu n'attend pas ce chargement ; tout échec est journalisé discrètement et laisse le jeu silencieux.
 */
export function startAudio(storage?: SettingsStorage): AudioSystem {
  const backend: AudioBackend = WebAudioBackend.isSupported() ? new WebAudioBackend() : new NullBackend();
  const manager = new AudioManager(backend, { storage, musicLoader: createMusicLoader(backend, MUSIC_URLS, browserFetcher) });
  const ready = loadSfx(manager, backend, bundledSfxSource())
    .then((report) => {
      console.info(`[audio] ${describeReport(report)}`);
      for (const warning of report.warnings) console.info(`[audio] ${warning}`);
      return report;
    })
    .catch((error: unknown) => {
      console.info('[audio] chargement abandonné :', error);
      return undefined;
    });
  return { manager, backend, ready };
}

/**
 * Diagnostic de développement (`?audiodebug` en `npm run dev`) : débloque l'audio, joue chaque son une fois
 * et journalise l'état du contexte, les sons prêts et les voix terminées. Sans effet en production.
 */
export async function runAudioDebug(system: AudioSystem, ids: readonly SoundId[] = SOUND_IDS): Promise<void> {
  const report = await system.ready;
  system.manager.unlock();
  await new Promise((resolve) => setTimeout(resolve, 300));
  const state = system.backend instanceof WebAudioBackend ? system.backend.state : 'n/a';
  let played = 0;
  let peak = 0;
  for (const id of ids) {
    const before = system.manager.activeVoices;
    system.manager.play(id);
    if (system.manager.activeVoices > before) played++;
    peak = Math.max(peak, system.manager.activeVoices);
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  await new Promise((resolve) => setTimeout(resolve, 1500));
  console.info(
    `[audio-debug] contexte=${state} manifeste=${report?.manifestFound} prêts=${system.manager.soundCount} lancés=${played} voixSimultanées=${peak} voixRestantes=${system.manager.activeVoices}`,
  );
}

/** Débloque l'audio au premier geste clavier ou pointeur (politique d'autoplay des navigateurs). */
export function unlockOnFirstGesture(manager: AudioManager, target: Window = window): void {
  const unlock = (): void => {
    manager.unlock();
    target.removeEventListener('keydown', unlock, true);
    target.removeEventListener('pointerdown', unlock, true);
  };
  target.addEventListener('keydown', unlock, true);
  target.addEventListener('pointerdown', unlock, true);
}
