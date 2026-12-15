# Workflow de la factory

```mermaid
flowchart LR
  B[docs/bible] --> L[lore-researcher]
  L --> S[story-architect]
  S -->|validation humaine| SC[scene-designer]
  SC -->|validation humaine| R[rpg-systems]
  SC --> LV[level-designer]
  R --> LV
  R --> O[orchestrator: revue]
  LV --> O
```

L'**orchestrator** pilote la chaîne pour un chapitre donné, lit/écrit `factory/state.json` et arrête la chaîne aux points de validation humaine.

## Contrats

| Agent | Entrées | Sorties | Gabarit |
|---|---|---|---|
| lore-researcher | bible, question/chapitre | `factory/lore/<ch>/*.md` | `lore-note.md` |
| story-architect | bible, lore | `factory/story/<ch>/` : 2-3 variantes de découpage + recommandation | `story-beats.md` |
| scene-designer | variante `approved`, lore | `factory/scenes/<ch>/scene-N.md` | `scene-sheet.md` |
| rpg-systems | scènes, bible | `data/{characters,enemies,skills,items}/`, `factory/rpg/<ch>/balance.md` | `rpg-balance-sheet.md` |
| level-designer | scènes, données RPG | `data/levels/<id>.json`, `factory/levels/<ch>/brief.md` | `level-brief.md` |
| sprite-artist | bible, `docs/art-style.md`, brief de niveau (hors chaîne, à la demande : `/sprite`) | `assets/src/<id>.json`, `assets/{sprites,tiles}/<id>.png` | — |
| orchestrator | tous | `factory/state.json`, `factory/review-<ch>.md` | — |

## Points de validation humaine
1. Après `story` : choix de la variante de découpage (`proposed` → `approved`).
2. Après `scenes` : validation du découpage scène à scène.
3. Après `rpg` + `level` : revue d'ensemble (équilibrage, cohérence) via `factory/review-<ch>.md`.

## Règles transverses
- Chaque agent lit `CLAUDE.md` et la bible avant d'agir.
- Un agent ne modifie que sa zone de sortie ; l'orchestrateur seul met à jour `state.json`.
- Les trous / contradictions sont listés dans une section « Points ouverts » de chaque livrable.
- Les scènes des chapitres 1-2 du dossier d'origine sont conservées dans `docs/bible/chapitres.md` (section « Historique ») mais la variante A approuvée les remanie : `scene-designer` les refond d'après `factory/story/general/variant-A.md` (statut `proposed`, à valider).
