---
status: approved
chapter: ch5
---

# Index des scènes — Chapitre 5 : La Vérité de Marseille

Contrat : `factory/story/ch5/chapter.md` ; ids : `factory/story/general/registry.md` ; gabarit : `docs/templates/scene-sheet.md`.

## Scènes et pistes musicales (toutes [invention])
| Scène | Titre | Lieu | Combat | Piste (titre de travail) | Tempo / boucle |
|---|---|---|---|---|---|
| [`ch5_s1`](scene-1.md) | Les comptes de Marseille | `loc_hotel_viguier` | aucun | « Retour sans gloire » | ♩≈72, 16 mes. |
| [`ch5_s2`](scene-2.md) | Le récit de Roncelin | `loc_abbaye_saint_victor` | aucun | « Plain-chant de Saint-Victor » | ♩≈56, 24 mes. |
| [`ch5_s3`](scene-3.md) | L'argent et le guide | `loc_ville_basse`, taverne, apothicaire | embuscade éventuelle | « Ville Basse, lassitude » | ♩≈88, 16 mes. |
| [`ch5_s4`](scene-4.md) | Les Tanneries, de nuit | `loc_rue_tanneurs`, `loc_tanneries` | 2-3 vagues obligatoires | « Cuves de nuit » | ♩≈80, 32 mes. |
| [`ch5_s5`](scene-5.md) | Le recoupement | `loc_hotel_viguier` (cabinet) | aucun | « Le fil du Carnet » | ♩≈68, 16 mes. |
| [`ch5_s6`](scene-6.md) | La confrontation | `loc_tanneries` | boss 2 phases | « Cuir et fer » | ♩≈60 / 140 / 152, 32 mes. |
| [`ch5_s7`](scene-7.md) | Justice sur le port | `loc_place_du_port` | aucun | « Cloche sur le port » | ♩≈50, 24 mes. |

Sauvegardes : `sv_ch5_abbaye` (fin s2), `sv_ch5_avant_tanneries` (fin s5), `sv_ch5_fin` (fin s7). Cinématiques : `cin_ch5_retour_roncelin` (s1), `cin_ch5_pendaison` (s7, hors-champ).

## À créer
- **Ennemis** (pour `rpg-systems`) : `enemy_homme_corporation_aguerri` (affiché « Homme de main » au ch2 et en s3, « Homme de la corporation » dès s4) ; `enemy_aurelien` (boss, 2 phases). Le fichier `commanditaire_final.json` n'existe plus : remplacé par `aurelien.json`.
- **Objets** : `item_registre_corporation` (s4), `item_lettre_promesse_siege` (s4), `item_registre_portes_ville` (s5). Objets repris d'autres chapitres encore « à créer » : `item_etoffe_des_baux`, `item_cle_atelier_madeleine`, `item_bourse_deniers_neufs`, `item_quittance_scellee`, `item_fiole_somnifere`, `item_insigne_des_baux`. Existants : `item_cle_du_viguier`.
- **Lieux** (pour `level-designer`) : zones de `loc_tanneries` (magasin de la corporation, bureau du syndic, cour du boss) ; `loc_rue_tanneurs` (barrage, Porte des Tanneurs) ; `loc_place_du_port` (zone ou carte) ; cabinet de `loc_hotel_viguier` ; cartes existantes : `data/levels/sandbox_hotel.json`, `sandbox_abbaye.json`.
- **Mécaniques** : `mech_recoupement_carnet`, `mech_boss_deux_phases`, `mech_choix_conscience`.

## Points ouverts
- **Ambiances musicales** : titres, tempi et instrumentations sont des idées [invention], non produites ; pas d'ids de pistes au registre (à créer si besoin).
- Tout le dénouement repose sur une source faible (Wikipédia FR, blog) ; mobile d'Aurélien [adaptation] ; le livre prime (à vérifier).
- Qui a tué Madeleine : décision n°5 (Rostang), en cours de clarification.
- `chapter.md` de ch5 est `proposed` (non `approved`) : à confirmer par l'humain.
- Forme du jugement (s7), mode de la révélation à Constance (s2), disposition de l'annexe de ch2 rouverte, absence d'Aurélien en s4, nombre de vagues : voir fiches.
- Réplique cosmétique de l'épilogue selon `flag_choix_conscience_vu` ; récompense (≈ 300) à calibrer.
- Anachronisme possible du terme « syndic » en 1198 [histoire, à vérifier].
