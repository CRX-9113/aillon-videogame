---
status: approved
chapter: ch1
title: L'Ombre sur le Port
source: factory/story/general/variant-A.md (beats 1.1 à 1.5) ; docs/bible/chapitres.md ; registry.md
---

# Chapitre 1 — L'Ombre sur le Port

Contrat pour `scene-designer` ch1. Ids : voir `factory/story/general/registry.md`. Vue d'ensemble : `factory/story/general/overview.md`.

## Résumé narratif
Marseille, 1198. Guilhem d'Ussel, chevalier troubadour envoyé par le comte de Toulouse [roman], accoste de nuit et croise sans la comprendre une cavalcade [invention]. Au matin, il apprend que la maison de rendez-vous du vicomte a été attaquée : des morts, dont Madeleine, et Roncelin introuvable [roman]. Le viguier Hugues de Fer, qui retrouve son vieil ami le médecin Averroès, enrôle Guilhem. Après une embuscade de coupe-jarrets (combat tutoriel), les trois inspectent la scène de crime : une étoffe aux armes des Baux serrée dans la main de Madeleine, jugée « trop évidente » [roman], une fiole de somnifère, l'ambition des consuls. Hugues annonce la mort de Madeleine à sa sœur Constance, qui demande justice. Le soir, serment des compagnons, bourse du viguier, ouverture de la Ville Basse.

## Objectif joueur
Prendre en main le jeu (exploration, dialogue, combat, Carnet), recruter Hugues et Averroès, enquêter sur la scène de crime, accepter la quête de justice de Constance, terminer le chapitre en ouvrant la Ville Basse.

## État d'entrée
| Élément | Valeur |
|---|---|
| Compagnons | Guilhem seul (`guilhem_d_ussel`) |
| Niveau | 1 |
| Or | 20 deniers [adaptation] |
| Inventaire | équipement de départ ; 2 `item_potion_d_herbes` |
| Indices connus | aucun |
| Drapeaux | aucun |

## État de sortie
| Élément | Valeur |
|---|---|
| Compagnons | `guilhem_d_ussel`, `hugues_de_fer`, `averroes` |
| Niveau | 3 |
| Or | environ 150 (100 de la bourse, 20 de départ, butin) |
| Inventaire | `item_potion_d_herbes` (2-4), `item_etoffe_des_baux`, `item_fiole_somnifere`, `item_cle_du_viguier` |
| Indices ouverts | `clue_etoffe_des_baux`, `clue_fiole_somnifere`, `clue_ambition_consuls`, `clue_madeleine_tanneuse`, `clue_piste_ville_basse`, `clue_raid_bien_renseigne` |
| Indices résolus | aucun |
| Drapeaux posés | `flag_cavalcade_vue`, `flag_hugues_recrute`, `flag_averroes_recrute`, `flag_tutoriel_combat_termine`, `flag_maison_rdv_inspectee`, `flag_etoffe_des_baux_obtenue`, `flag_constance_prevenue`, `flag_serment_constance`, `flag_bourse_recue`, `flag_ville_basse_ouverte`, `flag_ch1_termine` |
| Compétences | `chant_de_vielle`, `onguent_d_ibn_rushd` (ch1_s3), rôle `mech_garde_hugues` |
| Sauvegarde | `sv_ch1_serment` |

## Cartes et lieux utilisés
`loc_quais_vieux_port`, `loc_hotel_viguier` (= « maison de Hugues »), `loc_ruelle_embuscade`, `loc_maison_rdv_vicomte` (nouvelle, petite), `loc_rue_tanneurs`.

## Scènes prévues (ordre de jeu)
| Id | Titre | But | Lieu | PNJ | Type | Groupe |
|---|---|---|---|---|---|---|
| `ch1_s1` | L'arrivée du troubadour | Découvrir le port et ses rumeurs ; être orienté vers le viguier. `cin_ch1_ouverture` puis `cin_ch1_cavalcade` (flag `flag_cavalcade_vue`) | `loc_quais_vieux_port` | `npc_marchand_genois`, `npc_vieux_pecheur`, `npc_garde_port`, `npc_badaud_quais` | exploration / dialogue / cinématique | Guilhem |
| `ch1_s2` | Le Viguier et le Médecin de Damas | Retrouvailles Hugues / Averroès ; annonce de l'attaque ; accepter la quête (OUI/NON, le NON boucle avec humour) ; **recrutement** de Hugues et d'Averroès | `loc_hotel_viguier` | `npc_garde_viguier` | dialogue | Guilhem + Hugues + Averroès |
| `ch1_s3` | Embuscade dans la ruelle | Combat tutoriel : épée, `mech_chant_de_vielle`, `mech_onguent_ibn_rushd`, `mech_garde_hugues` | `loc_ruelle_embuscade` | — | combat | Trio |
| `ch1_s4` | La maison de rendez-vous | Inspecter la scène de crime ; premier usage du Carnet ; `mech_acces_officiel` (cordon de gardes), `mech_analyse_averroes` | `loc_maison_rdv_vicomte` | `npc_madeleine` (corps, aucun dialogue), `npc_envoye_consuls` | enquête | Trio |
| `ch1_s5` | Constance et le serment | Annoncer la mort de Madeleine à sa sœur ; elle demande de retrouver les meurtriers ; Guilhem promet | `loc_rue_tanneurs` | `npc_constance` | dialogue | Trio |
| `ch1_s6` | Le serment des compagnons | Conseil du soir ; témoignage du docker ; remarque de Hugues sur ceux qui savaient ; bourse, clé, sauvegarde ; Ville Basse ouverte | `loc_hotel_viguier` | `npc_docker` (amené par la garde), `npc_garde_viguier` | dialogue / exploration | Trio |

Notes de scène (contrat, pas de détail) :
- `ch1_s1` : le dialogue du marchand génois, du vieux pêcheur et du garde du port est celui du canon (`chapitres.md` §7, scène 1). Le pêcheur parle des écorcheurs et de la querelle vicomte/consuls. La cavalcade (`cin_ch1_cavalcade`) montre, de nuit depuis la nef, des cavaliers pressés et une silhouette chargée en travers d'une selle : Guilhem ne comprend pas et distingue brièvement un visage dans la lumière d'une torche. **Rien n'identifie Rostang à l'écran** : c'est Guilhem qui s'en souviendra au ch2_s6.
- `ch1_s2` : dialogue canon (Damas, Averroès « Ibn Rushd », garde essoufflé). Le garde annonce « des hommes armés ont forcé la retraite du vicomte cette nuit » : adaptation de « enlèvement » en « attaque de la maison de rendez-vous ».
- `ch1_s4` : Hugues ouvre l'accès (cordon, garde-chiourme). L'envoyé des consuls arrive et lâche sa phrase (« nous devrons bien assurer seuls le gouvernement »). L'étoffe est examinée par Averroès : il note une **odeur âcre, tenace** sans conclure (indice dormant, ne pas expliquer). La porte dérobée de la maison est visible mais l'inspection ne la commente pas encore.
- `ch1_s5` : lieu hors maison de Hugues ; la maison de Constance est vue de l'extérieur (l'atelier s'ouvrira au ch2_s5).
- `ch1_s6` : le docker apporte `clue_piste_ville_basse`. Hugues remarque que peu de gens connaissaient la maison et ses habitudes : `clue_raid_bien_renseigne` (porte dérobée non forcée). Hugues remet `item_bourse_du_viguier` (100 deniers) et `item_cle_du_viguier` (cabinet). Le cabinet contient 2 `item_potion_d_herbes` et un registre de portes que Guilhem ne lit pas (son contenu sert au ch5_s5, ne pas l'expliquer).

## Combats prévus
| Scène | Ennemis | Nature | Enseignement |
|---|---|---|---|
| `ch1_s3` | 2 × `enemy_coupe_jarret_port` (existant, stats `null`) | Combat obligatoire, facile | Menu Attaquer / Compétences / Objets / Fuir ; buff (Chant de vielle) ; soin (Onguent) |

Récompense indicative : 12 EXP et 18 deniers par compagnon [canon]. Aucun autre combat dans ce chapitre.

## Indices du Carnet
- **Introduits** : `clue_etoffe_des_baux`, `clue_fiole_somnifere`, `clue_ambition_consuls` (ch1_s4) ; `clue_madeleine_tanneuse` (ch1_s5) ; `clue_piste_ville_basse`, `clue_raid_bien_renseigne` (ch1_s6).
- **Résolus** : aucun (le chapitre ouvre les pistes). Résolutions futures : voir `registry.md` §6.

## Mécaniques introduites
`mech_combat_tour_par_tour`, `mech_chant_de_vielle`, `mech_onguent_ibn_rushd`, `mech_garde_hugues` (ch1_s3) ; `mech_carnet_enquete`, `mech_acces_officiel`, `mech_analyse_averroes` (ch1_s4) ; `mech_sauvegarde_carnet` (ch1_s6).

## Objets gagnés
`item_etoffe_des_baux`, `item_fiole_somnifere` (ch1_s4) ; `item_bourse_du_viguier`, `item_cle_du_viguier` (ch1_s6) ; butin de combat (deniers).

## Choix et branches
- OUI/NON à ch1_s2 (aucune branche : le NON insiste jusqu'au OUI).
- Aucune branche de trame. Ordre libre des PNJ des quais (ch1_s1), sortie bloquée tant que le garde du port n'a pas parlé.

## Annexes facultatives
Aucune. Bonus mineurs : cabinet du viguier (potions), rumeurs des quais.

## Cinématiques et sauvegardes
`cin_ch1_ouverture`, `cin_ch1_cavalcade` (ch1_s1). Sauvegarde majeure : `sv_ch1_serment` (ch1_s6).

## Étiquettes de source
- [roman] : arrivée de Guilhem envoyé du comte de Toulouse ; attaque de la maison de rendez-vous, cadavres, Madeleine, étoffe aux armes des Baux « trop évidente » ; Constance, tanneuse, demande justice.
- [adaptation] : maison de rendez-vous en petite carte ; l'étoffe est une **piste vraie** (décision utilisateur du 2026-12-15) ; Constance moteur émotionnel ; Hôtel du Viguier = maison de Hugues.
- [invention] : `cin_ch1_cavalcade` (fonde le témoignage de Guilhem) ; `clue_raid_bien_renseigne` (dormant) ; fiole de somnifère (invention du dossier d'origine conservée) ; odeur de tan et d'alun sur l'étoffe ; cabinet et registre des portes.
- À vérifier : « la tour » = maison de rendez-vous du vicomte (tranché le 2026-12-15) ; lien de parenté Madeleine/Constance (sources divergentes).

## Direction sonore
*Note seulement : aucun son n'est produit ici ; chaque scène détaillée remplira son champ « Ambiance sonore ».*
- **Couleur générale** : médiévale méditerranéenne, instruments acoustiques (vielle à roue, luth, flûte, tambourin), thème de Guilhem à la vielle à roue (motif court, mélancolique) qui revient à chaque scène clé.
- **Ambiances** : port (mer, mouettes, cordages, cris de marché, cloches) ; Hôtel du Viguier (feu de cheminée, pas sur dalles) ; ruelle (échos, eau qui goutte).
- **Motifs** : Averroès, oud et instruments d'Orient discrets ; Hugues, cuivres graves et sobres ; combat tutoriel : percussions vives (tambourin).
- **Maison de rendez-vous** : quasi-silence, bourdon grave, **aucune mélodie légère** (respect de Madeleine, hors-champ) ; Constance : flûte de deuil ; serment : reprise du thème de Guilhem à plusieurs instruments.

## Règles de ton
- **Madeleine hors-champ** : le corps n'est jamais décrit ; le Carnet dit « violentée et tuée » au plus ; aucun dialogue sur les violences ; Hugues et Constance parlent de deuil et de justice. Aucune image explicite (le corps peut être couvert d'un drap, hors cadrage).
- Ton cape et d'épée, phrases courtes, humour de Hugues et de Guilhem dans la première scène, gravité à partir de ch1_s4.
- Aucun nom propre pour les PNJ génériques.

## Points ouverts
- Sous réserve de confirmation : qui a tué Madeleine (Rostang selon la décision n°5 ; en cours de clarification auprès de l'utilisateur). Ne rien montrer qui l'établisse avant ch2_s6.
- Nom du docker, du garde : rôle seulement.
- Tutoriel de l'accès officiel (`mech_acces_officiel`) : forme à décider par `rpg`/`level`.
- `data/characters/` indique encore `joins: ch1.s2` pour Hugues et Averroès (format) : à resynchroniser.
