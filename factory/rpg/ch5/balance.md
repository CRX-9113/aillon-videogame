---
status: proposed
chapter: ch5
title: Équilibrage — chapitre 5 (La vérité de Marseille)
source: factory/rpg/ch1/balance.md (règles communes) ; factory/rpg/general/bestiaire.md ; factory/scenes/ch5/index.md ; factory/story/general/overview.md ; data/
---

# Équilibrage — chapitre 5

Étiquettes : **[adaptation]**, **[invention]**. Formules et table d'EXP : `factory/rpg/ch1/balance.md`. Toutes les valeurs sont des **[invention]**. L'épilogue n'a aucun combat : pas de `balance.md` d'épilogue.

## Niveau attendu de l'équipe (début → fin)
| Moment | Équipe | Niveau |
|---|---|---|
| ch5_s1-s3 | 7 compagnons, 4 actifs | 11 |
| ch5_s4 (magasin de la corporation) | idem | 11-12 |
| ch5_s6 (Aurélien) | idem | **13** (≈ 4 600 EXP) |
| ch5_s7 | fin | 13-14 avec facultatifs (≈ 5 400) |

## Courbe XP / PV / PM
| Niv. | Guilhem | Hugues | Averroès | Locksley | Bartolomeo | Anna | Nedjm |
|---|---|---|---|---|---|---|---|
| 11 | 184/42/41/26/19 | 240/16/30/39/15 | 136/80/27/25/18 | 148/30/53/14/32 | 136/32/29/14/33 | 124/32/39/14/35 | 124/64/28/14/30 |
| 13 | 212/48/47/30/21 | 276/18/34/45/17 | 156/90/31/29/20 | 170/34/61/16/36 | 156/36/33/16/37 | 142/36/45/16/39 | 142/72/32/16/34 |
| 14 | 226/51/50/32/22 | 294/19/36/48/18 | 166/95/33/31/21 | 181/36/65/17/38 | 166/38/35/17/39 | 151/38/48/17/41 | 151/76/34/17/36 |

(PV / PM / Attaque / Défense / Agilité.)

## Ennemis (stats, comportement, récompenses)
| Ennemi | Niv. | PV | PM | Att. | Déf. | Agi. | Comportement | EXP | Deniers | Butin | Scène |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Homme de main aguerri | 11-12 | 88 | 0 | 42 | 22 | 13 | Vagues 2-3, garde 1 tour sur 4, protège Aurélien | 70 | 70 | Potion d'herbes (30 %) | s4, s6 |
| Bravo des Tanneries | 11-12 | 80 | 0 | 44 | 16 | 18 | Embuscade (tour d'avance), cible archère et soigneur, saignement 25 % | 75 | 80 | Résine inflammable (15 %) | s3, s4 |
| Aurélien (boss final, 2 phases) | 13 | 420 | 20 | 50 | 22 | 12 | Phase 1 : 2 hommes aguerris, couteau à écharner ; à 50 % rappelle ses hommes ; phase 2 : vagues puis Aurélien seul, déf. −30 % | 800 | 400 | Sceau du syndic (100 %) | s6 |

Aurélien ne meurt pas au combat (aveux à 0 PV) ; défaite = retour avant la scène.

## Compétences introduites
Aucune nouvelle compétence : les 7 compagnons ont leur kit complet (17 compétences, voir `data/skills/`). Le chapitre exige de **combiner** : Provocation de Hugues + Tir multiple de Locksley sur les vagues, Illusion de Nedjm et Chant de vielle sur Aurélien.

## Objets & économie (deniers gagnés vs dépensés)
- **Objets de trame** : `registre_corporation`, `lettre_promesse_siege` (s4), `registre_portes_ville` (s5), `sceau_du_syndic` (butin), `cle_atelier_madeleine`, `quittance_scellee`, `bourse_deniers_neufs`, `etoffe_des_baux`, `fiole_somnifere`, `insigne_des_baux` repris dans le Carnet (`mech_recoupement_carnet`).
- **Gains** ≈ 1 200 deniers (≈ 8 hommes aguerris × 70, bravos × 80, Aurélien 400). La ville redevient accessible : boutiques de ch2 et du village, avec Baume d'herbes 35 et stocks d'antidotes pour le boss final ; le joueur arrive avec ≈ 2 600 deniers cumulés non dépensés au château : aucune pression économique, **les deniers perdent leur valeur** [à traiter : équipement final ou don à Roncelin / aux pauvres, choix de conscience `mech_choix_conscience`].
- `cle_du_viguier` : sert au cabinet, `registre_portes_ville` y est lisible (s5).

## Durée d'un combat cible (tours)
| Combat | Niv. | Tours (attaques simples) |
|---|---|---|
| Vague de 3 hommes aguerris | 12 | 4 |
| Aurélien + 2 hommes aguerris (équipe de 4) | 13 | **8** ; 5-6 avec Chant de vielle et Tir précis |

Aurélien un peu plus facile que Rostang (équipe de 4 contre duo, 814 PV de groupe, Att. 50 contre 56) comme prévu par l'overview.

## Risques (pics de difficulté, snowball)
- Snowball sur le chapitre : l'équipe niv. 13 écrase les vagues (4 tours) ; accepter, le pic est la phase 2 d'Aurélien (vagues enchaînées sans soin) : prévoir un point de soin entre les phases [invention].
- Bravos : embuscade avec tour d'avance sur l'archère et le soigneur (Agilité 18 > 12) : pic précoce possible en s3 ; l'Analyse d'Averroès l'annonce.
- Écart de niveau de Hugues revenu en ch4_s10 (niveau moyen − 1) : sans souci à niv. 13, mais son équipement s'est figé : lui rendre un gantelet ou un gambison.

## Points ouverts
1. Phase 2 d'Aurélien : soin entre les phases ou non.
2. Usage final des deniers : voir ci-dessus.
3. `homme_corporation_aguerri` en remplacement d'`enemy_homme_corporation` (points ouverts du bestiaire) : confirmer avec `scenes`.
4. Référence obsolète à `commanditaire_final` dans l'index ch5 : à nettoyer par `scenes` (non modifié ici).
5. Pas de balance d'épilogue (aucun combat).
