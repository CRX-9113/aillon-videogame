# Marseille, 1198 : Le Chant du Troubadour

Usine agentique de conception pour un JRPG rétro (style Dragon Quest) inspiré du roman
*Marseille, 1198* de Jean d'Aillon (aventures de Guilhem d'Ussel).

Le repo ne contient pas (encore) de code de jeu : il produit les documents et données de design
(lore, scénario, scènes, mécaniques RPG, niveaux) via une équipe d'agents Claude Code.

Source de vérité : `docs/source/dossier-scenario.pdf`.

## Validation des données
```bash
python3 -I scripts/validate.py
```
Valide `data/**/*.json` contre `schemas/` (stdlib seule) + références croisées.
