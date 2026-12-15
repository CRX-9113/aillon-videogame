---
status: proposed
chapter: general
source: factory/story/general/variant-A.md (approved, révisée) ; factory/story/general/registry.md ; docs/bible/
---

# Vue d'ensemble du jeu — « Marseille, 1198 : Le Chant du Troubadour »

Document-pivot des six `scene-designer` (ch1, ch2, ch3, ch4, ch5, epilogue). Les ids viennent de `registry.md` (unique source). Étiquettes : **[roman]**, **[histoire]**, **[adaptation]**, **[invention]**, « à vérifier ». Tout le dénouement repose sur une source faible (Wikipédia FR, un blog) : voir `docs/bible/decisions.md`.

## 1. Structure et chronologie

Structure en miroir **Marseille, les Baux, Marseille** [roman, variante A].

| Chapitre | Titre | Lieu dominant | Fonction |
|---|---|---|---|
| ch1 | L'Ombre sur le Port | Marseille | Crime, recrutement de Hugues et d'Averroès, tutoriel, serment à Constance |
| ch2 | Sept contre les Baux | Marseille | Réunion des sept, piste des Baux, plan d'infiltration, annexe facultative |
| ch3 | Sur les routes de Provence | Carte du monde | Voyage, montée en niveau, poudre de Nedjm, déguisements |
| ch4 | Le Château des Baux | Les Baux | Donjon à équipes séparées, boss Rostang, incendie, libération de Roncelin |
| ch5 | La Vérité de Marseille | Marseille | Enquête finale, Aurélien démasqué, boss, pendaison |
| epilogue | Le Chant du Troubadour | Marseille | Chant, adieux, départ pour Toulouse |

Chronologie diégétique [adaptation, rien n'est daté dans le roman ; 1198, saison non précisée] :
1. **Nuit J0** : raid de Rostang contre la maison de rendez-vous du vicomte ; Madeleine est tuée, Roncelin enlevé. Guilhem accoste de nuit et aperçoit la cavalcade (`cin_ch1_cavalcade`) [invention, pour fonder son « j'ai vu Rostang »].
2. **J1 (ch1)** : matinée aux quais, Hôtel du Viguier, inspection, annonce à Constance, serment le soir.
3. **J2 à J4 (ch2)** : Ville Basse, Locksley, saltimbanques, Nedjm, Tanneries, conseil de guerre.
4. **J5 à J8 (ch3)** : trajet de trois jours environ vers les Baux, auberge, camp d'écorcheurs, village-étape.
5. **J9 à J11 (ch4)** : arrivée, consultation, spectacle, concours, capture de Hugues, incendie de la nuit, fuite.
6. **J12 à J15 (ch5)** : retour (récit de Roncelin), enquête, confrontation, pendaison.
7. **Épilogue** : le lendemain ou les jours suivants.

## 2. Compagnons présents par chapitre

Légende : **●** présent et jouable ; **◐** présent mais seulement en cinématique ou en dialogue (non jouable à ce moment) ; **○** absent (ne parle pas, n'apparaît pas) ; **R** recruté pendant la scène (jouable à la fin). « Équipe A » = médecin (Averroès, Locksley, Nedjm) ; « Équipe B » = saltimbanques + Guilhem (voir `ch4/chapter.md`).

| Scène | Guilhem | Hugues | Averroès | Locksley | Bartoloméo | Anna | Nedjm | Remarque |
|---|---|---|---|---|---|---|---|---|
| ch1_s1 | ● | ○ | ○ | ○ | ○ | ○ | ○ | Guilhem seul, niveau 1 |
| ch1_s2 | ● | R | R | ○ | ○ | ○ | ○ | Recrutement |
| ch1_s3 à ch1_s6 | ● | ● | ● | ○ | ○ | ○ | ○ | Trio de départ |
| ch2_s1 | ● | ● | ● | ○ | ○ | ○ | ○ | |
| ch2_s2 | ● | ● | ● | R | ○ | ○ | ○ | Locksley recruté en cours de scène |
| ch2_s3 | ● | ● | ● | ● | R | R | ○ | `mech_reserve_equipe` : 6 compagnons |
| ch2_s4 | ● | ● | ● | ● | ● | ● | R | 7 compagnons |
| ch2_s5, ch2_s6 | ● | ● | ● | ● | ● | ● | ● | Équipe complète |
| ch2_s7 à ch2_s9 (annexe) | ● | ● | ● | ● | ● | ● | ● | Facultatif, entre ch2_s4 et ch3_s1 |
| ch3_s1 à ch3_s6 | ● | ● | ● | ● | ● | ● | ● | + `npc_guide_provence` (suiveur) jusqu'à ch3_s6 |
| ch3_s7 | ● | ◐ | ● | ● | ● | ● | ● | Hugues « en retrait » : quitte l'équipe en fin de scène |
| ch4_s1 | B | ○ | A | A | B | B | A | Hugues suit à distance, hors carte |
| ch4_s2 | ○ | ○ | A | A | ○ | ○ | A | Averroès mis en avant |
| ch4_s3 | B | ○ | ○ | ○ | B | B | ○ | Spectacle |
| ch4_s4 | ○ | ○ | A | A | ○ | ○ | A | Locksley mis en avant |
| ch4_s5 | ○ | ◐ | ◐ | ◐ | ○ | ○ | ◐ | Cinématique ; Hugues capturé ; l'équipe A observe cachée |
| ch4_s6 | ● seul | ◐ captif | ○ | ○ | ◐ capturé | ● hors piège | ○ | Guilhem seul ; Anna s'esquive et rejoint l'équipe A |
| ch4_s7 | ○ | ◐ captif puis libéré | ● | ● | ◐ captif puis libéré | ● | ● | Équipe A + Anna : incendie |
| ch4_s8 | ● seul | ○ | ○ | ○ | ○ | ○ | ○ | Cellule de Roncelin |
| ch4_s9 | ● | ○ | ○ | ○ | ○ | ● (arrive en cours) | ○ | Boss Rostang : Guilhem puis duo avec Anna (recommandé) |
| ch4_s10 | ● | R (réintègre) | ● | ● | ● (libéré) | ● | ● | Les 7 réunis |
| ch5_s1 à ch5_s7 | ● | ● | ● | ● | ● | ● | ● | + Constance (PNJ) ; Roncelin (PNJ) |
| epilogue_s1 à epilogue_s5 | ● | ● | ● | ● | ● | ● | ● | Aucun combat |
| epilogue_s6 | ● | ◐ | ◐ | ● | ◐ | ◐ | ◐ | Seuls Guilhem et Locksley partent |

Règle : un compagnon marqué ○ **ne parle pas** et n'est pas sur la carte. Un compagnon ◐ peut parler (cinématique/dialogue) mais le joueur ne le contrôle pas.

Rôles utiles par chapitre : ch1 Averroès (analyse) ; ch2 Locksley (toits), Anna (franchissement), Bartoloméo (rumeurs, vol) ; ch3 Nedjm (poudre) ; ch4 Averroès (consultation), saltimbanques (spectacle), Locksley (archerie), Nedjm + Averroès (incendie) ; ch5 Averroès (preuves), Hugues (accès officiel).

## 3. Chaîne d'indices complète : qui renseigne et finance les Baux ?

Principe (fair-play) : le joueur peut deviner Aurélien avant ch5 grâce à des indices *dormants* posés tôt, et reste égaré par des fausses pistes. **Aucun indice ne dépend de l'annexe facultative.**

### 3.1 Piste « les Baux ont agi » (vraie dès le départ)
`clue_etoffe_des_baux` (ch1_s4, « trop évident ? ») → `clue_piste_ville_basse` (ch1_s6) → `clue_roncelin_prisonnier_baux` (ch2_s3, résout la piste du corps) → `clue_temoignage_rostang` (ch2_s6, résout le doute sur l'étoffe) → `clue_insigne_baux_ecorcheur` (ch3_s4) → château : `clue_fiole_somnifere` résolue (ch4_s2), `clue_cellule_roncelin` (ch4_s6), `clue_roncelin_recit_enlevement` (ch4_s8), boss Rostang qui confirme le témoignage (ch4_s9).

### 3.2 Piste « quelqu'un de Marseille les a renseignés et financés » (Aurélien)
| Étape | Chapitre | Indice | Ce que le joueur comprend alors | Ce qu'il faut comprendre au ch5 |
|---|---|---|---|---|
| 1 | ch1_s4 | `clue_etoffe_des_baux` (odeur âcre notée en passant) | Piste des Baux | L'étoffe a séjourné dans un stock de tanneur |
| 2 | ch1_s6 | `clue_raid_bien_renseigne` (porte dérobée non forcée) | Le raid était bien préparé | Un habitué de la maison a ouvert la voie |
| 3 | ch2_s2 | `clue_temoin_ecuyer_felon` | Des cavaliers sortent par la Porte des Tanneurs | Quelqu'un tenait la clé de cette porte |
| 4 | ch2_s5 | `clue_odeur_tan_alun` (+ emblème de la corporation en décor) | Madeleine était tanneuse : rien d'étrange | Même odeur sur l'étoffe et dans le magasin de la corporation |
| 5 | ch2_s5-s6 | `flag_aurelien_rencontre`, `clue_guide_d_aurelien` | Aurélien aide Constance : un allié | Le guide rapportait au syndic |
| 6 | ch3_s4 | `clue_provenance_argent` (deniers neufs de Marseille chez les écorcheurs des Baux) | Étrange, sans explication | Le changeur reconnaît le lot de la corporation |
| 7 | ch4_s5 | `clue_baux_prevenus` (facultatif) | Les Baux savaient | Le guide a parlé |
| 8 | ch4_s9 | `clue_sceau_corporation` (quittance chez Rostang) | Sceau inconnu | Matrice de la corporation, tenue par le syndic |
| 9 | ch5_s2 | `clue_ravisseurs_renseignes` | Roncelin : quelqu'un de Marseille | Début de la liste de suspects |
| 10 | ch5_s3 | `clue_provenance_argent` résolue ; `clue_guide_d_aurelien` résolue ; `clue_valet_vicomte` | Fausses pistes écartées (valet) ; argent et guide mènent à la corporation | |
| 11 | ch5_s4 | `clue_odeur_tan_alun`, `clue_sceau_corporation` résolues ; `clue_registre_corporation` | Preuves matérielles | |
| 11b | ch5_s4 | `clue_lettre_promesse_siege` | Lettre des Baux : promesse d'un siège | |
| 12 | ch5_s5 | `clue_temoin_ecuyer_felon`, `clue_raid_bien_renseigne`, `clue_ambition_consuls` (+ `clue_annexe_sceau_borgne` si possédé) résolues ; `mech_recoupement_carnet` | Recoupement : tout converge sur le syndic ; consuls écartés | `clue_aurelien_informateur` |
| 13 | ch5_s6 | `clue_aveux_aurelien` | Aveux ; mobile : siège aux consulats (ambition des métiers) | |

Fausses pistes assumées : **consuls** (`clue_ambition_consuls`), **valet du vicomte** (`clue_valet_vicomte`), **apothicaire** (aucun achat suspect, note de `clue_fiole_somnifere`), **Hugues des Baux lui-même** (accusation de la vicomté : motif des Baux, non l'informateur).

### 3.3 Autres fils
- **Constance** : `clue_madeleine_tanneuse` (ch1_s5) → résolu à la justice (ch5_s7).
- **Saltimbanques** : `clue_mission_saltimbanques` reste ouvert (doute volontaire), seule allusion en `epilogue_s5`.
- **Nedjm** : `clue_nedjm_bateleur_accuse` (ch2_s4) → `clue_secret_nedjm_poudre` (ch3_s4) → incendie (ch4_s7).
- **Hugues des Baux** : `clue_hugues_baux_malade` (ch3_s3) → diagnostic (ch4_s2) → `clue_revendication_baralle` (ch4_s2) → `clue_accusation_vicomte` (ch4_s5) → réfutée (ch4_s8).

## 4. Courbe de niveau attendue (indicative, à calibrer par `rpg-systems`)

Niveaux du héros ; les compagnons recrutés rejoignent à (niveau moyen − 1) pour ne pas pénaliser le joueur.

| Chapitre | Entrée | Sortie sans annexe | Sortie avec annexe/camp | Pic de difficulté | Boss / mini-boss |
|---|---|---|---|---|---|
| ch1 | 1 | 3 | 3 | Combat de la ruelle (tutoriel, facile) | — |
| ch2 | 3 | 5 | 6 | Tanneries ; **annexe : Borgne (niveau 6 conseillé)** | Borgne de Gênes (facultatif) |
| ch3 | 5 (6) | 7 | 9 | Camp d'écorcheurs (conseillé niveau 7) | Chef des écorcheurs (facultatif) |
| ch4 | 7 (9) | 11 | 12 | Rostang ; incendie minuté | Rostang des Baux (niveau 11-12) |
| ch5 | 11 (12) | 13 | 14 | Aurélien en deux phases | Aurélien (niveau 13) |
| epilogue | 13 (14) | idem | idem | aucun | — |

Le chapitre 4 est le **sommet** du jeu ; le ch5 est un finale d'enquête, légèrement plus facile en combat que le ch4. Toute la trame principale est jouable **sans annexe ni camp** (courbe « sans annexe » = référence).

Or indicatif (deniers) : départ 20 ; sortie ch1 environ 150 (bourse 100 comprise) ; sortie ch2 environ 250 de plus (hors annexe, +300 avec) ; sortie ch3 environ 400 en cumulé libre (achats d'équipement et de déguisements déduits) ; ch4 : pas de boutique, butin ; ch5 : récompense du vicomte en fin de chapitre [adaptation].

## 5. Durée estimée et équilibre des piliers

| Chapitre | Durée (min) | Exploration | Combats | Enquête / dialogue |
|---|---|---|---|---|
| ch1 | 45-60 | 35 % | 20 % | 45 % |
| ch2 | 80-100 (+25-30 annexe) | 30 % | 30 % | 40 % |
| ch3 | 50-70 (+15 camp) | 50 % | 35 % | 15 % |
| ch4 | 90-110 | 30 % | 35 % | 35 % |
| ch5 | 60-75 | 15 % | 30 % | 55 % |
| epilogue | 10-15 | 40 % | 0 % | 60 % |
| **Total** | **5 h 40 à 7 h 10** (+ 40-45 min d'annexes) | ~33 % | ~30 % | ~37 % |

Les mini-jeux (spectacle, archerie) comptent dans l'exploration. Pic de combats ch3-ch4 ; jeu plus « enquête-narratif » que Dragon Quest classique (risque noté en variante A).

## 6. Annexes facultatives

### 6.1 Caves des contrebandiers + Borgne de Gênes (ch2_s7 à ch2_s9) [invention du dossier d'origine]
- **Déblocage** : après ch2_s4 (les 7 recrutés) via une rumeur du *Sanglier Borgne* (`flag_annexe_caves_debloquee`). Disponible jusqu'au départ de Marseille (`flag_depart_marseille`), puis **rouverte** au ch5_s1 à ch5_s4 (jamais définitivement manquable).
- **Contenu** : entrepôt (énigme : clé du contremaître ou levier d'Anna), caves sur deux niveaux, combats aléatoires, quai souterrain, mini-boss Borgne de Gênes avec deux mercenaires.
- **Récompenses** : `item_epee_longue` (Guilhem), `item_arc_renforce` (Locksley), `item_parchemin_scelle` (réemploi, support du reçu), expérience et deniers (~300), `clue_annexe_sceau_borgne` (bonus).
- **Ne bloque rien** : aucun objet de trame, aucun drapeau requis par ch3-ch5, aucun indice obligatoire. Le Borgne n'est plus lié à l'évacuation de Roncelin ni à la Ville Haute.
- **Point à valider** : l'indice bonus `clue_annexe_sceau_borgne` relie l'annexe à la corporation des tanneurs [invention] ; s'il est refusé, l'annexe n'introduit aucun indice.

### 6.2 Camp d'écorcheurs (ch3_s4, ch3_s5)
« Facultatif mais conseillé » (bible) : sert à monter de niveau avant les Baux. Il porte pourtant deux indices de trame (`clue_insigne_baux_ecorcheur`, `clue_provenance_argent`). Pour ne rien bloquer : **ch3_s4 (entrée par la palissade, tente de commandement et coffre) est obligatoire** (démonstration de la poudre, indices de trame) ; **ch3_s5 (le chef des écorcheurs, mini-boss) est le seul volet facultatif** et ne porte aucun indice. Voir `ch3/chapter.md`.

### 6.3 Autres bonus sans impact
Spectacle réussi (`flag_spectacle_reussi`), `clue_baux_prevenus`, quêtes de rumeurs en Ville Basse.

## 7. Points de sauvegarde majeurs

| id | Moment |
|---|---|
| `sv_ch1_serment` | Fin ch1, ouverture de la Ville Basse |
| `sv_ch2_taverne` | Repos libre en Ville Basse |
| `sv_ch2_conseil` | Fin ch2, avant le départ |
| `sv_ch3_auberge`, `sv_ch3_village` | Étapes de route |
| `sv_ch3_pied_des_baux` | Dernier retour possible avant le château |
| `sv_ch4_apres_capture`, `sv_ch4_avant_rostang`, `sv_ch4_fin` | Jalons du château (pas de retour en arrière) |
| `sv_ch5_abbaye`, `sv_ch5_avant_tanneries`, `sv_ch5_fin` | Jalons du finale |
| `sv_epilogue_fin` | Fin du jeu |

## 8. Contrat inter-chapitres (ce qui doit être posé pour être utilisé plus tard)

| Élément | Posé | Réutilisé | Remarque |
|---|---|---|---|
| `item_cle_du_viguier` | ch1_s6 | ch5_s5 (cabinet, registre des portes) | Objet existant dans `data/` |
| `item_cle_atelier_madeleine` | ch2_s5 | ch5_s4 (porte vers le magasin de la corporation) | Le ch2 ne montre pas ce que cache la porte |
| `item_etoffe_des_baux` | ch1_s4 | ch5_s4 (comparaison) | Reste dans l'inventaire (objet de quête) |
| `item_fiole_somnifere` | ch1_s4 | ch4_s2 (comparaison, Averroès) | |
| `item_bourse_deniers_neufs` | ch3_s4 | ch5_s3 (changeur) | Dans le coffre du camp (obligatoire) |
| `item_deguisement_*` | ch3_s6 | ch4_s1 | Plus utilisées après ch4_s10 |
| `item_poudre_noire`, `item_feu_persan` | ch3_s4 | ch4_s7 | Stock reconstitué avant le château |
| `item_cle_donjon` | ch4_s6 | ch4_s8 | |
| `item_quittance_scellee` | ch4_s9 | ch5_s4, ch5_s5, ch5_s6 | Preuve présentée à Aurélien |
| `npc_guide_provence` | ch2_s6 | ch5_s3 | Parti en ch3_s6 ; réapparaît à Marseille |
| Hugues de Fer | ch1_s2 | quitte ch3_s7 ; capturé ch4_s5 ; réintègre ch4_s10 | Un compagnon absent ne parle pas |
| `flag_rostang_mort` | ch4_s9 | ch5_s2 | Rostang meurt (décision utilisateur) |

## 9. Règles transverses (ton, canon)
- **Madeleine hors-champ** (`decisions.md`) : jamais de description des violences ; au plus « violentée et tuée ». Constance parle de justice et de deuil.
- **Mobile d'Aurélien : tranché** (2026-12-15) : Mobile d'Aurélien : ambition des métiers dans la commune [adaptation ; le livre prime s'il donne un autre mobile, à vérifier] : les corporations pèsent dans la commune, Aurélien veut un siège aux consulats et un statut que Roncelin et les consuls lui refusent, et mise sur les Baux (financer les Baux trahit la ligne communale : les Marseillais les avaient écartés en 1193). Non retenus : monopole du tan, rivalité avec les Mont Laurier (ne pas les présenter comme mobile). Il n'est énoncé **qu'à partir de ch5_s4** (lettre) et surtout aux aveux (ch5_s6) ; avant, seul `clue_metiers_ecartes` (ch2_s6) le prépare sans lien apparent.
- **Aurélien n'est pas l'auteur du meurtre** ni du raid : il renseigne et finance. Rostang agit.
- **Bartoloméo et Anna** : le doute sur leur mission d'espions d'Innocent III est entretenu, jamais tranché.
- **Ton** : cape et d'épée (Dumas, Scott), textes courts, boîtes de dialogue rétro, ruses et fausses pistes.
- **Poudre noire** : toujours nommée « feu persan » en jeu ; anachronisme assumé [histoire : à vérifier].
- **Pendaison** : cadrage hors-champ (ombre, plan sur Constance).
- Nom propre de PNJ secondaire non attesté : **rôle seulement** (invention à valider).

## 9bis. Direction sonore (note seulement)
Palette générale : instruments acoustiques médiévaux (vielle à roue pour Guilhem et la taverne, luth, flûte, tambourin), chant grave pour l'abbaye, instruments d'Orient (oud, tombak, santur) pour Averroès et Nedjm, tarentelle pour les saltimbanques, cors graves pour les Baux. Détails par chapitre dans la section « Direction sonore » de chaque `chapter.md` ; chaque scène détaillée remplira le champ « Ambiance sonore » du gabarit `scene-sheet.md`. Rien n'est produit à ce stade.

## 10. Points ouverts transverses
1. Mobile d'Aurélien : tranché ; reste « le livre prime s'il diffère (à vérifier) ».
2. Sort de Rostang : **tranché, il meurt** ; Constance l'apprend en ch5_s2, sans jugement.
   - **Sous réserve de confirmation** : qui a tué Madeleine (Rostang selon la décision n°5 ; point en cours de clarification auprès de l'utilisateur).
3. « La tour » = maison de rendez-vous : tranché.
4. Devenir des compagnons à l'épilogue : propositions dans `epilogue/chapter.md`, à valider (le roman n'en dit rien de sûr).
5. Choix technique « équipes séparées » et boss de ch4 en solo ou duo : voir `ch4/chapter.md`.
6. Bible à mettre à jour sur demande explicite (`lieux.md` : Rue des Tanneurs, Porte des Tanneurs ; nouveaux PNJ) : non fait ici.
