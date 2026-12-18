import carteMonde from '../../../assets/src/carte_monde.json';
import interieurs from '../../../assets/src/interieurs.json';
import ruellesCour from '../../../assets/src/ruelles_cour.json';
import vieuxPort from '../../../assets/src/vieux_port.json';

/** Noms de tuiles d'une feuille : index = ligne × 8 + colonne dans la feuille 128×64 (8×4 tuiles de 16 px). */
export const SHEET_COLUMNS = 8;

function indexNames(rows: readonly (readonly string[])[]): ReadonlyMap<string, number> {
  const map = new Map<string, number>();
  rows.forEach((row, y) => row.forEach((name, x) => map.set(name, y * SHEET_COLUMNS + x)));
  return map;
}

/** Feuilles connues du moteur, nom de feuille -> nom de tuile -> index. */
export const TILE_INDEX: Readonly<Record<string, ReadonlyMap<string, number>>> = {
  interieurs: indexNames(interieurs.tiles),
  vieux_port: indexNames(vieuxPort.tiles),
  ruelles_cour: indexNames(ruellesCour.tiles),
  carte_monde: indexNames(carteMonde.tiles),
};

const TILE_NAMES: Readonly<Record<string, ReadonlyMap<number, string>>> = Object.fromEntries(
  Object.entries(TILE_INDEX).map(([sheet, names]) => [sheet, new Map([...names].map(([name, index]) => [index, name] as const))]),
);

/** Nom de légende d'une tuile (`floor_wood`, `rug_top`…), à partir de sa feuille et de son index. */
export function tileName(sheet: string, index: number): string | undefined {
  return TILE_NAMES[sheet]?.get(index);
}
