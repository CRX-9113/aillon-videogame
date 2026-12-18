---
status: approved
chapter: ch1
title: L'Ombre sur le Port — index des scènes
source: factory/story/ch1/chapter.md ; factory/story/general/registry.md ; docs/bible/chapitres.md
---

# Chapitre 1 — Index des scènes

Toutes les fiches sont `status: proposed`. Granularité : 6 scènes (contrat de `factory/story/ch1/chapter.md`).

## Tableau des scènes et pistes musicales
Les pistes musicales sont toutes [invention] (notées seulement, rien n'est produit).

| Id | Titre | Lieu | Type | Combat | Piste musicale (idée) |
|---|---|---|---|---|---|
| [`ch1_s1`](scene-1.md) | L'arrivée du troubadour | `loc_quais_vieux_port` | exploration / cinématique | — | Thème de Guilhem à la vielle (≈ 60 bpm), puis boucle des quais vive (≈ 120 bpm, flûte, luth, tambourin) |
| [`ch1_s2`](scene-2.md) | Le Viguier et le Médecin de Damas | `loc_hotel_viguier` | dialogue / recrutement | — | Boucle d'intérieur (≈ 90 bpm, luth, cuivres graves, oud), thème d'urgence (≈ 130 bpm), fanfare de recrutement |
| [`ch1_s3`](scene-3.md) | Embuscade dans la ruelle | `loc_ruelle_embuscade` | combat tutoriel | 2 × `enemy_coupe_jarret_port` | Boucle de bataille (≈ 150 bpm, percussions, ostinato de vielle) |
| [`ch1_s4`](scene-4.md) | La maison de rendez-vous | `loc_maison_rdv_vicomte` | enquête | — | Bourdon grave quasi silencieux (≈ 50 bpm), aucune mélodie légère |
| [`ch1_s5`](scene-5.md) | Constance et le serment | `loc_rue_tanneurs` | dialogue | — | Thème de Constance : flûte de deuil (≈ 55 bpm) |
| [`ch1_s6`](scene-6.md) | Le serment des compagnons | `loc_hotel_viguier` (nuit) | dialogue / sauvegarde | — | Thème de Guilhem à plusieurs instruments (≈ 80 bpm), jingle de sauvegarde |

## Continuité
- **Compagnons** : Guilhem seul (s1) ; Hugues et Averroès recrutés en s2 ; trio ensuite.
- **Indices introduits** : s4 `clue_etoffe_des_baux`, `clue_fiole_somnifere`, `clue_ambition_consuls` ; s5 `clue_madeleine_tanneuse` ; s6 `clue_piste_ville_basse`, `clue_raid_bien_renseigne`.
- **Objets** : s4 `item_etoffe_des_baux`, `item_fiole_somnifere` ; s6 `item_bourse_du_viguier`, `item_cle_du_viguier`, 2 `item_potion_d_herbes`.
- **Réutilisation** : étoffe → ch2_s6, ch5_s4 ; fiole → ch4_s2 ; clé du viguier → cabinet, ch5_s5 ; `flag_cavalcade_vue` → ch2_s6 ; `flag_serment_constance` → ch5_s7.
- **Sauvegarde majeure** : `sv_ch1_serment` (s6).

## À créer
### Pour `rpg-systems`
- **Ennemis** : aucun nouveau. `enemy_coupe_jarret_port` existe mais ses stats sont à `null`.
- **Objets** : `item_etoffe_des_baux` (evidence), `item_fiole_somnifere` (evidence).
- **Compétences** : nom de la compétence de garde de Hugues (`mech_garde_hugues`) ; valeurs de `chant_de_vielle` et `onguent_d_ibn_rushd` (`mp_cost` à `null`).
- **Données à resynchroniser** : `joins: ch1.s2` des personnages ; `item_cle_du_viguier` à requalifier.

### Pour `level-designer`
- **Lieux** : `loc_maison_rdv_vicomte` (nouvelle petite carte), `loc_rue_tanneurs` (nouvelle), `loc_ruelle_embuscade` (petite carte).
- **Cartes existantes à confirmer** : `loc_quais_vieux_port`, `loc_hotel_viguier` (base : `data/levels/sandbox_hotel.json`).

## Points ouverts
1. **Statut de `chapter.md`** : son frontmatter est `proposed` alors que `state.json` indique `story: approved`. J'ai traité le contrat comme approuvé ; à vérifier.
2. **Qui a tué Madeleine** : Rostang selon la décision, mais en cours de clarification auprès de l'utilisateur. Rien ne l'établit dans ch1 ; Madeleine reste hors-champ (jamais décrite, aucun dialogue).
3. **Texte du garde (s2)** : adaptation de « enlèvement » en « attaque de la maison de plaisir » ; formulation à valider.
4. **Niveau 3 en fin de chapitre** : un seul combat (12 EXP) ; `rpg` doit ajuster courbe d'EXP ou ajouter des EXP de quête.
5. **Parenté Madeleine/Constance** : sources divergentes, à vérifier.
6. **Sauvegardes** : seule `sv_ch1_serment` est prévue ; faut-il d'autres points sûrs avant s6 ?
7. **Phrases ajoutées [invention]** (badaud, répliques de Hugues et Averroès sur le commanditaire, Constance, etc.) : mineures, à valider ; les dialogues canon de `chapitres.md` §7 sont repris tels quels.
8. **Musique** : toutes les ambiances sont des idées de direction sonore ([invention]), aucune référence à une œuvre existante ; les bpm sont indicatifs. Thèmes récurrents à valider : Guilhem (vielle), Constance (flûte de deuil), Averroès (oud), Hugues (cuivres graves).
9. **Registre des portes** (cabinet, s6) : à ne pas expliquer avant `ch5_s5`.
10. **Pas de modification de `state.json`** : à mettre à jour par l'orchestrateur.
