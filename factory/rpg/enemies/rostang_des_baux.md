---
status: proposed
id: rostang_des_baux
type: enemy
chapters: [ch4]
tier: boss
level: "12"
source: factory/rpg/general/bestiaire.md ; factory/rpg/general/combat-plan.md ; factory/scenes/*/index.md
---

# Rostang des Baux

Étiquette : [adaptation] — aucun fait du roman n'est affirmé ici sauf mention explicite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer.

| Champ | Valeur |
|---|---|
| Identifiant | `rostang_des_baux` (données : `data/enemies/rostang_des_baux.json`) |
| Tier | boss |
| Niveau conseillé | 12 |
| Rôle | Boss du jeu (sommet de difficulté), 3 phases |
| Chapitres | ch4 |
| Scènes d'apparition | ch4_s9 (donjon) |

## Statistiques
| PV | PM | Attaque | Défense | Agilité |
|---|---|---|---|---|
| 480 | 0 | 56 | 24 | 16 |

Stats de la phase 1 pour les boss (les phases suivantes modifient le comportement, voir ci-dessous).

## Comportement / IA
Boss : fuite impossible. Frappe fort ; vise Guilhem puis Anna. À l'arrivée d'Anna (fin de phase 1), le duo est recommandé.

## Phases
- Phase 1 (100-66 %) « Chevauchée » : charge (×1,5, annoncée), soutenu par 2 gardes des Baux ; Guilhem seul au début, Anna arrive en fin de phase.
- Phase 2 (66-33 %) « Duel au corps à corps » : défense ↓, coups enchaînés ×2 ; fenêtre d'Étourdi.
- Phase 3 (< 33 %) « Rage dans les flammes » : incendie minuté (compteur de tours visible), atk +20 %, Enflammé ; fin du compte à rebours = défaite.

## Faiblesses / résistances
- Faiblesses : Étourdi (phase 2), Eau (phase 3)
- Résistances : aucune

## Statuts infligés
Étourdi (charge, 20 %), Enflammé (phase 3, 30 %)

## Récompenses
- EXP : 900
- Deniers : 500
- Butin : Gantelet des Baux (équipement, 100 %)

## Notes
Auteur du raid, de l'enlèvement et du meurtre : décision utilisateur du 2026-12-15 (voir `docs/bible/antagonistes.md`) [roman, à confronter au livre]. Mécaniques et stats = [invention].
