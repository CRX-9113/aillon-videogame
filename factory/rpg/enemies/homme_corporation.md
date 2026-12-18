---
status: approved
id: homme_corporation
type: enemy
chapters: [ch2]
tier: dungeon
level: "4-5"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Homme de main

Étiquette : [adaptation] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `homme_corporation` (données : `data/enemies/homme_corporation.json`) |
| Tier | dungeon |
| Niveau conseillé | 4-5 |
| Rôle | Hommes de main des Tanneries, vagues |
| Chapitres | ch2 |
| Scènes d'apparition | ch2_s5 (3-4 vagues) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 40 | 0 | 20 | 7 | 8 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Vagues de 2 à 3 ; attaque simple, passe en défense 1 tour sur 4. Nom affiché « Homme de main », sans allégeance (fair-play de l'enquête).

## Phases
Combat à une seule phase.

## Faiblesses / résistances
- Faiblesses : aucune
- Résistances : aucune

## Statuts infligés
Étourdi (coup de manche, 10 %)

## Récompenses
- EXP : 17
- Deniers : 20
- Butin : Potion d'herbes (15 %)

## Notes
La scène ch5_s6 cite aussi `enemy_homme_corporation` : on y utilise la variante `homme_corporation_aguerri` (voir points ouverts).
