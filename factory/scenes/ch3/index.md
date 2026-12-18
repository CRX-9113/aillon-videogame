---
status: approved
chapter: ch3
title: Sur les routes de Provence — index des scènes
source: factory/story/ch3/chapter.md ; factory/story/general/registry.md ; docs/bible/chapitres.md
---

# Chapitre 3 — Index des scènes

Tout le chapitre est [adaptation] (le roman ne détaille pas le trajet). Les pistes musicales sont des **idées [invention]**, notées seulement, rien n'est produit.

## Scènes et pistes musicales

| Id | Titre | Lieu | Groupe | Combat | Sauvegarde | Piste musicale [invention] |
|---|---|---|---|---|---|---|
| `ch3_s1` | Sortie des remparts | `loc_porte_marseille`, `loc_carte_monde_provence` | Sept + guide | non | — | « Départ de Marseille » : ≈108 bpm, flûte + vielle, marche légère |
| `ch3_s2` | La route de Provence | `loc_carte_monde_provence` | Sept + guide | aléatoire | — | « Routes de Provence » : ≈120 bpm, vielle/luth/tambourin ; + piste de combat de route ≈150 bpm |
| `ch3_s3` | Auberge de grand chemin | `loc_auberge_grand_chemin` | Sept + guide | non | `sv_ch3_auberge` | « Auberge du grand chemin » : ≈84 bpm, 3/4, luth et flûte douce |
| `ch3_s4` | Le camp d'écorcheurs | `loc_camp_ecorcheurs` | Sept (guide à l'arrière) | oui (2-3 vagues) | — | « Camp des écorcheurs » : ≈96 → 140 bpm, cuivres rugueux, tambours ; motif « Poudre de Nedjm » |
| `ch3_s5` | Le chef des écorcheurs *(facultatif)* | `loc_camp_ecorcheurs` | Sept | mini-boss | — | « Le Maître de la route » : ≈156 bpm, cuivres et caisse claire |
| `ch3_s6` | Village-étape | `loc_village_etape` | Sept + guide (jusqu'à son départ) | non | `sv_ch3_village` | « Village-étape » : ≈92 bpm, 6/8, flûte pastorale, galoubet ; reprise « adieu » |
| `ch3_s7` | Au pied du rocher | `loc_pied_des_baux` | Six + Hugues (qui part) | non | `sv_ch3_pied_des_baux` (dernier retour) | « Le Rocher des Baux » : ≈66 bpm, cors graves, vielle ; motif d'amitié (Hugues) |

Fiches : `scene-1.md` à `scene-7.md`.

## Flux d'indices, flags et objets

- Indices ouverts : `clue_hugues_baux_malade` (s3) ; `clue_secret_nedjm_poudre`, `clue_insigne_baux_ecorcheur`, `clue_provenance_argent` (dormant) (s4) ; `clue_plan_chateau_rumeurs` (s7).
- Indice résolu : `clue_nedjm_bateleur_accuse` (s4).
- Flags : `flag_depart_marseille`, `flag_carte_monde_ouverte` (s1) ; `flag_auberge_rumeurs` (s3) ; `flag_poudre_revelee`, `flag_palissade_detruite` (s4) ; `flag_camp_ecorcheurs_nettoye` (s5, facultatif) ; `flag_deguisements_obtenus`, `flag_guide_parti` (s6) ; `flag_vue_baux`, `flag_hugues_en_retrait`, `flag_ch3_termine` (s7).
- Mécaniques : `mech_carte_monde` (s1), `mech_combats_aleatoires` (s2), `mech_deguisement` (s3 annoncé, s6), `mech_feu_persan` et `mech_poudre_exploration` (s4).
- Cinématique : `cin_ch3_vue_baux` (s7).
- Continuité : insigne → ch4_s1 ; poudre → ch4_s7 ; bourse de deniers neufs → ch5_s3 ; guide et `clue_guide_d_aurelien` → ch5 ; costumes → ch4_s1 ; Hugues hors équipe → ch4_s10.

## À créer

| Type | Id | Pour | Scène |
|---|---|---|---|
| Ennemi (`rpg-systems`) | `enemy_loup_garrigue` | rencontres aléatoires | s2 |
| Ennemi | `enemy_sanglier_garrigue` | rencontres aléatoires | s2 |
| Ennemi | `enemy_ecorcheur_archer` | camp, Locksley | s4, s5 |
| Ennemi | `enemy_chef_ecorcheurs` | mini-boss facultatif | s5 |
| Donnée à corriger | `data/enemies/ecorcheur.json` : `chapters` `ch4` → `ch3` ; stats vides à remplir | | s2, s4, s5 |
| Objet | `item_poudre_noire`, `item_feu_persan` | Nedjm | s4 |
| Objet | `item_insigne_des_baux`, `item_bourse_deniers_neufs` | indices du coffre | s4 |
| Objet | `item_deguisement_medecin`, `item_deguisement_saltimbanque`, `item_deguisement_menestrel` | quête | s6 |
| Objet | `item_eq_*` (boutiques du village, butin du chef) | équipement | s2, s5, s6 |
| Lieux (`level-designer`) | `loc_porte_marseille`, `loc_carte_monde_provence`, `loc_auberge_grand_chemin`, `loc_camp_ecorcheurs` (mini-donjon), `loc_village_etape`, `loc_pied_des_baux` | cartes | s1-s7 |

Existants utilisés : `enemy_ecorcheur`, `item_potion_d_herbes`, compétences `chant_de_vielle`, `onguent_d_ibn_rushd`, `vol_a_la_tire`.

## Points ouverts

1. **Camp facultatif ou obligatoire** : le contrat rend la palissade et le coffre obligatoires (bible : « facultatif mais conseillé ») ; seul le chef est facultatif (s5). À valider.
2. **Prix des déguisements** : « environ 120 deniers » par costume ou pour le lot ? À trancher par `rpg-systems` (avance de Hugues garantie).
3. **Hugues** : serviteur, pèlerin isolé, ou simple retrait ? Fixé ici sur « en retrait » ; motif « trop connu » = [invention].
4. **Identité d'emprunt de Guilhem** : nature à vérifier [roman].
5. **Anachronisme** : poudre noire en 1198 à vérifier [histoire] ; présentée comme « feu persan ».
6. **Données** : `enemy_ecorcheur` (chapitre et stats) à corriger ; taux de rencontres et zones : `rpg-systems` / `level-designer`.
7. **Sauvegarde libre** hors points `sv_*` (s1, s2, s4, s5) : règle à confirmer.
8. **Figuration de Constance** à la porte (s1) : hors contrat, à valider.
9. **Biographie d'Averroès** (réplique robe de cour, s6) : non canon, à vérifier ou retirer.
10. **Musique** : toutes les pistes sont des idées [invention] ; aucun id de piste n'existe au registre. À définir si un agent audio les reprend. Pistes de combat (route, camp) à ajouter.
11. **Registre** : aucun id hors registre n'a été créé ; le PNJ « garde de la porte » (s1) est un figurant sans id.
