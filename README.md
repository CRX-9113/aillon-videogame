# Marseille, 1198 : Le Chant du Troubadour

Usine agentique de conception pour un JRPG rétro (style Dragon Quest) inspiré du roman
*Marseille, 1198* de Jean d'Aillon (aventures de Guilhem d'Ussel).

Le repo ne contient pas (encore) de code de jeu : il produit les documents et données de design
(lore, scénario, scènes, mécaniques RPG, niveaux) via une équipe d'agents Claude Code.

Source de vérité : `docs/source/dossier-scenario.pdf`, dérivée dans `docs/bible/`.

## Les agents (`.claude/agents/`)

| Agent | Rôle | Sortie |
|---|---|---|
| `lore-researcher` | Contexte sourcé sur le roman et l'époque | `factory/lore/` |
| `story-architect` | 2-3 variantes de découpage scénaristique | `factory/story/` |
| `scene-designer` | Découpage précis scène à scène | `factory/scenes/` |
| `rpg-systems` | Classes, stats, compétences, ennemis, équilibrage | `data/`, `factory/rpg/` |
| `level-designer` | Cartes, donjons, rencontres, énigmes | `data/levels/`, `factory/levels/` |
| `orchestrator` | Pilote la chaîne, tient `factory/state.json`, revue | `factory/review-<ch>.md` |

Pipeline et contrats : `docs/workflow.md`. Conventions : `CLAUDE.md`.

## Utilisation

```text
/factory ch3          # chaîne complète pour le chapitre 3 (s'arrête aux validations humaines)
/factory ch3 scenes   # reprendre à une étape
/lore ch3             # ou appeler un agent seul
/story ch3
/scenes ch3
/rpg ch3
/level ch3
```

Les sous-agents ne pouvant pas en lancer d'autres, l'orchestrateur tourne dans la session principale
(`/factory`) ou comme agent principal : `claude --agent orchestrator`.

Les livrables sont produits en `status: proposed` ; vous les passez à `approved`.

## Validation des données
```bash
python3 -I scripts/validate.py
```
Valide `data/**/*.json` contre `schemas/` (stdlib seule) + références croisées.

## Checklist de smoke test
- [ ] `python3 -I scripts/validate.py` → `OK`
- [ ] `/agents` liste les 6 agents
- [ ] `/lore ch1` crée une note sourcée dans `factory/lore/ch1/`
- [ ] `/scenes ch1` affine les scènes sans contredire `docs/bible/chapitres.md`
- [ ] `/factory ch3` s'arrête après `story` pour validation et met à jour `factory/state.json`
