---
status: proposed
id: chef_ecorcheurs
type: enemy
chapters: [ch3]
tier: mini_boss
level: "8"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Chef des écorcheurs

Étiquette : [adaptation] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `chef_ecorcheurs` (données : `data/enemies/chef_ecorcheurs.json`) |
| Tier | mini_boss |
| Niveau conseillé | 8 |
| Rôle | Mini-boss facultatif (« Maître de la route ») |
| Chapitres | ch3 |
| Scènes d'apparition | ch3_s5 (facultatif, camp d'écorcheurs, niveau 7 conseillé) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 320 | 0 | 38 | 15 | 11 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Phase 1 : duel au corps à corps. Phase 2 (sous 50 % PV) : appelle 2 écorcheurs, puis frappe plus fort (atk +15 %).

## Phases
- Phase 1 (100-50 %) : duel, coup puissant tous les 3 tours.
- Phase 2 (< 50 %) : 2 écorcheurs en renfort, atk +15 %.

## Faiblesses / résistances
- Faiblesses : Étourdi
- Résistances : aucune

## Statuts infligés
Saigné (30 %), Étourdi (pommeau, 15 %)

## Récompenses
- EXP : 220
- Deniers : 300
- Butin : Gantelets cloutés (équipement, 100 %)

## Notes
L'indice `clue_insigne_baux_ecorcheur` est une trame (ch3_s4/s5), pas un butin : voir `ch3/index.md`.
