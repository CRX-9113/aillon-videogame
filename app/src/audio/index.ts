import { NullBackend, WebAudioBackend, type AudioBackend } from './backend';
import { describeReport, loadSfx, type LoadReport } from './loader';
import { AudioManager } from './manager';
import type { SettingsStorage } from './settings';
import { bundledSfxSource } from './sfx-files';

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
  const manager = new AudioManager(backend, { storage });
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
