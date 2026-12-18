---
status: approved
chapter: ch3
title: Équilibrage — chapitre 3 (Routes de Provence)
source: factory/rpg/ch1/balance.md (règles communes) ; factory/rpg/general/bestiaire.md ; factory/scenes/ch3/index.md ; factory/story/general/overview.md ; data/
---

# Équilibrage — chapitre 3

Étiquettes : **[adaptation]**, **[invention]**. Formules et table d'EXP : `factory/rpg/ch1/balance.md`. Toutes les valeurs sont des **[invention]**.

## Niveau attendu de l'équipe (début → fin)
| Moment | Équipe | Niveau |
|---|---|---|
| ch3_s1 | 7 compagnons + guide (suiveur) | 5 (6 avec l'annexe ch2) |
| ch3_s4 (camp) | 7, 4 actifs | 6-7 |
| ch3_s5 (chef, facultatif) | idem | 7 conseillé |
| ch3_s7 (fin) | Hugues quitte l'équipe | **7-8** (≈ 1 030 EXP) ; 9 avec facultatifs (≈ 1 550) |

## Courbe XP / PV / PM
| Niv. | Guilhem | Hugues | Averroès | Locksley | Bartolomeo | Anna | Nedjm |
|---|---|---|---|---|---|---|---|
| 5 | 100/24/23/14/13 | 132/10/18/21/9 | 76/50/15/13/12 | 82/18/29/8/20 | 76/20/17/8/21 | 70/20/21/8/23 | 70/40/16/8/18 |
| 7 | 128/30/29/18/15 | 168/12/22/27/11 | 96/60/19/17/14 | 104/22/37/10/24 | 96/24/21/10/25 | 88/24/27/10/27 | 88/48/20/10/22 |
| 9 | 156/36/35/22/17 | 204/14/26/33/13 | 116/70/23/21/16 | 126/26/45/12/28 | 116/28/25/12/29 | 106/28/33/12/31 | 106/56/24/12/26 |

(PV / PM / Attaque / Défense / Agilité.) Hugues part en fin de s7 au niveau atteint ; il ne gagne plus d'EXP ensuite, retour en ch4_s10 au niveau moyen − 1.

## Ennemis (stats, comportement, récompenses)
| Ennemi | Niv. | PV | PM | Att. | Déf. | Agi. | Comportement | EXP | Deniers | Butin | Scène |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Loup de garrigue | 5-6 | 34 | 0 | 26 | 5 | 18 | Meute 2-4, hurle (1 fois), saignement 25 % | 20 | 0 | Peau de loup (30 %) | s2 |
| Sanglier de garrigue | 6 | 78 | 0 | 32 | 10 | 8 | Charge annoncée ×1,5 ; faible aux flèches | 34 | 0 | Viande de sanglier (50 %) | s2 |
| Pillard de route | 5-6 | 42 | 0 | 27 | 8 | 10 | Vole un objet (1 fois) | 24 | 30 | Potion d'herbes (20 %) | s2, s3 |
| Écorcheur | 6-7 | 50 | 0 | 29 | 10 | 10 | Fuit sous 25 % PV, protège l'archer | 30 | 36 | Potion d'herbes (20 %) | s2, s4 |
| Écorcheur archer | 6-7 | 36 | 0 | 31 | 6 | 14 | Arrière-ligne, poison 20 % | 32 | 36 | Flèche empoisonnée (25 %) | s4 |
| Chef des écorcheurs (mini-boss, facultatif) | 8 | 320 | 0 | 38 | 15 | 11 | 2 phases : duel ; à < 50 % renforts + Att. +15 % | 220 | 300 | Gantelets cloutés (100 %) | s5 |

## Compétences introduites
| Compétence | Propriétaire | Scène | PM | Effet |
|---|---|---|---|---|
| Lame de danseuse | Anna | s2 | 6 | 2 coups, 0,8 × Att. − Déf. chacun |
| Tir multiple | Locksley | s4 | 9 | 0,8 × Att. − Déf. sur tous les ennemis |
| Feu persan | Nedjm | s4 | 10 | 2 × Att. − Déf. (Feu) sur tous, brûlure 30 %, consomme 1 objet |
| Coup de bouclier | Hugues | s4 | 4 | 1,2 × Att. − Déf., étourdit 40 % |

`mech_feu_persan` : stock confié à Nedjm. Proposition : 3 charges de `feu_persan` à l'issue de s4, +1 par couple `poudre_noire` + `resine_inflammable` (drop des pilleurs, ch4) [invention]. Le feu persan touche l'équipe si elle est en ligne : leçon explicite de s4.

## Objets & économie (deniers gagnés vs dépensés)
- **Gains ≈ 450 sans facultatif** (pillards ≈ 30 × 3, écorcheurs ≈ 36 × 6, archers ≈ 36 × 3, bourse neuve 60) ; **chef : +300**. Les loups et sangliers ne donnent pas de deniers : les butins (`peau_de_loup` 18, `viande_de_sanglier` 10) valent en revente.
- **Boutiques du village (s6)** [invention] : Baume d'herbes 35 (60 PV), Cotte de mailles 160 (Déf. +7), Épée de chevalier 180 (Att. +10), Flèche empoisonnée 15, Résine inflammable 20. Les 450 deniers couvrent 1 cotte + 1 épée + soins : choix à faire. Dernière boutique fixe avant ch4 ; un **marchand ambulant** reprend ce stock au pied du rocher (ch3_s7, voir `ch4/balance.md`).
- Objets de trame : `poudre_noire`, `feu_persan`, `insigne_des_baux`, `bourse_deniers_neufs`, déguisements (`deguisement_medecin`, `deguisement_saltimbanque`, `deguisement_menestrel`, s6).
- `gantelets_cloutes` (chef) : Att. +4, Déf. +3.

## Durée d'un combat cible (tours)
| Combat | Niv. | Tours (attaques simples) | PV perdus |
|---|---|---|---|
| Meute de 3 loups | 5 | 2 | ≈ 10 sur 390 |
| Camp : 2 écorcheurs + 1 archer | 6 | 3 | ≈ 28 sur 443 |
| Chef des écorcheurs seul | 7 | 7 | ≈ 112 sur 496 |

Communs à la borne basse ; chef OK (7 tours, 8 avec ses renforts).

## Risques (pics de difficulté, snowball)
- Meute de loups (Agilité 18, saignement) : pic de dégâts sur les fragiles (Anna, Nedjm) ; Antidote d'Averroès et Provocation requis.
- Feu persan sur alliés (s4) : erreur de placement = pic voulu.
- Snowball : équipe niv. 9 avec tous les facultatifs, au-dessus de la courbe (7) : EXP pleine conservée (décision humaine, pas de pénalité).
- Dernière boutique fixe avant le château (le marchand ambulant de ch3_s7 reprend le stock) : un joueur sans soins entre mal en ch4 ; prévoir 2 baumes offerts en s6 [invention].

## Points ouverts
1. Stock de feu persan et recette (3 charges + 1 par couple poudre/résine).
2. Taux de rencontres aléatoires de la route (`level`).
3. Offrir 2 baumes à la dernière boutique ?
4. Départ de Hugues (s7) : conserver son équipement dans l'inventaire (règle `combat-plan.md` §3.1 n° 6).
