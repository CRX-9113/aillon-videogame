---
status: proposed
id: borgne_de_genes
type: enemy
chapters: [ch2]
tier: mini_boss
level: "6"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Le Borgne de Gênes

Étiquette : [adaptation] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `borgne_de_genes` (données : `data/enemies/borgne_de_genes.json`) |
| Tier | mini_boss |
| Niveau conseillé | 6 |
| Rôle | Mini-boss facultatif, hache |
| Chapitres | ch2 |
| Scènes d'apparition | ch2_s9 (annexe, niveau 6 conseillé) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 190 | 0 | 30 | 12 | 9 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Escorté de 2 mercenaires ; cible en priorité le soigneur (Averroès). Sous 50 % PV : frénésie (atk +20 %). À 0 PV il se rend (plus de fuite à la nage) et est remis aux hommes du viguier.

## Phases
Combat à une seule phase.

## Faiblesses / résistances
- Faiblesses : Étourdi
- Résistances : aucune

## Statuts infligés
Saigné (coup de hache, 25 %)

## Récompenses
- EXP : 120
- Deniers : 150
- Butin : Parchemin scellé (100 %)

## Notes
Corrige le JSON actuel (« fuit à la nage ») conformément à la scène ch2_s9.
