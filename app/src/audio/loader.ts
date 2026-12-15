import type { AudioBackend } from './backend';
import { AudioManager } from './manager';
import { parseManifest } from './manifest';

/** Ce que le chargeur sait des fichiers : texte du manifeste et URL de chaque WAV (par nom de fichier). */
export interface SfxSource {
  manifestText: string | undefined;
  fileUrls: Readonly<Record<string, string>>;
}

export interface LoadReport {
  manifestFound: boolean;
  /** Sons déclarés par le manifeste. */
  declared: number;
  /** Sons prêts à jouer (au moins une variante décodée). */
  loaded: number;
  /** Fichiers décodés. */
  files: number;
  missingFiles: string[];
  failedFiles: string[];
  warnings: string[];
}

export type Fetcher = (url: string) => Promise<ArrayBuffer>;

export const browserFetcher: Fetcher = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.arrayBuffer();
};

/**
 * Charge le manifeste puis chaque fichier, et enregistre les sons prêts dans `manager`.
 * Tolérant : ne lève jamais ; un fichier absent, illisible ou non décodable est simplement sauté
 * (le son perd cette variante, ou reste muet s'il n'en reste aucune).
 */
export async function loadSfx(
  manager: AudioManager,
  backend: AudioBackend,
  source: SfxSource,
  fetcher: Fetcher = browserFetcher,
): Promise<LoadReport> {
  const { sounds, warnings } = parseManifest(source.manifestText);
  const report: LoadReport = {
    manifestFound: source.manifestText !== undefined,
    declared: sounds.size,
    loaded: 0,
    files: 0,
    missingFiles: [],
    failedFiles: [],
    warnings,
  };
  // Un fichier partagé entre plusieurs sons n'est décodé qu'une fois.
  const decoded = new Map<string, Promise<Awaited<ReturnType<AudioBackend['decode']>>>>();
  const fetchFile = (name: string): Promise<Awaited<ReturnType<AudioBackend['decode']>>> => {
    let pending = decoded.get(name);
    if (!pending) {
      const url = source.fileUrls[name];
      pending = (async () => {
        if (url === undefined) {
          report.missingFiles.push(name);
          return undefined;
        }
        try {
          const sound = await backend.decode(await fetcher(url));
          if (sound) report.files++;
          else report.failedFiles.push(name);
          return sound;
        } catch {
          report.failedFiles.push(name);
          return undefined;
        }
      })();
      decoded.set(name, pending);
    }
    return pending;
  };

  await Promise.all(
    [...sounds].map(async ([id, def]) => {
      const variants = (await Promise.all(def.files.map(fetchFile))).filter((s) => s !== undefined);
      if (variants.length === 0) return;
      manager.register(id, { variants, volume: def.volume, pitchJitter: def.pitchJitter });
      report.loaded++;
    }),
  );
  return report;
}

/** Résumé d'une ligne pour la console. */
export function describeReport(report: LoadReport): string {
  if (!report.manifestFound) return 'aucun manifeste de sons : le jeu reste silencieux';
  const parts = [`${report.loaded}/${report.declared} sons prêts (${report.files} fichiers décodés)`];
  if (report.missingFiles.length) parts.push(`fichiers absents : ${report.missingFiles.join(', ')}`);
  if (report.failedFiles.length) parts.push(`illisibles : ${report.failedFiles.join(', ')}`);
  return parts.join(' ; ');
}
