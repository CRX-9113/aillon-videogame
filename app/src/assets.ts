export interface Assets {
  /** Feuilles de tuiles 128×64, par nom de feuille. */
  sheets: Readonly<Record<string, HTMLImageElement>>;
  /** Planches de personnage 128×16 (8 frames : bas×2, haut×2, gauche×2, droite×2), par id. */
  sprites: Readonly<Record<string, HTMLImageElement>>;
}

// Tous les PNG 1× des tuiles et des planches de personnage (jamais les aperçus `@8x`, les portraits ni les sprites de combat).
const sheetFiles = import.meta.glob<string>('../../assets/tiles/*.png', { eager: true, query: '?url', import: 'default' });
const spriteFiles = import.meta.glob<string>('../../assets/sprites/*.png', { eager: true, query: '?url', import: 'default' });

function urlsByName(files: Record<string, string>, exclude: RegExp): Record<string, string> {
  const urls: Record<string, string> = {};
  for (const [path, url] of Object.entries(files)) {
    const name = path.slice(path.lastIndexOf('/') + 1, -'.png'.length);
    if (!exclude.test(name)) urls[name] = url;
  }
  return urls;
}

const SHEET_URLS = urlsByName(sheetFiles, /@/);
const SPRITE_URLS = urlsByName(spriteFiles, /@|_portrait|_battle/);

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
