---
status: approved
id: pilleur_d_incendie
type: enemy
chapters: [ch4]
tier: dungeon
level: "10-11"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Pilleur d'incendie

Étiquette : [adaptation] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `pilleur_d_incendie` (données : `data/enemies/pilleur_d_incendie.json`) |
| Tier | dungeon |
| Niveau conseillé | 10-11 |
| Rôle | Enflammé, pression de temps |
| Chapitres | ch4 |
| Scènes d'apparition | ch4_s7 (poudrière, geôles, incendie minuté) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 66 | 0 | 42 | 12 | 14 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Profite du chaos de l'incendie : lance une torche (enflammé) sur toute l'équipe tous les 3 tours ; priorité à l'élimination avant la fin du compte à rebours.

## Phases
Combat à une seule phase.

## Faiblesses / résistances
- Faiblesses : Eau
- Résistances : aucune

## Statuts infligés
Enflammé (torche, 35 %)

## Récompenses
- EXP : 62
- Deniers : 60
- Butin : Résine inflammable (30 %)

## Notes
Proposé par `combat-plan.md` §4.
