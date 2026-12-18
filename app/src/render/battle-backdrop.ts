/** Fonds de combat (`assets/backgrounds/<id>.png`, générés par `scripts/gen_battle_backgrounds.py`). */
export const BACKGROUND_IDS = ['quais', 'ruelle', 'interieur', 'abbaye', 'route', 'chateau', 'tanneries', 'caves'] as const;
export type BackgroundId = (typeof BACKGROUND_IDS)[number];

export const DEFAULT_BACKGROUND: BackgroundId = 'ruelle';

/** Cartes dont le nom ne suit pas un motif (`loc_chateau_baux_*`, `loc_caves_*`…). */
const BY_MAP: Readonly<Record<string, BackgroundId>> = {
  loc_quais_vieux_port: 'quais',
  loc_ville_basse_entrepots: 'quais',
  loc_quai_souterrain: 'caves',
  loc_entrepot_contrebandiers: 'caves',
  loc_abbaye_saint_victor: 'abbaye',
  sandbox_abbaye: 'abbaye',
  loc_pied_des_baux: 'route',
  loc_village_etape: 'route',
  loc_camp_ecorcheurs: 'route',
  loc_carte_monde_provence: 'route',
  loc_porte_marseille: 'route',
  loc_taverne_sanglier_borgne: 'interieur',
  loc_auberge_grand_chemin: 'interieur',
  loc_apothicaire_ville_basse: 'interieur',
  loc_armurerie_ville_basse: 'interieur',
  loc_hotel_viguier: 'interieur',
  loc_hotel_viguier_ch5: 'interieur',
  loc_maison_rdv_vicomte: 'interieur',
  sandbox_hotel: 'interieur',
  loc_tanneries: 'tanneries',
  loc_tanneries_ch5: 'tanneries',
};

export function isBackgroundId(id: string): id is BackgroundId {
  return (BACKGROUND_IDS as readonly string[]).includes(id);
}

/** Fond d'un combat : champ `background` de la commande, sinon carte courante, sinon fond par défaut. */
export function backgroundFor(mapId: string | undefined, explicit?: string): BackgroundId {
  if (explicit && isBackgroundId(explicit)) return explicit;
  if (!mapId) return DEFAULT_BACKGROUND;
  if (BY_MAP[mapId]) return BY_MAP[mapId];
  if (mapId.startsWith('loc_chateau_baux')) return 'chateau';
  if (mapId.startsWith('loc_caves')) return 'caves';
  return DEFAULT_BACKGROUND;
}
