import interieursUrl from '../../assets/tiles/interieurs.png?url';
import averroesUrl from '../../assets/sprites/averroes.png?url';
import guilhemUrl from '../../assets/sprites/guilhem_d_ussel.png?url';
import huguesUrl from '../../assets/sprites/hugues_de_fer.png?url';

export interface Assets {
  /** Feuilles de tuiles 128×64, par nom de feuille. */
  sheets: Readonly<Record<string, HTMLImageElement>>;
  /** Planches de personnage 128×16 (8 frames : bas×2, haut×2, gauche×2, droite×2), par id. */
  sprites: Readonly<Record<string, HTMLImageElement>>;
}

// Imports explicites : on ne charge que les PNG 1× (jamais les aperçus @6x/@8x du dossier assets/).
const SHEET_URLS: Record<string, string> = { interieurs: interieursUrl };
const SPRITE_URLS: Record<string, string> = {
  guilhem_d_ussel: guilhemUrl,
  hugues_de_fer: huguesUrl,
  averroes: averroesUrl,
};

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Image introuvable : ${url}`));
    img.src = url;
  });
}

async function loadAll(urls: Record<string, string>): Promise<Record<string, HTMLImageElement>> {
  const entries = await Promise.all(Object.entries(urls).map(async ([name, url]) => [name, await loadImage(url)] as const));
  return Object.fromEntries(entries);
}

export async function loadAssets(): Promise<Assets> {
  const [sheets, sprites] = await Promise.all([loadAll(SHEET_URLS), loadAll(SPRITE_URLS)]);
  return { sheets, sprites };
}
