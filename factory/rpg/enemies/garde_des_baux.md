---
status: proposed
id: garde_des_baux
type: enemy
chapters: [ch4]
tier: dungeon
level: "8-9"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Garde des Baux

Étiquette : [adaptation] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `garde_des_baux` (données : `data/enemies/garde_des_baux.json`) |
| Tier | dungeon |
| Niveau conseillé | 8-9 |
| Rôle | Soldat du château, tank |
| Chapitres | ch4 |
| Scènes d'apparition | ch4_s1, s3, s6, s7 (patrouilles), ch4_s9 (2 ×, phase 1 de Rostang) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 72 | 0 | 36 | 18 | 9 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Attaque simple ; se met en garde (défense ×1,5) quand un allié tombe ; donne l'alerte (appel de renfort) s'il est seul, 1 fois.

## Phases
Combat à une seule phase.

## Faiblesses / résistances
- Faiblesses : Contondant
- Résistances : Tranchant

## Statuts infligés
aucun

## Récompenses
- EXP : 48
- Deniers : 55
- Butin : aucun

## Notes
Les Baux revendiquent réellement la vicomté de Marseille [histoire] (voir `docs/bible/antagonistes.md`, source d'origine à vérifier) ; l'armement des gardes est une [invention].
