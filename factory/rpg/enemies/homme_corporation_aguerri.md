---
status: proposed
id: homme_corporation_aguerri
type: enemy
chapters: [ch5]
tier: dungeon
level: "11-12"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Homme de main aguerri

Étiquette : [invention] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `homme_corporation_aguerri` (données : `data/enemies/homme_corporation_aguerri.json`) |
| Tier | dungeon |
| Niveau conseillé | 11-12 |
| Rôle | Bruiser, vagues finales |
| Chapitres | ch5 |
| Scènes d'apparition | ch5_s4 (2-3 vagues), ch5_s6 (escorte en phase 1, vagues en phase 2) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 88 | 0 | 42 | 22 | 13 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Variante endurcie de l'Homme de main ; vagues de 2 à 3 ; se met en garde 1 tour sur 4 ; protège Aurélien.

## Phases
Combat à une seule phase.

## Faiblesses / résistances
- Faiblesses : Contondant
- Résistances : aucune

## Statuts infligés
Étourdi (10 %)

## Récompenses
- EXP : 70
- Deniers : 70
- Butin : Potion d'herbes (30 %)

## Notes
À substituer à `enemy_homme_corporation` dans ch5_s4/ch5_s6 (voir points ouverts).
