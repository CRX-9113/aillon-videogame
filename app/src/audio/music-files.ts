// Vite résout ce glob à la compilation : seules les URLs sont importées (`?url`, WAV émis comme assets, jamais inlinés ni décodés
// au démarrage). Dossier absent = aucun thème et un jeu silencieux côté musique.
const musicFiles = import.meta.glob<string>('../../../assets/audio/music/*.wav', { query: '?url', import: 'default', eager: true });

function trackId(path: string): string {
  return path.slice(path.lastIndexOf('/') + 1).replace(/\.wav$/, '');
}

/** URL de chaque piste, par id (`bgm_ch1_quais`). */
export const MUSIC_URLS: Readonly<Record<string, string>> = Object.fromEntries(Object.entries(musicFiles).map(([path, url]) => [trackId(path), url]));

/** Ids des pistes existantes. */
export const MUSIC_TRACKS: ReadonlySet<string> = new Set(Object.keys(MUSIC_URLS));
