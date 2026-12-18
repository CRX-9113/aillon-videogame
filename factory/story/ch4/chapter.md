---
status: approved
chapter: ch4
title: Le Château des Baux
source: factory/story/general/variant-A.md (beats 4.1 à 4.9) ; docs/bible/chapitres.md ; registry.md
---

# Chapitre 4 — Le Château des Baux

Contrat pour `scene-designer` ch4. Ids : `factory/story/general/registry.md`. Vue d'ensemble : `factory/story/general/overview.md`.

## Résumé narratif
Sous leurs identités d'emprunt, deux équipes entrent au château : l'équipe A (le « médecin » Averroès, Locksley, Nedjm) et l'équipe B (les saltimbanques Bartoloméo et Anna, plus Guilhem ménestrel). Averroès examine Hugues des Baux malade et rencontre Baralle [roman, à vérifier] ; les saltimbanques jouent dans la grande salle et repèrent les geôles ; Locksley gagne le concours d'archerie. Hugues de Fer, qui suivait en retrait, est capturé et accusé d'avoir « volé » la vicomté [roman]. Bartoloméo est capturé à son tour ; Guilhem explore seul. Nedjm et Averroès incendient la poudrière et libèrent Hugues et Bartoloméo [roman]. Guilhem libère Roncelin, affronte et vainc **Rostang des Baux**, auteur du raid, de l'enlèvement et du meurtre de Madeleine [décision utilisateur], puis la troupe s'enfuit.

## Objectif joueur
Infiltrer le château en équipes séparées, rassembler les indices sur place, déclencher l'incendie au bon moment, libérer Roncelin, vaincre Rostang et fuir avec tous les compagnons.

## État d'entrée
| Élément | Valeur |
|---|---|
| Compagnons dans l'équipe | six : `guilhem_d_ussel`, `averroes`, `robert_de_locksley`, `bartolomeo`, `anna_maria`, `nedjm_arslan` ; `hugues_de_fer` **en retrait** (hors carte, ne parle pas avant ch4_s5) |
| Niveau | 7 (8-9 si camp du ch3 fait) |
| Or | environ 400 ; pas de boutique au château |
| Inventaire | tenues `item_deguisement_*`, `item_poudre_noire`, `item_feu_persan`, `item_etoffe_des_baux`, `item_fiole_somnifere`, `item_insigne_des_baux`, `item_bourse_deniers_neufs`, `item_cle_atelier_madeleine`, `item_cle_du_viguier` |
| Indices ouverts | ceux de ch1 à ch3 non résolus (voir `ch3/chapter.md`) |
| Drapeaux | `flag_ch3_termine`, `flag_hugues_en_retrait`, `flag_deguisements_obtenus`, `flag_poudre_revelee`, `flag_vue_baux` |

## État de sortie
| Élément | Valeur |
|---|---|
| Compagnons | les sept réunis (`flag_hugues_reintegre`) + `npc_roncelin` escorté (non combattant) |
| Niveau | 11 (12 avec camp) |
| Or | environ 400 + butin du château |
| Inventaire | `item_quittance_scellee` ; tenues d'infiltration obsolètes ; poudre et feu persan consommés en partie |
| Indices ouverts | `clue_roncelin_recit_enlevement`, `clue_sceau_corporation`, `clue_baux_prevenus` (facultatif) + ceux de ch1-ch3 non résolus (`clue_raid_bien_renseigne`, `clue_temoin_ecuyer_felon`, `clue_odeur_tan_alun`, `clue_guide_d_aurelien`, `clue_metiers_ecartes`, `clue_provenance_argent`, `clue_ambition_consuls`, `clue_madeleine_tanneuse`) |
| Indices résolus | `clue_insigne_baux_ecorcheur`, `clue_fiole_somnifere`, `clue_hugues_baux_malade`, `clue_plan_chateau_rumeurs`, `clue_revendication_baralle`, `clue_faveur_hugues_baux`, `clue_plan_geoles`, `clue_secret_nedjm_poudre`, `clue_cellule_roncelin`, `clue_roncelin_prisonnier_baux`, `clue_accusation_vicomte`, `clue_temoignage_rostang`, `clue_plan_infiltration` |
| Drapeaux posés | voir `registry.md` §7 « Chapitre 4 » (dont `flag_roncelin_libere`, `flag_rostang_vaincu`, `flag_rostang_mort`, `flag_quittance_obtenue`, `flag_hugues_reintegre`, `flag_ch4_termine`) |
| Sauvegardes | `sv_ch4_apres_capture`, `sv_ch4_avant_rostang`, `sv_ch4_fin` |

## Cartes et lieux utilisés
`loc_chateau_baux_basse_cour`, `loc_chateau_baux_appartements`, `loc_chateau_baux_grande_salle`, `loc_chateau_baux_lices`, `loc_chateau_baux_salle_armes`, `loc_chateau_baux_etages`, `loc_chateau_baux_geoles`, `loc_chateau_baux_poudriere`, `loc_chateau_baux_donjon`, `loc_chateau_baux_remparts`.

## Mécanique centrale : équipes séparées (`mech_equipes_separees`, `mech_bascule_equipe`)
- **Équipe A (« médecin »)** : `averroes`, `robert_de_locksley`, `nedjm_arslan`.
- **Équipe B (« saltimbanques »)** : `bartolomeo`, `anna_maria`, `guilhem_d_ussel` (Guilhem ménestrel de la troupe).
- Hugues de Fer : ○ jusqu'à ch4_s5, ◐ captif ch4_s5 à ch4_s7, libéré ch4_s7, **réintègre l'équipe à ch4_s10**.
- La bascule est **scriptée par scène** (pas de bascule libre) : s1 (les deux), s2 A, s3 B, s4 A, s5 cinématique, s6 Guilhem seul (puis Anna rejoint A), s7 A + Anna, s8 Guilhem seul, s9 Guilhem puis Guilhem + Anna, s10 tous.
- Recommandation technique : les compagnons non contrôlés à un instant donné ne sont jamais en combat ; chaque équipe est un groupe de 3 combattants maximum (pas de réserve au château).

## Scènes prévues (ordre de jeu)
| Id | Titre | But | Lieu | PNJ | Type | Équipe |
|---|---|---|---|---|---|---|
| `ch4_s1` | L'entrée | Admis sans peine sous identités d'emprunt [roman] ; premières observations ; l'insigne des Baux porté par les gardes résout `clue_insigne_baux_ecorcheur` | `loc_chateau_baux_basse_cour` | `npc_intendant_baux`, `npc_serviteur_baux` | dialogue / exploration | A et B |
| `ch4_s2` | Le Sire malade | Consultation de Hugues des Baux ; rencontre de Baralle ; la pharmacie du Sire contient le mélange de la fiole | `loc_chateau_baux_appartements` | `npc_hugues_des_baux`, `npc_baralle` | enquête / dialogue | A |
| `ch4_s3` | Spectacle dans la grande salle | Mini-jeu de spectacle ; repérage des geôles | `loc_chateau_baux_grande_salle` | `npc_baralle`, `npc_serviteur_baux` | mini-jeu / dialogue | B |
| `ch4_s4` | Le concours d'archerie | Locksley contre le champion du Sire : mini-jeu puis duel en mini-jeu d'archerie ; faveur du Sire | `loc_chateau_baux_lices` | `npc_champion_archer_baux`, `npc_hugues_des_baux` | mini-jeu / combat | A |
| `ch4_s5` | La capture de Hugues de Fer | Hugues, arrivé en retrait, est reconnu et capturé ; accusation de « vol » de la vicomté ; Hugues quitte le groupe ; `sv_ch4_apres_capture` | `loc_chateau_baux_salle_armes` | `npc_hugues_des_baux`, `npc_baralle` | cinématique / dialogue | A (témoin caché) |
| `ch4_s6` | Les étages et les geôles | Bartoloméo capturé, Anna s'esquive ; Guilhem seul : gardes, sergent, clé du donjon ; il entend Hugues captif (geôles) qui lui dit où est Roncelin | `loc_chateau_baux_etages`, `loc_chateau_baux_geoles` | — (Hugues et Bartoloméo en ◐ captifs) | exploration / combat / infiltration | Guilhem seul ; Anna → A |
| `ch4_s7` | L'incendie | Poudrière : énigme de dosage / mèche ; incendie ; Hugues et Bartoloméo libérés | `loc_chateau_baux_poudriere`, `loc_chateau_baux_geoles` | — | exploration / énigme / combat | A + Anna |
| `ch4_s8` | La cellule de Roncelin | Guilhem, aidé par le chaos, ouvre le donjon et libère Roncelin ; récit partiel ; `sv_ch4_avant_rostang` | `loc_chateau_baux_etages`, `loc_chateau_baux_donjon` | `npc_roncelin` | exploration / dialogue | Guilhem seul |
| `ch4_s9` | Rostang des Baux | Boss ; fin de la cavalcade de Rostang ; quittance scellée dans son coffre | `loc_chateau_baux_donjon` | `npc_rostang_des_baux`, `npc_roncelin` | boss / cinématique | Guilhem, puis + Anna |
| `ch4_s10` | La fuite | Retrouvailles ; fuite par la basse-cour et les remparts ; Hugues réintègre ; `sv_ch4_fin` | `loc_chateau_baux_basse_cour`, `loc_chateau_baux_remparts` | `npc_roncelin`, `npc_baralle` (de loin) | exploration / combat | Les sept + Roncelin |

Notes de scène (contrat) :
- `ch4_s1` : Hugues de Fer n'est pas sur la carte. Les deux équipes entrent par la même porte mais se séparent aussitôt.
- `ch4_s2` : le diagnostic précis du Sire est laissé à `scene-designer` (« mal de langueur », fièvre, etc.) : aucune pathologie ne doit être présentée comme fait historique. Averroès reconnaît, dans le coffre à remèdes du Sire, le mélange jusquiame + opium de `item_fiole_somnifere` : le somnifère vient des Baux (`clue_fiole_somnifere` résolu). Baralle réclame ouvertement la vicomté (`clue_revendication_baralle`).
- `ch4_s3` : `flag_spectacle_reussi` n'a pas d'effet de trame (bonus : indulgence des gardes à ch4_s6). Le plan des geôles est mémorisé.
- `ch4_s4` : l'issue du concours est [roman, à vérifier] : ici le joueur **gagne** (reprise possible, aucun échec définitif) ; faveur accordée (`flag_faveur_baux`).
- `ch4_s5` : les Baux « ont percé les complicités » [roman] ; la cause est laissée ouverte (`clue_baux_prevenus`, facultatif : le guide d'Aurélien a parlé, révélé au ch5). Hugues des Baux accuse Hugues de Fer d'avoir « volé » la vicomté à Baralle. La faveur est retirée. Hugues de Fer passe ◐ captif (il ne peut plus agir ni être contrôlé jusqu'à ch4_s7).
- `ch4_s6` : Bartoloméo est pris ; Anna s'échappe par les toits. Guilhem repère la cellule de Roncelin (donjon, clé nécessaire) en parlant à Hugues à travers une grille ; le sergent des Baux détient `item_cle_donjon`.
- `ch4_s7` : l'équipe A (Averroès, Nedjm, Locksley en couverture) plus Anna se retrouvent ; usage du plan des geôles pour placer la charge ; `mech_incendie_minuteur` (dosage, mèche, minuteur indulgent) ; les explosions ouvrent les geôles ; Hugues et Bartoloméo sont libres. Locksley couvre depuis les murs. **`mech_poudre_exploration` interdite** dans la bibliothèque et l'armurerie de bois (lieux inflammables).
- `ch4_s8` : Roncelin, « homme faible, lâche » [roman], remercie, tremble, ne dit que le minimum : Rostang l'a enlevé, il a été drogué (cohérent avec `clue_fiole_somnifere`) ; il évite de parler de la maison et de ceux qui y étaient. **Hors-champ strict sur Madeleine** : il ne parle pas de ce qui lui est arrivé.
- `ch4_s9` : Rostang attend dans le donjon (il a un compte à régler avec « l'homme à la vielle »). Guilhem le reconnaît : son témoignage était exact (`clue_temoignage_rostang` résolu). **Anna arrive en cours de combat** et le duo termine le combat (voir « Points ouverts » : solo ou duo). Après le combat : coffre de Rostang, `item_quittance_scellee` (sceau inconnu : un couteau à écharner sur une peau tendue ; Guilhem ne le relie à rien). `clue_sceau_corporation` ouvert. Aucune allusion à Madeleine au-delà de « ce qu'il lui a fait » (hors-champ, formulation maximale : « violentée et tuée »).
- `ch4_s10` : le plan d'infiltration a tenu « à peu près » (`clue_plan_infiltration` résolu). Baralle voit la fuite de loin, Hugues des Baux est hors scène. Le sort ultérieur de Hugues des Baux n'est pas traité (à vérifier [roman]).

## Combats prévus
| Scène | Ennemis | Nature | Enseignement |
|---|---|---|---|
| `ch4_s4` | duel en mini-jeu d'archerie (`mech_archerie_concours`), pas de combat | obligatoire (reprise possible) | Locksley en vedette |
| `ch4_s6` | `enemy_garde_des_baux`, `enemy_archer_des_baux`, `enemy_sergent_des_baux` (élite, clé) | exploration solo, combats évitables en partie | Guilhem seul : gestion des ressources |
| `ch4_s7` | `enemy_garde_des_baux` (vagues courtes pendant l'énigme) | pression de minuteur | Coordination Nedjm / Averroès |
| `ch4_s9` | `enemy_rostang_des_baux` (boss, éventuellement soutenu par deux `enemy_garde_des_baux`) | **boss du château** | Pic de difficulté du jeu |
| `ch4_s10` | `enemy_garde_des_baux`, `enemy_archer_des_baux` | fuite, combats courts | Retour du groupe complet |

## Sort de Rostang : TRANCHÉ, il meurt (décision utilisateur du 2026-12-15)
- Rostang **meurt à la fin du chapitre** (`cin_ch4_fin_rostang`) : il tombe à la fin du duel ou dans l'effondrement du donjon en feu, c'est la fin de sa cavalcade. `flag_rostang_vaincu` et `flag_rostang_mort` sont **toujours posés** ; plus aucune branche « capturé ».
- **Conséquences** : pas de prisonnier noble à transporter dans la fuite (ch4_s10) ni de procès ; il ne peut pas révéler l'informateur de Marseille (il n'en connaît que l'emblème, d'où la quittance scellée) ; Constance apprend sa mort par récit de Guilhem ou lettre de Hugues (ch5_s2), sans jugement : **la justice qui lui reste à attendre concerne Aurélien** ; nourrit le cas de conscience de Guilhem (ch5_s7).
- État de sortie du ch4 : Rostang mort ; mort de Rostang **sans effet** sur l'accès à `item_quittance_scellee`.
- Sous réserve de confirmation : qui a tué Madeleine (Rostang selon la décision n°5 ; point en cours de clarification auprès de l'utilisateur). Si ce point change, seuls ch4_s9, ch5_s2 et ch5_s6 sont à revoir.

## Indices du Carnet
- **Introduits** : `clue_revendication_baralle` (ch4_s2) ; `clue_plan_geoles` (ch4_s3) ; `clue_faveur_hugues_baux` (ch4_s4) ; `clue_accusation_vicomte`, `clue_baux_prevenus` (ch4_s5) ; `clue_cellule_roncelin` (ch4_s6) ; `clue_roncelin_recit_enlevement` (ch4_s8) ; `clue_sceau_corporation` (ch4_s9).
- **Résolus** : `clue_insigne_baux_ecorcheur` (ch4_s1) ; `clue_fiole_somnifere`, `clue_hugues_baux_malade` (ch4_s2) ; `clue_plan_chateau_rumeurs` (ch4_s3) ; `clue_revendication_baralle`, `clue_faveur_hugues_baux` (ch4_s5) ; `clue_plan_geoles`, `clue_secret_nedjm_poudre` (ch4_s7) ; `clue_cellule_roncelin`, `clue_roncelin_prisonnier_baux`, `clue_accusation_vicomte` (ch4_s8) ; `clue_temoignage_rostang` (ch4_s9) ; `clue_plan_infiltration` (ch4_s10).
- Dormants posés ici : `clue_baux_prevenus`, `clue_sceau_corporation`.

## Mécaniques introduites
`mech_equipes_separees`, `mech_bascule_equipe` (ch4_s1) ; `mech_spectacle` (ch4_s3) ; `mech_archerie_concours` (ch4_s4) ; `mech_infiltration_solo` (ch4_s6) ; `mech_incendie_minuteur` (ch4_s7). Réutilisées : `mech_feu_persan`, `mech_poudre_exploration`, `mech_franchissement_anna`, `mech_deguisement`.

## Objets gagnés
`item_cle_donjon` (ch4_s6) ; `item_meche_lente` (ch4_s7) ; `item_quittance_scellee` (ch4_s9) ; butin de combat.

## Choix et branches
- Aucune branche de trame. Réussite du spectacle (bonus) ; concours reprenable.
- Choix éventuel (cosmétique) : épargner ou non des gardes en fuite (ch4_s10) sans effet.
- Branche écartée : capture de Rostang (décision : il meurt).

## Annexes facultatives
Aucune. Bonus : `flag_spectacle_reussi`, coffres du château, butin.

## Cinématiques et sauvegardes
`cin_ch4_capture_hugues` (ch4_s5), `cin_ch4_incendie` (ch4_s7), `cin_ch4_fin_rostang` (ch4_s9). Sauvegardes : `sv_ch4_apres_capture` (fin de ch4_s5), `sv_ch4_avant_rostang` (fin de ch4_s8), `sv_ch4_fin` (fin de ch4_s10). Aucun retour à Marseille possible dans ce chapitre.

## Étiquettes de source
- [roman] : accès sans difficulté du médecin et des saltimbanques ; maladie du Sire ; Baralle ; concours d'archerie (issue à vérifier) ; capture de Hugues de Fer ; Bartoloméo prisonnier ; incendie par Nedjm et Averroès ; Guilhem libère Roncelin ; Roncelin faible et lâche.
- [adaptation] : équipes séparées, bascule scriptée, mini-jeux (spectacle, archerie), énigme de poudre, boss Rostang (mort, tranché), duo Guilhem / Anna, escorte de Roncelin.
- [invention] : champion archer, sergent des Baux, `clue_baux_prevenus` (guide d'Aurélien), quittance scellée, pharmacie du Sire.
- Décision utilisateur : Rostang auteur du raid, de l'enlèvement et du meurtre (diverge de Wikipédia, à vérifier) ; hors-champ strict sur Madeleine.
- À vérifier : issue du concours, rôle de Baralle, poudre noire (« feu persan »).

## Direction sonore
*Note seulement ; les scènes détaillées noteront leur ambiance.*
- **Couleur générale** : thème des Baux (cors, cordes graves), tension croissante ; les deux équipes ont leurs motifs (A : oud et instruments d'Orient discrets ; B : tarentelle diégétique pendant le spectacle).
- **Ambiances** : basse-cour (animaux, forge, sentinelles), appartements du Sire (silence, toux, bougies), lices (fanfares, trompettes, foule), geôles (gouttes, chaînes), incendie (crépitements, percussions persanes, poutres).
- **Moments** : capture de Hugues (silence puis timbales) ; boss Rostang : tambour de guerre et sabots, **écho du motif de la cavalcade** du ch1 ; fuite : reprise accélérée de tous les motifs.

## Règles de ton
- **Madeleine hors-champ** : formulation maximale « violentée et tuée » ; pas de détail, pas de flash-back ; Roncelin n'en parle pas ; Guilhem et Rostang non plus au-delà de la mention rituelle.
- Hugues des Baux : malade, dangereux par sa rancune, non caricatural ; Baralle : froide, légitimiste.
- Rostang : cavalier cruel, arrogant ; combat à enjeu moral pour Guilhem (passé violent), sans complaisance.
- Rythme : alternance de séquences calmes (A) et tendues (B), montée vers l'incendie.

## Points ouverts
- Sous réserve de confirmation : qui a tué Madeleine (Rostang selon la décision n°5 ; en cours de clarification auprès de l'utilisateur).
- Boss en solo ou en duo Guilhem + Anna : recommandation duo (le *Chant de vielle* est un buff d'équipe) ; à arbitrer avec `rpg-systems`.
- Technique : bascule d'équipes et état de chaque groupe (`rpg-systems`, `level-designer`).
- Devenir de Hugues des Baux et de Baralle : non traité.
- Diagnostic du Sire : à définir sans prétention historique.
