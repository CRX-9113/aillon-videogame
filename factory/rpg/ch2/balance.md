---
status: proposed
chapter: ch2
title: Équilibrage — chapitre 2 (Ville Basse, Tanneries)
source: factory/rpg/ch1/balance.md (règles communes) ; factory/rpg/general/bestiaire.md ; factory/scenes/ch2/index.md ; factory/story/general/overview.md ; data/
---

# Équilibrage — chapitre 2

Étiquettes : **[adaptation]** = choix du jeu, **[invention]** = proposition chiffrée. Formules et table d'EXP : voir `factory/rpg/ch1/balance.md`. Toutes les valeurs sont des **[invention]**.

## Niveau attendu de l'équipe (début → fin)
| Moment | Équipe jouable | Niveau d'équipe |
|---|---|---|
| ch2_s1 | Guilhem, Hugues, Averroès | 3 |
| ch2_s2 | + Locksley (rejoint niv. 2) | 3 |
| ch2_s3 | + Bartolomeo, Anna (niv. 2) | 3-4 |
| ch2_s4 | + Nedjm (niv. 3) | 4 |
| ch2_s5-s6 | 7 compagnons, 4 actifs | 4 → **5** (≈ 340 EXP cumulées) |
| annexe s7-s9 | idem | → **6** (≈ 640 EXP) |

## Courbe XP / PV / PM
| Niv. | Guilhem | Hugues | Averroès | Locksley | Bartolomeo | Anna | Nedjm |
|---|---|---|---|---|---|---|---|
| 3 | 72/18/17/10/11 | 96/8/14/15/7 | 56/40/11/9/10 | 60/14/21/6/16 | 56/16/13/6/17 | 52/16/15/6/19 | 52/32/12/6/14 |
| 4 | 86/21/20/12/12 | 114/9/16/18/8 | 66/45/13/11/11 | 71/16/25/7/18 | 66/18/15/7/19 | 61/18/18/7/21 | 61/36/14/7/16 |
| 5 | 100/24/23/14/13 | 132/10/18/21/9 | 76/50/15/13/12 | 82/18/29/8/20 | 76/20/17/8/21 | 70/20/21/8/23 | 70/40/16/8/18 |
| 6 | 114/27/26/16/14 | 150/11/20/24/10 | 86/55/17/15/13 | 93/20/33/9/22 | 86/22/19/9/23 | 79/22/24/9/25 | 79/44/18/9/20 |

(PV / PM / Attaque / Défense / Agilité.)

## Ennemis (stats, comportement, récompenses)
| Ennemi | Niv. | PV | PM | Att. | Déf. | Agi. | Comportement | EXP | Deniers | Butin | Scène |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ruffian des bas-fonds | 3-4 | 30 | 0 | 19 | 5 | 7 | Par 3 ; focalise un héros ; vole des deniers (rendus) | 12 | 15 | Potion d'herbes (15 %) | s2, s3 |
| Fanatique du bûcher | 4 | 34 | 0 | 20 | 4 | 6 | Fuit à 0 PV (non létal) ; faible aux illusions | 15 | 10 | Torche de résine (20 %) | s4 |
| Homme de main | 4-5 | 40 | 0 | 20 | 7 | 8 | Vagues de 2-3 ; défense 1 tour sur 4 | 17 | 20 | Potion d'herbes (15 %) | s5 |
| Contrebandier génois (annexe) | 4-5 | 44 | 0 | 21 | 8 | 8 | Appelle un chien (1 fois) | 18 | 25 | Potion d'herbes (15 %) | s7, s8 |
| Chien de garde (annexe) | 4-5 | 28 | 0 | 21 | 3 | 15 | Agit en premier, saignement 30 % | 14 | 0 | — | s7, s8 |
| Mercenaire génois (annexe) | 5-6 | 52 | 0 | 24 | 12 | 6 | Garde (déf. ×2) 1 tour sur 3 | 26 | 35 | — | s8, s9 |
| Borgne de Gênes (mini-boss, annexe) | 6 | 190 | 0 | 30 | 12 | 9 | Escorté de 2 mercenaires ; vise Averroès ; se rend | 120 | 150 | Parchemin scellé (100 %) | s9 |

Rencontres aléatoires possibles : `chien_enrage`, `ruffian_bas_fonds` (placement `level`).

## Compétences introduites
| Compétence | Propriétaire | Scène | PM | Effet |
|---|---|---|---|---|
| Antidote d'Averroès | Averroès | s1 | 4 | Guérit poison, saignement, brûlure |
| Tir précis | Locksley | s2 | 4 | 1,5 × Att. − Déf., critique ×3 |
| Vol à la tire | Bartolomeo | s3 | 3 | Vole un objet (50 %) |
| Franchissement | Anna | s3 | 0 | Obstacles/leviers ; fuite garantie d'Anna |
| Illusion de bateleur | Nedjm | s4 | 8 | Étourdit tous les ennemis (50 %, 80 % sur fanatiques) |
| Estocade | Guilhem | s5 | 5 | 1,6 × Att. − Déf. |
| Provocation | Hugues | s5 | 2 | Attire les coups 2 tours |
| Diversion | Bartolomeo | s5 | 5 | Agilité ennemie −30 %, 3 tours |
| Croc-en-jambe | Anna | s5 | 4 | 0,8 × Att. − Déf., étourdit (60 %) |

Concentration de 4 compétences en s5 : palier volontaire avant les Tanneries ; si trop dense, décaler Diversion/Croc-en-jambe en s6 (conseil de guerre, entraînement) [à valider].

## Objets & économie (deniers gagnés vs dépensés)
- **Gains obligatoires ≈ 250 deniers** : ruffians (3 × 15 = 45 par combat, 1-2 combats ≈ 70), fanatiques (≈ 30), hommes de main (≈ 8 ennemis × 20 = 160). **Annexe : ≈ +300** (cohérent avec la scène 8).
- **Boutique s1** [invention] : Potion d'herbes 8, Antidote d'herbes 12 (`antidote_herbes`), Gambison matelassé 45 (`gambison_matelasse`, Déf. +3), Dague de marche 40 (`dague_de_marche`, Att. +3). Remplace les `item_eq_*` de l'index.
- Épée longue (Att. +6, Guilhem) et Arc renforcé (Att. +7, Locksley) : coffres des caves en annexe (s8). Sans annexe, Guilhem et Locksley restent sur leurs armes de départ : le chapitre suivant tolère les deux cas.
- Clés (`cle_atelier_madeleine` s5, `cle_contremaitre` s7), `parchemin_scelle` : objets de trame.
- Équilibre : entre 150 (fin ch1) et 250 gagnés, 3 gambisons (135) + 4 antidotes (48) + 6 potions (48) ≈ 230 : le joueur doit choisir.

## Durée d'un combat cible (tours)
| Combat (équipe de 4) | Niv. | Tours (attaques simples) | PV perdus |
|---|---|---|---|
| 3 ruffians | 3 | 3 | ≈ 18 sur 284 |
| Hommes de main (vague de 3) | 4 | 3 | ≈ 13 sur 337 |
| Borgne + 2 mercenaires | 6 | 7 | ≈ 120 sur 443 |

Les combats communs sont à la borne basse (3 tours) ; le Borgne est dans la cible 8-12 tours des boss si l'on compte la garde des mercenaires et le ciblage d'Averroès.

## Risques (pics de difficulté, snowball)
- **Snowball d'annexe** : avec s7-s9 (+ ≈ 300 EXP), l'équipe atteint le niveau 6-7 avant ch3, au-dessus de la courbe (5). Proposition : EXP réduite de 50 % si le niveau de l'équipe ≥ niveau de l'ennemi + 2 [invention].
- Pic réel : Borgne (cible Averroès, saignement) : prévoir antidotes et Provocation de Hugues.
- Ruffians par 3 avec vol de deniers : pression légère, deniers rendus à la victoire.
- Nedjm arrive niv. 3 (niveau moyen − 1) et reste sous-niveau tant que la réserve ne combat pas : l'EXP partagée à 50 % limite l'écart.

## Points ouverts
1. Placement des 4 compétences de s5 (voir ci-dessus).
2. Règle d'EXP dégressive contre le snowball d'annexe.
3. Les combats communs de ce chapitre sont courts (3 tours) : accepter, ou monter les PV ennemis d'environ 30 % (non fait ici, `data/enemies/` inchangé).
4. Plafond de 4 actifs dès s3 : confirmé ici comme règle de calcul (cf. `combat-plan.md`).
