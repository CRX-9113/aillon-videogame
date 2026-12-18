---
status: approved
chapter: ch5
title: La Vérité de Marseille
source: factory/story/general/variant-A.md (beats 5.1 à 5.5) ; docs/bible/decisions.md (mobile d'Aurélien tranché) ; registry.md
---

# Chapitre 5 — La Vérité de Marseille

Contrat pour `scene-designer` ch5. Ids : `factory/story/general/registry.md`. Vue d'ensemble : `factory/story/general/overview.md`.

## Résumé narratif
De retour à Marseille avec Roncelin sain et sauf mais évasif, la troupe doit répondre aux consuls et à l'évêque [roman, rôle détaillé non trouvé]. À Saint-Victor, Roncelin finit par admettre que les ravisseurs étaient renseignés de l'intérieur ; Constance apprend la fin de Rostang. L'enquête recoupe l'origine de l'argent (deniers neufs, changeur), le guide d'Aurélien, le valet écarté, puis fouille les Tanneries : étoffes stockées, registre de la corporation, sceau, lettre des Baux. Le recoupement du Carnet désigne **Aurélien, syndic des tanneurs, complice et financeur des Baux** (il n'est pas l'auteur du meurtre) [décision utilisateur ; Wikipédia le dit meurtrier : à vérifier]. Confrontation aux Tanneries, aveux, boss en deux phases, cas de conscience de Guilhem, pendaison d'Aurélien [roman] ; Constance assiste à la conclusion.

**Mobile d'Aurélien (tranché le 2026-12-15) : ambition des métiers dans la commune [adaptation ; le livre prime s'il donne un autre mobile, à vérifier].** Les corporations pèsent dans la commune ; Aurélien veut un siège aux consulats et un statut que Roncelin et les consuls lui refusent ; il mise sur les Baux (financer les Baux trahit la ligne communale : les Marseillais les avaient écartés en 1193 [histoire, à vérifier]). Non retenus : monopole du tan, rivalité avec les Mont Laurier (ne pas les évoquer comme mobile).

## Objectif joueur
Reconstituer, par le Carnet, QUI a renseigné et financé les Baux ; démasquer Aurélien avec des preuves ; le vaincre ; clore la quête de justice de Constance.

## État d'entrée
| Élément | Valeur |
|---|---|
| Compagnons | les sept + `npc_roncelin` (escorté) |
| Niveau | 11 (12 avec camp) |
| Or | environ 400 |
| Inventaire | `item_quittance_scellee`, `item_etoffe_des_baux`, `item_fiole_somnifere` (périmée), `item_insigne_des_baux`, `item_bourse_deniers_neufs`, `item_cle_atelier_madeleine`, `item_cle_du_viguier` |
| Indices ouverts | `clue_raid_bien_renseigne`, `clue_temoin_ecuyer_felon`, `clue_odeur_tan_alun`, `clue_guide_d_aurelien`, `clue_metiers_ecartes`, `clue_provenance_argent`, `clue_ambition_consuls`, `clue_madeleine_tanneuse`, `clue_roncelin_recit_enlevement`, `clue_sceau_corporation`, `clue_baux_prevenus` (facultatif), `clue_mission_saltimbanques` (ouvert par conception) ; `clue_annexe_sceau_borgne` si l'annexe de ch2 a été faite |
| Drapeaux | `flag_ch4_termine`, `flag_roncelin_libere`, `flag_rostang_vaincu`, `flag_rostang_mort` (tranché), `flag_quittance_obtenue`, `flag_hugues_reintegre` |

## État de sortie
| Élément | Valeur |
|---|---|
| Compagnons | les sept |
| Niveau | 13 (14 avec annexes et camp) |
| Or | environ 400 + récompense du vicomte (indicative 300) |
| Inventaire | objets de quête de ch5 rendus ou archivés |
| Indices résolus | tous, sauf `clue_mission_saltimbanques` (ouvert par conception) |
| Drapeaux posés | `flag_retour_marseille`, `flag_consuls_rencontres`, `flag_roncelin_a_parle`, `flag_constance_informee_rostang`, `flag_ravisseurs_renseignes`, `flag_provenance_argent_resolue`, `flag_guide_interroge`, `flag_valet_ecarte`, `flag_magasin_corporation_fouille`, `flag_registre_portes_lu`, `flag_recoupement_termine`, `flag_aurelien_demasque`, `flag_aurelien_vaincu`, `flag_choix_conscience_vu`, `flag_aurelien_pendu`, `flag_ch5_termine` |
| Sauvegardes | `sv_ch5_abbaye`, `sv_ch5_avant_tanneries`, `sv_ch5_fin` |

## Cartes et lieux utilisés
`loc_hotel_viguier`, `loc_abbaye_saint_victor`, `loc_ville_basse`, `loc_taverne_sanglier_borgne`, `loc_apothicaire_ville_basse`, `loc_rue_tanneurs`, `loc_tanneries`, `loc_place_du_port` (zone de `loc_quais_vieux_port`). Annexe de ch2 rouverte (ch5_s1 à ch5_s4).

## Scènes prévues (ordre de jeu)
| Id | Titre | But | Lieu | PNJ | Type | Groupe |
|---|---|---|---|---|---|---|
| `ch5_s1` | Les comptes de Marseille | Retour de Roncelin ; consuls et évêque exigent des comptes ; Roncelin évasif ; annexe rouverte | `loc_hotel_viguier` | `npc_roncelin`, `npc_consul_delegue`, `npc_eveque_delegue` | cinématique / dialogue | Sept |
| `ch5_s2` | Le récit de Roncelin | Roncelin admet que les ravisseurs étaient renseignés ; liste de ceux qui connaissaient la maison ; Constance apprend la fin de Rostang ; `sv_ch5_abbaye` | `loc_abbaye_saint_victor` | `npc_roncelin`, `npc_prieur_saint_victor`, `npc_constance` | enquête / dialogue | Sept |
| `ch5_s3` | L'argent et le guide | Changeur (deniers neufs), guide retrouvé, valet écarté, apothicaire | `loc_ville_basse`, `loc_taverne_sanglier_borgne`, `loc_apothicaire_ville_basse` | `npc_changeur_ville_basse`, `npc_guide_provence`, `npc_valet_roncelin`, `npc_apothicaire`, `npc_tavernier_sanglier` | enquête / exploration / combat éventuel | Sept |
| `ch5_s4` | Les Tanneries, de nuit | Second passage : atelier (clé de Constance), barrage levé, magasin de la corporation, bureau du syndic ; preuves | `loc_rue_tanneurs`, `loc_tanneries` | (Constance reste à l'extérieur) | exploration / combat / enquête | Sept |
| `ch5_s5` | Le recoupement | Cabinet du viguier ; `mech_recoupement_carnet` : écarter consuls, valet, Baux seuls ; désigner Aurélien ; `sv_ch5_avant_tanneries` | `loc_hotel_viguier` | `npc_constance` (peut assister) | enquête | Sept |
| `ch5_s6` | La confrontation | Aurélien démasqué ; aveux ; boss en deux phases ; arrestation | `loc_tanneries` | `npc_aurelien`, `npc_constance` | dialogue / boss | Sept + Constance |
| `ch5_s7` | Justice sur le port | Cas de conscience de Guilhem ; condamnation et pendaison (hors-champ) ; Constance ; Roncelin remercie ; `sv_ch5_fin` | `loc_place_du_port` | `npc_aurelien`, `npc_constance`, `npc_roncelin`, `npc_consul_delegue` | dialogue / cinématique | Sept |

Notes de scène (contrat) :
- `ch5_s1` : Roncelin, faible et lâche [roman], reste « évasif » : il craint ce qu'il devrait avouer. Les délégués des consuls et de l'évêque exigent des comptes sur sa disparition ; `clue_ambition_consuls` revient (ils étaient prêts à gouverner seuls) sans preuve contre eux.
- `ch5_s2` : Roncelin dit que les ravisseurs savaient l'heure, la porte dérobée et l'absence des gardes : quelqu'un de Marseille les a renseignés (`clue_ravisseurs_renseignes`, `clue_raid_bien_renseigne` résolu). Il cite les gens qui connaissaient la maison : son valet, Hugues de Fer, un consul, le prieur, **le syndic des tanneurs (protecteur de la famille de Madeleine)**, parmi d'autres : liste de suspects, **Aurélien n'est pas mis en avant**. Constance apprend la **mort** de Rostang par le récit de Guilhem (ou une lettre de Hugues) : pas de jugement, la justice restante passe par Aurélien : `flag_constance_informee_rostang`. Hors-champ strict.
- `ch5_s3` : le **changeur** reconnaît dans `item_bourse_deniers_neufs` un lot de deniers de Marseille récemment frappés, déposé par la corporation des tanneurs (`clue_provenance_argent` résolu). Le **guide** (Taverne ou Ville Basse) avoue qu'il rendait compte à Aurélien « pour la sécurité de la troupe » (`clue_guide_d_aurelien` résolu, `clue_baux_prevenus` résolu s'il a été ouvert). Le **valet** était drogué la nuit du raid : hors de cause (`clue_valet_vicomte`). L'**apothicaire** n'a vendu aucun opium suspect (note de `clue_fiole_somnifere`). Combat éventuel : hommes de main d'Aurélien chargés de gêner l'enquête (`enemy_homme_corporation_aguerri`). L'annexe de ch2 reste accessible jusqu'à ch5_s4.
- `ch5_s4` : le barrage de la porte intérieure est levé avec l'autorité de Hugues (`mech_acces_officiel`) et la clé de Constance l'ouvre. Dans le **magasin de la corporation** : étoffes stockées à l'odeur de tan et d'alun, les mêmes tissus aux armes des Baux (`clue_odeur_tan_alun` résolu, comparaison avec `item_etoffe_des_baux`) ; la **matrice de sceau** de la corporation correspond à `item_quittance_scellee` (`clue_sceau_corporation` résolu) ; `item_registre_corporation` (retrait de deniers neufs avant le raid, `clue_registre_corporation`). Dans le **bureau du syndic** : `item_lettre_promesse_siege`, lettre des Baux promettant à Aurélien un siège aux consulats si Marseille bascule (`clue_lettre_promesse_siege`). Les hommes rencontrés sont les mêmes qu'au ch2 : visibles désormais comme « Hommes de la corporation ».
- `ch5_s5` : `item_cle_du_viguier` ouvre le cabinet : registre des portes, la clé de la **Porte des Tanneurs** est confiée au syndic (`clue_temoin_ecuyer_felon` résolu, `item_registre_portes_ville`, `flag_registre_portes_lu`). `mech_recoupement_carnet` : le joueur relie les indices (argent, guide, odeur, sceau, registre, porte, lettre) et écarte les fausses pistes (consuls : `clue_ambition_consuls` résolu ; valet ; Baux seuls ; apothicaire) ; `clue_annexe_sceau_borgne` éventuel ajoute une confirmation sans être requis. Résultat : `clue_aurelien_informateur`. Pas d'échec définitif : une mauvaise association est corrigée par un dialogue de Hugues ou d'Averroès.
- `ch5_s6` : Aurélien, d'abord cordial, est confronté aux preuves (quittance, registre, lettre, guide). Il **avoue avoir renseigné et financé les Baux** (habitudes du vicomte, accès à la maison de rendez-vous, argent de la corporation) mais **nie avoir tué Madeleine ou enlevé Roncelin** : « c'était l'affaire des Baux ». Son mobile (**ambition des métiers dans la commune** : siège aux consulats, statut refusé par Roncelin et les consuls, pari sur les Baux ; `clue_metiers_ecartes` et `clue_lettre_promesse_siege` résolus) est exprimé dans ses aveux **sans le justifier** : Constance et Guilhem le jugent. Constance est présente (non combattante) et ne l'écoute pas sans réagir. **Boss `mech_boss_deux_phases`** : phase 1 Aurélien (avec 2 hommes) ; à mi-vie il rappelle ses hommes ; phase 2 vagues d'`enemy_homme_corporation_aguerri` ; Aurélien est ensuite arrêté, désarmé (`clue_aurelien_informateur` et `clue_aveux_aurelien`).
- `ch5_s7` : jugement sommaire sous l'autorité de Hugues de Fer et des consuls (ironie : ceux qui lui refusaient un siège le condamnent) ; pendaison **hors-champ** (`cin_ch5_pendaison` : cadrage sur Constance et les visages, jamais le supplice). `mech_choix_conscience` : Guilhem, lié à son passé violent [roman, blog], répond à Constance (vengeance, loi, silence) ; **sans effet sur la fin**, seule une réplique cosmétique de l'épilogue en dépend (`flag_choix_conscience_vu`). `clue_madeleine_tanneuse` et `clue_aveux_aurelien` résolus. Roncelin remercie, récompense (or). La suite de la quête de Constance (justice rendue) est close.

## Combats prévus
| Scène | Ennemis | Nature | Enseignement |
|---|---|---|---|
| `ch5_s3` | `enemy_homme_corporation_aguerri` (éventuel, court) | facultatif / embuscade scriptée | Rappel du ch2 |
| `ch5_s4` | `enemy_homme_corporation_aguerri` (2 à 3 vagues) | obligatoire, mini-donjon (second passage) | Gestion de ressources avant le boss |
| `ch5_s6` | `enemy_aurelien` (phase 1 avec 2 `enemy_homme_corporation_aguerri`), puis vagues d'`enemy_homme_corporation_aguerri` (phase 2) | **boss final, 2 phases** | Test de l'équipe complète à 4 actifs |

## Indices du Carnet
- **Introduits** : `clue_ravisseurs_renseignes` (ch5_s2) ; `clue_valet_vicomte` (ch5_s3) ; `clue_registre_corporation`, `clue_lettre_promesse_siege` (ch5_s4) ; `clue_aurelien_informateur` (ch5_s5) ; `clue_aveux_aurelien` (ch5_s6).
- **Résolus** : `clue_roncelin_recit_enlevement`, `clue_raid_bien_renseigne` (ch5_s2) ; `clue_provenance_argent`, `clue_guide_d_aurelien`, `clue_baux_prevenus`, `clue_valet_vicomte` (ch5_s3) ; `clue_odeur_tan_alun`, `clue_sceau_corporation` (ch5_s4) ; `clue_ravisseurs_renseignes`, `clue_temoin_ecuyer_felon`, `clue_registre_corporation`, `clue_ambition_consuls`, `clue_annexe_sceau_borgne` (bonus) (ch5_s5) ; `clue_aurelien_informateur`, `clue_metiers_ecartes`, `clue_lettre_promesse_siege` (ch5_s6) ; `clue_madeleine_tanneuse`, `clue_aveux_aurelien` (ch5_s7).
- Resté ouvert par conception : `clue_mission_saltimbanques`.

## Mécaniques introduites
`mech_recoupement_carnet` (ch5_s5, annoncé en ch5_s3), `mech_boss_deux_phases` (ch5_s6), `mech_choix_conscience` (ch5_s7).

## Objets gagnés
`item_registre_corporation`, `item_lettre_promesse_siege` (ch5_s4) ; `item_registre_portes_ville` (ch5_s5) ; récompense en deniers (ch5_s7) ; butin de combat.

## Choix et branches
- `mech_choix_conscience` (ch5_s7) : trois réponses, **sans effet sur la fin** (réplique cosmétique en épilogue).
- Recoupement : tolérant, aucune erreur définitive.
- Branche non retenue : épargner Aurélien (le roman le fait pendre).

## Annexes facultatives
Annexe de ch2 (caves + Borgne) rouverte de ch5_s1 à ch5_s4 si elle n'a pas été faite ; son indice bonus `clue_annexe_sceau_borgne` corrobore le recoupement sans être requis.

## Cinématiques et sauvegardes
`cin_ch5_retour_roncelin` (ch5_s1), `cin_ch5_pendaison` (ch5_s7, hors-champ). Sauvegardes : `sv_ch5_abbaye` (fin ch5_s2), `sv_ch5_avant_tanneries` (fin ch5_s5, **avant la confrontation**), `sv_ch5_fin` (fin ch5_s7).

## Étiquettes de source
- [roman] : dénouement à Marseille ; Aurélien syndic des tanneurs, pendu ; aveux de plans ; cas de conscience de Guilhem ; solution « bien moins évidente qu'anticipée ».
- Décision utilisateur : Aurélien complice et financeur des Baux, non meurtrier ; Rostang agit ; Constance moteur ; mobile = ambition des métiers [adaptation].
- [adaptation] : recoupement du Carnet ; boss en deux phases ; enquête aux Tanneries ; condamnation par les consuls et Hugues.
- [invention] : changeur, registre de la corporation, lettre des Baux, matrice de sceau, registre des portes, guide qui rapporte.
- [histoire, à vérifier] : les Marseillais ont écarté les Baux en 1193 ; le terme « syndic » en 1198 est peut-être anachronique ; les corporations comme force politique en 1198 sont mal attestées.
- À vérifier : tout le dénouement (source faible : Wikipédia FR, blog).

## Direction sonore
*Note seulement ; les scènes détaillées noteront leur ambiance.*
- **Couleur générale** : retour à Marseille, thème de Guilhem assombri ; cordes pincées tendues pendant l'enquête.
- **Ambiances** : Saint-Victor (chant grave à voix d'hommes, plain-chant, échos de nef) ; Ville Basse (le vacarme du ch2, plus las) ; Tanneries de nuit (eau, cuves, pas feutrés).
- **Motifs** : motif d'Aurélien révélé à la confrontation (cordes graves) ; boss : thème martial urbain ; pendaison : silence, cloche, vent, **jamais le supplice** ; Constance : reprise de la flûte de deuil du ch1.

## Règles de ton
- **Madeleine hors-champ** ; Constance parle de justice et de deuil. La mention du meurtre reste « violentée et tuée » au plus.
- Aurélien : intelligent, calme, orgueilleux ; pas de monstre. Son mobile est exprimé comme une revendication politique, jamais comme une excuse du meurtre.
- Pendaison : jamais montrée.
- Dialogues de dénouement « à tiroirs » [roman, avis de lecteur] : aveux clairs, phrases courtes.

## Points ouverts
- Sous réserve de confirmation : qui a tué Madeleine (Rostang selon la décision n°5 ; en cours de clarification auprès de l'utilisateur).
- Rostang est mort (décision) : Constance apprend sa fin par récit, pas de jugement ; sa justice passe par Aurélien.
- Mobile d'Aurélien : [adaptation], « le livre prime s'il donne un autre mobile (à vérifier) ».
- Forme du jugement (consuls, viguier, délai) : à décider par `scene-designer`.
- Réplique cosmétique de l'épilogue selon `flag_choix_conscience_vu`.
- Récompense du vicomte : montant à calibrer par `rpg`.
