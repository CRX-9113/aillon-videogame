---
status: proposed
chapter: ch1
title: Équilibrage — chapitre 1 (L'Ombre sur le Port)
source: factory/rpg/general/combat-plan.md ; factory/rpg/general/bestiaire.md ; factory/scenes/ch1/index.md ; factory/story/general/overview.md ; data/
---

# Équilibrage — chapitre 1

Étiquettes : **[adaptation]** = choix du jeu, **[invention]** = proposition chiffrée à valider. Toutes les valeurs de ce document sont des **[invention]** (aucun fait du roman n'est affirmé). Ce fichier porte aussi les **règles communes** (formules, courbe d'EXP) reprises par `ch2` à `ch5`.

## Règles communes [invention]
- Stats affichées : **PV / PM / Attaque / Défense / Agilité** (clés JSON `hp / mp / atk / def / agi`).
- Les `stats` des JSON de `data/characters/` sont les valeurs **au niveau 1** ; stat(niveau N) = valeur niv. 1 + croissance × (N − 1). La croissance est écrite dans le champ `notes` de chaque personnage.
- Dégâts d'une attaque normale : `max(1, Attaque − Défense)`, ±10 %, critique 1/16 (×1,5) ; une compétence applique son multiplicateur à l'Attaque (voir `effect`). Facteur k du plan = 1.
- Compagnon recruté en cours de partie : niveau moyen de l'équipe − 1 (minimum 1), cf. `combat-plan.md` §3.1.

| Personnage | PV | PM | Attaque | Défense | Agilité | Croissance / niveau (PV, PM, Att, Déf, Agi) |
|---|---|---|---|---|---|---|
| Guilhem d'Ussel | 44 | 12 | 11 | 6 | 9 | +14, +3, +3, +2, +1 |
| Hugues de Fer | 60 | 6 | 10 | 9 | 5 | +18, +1, +2, +3, +1 |
| Averroès | 36 | 30 | 7 | 5 | 8 | +10, +5, +2, +2, +1 |
| Robert de Locksley | 38 | 10 | 13 | 4 | 12 | +11, +2, +4, +1, +2 |
| Bartolomeo | 36 | 12 | 9 | 4 | 13 | +10, +2, +2, +1, +2 |
| Anna Maria | 34 | 12 | 9 | 4 | 15 | +9, +2, +3, +1, +2 |
| Nedjm Arslan | 34 | 24 | 8 | 4 | 10 | +9, +4, +2, +1, +2 |

### EXP cumulée requise par niveau
| Niv. | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| EXP | 15 | 50 | 120 | 230 | 400 | 700 | 1000 | 1450 | 2050 | 2800 | 3700 | 4600 | 5400 |

Calée sur les EXP estimées par chapitre : ≈ 60 (ch1), ≈ 340 (ch2, hors annexe), ≈ 1 030 cumulés fin ch3 (hors facultatif), ≈ 3 400 fin ch4, ≈ 4 960 fin ch5. **EXP d'enquête** : 8 EXP par indice ajouté au Carnet (ch1 n'a qu'un combat).

## Niveau attendu de l'équipe (début → fin)
| Moment | Équipe (jouables) | Niveau |
|---|---|---|
| ch1_s1 | Guilhem | 1 (pas de combat) |
| ch1_s2 | + Hugues, Averroès (recrutés) | 1 |
| ch1_s3 (embuscade) | trio | 1 → 2 |
| ch1_s6 (fin) | trio | **3** (≥ 50 EXP) |

## Courbe XP / PV / PM
| Niveau | Guilhem (PV/PM/Att/Déf/Agi) | Hugues | Averroès |
|---|---|---|---|
| 1 | 44 / 12 / 11 / 6 / 9 | 60 / 6 / 10 / 9 / 5 | 36 / 30 / 7 / 5 / 8 |
| 2 | 58 / 15 / 14 / 8 / 10 | 78 / 7 / 12 / 12 / 6 | 46 / 35 / 9 / 7 / 9 |
| 3 | 72 / 18 / 17 / 10 / 11 | 96 / 8 / 14 / 15 / 7 | 56 / 40 / 11 / 9 / 10 |

Bilan EXP : embuscade 2 × 6 = 12 + 6 indices × 8 = 48 → **60 EXP**, soit le niveau 3 (50) avec une marge de 10 (réponse au point ouvert de `scenes/ch1/index.md` n° 4 : un seul combat ne suffit pas).

## Ennemis (stats, comportement, récompenses)
| Ennemi | Niv. | PV | PM | Att. | Déf. | Agi. | Comportement | EXP | Deniers | Butin |
|---|---|---|---|---|---|---|---|---|---|---|
| Coupe-jarret du port (`coupe_jarret_port`) | 1-2 | 20 | 0 | 14 | 3 | 5 | Attaque simple, cible au hasard | 6 | 8 | Potion d'herbes (10 %) |
| Rôdeur de port (`rodeur_de_port`, facultatif) | 2-3 | 24 | 0 | 16 | 4 | 9 | Fuit sous 25 % PV | 9 | 12 | Potion d'herbes (10 %) |
| Chien enragé (`chien_enrage`, facultatif) | 2-3 | 18 | 0 | 15 | 2 | 14 | Agit en premier, saignement | 7 | 0 | — |

Les rencontres aléatoires (rôdeur, chien) ne sont pas dans l'index de scènes : leur placement est laissé à `level`.

## Compétences introduites
| Compétence | Propriétaire | Scène | PM | Effet |
|---|---|---|---|---|
| Chant de vielle (`chant_de_vielle`) | Guilhem | ch1_s3 | 6 | Courage : Attaque d'équipe +25 %, 3 tours |
| Onguent d'Ibn Rushd (`onguent_d_ibn_rushd`) | Averroès | ch1_s3 | 5 | Soigne 15 PV + 2 × Att. d'Averroès |
| Garde de Hugues (`garde_de_hugues`) | Hugues | ch1_s3 | 3 | Protège un allié 2 tours, Déf. +50 % |
| Analyse d'Averroès (`analyse_d_averroes`) | Averroès | ch1_s4 | 3 | Révèle PV et faiblesses d'un ennemi |

Les PM de départ (Guilhem 12, Averroès 30, Hugues 6) permettent 2 chants, 6 onguents, 2 gardes : volontairement serré pour le tutoriel.

## Objets & économie (deniers gagnés vs dépensés)
- **Gagnés** : embuscade 2 × 8 = 16 ; Bourse du Viguier 100 ; potions du cabinet (2). Bilan visé « ≈ 150 deniers » (scène 6) : les ≈ 34 restants viennent de petits coffres à placer par `level` [à confirmer].
- **Objets créés** : `etoffe_des_baux`, `fiole_somnifere` (indices, s4) ; `cle_du_viguier` requalifiée en objet de trame (clé du cabinet, ch1_s6) ; `bourse_du_viguier`, `potion_d_herbes` (8 deniers, 15 PV) inchangés.
- **Dépensé** : rien d'obligatoire ; première boutique en ch2_s1.

## Durée d'un combat cible (tours)
Embuscade (2 coupe-jarrets, trio niv. 1-2) : **3 tours** en simulation d'attaques simples, ≈ 20 PV perdus sur 140. Cible 3-6 tours : OK pour un tutoriel ; l'ajout de Chant de vielle (tour 1) ramène à 2 tours.

## Risques (pics de difficulté, snowball)
- Combat tutoriel trop indulgent : pas de pic. Hugues + garde d'un allié suffisent à neutraliser les 2 ennemis.
- Si le joueur ignore les compétences, aucun risque de défaite (cible : la leçon du chapitre est le menu, non la difficulté).

## Points ouverts
1. Valeur de l'EXP d'enquête (8 par indice) et des ≈ 34 deniers manquants : à valider.
2. Placement des rencontres aléatoires du port (rôdeur, chien) : `level`.
3. Facteur de dégâts k = 1 et table d'EXP : proposition globale, à valider pour tous les chapitres.
4. Hugues et Averroès rejoignent au niveau 1 (Guilhem aussi) : la règle « niveau moyen − 1 » donne 0, ramené à 1.
