import type { SfxSource } from './loader';

// Vite résout ces globs à la compilation : si le dossier n'existe pas (sons pas encore produits), les deux sont vides
// et le jeu reste muet. Le manifeste est inclus en texte brut (`?raw`), les WAV en URL (`?url`).
const manifestFiles = import.meta.glob<string>('../../../assets/audio/sfx/manifest.json', { query: '?raw', import: 'default', eager: true });
const wavFiles = import.meta.glob<string>('../../../assets/audio/sfx/*.wav', { query: '?url', import: 'default', eager: true });

function basename(path: string): string {
  return path.slice(path.lastIndexOf('/') + 1);
}

export function bundledSfxSource(): SfxSource {
  return {
    manifestText: Object.values(manifestFiles)[0],
    fileUrls: Object.fromEntries(Object.entries(wavFiles).map(([path, url]) => [basename(path), url])),
  };
}
