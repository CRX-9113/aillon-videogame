---
status: approved
chapter: ch2
title: Sept contre les Baux — découpage en scènes
source: factory/story/ch2/chapter.md ; factory/story/general/registry.md ; docs/bible/chapitres.md
---

# Index des scènes — Chapitre 2

Six scènes de trame (`ch2_s1` à `ch2_s6`) + trois scènes d'annexe facultative (`ch2_s7` à `ch2_s9`), conformément au contrat `chapter.md` (le plafond « 5 à 7 » s'applique à la trame ; l'annexe est hors trame).

## Scènes et pistes musicales

Les noms de boucles sont des **propositions** [invention] : le registre ne définit pas d'ids audio. Musique notée seulement, rien n'est produit.

| Id | Titre | Lieu | Combat | Récompenses / indices | Piste proposée |
|---|---|---|---|---|---|
| [`ch2_s1`](scene-1.md) | Le Marché et les Tavernes | `loc_ville_basse`, armurerie, apothicaire, taverne | — | achats ; `sv_ch2_taverne` | `bgm_ch2_ville_basse` (~108 bpm), `bgm_ch2_taverne` (~92 bpm, 6/8) |
| [`ch2_s2`](scene-2.md) | L'Archer d'Angleterre | `loc_ville_basse_entrepots`, `loc_rue_tanneurs` | 3 × ruffian | Locksley ; `clue_temoin_ecuyer_felon` | `bgm_ch2_locksley` (~128 bpm, flûte et cor) |
| [`ch2_s3`](scene-3.md) | Les Saltimbanques romains | `loc_place_saltimbanques` | 3 × ruffian | Bartoloméo, Anna ; `clue_roncelin_prisonnier_baux`, `clue_mission_saltimbanques` | `bgm_ch2_saltimbanques` (~150 bpm, tarentelle) |
| [`ch2_s4`](scene-4.md) | Le Bateleur persan | `loc_place_publique` | 2-3 × fanatique | Nedjm ; `clue_nedjm_bateleur_accuse` ; déblocage annexe | `bgm_ch2_bucher` (~60 bpm), `bgm_ch2_nedjm` (~100 bpm, 7/8) |
| [`ch2_s5`](scene-5.md) | Les Tanneries | `loc_rue_tanneurs`, `loc_tanneries` | 3-4 vagues d'hommes de main | `item_cle_atelier_madeleine` ; `clue_odeur_tan_alun` | `bgm_ch2_tanneries` (~70 bpm) |
| [`ch2_s6`](scene-6.md) | Le conseil de guerre | `loc_hotel_viguier` | — | `clue_temoignage_rostang`, `clue_plan_infiltration`, `clue_guide_d_aurelien`, `clue_metiers_ecartes` ; `sv_ch2_conseil` | `bgm_ch2_conseil` (~80 bpm, motifs superposés) |
| [`ch2_s7`](scene-7.md) *(annexe)* | L'entrepôt aux caves | `loc_ville_basse_entrepots`, `loc_entrepot_contrebandiers` | 2 × contrebandier (facultatif) | `item_cle_contremaitre` | `bgm_ch2_entrepot` (~96 bpm) |
| [`ch2_s8`](scene-8.md) *(annexe)* | Les caves des contrebandiers | `loc_caves_contrebandiers_n1`, `_n2` | aléatoires | `item_epee_longue`, `item_arc_renforce` | `bgm_ch2_caves` (~88 bpm) |
| [`ch2_s9`](scene-9.md) *(annexe)* | Le Borgne de Gênes | `loc_quai_souterrain` | mini-boss + 2 mercenaires | `clue_annexe_sceau_borgne`, `item_parchemin_scelle` | `bgm_ch2_mini_boss` (~140 bpm) |

## Ennemis, objets, lieux, mécaniques à créer
- **Ennemis à créer** (`rpg-systems`) : `enemy_fanatique_bucher` (ch2_s4), `enemy_homme_corporation` (ch2_s5 ; nom affiché « Homme de main »).
- **Ennemis existants** : `enemy_ruffian_bas_fonds`, `enemy_borgne_de_genes` (comportement à réécrire), `enemy_mercenaire_genois`, `enemy_contrebandier_genois`, `enemy_chien_de_garde`.
- **Objets à créer** : `item_antidote_herbes` (s1), `item_eq_*` (s1), `item_cle_atelier_madeleine` (s5), `item_cle_contremaitre` (s7) ; éventuellement un objet « provisions » (s6, facultatif). Existants : `item_potion_d_herbes`, `item_epee_longue`, `item_arc_renforce`, `item_parchemin_scelle`. (`item_etoffe_des_baux`, `item_fiole_somnifere` : à créer par ch1.)
- **Lieux à créer** (`level-designer`) : tous sauf `loc_hotel_viguier` (existant, sandbox) : `loc_ville_basse`, `loc_armurerie_ville_basse`, `loc_apothicaire_ville_basse`, `loc_taverne_sanglier_borgne`, `loc_ville_basse_entrepots`, `loc_place_saltimbanques`, `loc_place_publique`, `loc_rue_tanneurs`, `loc_tanneries` (deux passages, zones fermées au ch2), `loc_entrepot_contrebandiers`, `loc_caves_contrebandiers_n1`, `loc_caves_contrebandiers_n2`, `loc_quai_souterrain`.
- **Mécaniques** : `mech_analyse_averroes` (cité par le contrat en s5, absent du registre §8).

## Continuité
- Entrée : trio, niveau 3, indices de ch1 (`chapter.md`). Sortie : sept compagnons, niveau 5 (6 avec annexe), `flag_ch2_termine`.
- Réutilisations ultérieures : `item_cle_atelier_madeleine` et `clue_odeur_tan_alun` (ch5_s4) ; `clue_temoin_ecuyer_felon` (ch5_s5) ; `clue_guide_d_aurelien` (ch5_s3) ; `clue_metiers_ecartes` (ch5_s6) ; emblème de la corporation (décor, ch4_s9 / ch5_s4).
- Fair-play : Aurélien jamais menaçant, aucun lien explicite avec les hommes de main ni le crime.

## Points ouverts (pour l'humain)
1. **Nombre de scènes** : 6 de trame + 3 d'annexe (9 fichiers) au lieu de « 5 à 7 », pour respecter les ids du contrat ; confirmer.
2. **Ids audio** (`bgm_*`) : propositions, non au registre ; à valider ou à retirer.
3. **Mention de la maladie de Hugues des Baux** absente en ch2 (rumeurs au ch3_s2) ; le plan « médecin » est justifié sans elle.
4. **Plans énoncés devant Aurélien et le guide** (s6), par conception ; validation humaine.
5. **Origine des hommes de main** (s5) : non expliquée ; liens avec Aurélien réservés au ch5.
6. **Mission des saltimbanques** (s3) : lettre ambiguë (« Deo gratias ») [invention], à valider ou simplifier.
7. **Rostang connu de Guilhem à Toulouse**, lieu du bateleur, mission des saltimbanques : [à vérifier] dans le roman.
8. **Limite de combattants actifs (4 ?)** : décision `rpg-systems` (réserve d'équipe dès s3 et s4).
9. **Annexe** : lien `clue_annexe_sceau_borgne` à valider ; sort du Borgne (capturé) ; combat facultatif en s7 non listé au contrat.
10. **Écarts `data/`** (non modifiés) : `joins` de Locksley, Bartoloméo, Anna, Nedjm ; `learned_at` de `vol_a_la_tire` ; comportement de `borgne_de_genes`.
11. **Prix, niveau et deniers** : indicatifs, à calibrer.
