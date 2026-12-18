---
status: approved
chapter: epilogue
title: Le Chant du Troubadour
source: factory/story/general/variant-A.md (épilogue) ; docs/bible/chapitres.md ; docs/bible/decisions.md ; registry.md
---

# Épilogue — Le Chant du Troubadour

Contrat pour `scene-designer` epilogue. Ids : `factory/story/general/registry.md`. Vue d'ensemble : `factory/story/general/overview.md`.

## Résumé narratif
Marseille respire. Le lendemain de la pendaison d'Aurélien, la bande se retrouve sur les quais puis à la taverne *Le Sanglier Borgne*. Guilhem chante à la vielle, Constance et Hugues disent leurs adieux, chacun annonce ce qu'il va faire. Guilhem part pour Toulouse avec Bartoloméo, son écuyer [Toulouse : roman, à vérifier] ; Locksley part avec Anna Maria vers l'Angleterre [décision du 2026-12-15]. Un clin d'œil annonce la suite, *Paris, 1199* [roman]. Le « retour triomphal » du dossier d'origine est abandonné (décision du 2026-12-15).

## Objectif joueur
Conclure : dernières conversations libres, chant final, adieux, départ. Aucune difficulté.

## État d'entrée
| Élément | Valeur |
|---|---|
| Compagnons | les sept |
| Niveau | 13 (14 avec annexes et camp) |
| Or | environ 700 (libre, plus d'usage) |
| Inventaire | libre |
| Indices | tous résolus sauf `clue_mission_saltimbanques` (ouvert par conception) |
| Drapeaux | `flag_ch5_termine`, `flag_aurelien_pendu`, `flag_choix_conscience_vu` |

## État de sortie
Fin de partie. Drapeaux posés : `flag_chant_epilogue_joue`, `flag_adieux_faits`, `flag_depart_toulouse`, `flag_jeu_termine`. Sauvegarde `sv_epilogue_fin`. Les compagnons : Guilhem (avec Bartoloméo) et Locksley (avec Anna Maria) partent ; les autres restent à Marseille, selon les propositions ci-dessous.

## Cartes et lieux utilisés
`loc_quais_vieux_port` (epilogue_s1, epilogue_s6), `loc_ville_basse`, `loc_taverne_sanglier_borgne` (epilogue_s2 à epilogue_s5).

## Scènes prévues (ordre de jeu)
| Id | Titre | But | Lieu | PNJ | Type | Groupe |
|---|---|---|---|---|---|---|
| `epilogue_s1` | Le lendemain sur les quais | Marseille après le drame ; badauds, rumeurs ; une réplique cosmétique selon `flag_choix_conscience_vu` | `loc_quais_vieux_port` | `npc_badaud_quais` | exploration / dialogue | Sept |
| `epilogue_s2` | La taverne | Retrouvailles ; Roncelin vient remercier ; ambiance de fête sobre | `loc_taverne_sanglier_borgne` | `npc_tavernier_sanglier`, `npc_roncelin` | dialogue | Sept |
| `epilogue_s3` | Le Chant du Troubadour | Guilhem chante à la vielle (`cin_epilogue_chant` ; option : petit mini-jeu de rythme, sans échec) | `loc_taverne_sanglier_borgne` | — | cinématique / mini-jeu facultatif | Sept |
| `epilogue_s4` | Les adieux de Constance et de Hugues | Constance remercie, évoque Madeleine sans détail ; Hugues, viguier, reste à son poste | `loc_taverne_sanglier_borgne` | `npc_constance` | dialogue | Sept |
| `epilogue_s5` | Chacun sa route | Devenir de chaque compagnon (propositions ci-dessous) ; allusion non conclusive aux saltimbanques ; `flag_adieux_faits` | `loc_taverne_sanglier_borgne` | — | dialogue | Sept |
| `epilogue_s6` | Vers Toulouse | Guilhem, Locksley, Bartoloméo et Anna quittent Marseille ; `cin_epilogue_depart` ; clin d'œil à *Paris, 1199* ; fin | `loc_quais_vieux_port` | `npc_badaud_quais` | cinématique | Guilhem, Locksley, Bartoloméo, Anna (les autres en ◐) |

## Devenir des compagnons : départs tranchés (`decisions.md`, 2026-12-15) ; reste [adaptation], à valider
| Compagnon | Proposition |
|---|---|
| `guilhem_d_ussel` | Part pour Toulouse rendre compte au comte, accompagné de Bartoloméo [roman, à vérifier]. |
| `robert_de_locksley` | Part avec Guilhem jusqu'à Toulouse [roman, à vérifier], puis vers l'Angleterre avec Anna Maria [décision 2026-12-15]. |
| `bartolomeo` | Devient l'écuyer de Guilhem [décision 2026-12-15]. |
| `anna_maria` | Part avec Locksley vers l'Angleterre [décision 2026-12-15]. Une lettre cachetée relance le doute sans conclure (`clue_mission_saltimbanques` reste ouvert). |
| `hugues_de_fer` | Reste viguier ; il sait désormais combien sa place est fragile. |
| `averroes` | Reste à Marseille auprès de Hugues, puis reprend sa route (à définir). |
| `nedjm_arslan` | Reste un temps à Marseille, ses « tours » désormais respectés (à définir). |
| `npc_constance` | Reprend l'atelier de sa famille ; les métiers attendent encore leur place à la commune (écho discret du mobile d'Aurélien, sans le justifier). |
| `npc_roncelin` | Garde son siège de vicomte ; [histoire] : il l'occupera jusqu'en 1209 (à vérifier). |

Contrainte : le sort de Célestin et de l'Ordre du Saint-Esprit n'est pas exploité (non trouvé).

## Combats prévus
Aucun.

## Indices du Carnet
- **Introduits** : aucun.
- **Résolus** : aucun (tout est résolu en ch5). `clue_mission_saltimbanques` : seule allusion, **sans résolution**.

## Mécaniques introduites
Aucune. Option : mini-jeu de rythme facultatif (reprise de `mech_spectacle`), non requis.

## Objets gagnés
Aucun requis. Option : souvenir symbolique (à définir par `scene-designer`, sans effet de jeu).

## Choix et branches
- Dialogues libres d'adieux ; réplique cosmétique de `flag_choix_conscience_vu`. Aucune branche de fin.

## Annexes facultatives
Aucune. Les annexes de ch2 ne sont plus accessibles.

## Cinématiques et sauvegardes
`cin_epilogue_chant` (epilogue_s3), `cin_epilogue_depart` (epilogue_s6). Sauvegarde : `sv_epilogue_fin`.

## Étiquettes de source
- [roman, à vérifier] : Guilhem part pour Toulouse ; suite *Paris, 1199*.
- [décision 2026-12-15] : Bartoloméo écuyer de Guilhem ; Locksley et Anna Maria partent vers l'Angleterre.
- [adaptation] : taverne, chant, adieux, devenir des compagnons.
- [histoire, à vérifier] : Roncelin vicomte jusqu'en 1209.
- [invention] : aucune notable.

## Direction sonore
*Note seulement ; les scènes détaillées noteront leur ambiance.*
- **Couleur générale** : mélancolie douce, retour des instruments du ch1 (vielle à roue, luth, flûte, tambourin) ; chant final de Guilhem à la vielle, voix seule puis reprise du chœur de la taverne.
- **Ambiances** : taverne (rires apaisés, chopes, feu) ; quais au matin (mer, mouettes).
- **Motifs** : un à un, les leitmotivs de chaque compagnon pendant les adieux ; départ : thème de route, clin d'œil musical à la suite *Paris, 1199*.

## Règles de ton
- Mélancolie douce et sobriété : on a perdu Madeleine, on a pendu un homme. Pas de triomphalisme.
- Madeleine : évoquée par Constance en deuil, sans détail.
- Humour léger de la bande.

## Points ouverts
- Devenir de chaque compagnon (propositions ci-dessus) : à valider.
- Option de mini-jeu de rythme pour le chant.
- Itinéraire exact de Locksley et Anna Maria (Toulouse puis Angleterre ?) : à régler par l'utilisateur.
- Madeleine : Rostang l'a tuée (décision confirmée le 2026-12-15) ; rien à trancher ici.
