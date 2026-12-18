---
status: approved
id: aurelien
type: enemy
chapters: [ch5]
tier: boss
level: "13"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Aurélien

Étiquette : [adaptation] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `aurelien` (données : `data/enemies/aurelien.json`) |
| Tier | boss |
| Niveau conseillé | 13 |
| Rôle | Boss final, 2 phases |
| Chapitres | ch5 |
| Scènes d'apparition | ch5_s6 (confrontation, Tanneries) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 420 | 20 | 50 | 22 | 12 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Boss : fuite impossible, pas de défaite définitive (retour avant la scène). Légèrement plus facile que Rostang. Cible en priorité le soigneur.

## Phases
- Phase 1 (100-50 %) : avec 2 hommes de main aguerris ; attaques au couteau à écharner. À 50 % PV, il rappelle ses hommes (cri, cloche d'alarme, brève cinématique).
- Phase 2 (< 50 %) : vagues d'hommes de main aguerris, puis Aurélien seul, vulnérable (déf −30 %, fenêtre d'Étourdi) ; à 0 PV il cède (aveux), sans mort au combat.

## Faiblesses / résistances
- Faiblesses : Étourdi (phase 2)
- Résistances : aucune

## Statuts infligés
Saigné (couteau à écharner, 25 %)

## Récompenses
- EXP : 800
- Deniers : 400
- Butin : Sceau du syndic (100 %)

## Notes
Syndic des tanneurs, complice et financeur des Baux, pas l'auteur du meurtre : décision du 2026-12-15 (`docs/bible/personnages.md`, `antagonistes.md`) [roman, à vérifier]. Mobile : ambition des métiers [adaptation]. Remplace `commanditaire_final`.
