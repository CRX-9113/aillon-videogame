---
status: approved
chapter: ch4
title: Équilibrage — chapitre 4 (Château des Baux)
source: factory/rpg/ch1/balance.md (règles communes) ; factory/rpg/general/bestiaire.md ; factory/scenes/ch4/index.md ; factory/story/general/overview.md ; data/
---

# Équilibrage — chapitre 4

Étiquettes : **[adaptation]**, **[invention]**. Formules et table d'EXP : `factory/rpg/ch1/balance.md`. Toutes les valeurs sont des **[invention]**.

## Niveau attendu de l'équipe (début → fin)
| Moment | Équipe jouable | Niveau |
|---|---|---|
| ch4_s1-s3 | Équipe A (Averroès, Locksley, Nedjm) / B (Guilhem, Bartolomeo, Anna) ; pas de Hugues | 7-8 |
| ch4_s4 | Équipe A, duel d'archerie | 9 |
| ch4_s6 | Guilhem seul | 9 |
| ch4_s7 | Averroès, Locksley, Nedjm, Anna | 10 |
| ch4_s9 | Guilhem puis Guilhem + Anna : Rostang | **10-11 (11 recommandé)** |
| ch4_s10 | 7 réunis, 4 actifs ; Hugues revient au niveau moyen − 1 | **11** (≈ 3 400 EXP) ; 12 avec facultatifs |

Les EXP du chapitre sont partagées entre les membres présents ; la réserve reçoit 50 % (règle `combat-plan.md`).

## Courbe XP / PV / PM
| Niv. | Guilhem | Hugues | Averroès | Locksley | Bartolomeo | Anna | Nedjm |
|---|---|---|---|---|---|---|---|
| 8 | 142/33/32/20/16 | 186/13/24/30/12 | 106/65/21/19/15 | 115/24/41/11/26 | 106/26/23/11/27 | 97/26/30/11/29 | 97/52/22/11/24 |
| 10 | 170/39/38/24/18 | 222/15/28/36/14 | 126/75/25/23/17 | 137/28/49/13/30 | 126/30/27/13/31 | 115/30/36/13/33 | 115/60/26/13/28 |
| 11 | 184/42/41/26/19 | 240/16/30/39/15 | 136/80/27/25/18 | 148/30/53/14/32 | 136/32/29/14/33 | 124/32/39/14/35 | 124/64/28/14/30 |
| 12 | 198/45/44/28/20 | 258/17/32/42/16 | 146/85/29/27/19 | 159/32/57/15/34 | 146/34/31/15/35 | 133/34/42/15/37 | 133/68/30/15/32 |

(PV / PM / Attaque / Défense / Agilité.)

## Ennemis (stats, comportement, récompenses)
| Ennemi | Niv. | PV | PM | Att. | Déf. | Agi. | Comportement | EXP | Deniers | Butin | Scène |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Garde des Baux | 8-9 | 72 | 0 | 36 | 18 | 9 | Garde ×1,5 si un allié tombe ; appelle du renfort (1 fois) | 48 | 55 | — | s1, s3, s6, s7, s9 |
| Archer des Baux | 8-9 | 54 | 0 | 40 | 10 | 15 | Arrière-ligne ; vise le soigneur | 52 | 55 | — | s6, s7, s10 |
| Sergent des Baux | 9-10 | 120 | 0 | 44 | 20 | 11 | Cri (Courage) ; renfort sous 50 % ; vise le tank | 90 | 100 | Potion d'herbes (30 %) | s6, s7, s10 |
| Pilleur d'incendie | 10-11 | 66 | 0 | 42 | 12 | 14 | Torche (Enflammé) sur l'équipe tous les 3 tours | 62 | 60 | Résine inflammable (30 %) | s7 |
| Champion archer des Baux (mini-boss, duel en mini-jeu) | 10 | 210 | 0 | 50 | 14 | 20 | Duel joué en mini-jeu d'archerie (décision 7) ; fiche de repli | 150 | 120 | Carquois de champion (100 %) | s4 |
| Rostang des Baux (boss, 3 phases) | 12 | 480 | 0 | 56 | 24 | 16 | Chevauchée, duel, rage dans les flammes (incendie minuté) | 900 | 500 | Gantelet des Baux (100 %) | s9 |

## Compétences introduites
| Compétence | Propriétaire | Scène | PM | Effet |
|---|---|---|---|---|
| Grand onguent | Averroès | s2 | 18 | Soigne toute l'équipe (25 PV + 3 × Att.) |
| Ballade apaisante | Guilhem | s3 | 14 | Soigne toute l'équipe (20 PV + 2 × Att.) |
| Fumée persane | Nedjm | s7 | 12 | Fuite garantie (sauf boss) / passage furtif |

Aucune compétence offensive nouvelle : l'enjeu du chapitre est l'**endurance** sans boutique.

## Objets & économie (deniers gagnés vs dépensés)
- **Aucun achat au château** (rien n'est vendu, ch4_s1). **Marchand ambulant** avant la montée (ch3_s7, décision validée) : stock reconduit du village sans les épées, Potion d'herbes 8, Baume d'herbes 35, Flèche empoisonnée 15, Résine inflammable 20, Cotte de mailles 160 (1 exemplaire) [invention]. Les ≈ 1 400 deniers de combats s'accumulent pour ch5 ; soins via Grand onguent / Ballade, butins de potions (15-30 %) et réserves de ch3_s6.
- **Objets de trame créés** : `cle_donjon` (s6), `meche_lente` (s7), `quittance_scellee` (s9) ; `poudre_noire`, `feu_persan` consommés partiellement en s7 ; déguisements utilisés en s1.
- **Butins d'équipement** : `carquois_de_champion` (Locksley, Att. +8, Agi. +3), `gantelet_des_baux` (Guilhem ou Hugues, Att. +6, Déf. +8).
- `resine_inflammable` (pilleurs) : alimente le feu persan.

## Durée d'un combat cible (tours)
| Combat | Niv. | Tours (attaques simples) | Remarque |
|---|---|---|---|
| 2 gardes des Baux (équipe A) | 8 | 4 | ≈ 100 PV perdus sur 415 |
| Duel d'archerie (mini-jeu, s4) | 10 | — | Pas de combat : réussite au mini-jeu (Locksley, 3 volées puis duel) |
| Rostang, duo niv. 11-12, attaques simples | 11-12 | **13-15** | Défaite probable sans compétences |
| Rostang, duo avec Chant de vielle + Estocade | 12 | **≈ 6-8 + gardes de la phase 1** | Dans la cible 8-12 |

Calcul : Estocade de Guilhem (1,6 × 55 − 24 ≈ 64 avec Courage) + attaque d'Anna (≈ 28) ≈ 92 PV/tour sur 480 PV. Rostang inflige ≈ 28 à Guilhem et ≈ 41 à Anna par tour ; Ballade apaisante (≈ 108 PV pour toute l'équipe à 14 PM) compense.

## Risques (pics de difficulté, snowball)
- **Rostang** (sommet du jeu) : duo seulement, 331 PV cumulés ; Anna (133 PV à niv. 12) tombe en 3 coups. Prévoir un point de sauvegarde `sv_ch4_avant_rostang` et la possibilité d'arriver avec 4-5 baumes ; à confirmer que le niveau 11 est atteint (chemin obligatoire : 10-11).
- **Guilhem seul** (s6, s8, début de s9) : au plus 1-2 ennemis par rencontre, sinon pic injuste ; le sergent (44 Att. vs Déf. 24 = 20 dégâts) est supportable.
- **Incendie minuté** (s7, phase 3 de Rostang) : compteur visible ; Fumée persane sans effet sur les boss.
- **Champion archer** : duel joué en mini-jeu (décision validée) ; le risque de défaite porte sur le mini-jeu, pas sur les PV. Le repli en combat reste la fiche `champion_archer_baux`.
- Snowball faible : le marchand ambulant de ch3_s7 est le seul point d'achat du chapitre ; pas d'équipement hors butins.

## Points ouverts
1. Phases de Rostang : 3 (scène, bestiaire) vs 2 (`combat-plan.md`), déjà signalé ; balance suit 3 phases.
2. Duel d'archerie : combat de Locksley seul, combat d'équipe A ou mini-jeu ?
3. Équilibre du duo Guilhem + Anna ; réduire les PV de Rostang (480 → 420) ou faire arriver Anna plus tôt si les tests donnent plus de 12 tours.
4. Marchand ambulant avant le château : décidé (ch3_s7) ; à confirmer en playtest.
5. Pas de combat fort en s1, s2, s3, s8 : les EXP viennent des patrouilles de s6, s7 et du duel de s4 ; niveau 11 avant Rostang à vérifier sur playtest.
