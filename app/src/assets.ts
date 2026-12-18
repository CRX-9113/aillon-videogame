export interface Assets {
  /** Feuilles de tuiles 128×64, par nom de feuille. */
  sheets: Readonly<Record<string, HTMLImageElement>>;
  /** Planches de personnage 128×16 (8 frames : bas×2, haut×2, gauche×2, droite×2), par id. */
  sprites: Readonly<Record<string, HTMLImageElement>>;
  /** Planches de personnage HD 72×128 (3×4 frames de 24×32), par id : prennent le pas sur `sprites` dans le monde. */
  hdSprites?: Readonly<Record<string, HTMLImageElement>>;
  /** Sprites de combat par id d'ennemi : planche de 1 ou 2 frames de 32×32 (la version `_v2` prime sur `_battle`). */
  battleSprites: Readonly<Record<string, HTMLImageElement>>;
  /** Fonds de combat 320×96, par id (`quais`, `ruelle`…), voir `render/battle-backdrop.ts`. */
  backgrounds: Readonly<Record<string, HTMLImageElement>>;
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

const hdFiles = import.meta.glob<string>('../../assets/sprites-hd/*.png', { eager: true, query: '?url', import: 'default' });
const backgroundFiles = import.meta.glob<string>('../../assets/backgrounds/*.png', { eager: true, query: '?url', import: 'default' });

const SHEET_URLS = urlsByName(sheetFiles, /@/);
const SPRITE_URLS = urlsByName(spriteFiles, /@|_portrait|_battle/);

const BATTLE_URLS = battleUrls(urlsByName(spriteFiles, /@|_portrait/));
const HD_URLS = urlsByName(hdFiles, /@/);
const BACKGROUND_URLS = urlsByName(backgroundFiles, /@/);

/** `<ennemi>_battle_v2` prime sur `<ennemi>_battle` ; les autres PNG sont ignorés. */
export function battleUrls(urls: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, url] of Object.entries(urls)) {
    const m = /^(.+)_battle(_v2)?$/.exec(name);
    if (!m || !m[1]) continue;
    if (m[2] || !(m[1] in out)) out[m[1]] = url;
  }
  return out;
}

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
  const [sheets, sprites, hdSprites, battleSprites, backgrounds] = await Promise.all([
    loadAll(SHEET_URLS),
    loadAll(SPRITE_URLS),
    loadAll(HD_URLS),
    loadAll(BATTLE_URLS),
    loadAll(BACKGROUND_URLS),
  ]);
  return { sheets, sprites, hdSprites, battleSprites, backgrounds };
}
