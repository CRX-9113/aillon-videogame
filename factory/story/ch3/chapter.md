---
status: proposed
chapter: ch3
title: Sur les routes de Provence
source: factory/story/general/variant-A.md (beats 3.1 à 3.5) ; docs/bible/chapitres.md ; registry.md
---

# Chapitre 3 — Sur les routes de Provence

Contrat pour `scene-designer` ch3. Ids : `factory/story/general/registry.md`. Vue d'ensemble : `factory/story/general/overview.md`.

## Résumé narratif
La troupe quitte Marseille en convoi, accompagnée d'un guide fourni par Aurélien. Premiers combats aléatoires sur la carte du monde. À l'auberge de grand chemin, les rumeurs apprennent que Hugues des Baux est malade ; on attribue les rôles de l'infiltration (médecin, saltimbanques, ménestrel, serviteur). Au camp d'écorcheurs, Nedjm révèle sa poudre noire (« feu persan ») en faisant sauter la palissade ; le coffre du camp livre un insigne des Baux et une bourse de deniers neufs de Marseille, dont le sens échappe encore. Au village-étape, équipement, déguisements ; le guide rentre à Marseille. Au pied du rocher des Baux, Hugues de Fer s'engage à suivre « en retrait » [roman] et quitte l'équipe.

**Tout le chapitre est [adaptation]** : le roman ne détaille pas le trajet. Les écorcheurs sont attestés comme présence [roman, rôle exact non trouvé].

## Objectif joueur
Explorer librement la carte du monde, monter en niveau, comprendre la menace des Baux, acquérir les déguisements et préparer l'entrée au château.

## État d'entrée
| Élément | Valeur |
|---|---|
| Compagnons | les sept ; + `npc_guide_provence` (suiveur non combattant) |
| Niveau | 5 (6 si annexe faite) |
| Or | environ 250 (+300 avec annexe) |
| Inventaire | équipement, `item_cle_atelier_madeleine`, `item_etoffe_des_baux`, `item_fiole_somnifere`, `item_cle_du_viguier` |
| Indices ouverts | voir `ch2/chapter.md` (état de sortie) |
| Drapeaux | `flag_ch2_termine`, `flag_plan_infiltration_valide`, `flag_guide_aurelien_accepte` |

## État de sortie
| Élément | Valeur |
|---|---|
| Compagnons dans l'équipe | six : `guilhem_d_ussel`, `averroes`, `robert_de_locksley`, `bartolomeo`, `anna_maria`, `nedjm_arslan` ; **`hugues_de_fer` hors équipe** (en retrait, suit à distance) |
| Niveau | 7 sans le chef des écorcheurs ; 8-9 avec |
| Or | environ 400 libres après achats et déguisements |
| Inventaire | `item_deguisement_medecin`, `item_deguisement_saltimbanque`, `item_deguisement_menestrel`, `item_poudre_noire`, `item_feu_persan`, `item_insigne_des_baux`, `item_bourse_deniers_neufs` + les objets de ch1-ch2 |
| Indices ouverts | `clue_hugues_baux_malade`, `clue_secret_nedjm_poudre`, `clue_insigne_baux_ecorcheur`, `clue_provenance_argent`, `clue_plan_chateau_rumeurs` (+ ceux de ch2 non résolus) |
| Indices résolus | `clue_nedjm_bateleur_accuse` (ch3_s4) |
| Drapeaux posés | `flag_depart_marseille`, `flag_carte_monde_ouverte`, `flag_auberge_rumeurs`, `flag_poudre_revelee`, `flag_palissade_detruite`, `flag_deguisements_obtenus`, `flag_guide_parti`, `flag_vue_baux`, `flag_hugues_en_retrait`, `flag_ch3_termine` ; facultatif : `flag_camp_ecorcheurs_nettoye` |
| Sauvegardes | `sv_ch3_auberge`, `sv_ch3_village`, `sv_ch3_pied_des_baux` |

L'annexe de ch2 n'est plus accessible pendant ce chapitre (rouverte au ch5).

## Cartes et lieux utilisés
`loc_porte_marseille`, `loc_carte_monde_provence`, `loc_auberge_grand_chemin`, `loc_camp_ecorcheurs`, `loc_village_etape`, `loc_pied_des_baux`.

## Scènes prévues (ordre de jeu)
| Id | Titre | But | Lieu | PNJ | Type | Groupe |
|---|---|---|---|---|---|---|
| `ch3_s1` | Sortie des remparts | Quitter Marseille ; ouverture de la carte du monde ; présentation du guide ; `flag_depart_marseille` | `loc_porte_marseille`, `loc_carte_monde_provence` | `npc_guide_provence` | exploration / dialogue | Sept + guide |
| `ch3_s2` | La route de Provence | Exploration libre, combats aléatoires, montée en niveau ; `mech_carte_monde`, `mech_combats_aleatoires` | `loc_carte_monde_provence` | — | exploration / combat | Sept + guide |
| `ch3_s3` | Auberge de grand chemin | Repos ; rumeurs sur les Baux et la maladie du Sire ; attribution des rôles (médecin, saltimbanques, ménestrel, serviteur) ; `mech_deguisement` annoncé ; `sv_ch3_auberge` | `loc_auberge_grand_chemin` | `npc_aubergiste_grand_chemin`, `npc_voyageur_rumeurs`, `npc_guide_provence` | dialogue / exploration | Sept + guide |
| `ch3_s4` | Le camp d'écorcheurs | Approche, palissade détruite par la poudre de Nedjm, combats ; tente de commandement et coffre (insigne, bourse) | `loc_camp_ecorcheurs` | — | exploration / combat | Sept + guide (guide resté à l'arrière) |
| `ch3_s5` | Le chef des écorcheurs *(facultatif)* | Mini-boss : butin, expérience, point d'étape | `loc_camp_ecorcheurs` | — | combat | Sept |
| `ch3_s6` | Village-étape | Équipement, costumes ; le guide prend congé et rentre à Marseille ; `sv_ch3_village` | `loc_village_etape` | `npc_costumier_etape`, `npc_villageois_etape`, `npc_guide_provence` | exploration / dialogue | Sept + guide (jusqu'à la sortie du guide) |
| `ch3_s7` | Au pied du rocher | Vue sur le château ; plan d'après rumeurs ; Hugues s'engage à suivre « en retrait » et quitte l'équipe ; `sv_ch3_pied_des_baux` | `loc_pied_des_baux` | `npc_villageois_etape` | dialogue / cinématique | Six + Hugues (qui part) |

Notes de scène (contrat) :
- `ch3_s1` : le guide est un jeune homme sûr de lui, non combattant (jamais ciblé en combat). Son nom n'est pas donné (rôle seulement). Il s'occupe des vivres et des chevaux.
- `ch3_s3` : rôles retenus : **médecin Averroès** (accompagné de Locksley comme garde du corps et de Nedjm comme apprenti), **saltimbanques** Bartoloméo et Anna, **Guilhem ménestrel d'emprunt** [roman : « déguisé », nature à vérifier], **Hugues serviteur ou pèlerin isolé, sur une route à part**. Pas de dialogue sur le mobile d'Aurélien. `clue_hugues_baux_malade` : rumeur de l'auberge (le Sire se meurt, cherche un médecin).
- `ch3_s4` : l'entrée par la palissade est **obligatoire** (elle porte deux indices de trame) ; elle ouvre `mech_poudre_exploration` (palissade) et `mech_feu_persan` (zone, stock de `item_feu_persan`). Nedjm révèle sa poudre *devant tout le groupe* : `clue_secret_nedjm_poudre` ouvert, `clue_nedjm_bateleur_accuse` résolu. Dans la tente de commandement, un coffre contient `item_insigne_des_baux` (`clue_insigne_baux_ecorcheur`) et `item_bourse_deniers_neufs` (`clue_provenance_argent`). Les deniers sont **neufs et frappés à Marseille** : Averroès le remarque sans l'expliquer. Les Baux sont donc liés à des écorcheurs et payés avec de l'argent de Marseille : c'est un indice dormant.
- `ch3_s5` : combat facultatif contre `enemy_chef_ecorcheurs` (aucun indice ; butin, expérience, `flag_camp_ecorcheurs_nettoye`). Si le joueur passe son chemin, rien n'est perdu.
- `ch3_s6` : `item_deguisement_medecin`, `item_deguisement_saltimbanque`, `item_deguisement_menestrel` sont des objets de quête obligatoires, à prix fixe (environ 120 deniers) **garanti abordable** ; si l'or est insuffisant, Hugues avance la somme (pas de blocage). Le guide dit qu'il rentre à Marseille (`flag_guide_parti`). Il a, sans que cela soit dit, tout rapporté à Aurélien (`clue_guide_d_aurelien` reste ouvert).
- `ch3_s7` : Hugues, trop connu dans la région (viguier de Marseille) [invention du motif], s'engage à suivre « en retrait » [roman]. `flag_hugues_en_retrait`. Dernier retour possible avant le château (`sv_ch3_pied_des_baux`) : avertissement explicite au joueur. `clue_plan_chateau_rumeurs`.

## Combats prévus
| Scène | Ennemis | Nature | Enseignement |
|---|---|---|---|
| `ch3_s2` | `enemy_ecorcheur` (existant), `enemy_loup_garrigue`, `enemy_sanglier_garrigue` (à créer) en rencontres aléatoires | exploration libre | Montée de niveau ; rôle de chaque classe |
| `ch3_s4` | `enemy_ecorcheur`, `enemy_ecorcheur_archer` (à créer) | obligatoire, 2 à 3 vagues | `mech_feu_persan` ; Locksley contre archers |
| `ch3_s5` | `enemy_chef_ecorcheurs` (à créer) + 2 × `enemy_ecorcheur` | **facultatif**, mini-boss | Test avant les Baux |

## Indices du Carnet
- **Introduits** : `clue_hugues_baux_malade` (ch3_s3) ; `clue_secret_nedjm_poudre`, `clue_insigne_baux_ecorcheur`, `clue_provenance_argent` (ch3_s4) ; `clue_plan_chateau_rumeurs` (ch3_s7).
- **Résolus** : `clue_nedjm_bateleur_accuse` (ch3_s4).
- Dormant : `clue_provenance_argent`.

## Mécaniques introduites
`mech_carte_monde` (ch3_s1) ; `mech_combats_aleatoires` (ch3_s2) ; `mech_deguisement` (ch3_s3, costumes ch3_s6) ; `mech_feu_persan`, `mech_poudre_exploration` (ch3_s4).

## Objets gagnés
`item_poudre_noire`, `item_feu_persan` (ch3_s4, fabrication par Nedjm) ; `item_insigne_des_baux`, `item_bourse_deniers_neufs` (ch3_s4) ; `item_deguisement_medecin`, `item_deguisement_saltimbanque`, `item_deguisement_menestrel` (ch3_s6) ; `item_eq_*` (village) ; butin de combat.

## Choix et branches
- Aucune branche de trame. Le chef des écorcheurs est facultatif. Le joueur choisit son rythme sur la carte du monde, dans la limite des zones ouvertes.
- Écart à signaler : la bible dit le camp « facultatif mais conseillé ». Ici son premier volet (palissade, coffre) est obligatoire parce qu'il porte la poudre et deux indices de trame ; seul le chef est facultatif. Si l'utilisateur veut un camp 100 % facultatif, déplacer le coffre sur une rencontre scriptée en ch3_s2.

## Annexes facultatives
Aucune annexe propre. Le camp et son chef (ch3_s5) sont le seul volet facultatif ; l'annexe de ch2 est fermée.

## Cinématiques et sauvegardes
`cin_ch3_vue_baux` (ch3_s7). Sauvegardes : `sv_ch3_auberge`, `sv_ch3_village`, `sv_ch3_pied_des_baux` (dernier retour).

## Étiquettes de source
- [roman] : présence des écorcheurs ; Hugues des Baux malade ; Hugues de Fer « en retrait » ; Guilhem déguisé ; rôles médecin / saltimbanques.
- [adaptation] : tout le trajet, la carte du monde, l'auberge, le camp, le village, la première démonstration de la poudre hors combat.
- [invention] : insigne des Baux sur un écorcheur ; deniers neufs de Marseille (indice dormant) ; chef des écorcheurs ; motif de la retraite de Hugues (trop connu) ; guide d'Aurélien qui rapporte.
- À vérifier [histoire] : poudre noire en 1198 (anachronisme) ; à présenter comme « feu persan ».

## Direction sonore
*Note seulement ; les scènes détaillées noteront leur ambiance.*
- **Couleur générale** : aventure ouverte, thème de route à la vielle et à la flûte, rythme de marche.
- **Ambiances** : garrigue (vent, cigales, sabots, craquements), auberge (feu, luth, murmure), village (cloche de chapelle, flûte pastorale), camp d'écorcheurs (tambours sourds, cuivres rugueux, cris).
- **Motifs** : poudre de Nedjm, percussions persanes qui montent jusqu'à l'explosion ; pied des Baux : vent, thème des Baux annoncé (cors graves, lent).

## Règles de ton
- Ton de route : légèreté, camaraderie, rumeurs ; humour (saltimbanques, Locksley).
- Aucun dialogue ne nomme Aurélien comme suspect ; le guide est aimable.
- Nedjm garde sa dignité ; la poudre est impressionnante, pas bouffonne.
- Pas de scène de violence gratuite contre le guide.

## Points ouverts
- Taux de rencontres, tailles de carte, zones : `level-designer` et `rpg-systems`.
- Nom du guide : rôle seulement.
- `data/enemies/ecorcheur.json` indique `chapters: ["ch4"]` : à corriger en `ch3`.
- Camp facultatif ou mixte : à valider (voir « Choix et branches »).
