import interieurs from '../../../assets/src/interieurs.json';

/** Noms de tuiles d'une feuille : index = ligne × 8 + colonne dans la feuille 128×64 (8×4 tuiles de 16 px). */
export const SHEET_COLUMNS = 8;

function indexNames(rows: readonly (readonly string[])[]): ReadonlyMap<string, number> {
  const map = new Map<string, number>();
  rows.forEach((row, y) => row.forEach((name, x) => map.set(name, y * SHEET_COLUMNS + x)));
  return map;
}

/** Feuilles connues du moteur (v0 : intérieurs uniquement), nom de feuille -> nom de tuile -> index. */
export const TILE_INDEX: Readonly<Record<string, ReadonlyMap<string, number>>> = {
  interieurs: indexNames(interieurs.tiles),
};

const TILE_NAMES: Readonly<Record<string, ReadonlyMap<number, string>>> = {
  interieurs: new Map([...TILE_INDEX.interieurs!].map(([name, index]) => [index, name] as const)),
};

/** Nom de légende d'une tuile (`floor_wood`, `rug_top`…), à partir de sa feuille et de son index. */
export function tileName(sheet: string, index: number): string | undefined {
  return TILE_NAMES[sheet]?.get(index);
}
