---
status: proposed
chapter: ch2
title: Sept contre les Baux
source: factory/story/general/variant-A.md (beats 2.1 à 2.6 + annexe) ; docs/bible/chapitres.md ; registry.md
---

# Chapitre 2 — Sept contre les Baux

Contrat pour `scene-designer` ch2. Ids : `factory/story/general/registry.md`. Vue d'ensemble : `factory/story/general/overview.md`.

## Résumé narratif
Guilhem, Hugues et Averroès descendent en Ville Basse avec la bourse du viguier. Locksley, dépouillé par son écuyer, rejoint la bande [roman] ; le Carnet recueille le témoignage de l'écuyer. Bartoloméo et Anna Maria, sauvés de ruffians, révèlent que Roncelin est prisonnier de Hugues des Baux [roman] (la piste du corps porté vers la Ville Basse trouve sa réponse). Un bateleur persan, Nedjm Arslan, est pris pour un sorcier et sauvé du bûcher [roman, lieu à vérifier]. Aux Tanneries, sur la piste de Madeleine, la troupe repousse des hommes de main et fouille l'atelier familial ; Aurélien, syndic des tanneurs, se montre protecteur. Au conseil de guerre, Guilhem affirme avoir vu Rostang des Baux enlever Roncelin : ce témoignage est exact [décision utilisateur]. Plan d'infiltration à identités multiples. *Annexe facultative : caves des contrebandiers et Borgne de Gênes.*

## Objectif joueur
Réunir les sept compagnons, acquérir équipement et niveau, transformer la piste des Baux en certitude, et préparer l'expédition (plan, guide, provisions).

## État d'entrée
| Élément | Valeur |
|---|---|
| Compagnons | `guilhem_d_ussel`, `hugues_de_fer`, `averroes` |
| Niveau | 3 |
| Or | environ 150 |
| Inventaire | potions, `item_etoffe_des_baux`, `item_fiole_somnifere`, `item_cle_du_viguier` |
| Indices ouverts | `clue_etoffe_des_baux`, `clue_fiole_somnifere`, `clue_ambition_consuls`, `clue_madeleine_tanneuse`, `clue_piste_ville_basse`, `clue_raid_bien_renseigne` |
| Drapeaux | ceux de ch1 (`flag_ch1_termine`, `flag_ville_basse_ouverte`, `flag_bourse_recue`, `flag_cavalcade_vue`, `flag_serment_constance`) |

## État de sortie
| Élément | Valeur |
|---|---|
| Compagnons | les sept : `guilhem_d_ussel`, `hugues_de_fer`, `averroes`, `robert_de_locksley`, `bartolomeo`, `anna_maria`, `nedjm_arslan` |
| Niveau | 5 sans annexe ; 6 avec annexe |
| Or | environ 250 (+300 avec annexe) après achats |
| Inventaire | équipement acheté, `item_cle_atelier_madeleine`, `item_antidote_herbes` ; avec annexe : `item_epee_longue`, `item_arc_renforce`, `item_parchemin_scelle` |
| Indices ouverts | `clue_mission_saltimbanques`, `clue_odeur_tan_alun`, `clue_guide_d_aurelien`, `clue_temoignage_rostang`, `clue_plan_infiltration`, `clue_metiers_ecartes`, `clue_nedjm_bateleur_accuse`, `clue_temoin_ecuyer_felon`, `clue_roncelin_prisonnier_baux` ; (+ `clue_annexe_sceau_borgne` si l'annexe est faite) ; plus les restes de ch1 non résolus (`clue_raid_bien_renseigne`, `clue_ambition_consuls`, `clue_madeleine_tanneuse`, `clue_fiole_somnifere`) |
| Indices résolus | `clue_piste_ville_basse` (ch2_s3), `clue_etoffe_des_baux` (ch2_s6) |
| Drapeaux posés | `flag_locksley_recrute`, `flag_saltimbanques_recrutes`, `flag_roncelin_aux_baux_connu`, `flag_nedjm_recrute`, `flag_annexe_caves_debloquee`, `flag_tanneries_visitees`, `flag_cle_atelier_obtenue`, `flag_aurelien_rencontre`, `flag_temoignage_rostang`, `flag_guide_aurelien_accepte`, `flag_plan_infiltration_valide`, `flag_ch2_termine` ; annexe : `flag_annexe_entrepot_ouvert`, `flag_borgne_vaincu`, `flag_annexe_caves_terminee` |
| Sauvegardes | `sv_ch2_taverne`, `sv_ch2_conseil` |

## Cartes et lieux utilisés
`loc_ville_basse`, `loc_armurerie_ville_basse`, `loc_apothicaire_ville_basse`, `loc_taverne_sanglier_borgne`, `loc_ville_basse_entrepots`, `loc_place_saltimbanques`, `loc_place_publique`, `loc_rue_tanneurs`, `loc_tanneries`, `loc_hotel_viguier`. Annexe : `loc_entrepot_contrebandiers`, `loc_caves_contrebandiers_n1`, `loc_caves_contrebandiers_n2`, `loc_quai_souterrain`.

## Scènes prévues (ordre de jeu)
Les scènes `ch2_s1` à `ch2_s6` sont la trame principale (déverrouillage linéaire : chaque scène s'ouvre après la précédente, la Ville Basse restant explorable). Les scènes d'annexe `ch2_s7` à `ch2_s9` sont **facultatives** (voir plus bas).

| Id | Titre | But | Lieu | PNJ | Type | Groupe |
|---|---|---|---|---|---|---|
| `ch2_s1` | Le Marché et les Tavernes | Équipement, repos, rumeurs : les habitués parlent d'un bateleur et d'un duo de saltimbanques ; `sv_ch2_taverne` | `loc_ville_basse`, `loc_armurerie_ville_basse`, `loc_apothicaire_ville_basse`, `loc_taverne_sanglier_borgne` | `npc_armurier`, `npc_apothicaire`, `npc_tavernier_sanglier`, `npc_habitue_taverne` | exploration / dialogue | Trio |
| `ch2_s2` | L'Archer d'Angleterre | Locksley, dépouillé par son écuyer, aide Guilhem contre des ruffians depuis les toits ; interrogatoire de l'écuyer ; Locksley présenté à Constance ; **recrutement de Locksley** | `loc_ville_basse_entrepots` (puis `loc_rue_tanneurs`) | `npc_ecuyer_felon`, `npc_constance` | combat / dialogue | Trio + Locksley |
| `ch2_s3` | Les Saltimbanques romains | Sauver Bartoloméo et Anna de trois ruffians ; ils annoncent que Roncelin est prisonnier de Hugues des Baux ; **recrutement de Bartoloméo et Anna** ; `mech_vol_a_la_tire`, `mech_reserve_equipe` | `loc_place_saltimbanques` | — | combat / dialogue | 6 compagnons |
| `ch2_s4` | Le Bateleur persan | Arracher Nedjm à la foule ; **recrutement de Nedjm** ; il évoque une « arme secrète » sans la montrer ; la rumeur de l'entrepôt débloque l'annexe | `loc_place_publique` | `npc_clerc_accusateur`, `npc_foule_place`, `npc_habitue_taverne` | dialogue / combat court / cinématique | 7 compagnons |
| `ch2_s5` | Les Tanneries | Sur la piste de Madeleine : mini-donjon d'enquête, hommes de main à repousser, atelier familial fouillé (clé de Constance) ; première apparition d'Aurélien | `loc_rue_tanneurs`, `loc_tanneries` | `npc_constance`, `npc_ouvrier_tanneur`, `npc_aurelien` | exploration / combat / enquête | Équipe complète |
| `ch2_s6` | Le conseil de guerre | Guilhem se souvient et témoigne (Rostang) ; le doute sur l'étoffe est levé ; plan d'infiltration ; Aurélien met un guide à disposition ; `sv_ch2_conseil` | `loc_hotel_viguier` | `npc_constance`, `npc_aurelien`, `npc_guide_provence` | dialogue | Équipe complète |
| `ch2_s7` *(annexe)* | L'entrepôt aux caves | Rumeur de l'entrepôt ; énigme d'accès (clé du contremaître **ou** levier actionné par Anna) | `loc_ville_basse_entrepots`, `loc_entrepot_contrebandiers` | — | exploration / énigme | Équipe complète |
| `ch2_s8` *(annexe)* | Les caves des contrebandiers | Donjon à deux niveaux, combats aléatoires, coffres (Épée longue, Arc renforcé) | `loc_caves_contrebandiers_n1`, `loc_caves_contrebandiers_n2` | — | exploration / combat | Équipe complète |
| `ch2_s9` *(annexe)* | Le Borgne de Gênes | Mini-boss sur le quai souterrain ; reçu scellé | `loc_quai_souterrain` | — | combat | Équipe complète |

Notes de scène (contrat) :
- `ch2_s2` : l'écuyer, après avoir volé Locksley, s'enfuit par la **Porte des Tanneurs** pendant la nuit du raid et y a vu des cavaliers sortir avant l'aube, **quelqu'un leur ouvrant**. Il ne reconnaît ni l'homme ni les cavaliers. Il est repris en Ville Basse (dettes de jeu envers les ruffians). Locksley récupère sa bourse. Ne pas nommer l'homme à la porte.
- `ch2_s3` : le corps porté vers la Ville Basse (docker, ch1_s6) est **Roncelin drogué** ; Bartoloméo et Anna lui donnent sa destination (les Baux). La mission d'Innocent III reste un **secret non confirmé** : un seul indice ambigu (une lettre cachetée qu'Anna escamote, un mot en latin d'église), sans conclusion.
- `ch2_s4` : le clerc accusateur incarne « l'autorité religieuse » sans engager l'Église comme faction. Combat court contre `enemy_fanatique_bucher`, puis Nedjm devient compagnon ; il porte **sans la montrer** son « arme secrète ». Premières compétences de Nedjm : `mech_tour_de_bateleur` (pas de poudre).
- `ch2_s5` : le mini-donjon s'ouvre par la rue des Tanneurs et suit `mech_donjon_enquete` (points d'inspection, combats). Les « hommes de main » sont `enemy_homme_corporation` **affichés sous le nom « Homme de main », sans allégeance** ; indice dormant visuel : mains et tabliers tachés de tan. L'**emblème de la corporation** (couteau à écharner sur peau tendue) figure en décor (portail, tonneaux, enseigne) : ce n'est **pas** un indice du Carnet, c'est un fair-play pour `clue_sceau_corporation` (ch4_s9, ch5_s4). `clue_odeur_tan_alun` : l'odeur de l'atelier est identique à celle notée sur l'étoffe ; Averroès (via `mech_analyse_averroes`) propose l'explication évidente (Madeleine, tanneuse). **Une porte intérieure de l'atelier, verrouillée, donne sur le magasin de la corporation** : le joueur ne peut pas la franchir au ch2 (barrée côté corporation : « on la condamne depuis des années », dit Constance) ; Constance remet `item_cle_atelier_madeleine`, qui ouvre l'atelier et sa serrure intérieure. Au ch5_s4 le barrage sera levé avec l'autorité de Hugues (`mech_acces_officiel`) et la clé servira. Aurélien arrive à la fin, indigné, chasse les derniers hommes, se déclare protecteur de la famille de Constance. Ne rien laisser entendre sur sa culpabilité.
- `ch2_s6` : Guilhem se rappelle (`flag_cavalcade_vue`) qu'il a reconnu **Rostang des Baux** dans la cavalcade de la première nuit (il l'avait vu à la cour de Toulouse [invention, à vérifier]). Hugues avait jugé l'étoffe « trop évidente » : le témoignage et la révélation de Bartoloméo la confirment. Aurélien offre un guide (`npc_guide_provence`, jeune, sûr, non combattant) et des provisions ; `clue_guide_d_aurelien` est entrée sans commentaire. Aurélien et Constance évoquent, comme une doléance ordinaire de corporation, le refus des consuls d'admettre les métiers à la commune (`clue_metiers_ecartes`, dormant : ne pas lier au crime). Plan : médecin (Averroès, Locksley, Nedjm), saltimbanques (Bartoloméo, Anna), Guilhem sous identité d'emprunt ; Hugues suivra « en retrait » (il sera précisé au ch3). L'attribution fine des rôles est faite au ch3_s3.

## Combats prévus
| Scène | Ennemis | Nature | Enseignement |
|---|---|---|---|
| `ch2_s2` | 3 × `enemy_ruffian_bas_fonds` | obligatoire, groupe | Tir à distance de Locksley, cibles agiles |
| `ch2_s3` | 3 × `enemy_ruffian_bas_fonds` | obligatoire | `mech_vol_a_la_tire` ; gestion de la réserve (`mech_reserve_equipe`) |
| `ch2_s4` | 2-3 × `enemy_fanatique_bucher` | combat court, obligatoire | Premier combat à sept ; Nedjm |
| `ch2_s5` | 3 à 4 vagues de `enemy_homme_corporation` (nom affiché « Homme de main ») + éventuellement `enemy_ruffian_bas_fonds` | obligatoire, mini-donjon | Enchaînement exploration/combat |
| `ch2_s8` *(annexe)* | `enemy_contrebandier_genois`, `enemy_mercenaire_genois`, `enemy_chien_de_garde` (existants) en combats aléatoires | facultatif | Montée de niveau |
| `ch2_s9` *(annexe)* | `enemy_borgne_de_genes` (existant, mini-boss) + 2 × `enemy_mercenaire_genois` | facultatif | Premier mini-boss |

## Indices du Carnet
- **Introduits** : `clue_temoin_ecuyer_felon` (ch2_s2) ; `clue_roncelin_prisonnier_baux`, `clue_mission_saltimbanques` (ch2_s3) ; `clue_nedjm_bateleur_accuse` (ch2_s4) ; `clue_odeur_tan_alun` (ch2_s5) ; `clue_guide_d_aurelien`, `clue_metiers_ecartes`, `clue_temoignage_rostang`, `clue_plan_infiltration` (ch2_s6) ; `clue_annexe_sceau_borgne` (ch2_s9, bonus).
- **Résolus** : `clue_piste_ville_basse` (ch2_s3) ; `clue_etoffe_des_baux` (ch2_s6).
- Indices dormants à ne pas expliquer : `clue_temoin_ecuyer_felon`, `clue_odeur_tan_alun`, `clue_guide_d_aurelien`, `clue_metiers_ecartes`.

## Mécaniques introduites
`mech_boutique_repos` (ch2_s1) ; `mech_tir_precis`, `mech_tir_exploration` (ch2_s2) ; `mech_vol_a_la_tire`, `mech_franchissement_anna`, `mech_reserve_equipe` (ch2_s3) ; `mech_tour_de_bateleur` (ch2_s4) ; `mech_donjon_enquete` (ch2_s5) ; annexe : `mech_enigme_levier` (ch2_s7), `mech_combats_aleatoires` (ch2_s8).

## Objets gagnés
Boutiques : `item_potion_d_herbes`, `item_antidote_herbes`, `item_eq_*` ; `item_cle_atelier_madeleine` (ch2_s5). Annexe : `item_cle_contremaitre` (ch2_s7), `item_epee_longue`, `item_arc_renforce` (ch2_s8), `item_parchemin_scelle` (ch2_s9). Butin de combats.

## Choix et branches
- Aucune branche de trame. Dans `ch2_s7`, deux solutions équivalentes (clé du contremaître ou levier d'Anna).
- Ordre libre d'exploration de la Ville Basse, mais les scènes s2 → s3 → s4 se déverrouillent dans cet ordre. L'ordre s5 / annexe est libre (l'annexe est possible avant ou après s5, jusqu'au départ de Marseille).

## Annexes facultatives
**Caves des contrebandiers et Borgne de Gênes** (`ch2_s7` à `ch2_s9`) [invention du dossier d'origine, non attestée dans le roman] :
- Déblocage : `flag_annexe_caves_debloquee`, après `ch2_s4`, par la rumeur de la taverne.
- Disponible jusqu'au départ de Marseille (`flag_depart_marseille`), puis rouverte au ch5_s1 à ch5_s4.
- Rapporte : Épée longue (Guilhem), Arc renforcé (Locksley), `item_parchemin_scelle` (réemploi), expérience et deniers, `clue_annexe_sceau_borgne` (bonus facultatif, lien à valider).
- Ne bloque ni n'influence la trame (aucun objet, drapeau ou indice requis ailleurs). Le Borgne est « payé par un intermédiaire inconnu » ; il n'est plus lié à l'évacuation de Roncelin ni à la Ville Haute.

## Cinématiques et sauvegardes
`cin_ch2_bucher` (ch2_s4). Sauvegardes : `sv_ch2_taverne` (libre), `sv_ch2_conseil` (fin de chapitre).

## Étiquettes de source
- [roman] : Locksley dépouillé par son écuyer et présenté à Hugues et Constance ; Bartoloméo et Anna disent que Roncelin est prisonnier de Hugues des Baux ; leur mission d'espions d'Innocent III [à vérifier] ; Nedjm bateleur accusé de sorcellerie ; Guilhem affirme avoir vu Rostang enlever Roncelin [à vérifier].
- [adaptation] : Tanneries en mini-donjon ; ordre de recrutement ; Aurélien protecteur ; le témoignage est exact (décision utilisateur) ; annexe facultative (décision utilisateur, placement repris de la variante C).
- [invention] : emblème de la corporation et porte du magasin ; écuyer témoin de la Porte des Tanneurs ; guide d'Aurélien ; Rostang connu de Guilhem à Toulouse ; caves et Borgne (dossier d'origine).
- À vérifier : lieu et circonstances du bateleur ; mission des saltimbanques ; mobile d'Aurélien (tranché : ambition des métiers [adaptation] ; **ne pas l'énoncer avant ch5**, sauf `clue_metiers_ecartes`).

## Direction sonore
*Note seulement ; les scènes détaillées noteront leur ambiance.*
- **Couleur générale** : Ville Basse vivante, luth, flûte, tambourin ; la bande se constitue par **leitmotivs** superposés au conseil de guerre.
- **Ambiances** : marché (foule, marteaux de l'armurier), taverne (vielle, luth, rires, chopes), tanneries (eau, cuves, craquements, sourd et humide).
- **Motifs par personnage** : Locksley, flûte et cor d'inspiration anglo-saxonne ; Bartoloméo et Anna, tarentelle (tambourin, mandoline) ; Nedjm, oud, tombak et santur ; Averroès, oud.
- **Scènes sombres** : bûcher (foule, cloche d'église, chant liturgique grave menaçant) ; Aurélien : cordes pincées neutres, **aucune menace** musicale (fair-play).

## Règles de ton
- Madeleine hors-champ : Constance parle de justice et de deuil, sans détails.
- Aurélien est chaleureux, utile, crédible : aucun double sens appuyé. Pas de gros plan sur sa main, sa clé ou son sceau.
- Saltimbanques et Nedjm : humour et couleur ; doute entretenu sur les saltimbanques.
- Nedjm n'est pas un sorcier : méprise populaire, dignité du personnage.

## Points ouverts
- Données `data/` : `joins` de Locksley (`ch2.s3` → `ch2_s2`), Bartoloméo/Anna (`ch2.s2` → `ch2_s3`), Nedjm (`tbd` → `ch2_s4`), `learned_at` de `vol_a_la_tire` (`ch2.s2` → `ch2_s3`).
- Lien optionnel annexe / corporation à valider par l'utilisateur ; sinon l'annexe n'a pas d'indice.
- Lieu de la place publique : à vérifier [roman].
- Limite de 4 combattants actifs : à décider par `rpg` (voir `mech_reserve_equipe`).
