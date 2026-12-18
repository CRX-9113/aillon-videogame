---
status: proposed
id: ecorcheur
type: enemy
chapters: [ch3]
tier: base
level: "6-7"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Écorcheur

Étiquette : [adaptation] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `ecorcheur` (données : `data/enemies/ecorcheur.json`) |
| Tier | base |
| Niveau conseillé | 6-7 |
| Rôle | Bandit de base, camp |
| Chapitres | ch3 |
| Scènes d'apparition | ch3_s4 (2-3 vagues), ch3_s2 (aléatoire) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 50 | 0 | 29 | 10 | 10 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Attaque simple ; sous 25 % PV, 50 % de chances de fuir ; protège l'archer allié.

## Phases
Combat à une seule phase.

## Faiblesses / résistances
- Faiblesses : aucune
- Résistances : aucune

## Statuts infligés
Saigné (15 %)

## Récompenses
- EXP : 30
- Deniers : 36
- Butin : Potion d'herbes (20 %)

## Notes
Corrige le JSON : chapters ch4 → ch3 (le camp d'écorcheurs est en ch3).
