# Usine agentique — Marseille, 1198

Repo de conception d'un JRPG rétro inspiré du roman *Marseille, 1198* (Jean d'Aillon). Il produit des documents et données de design, pas du code de jeu.

## Canon
- Source de vérité : `docs/source/dossier-scenario.pdf`, dérivé en `docs/bible/` (frontmatter `status: canon`).
- Ne jamais modifier la bible ni contredire un fait `canon` sans demande explicite de l'utilisateur. Une divergence = la signaler, pas la corriger en silence.

## Statuts
Tout livrable de `factory/` porte un frontmatter `status:` parmi `draft` → `proposed` → `approved`. Les agents produisent `proposed` ; seul l'humain passe à `approved`. Ne jamais écraser un fichier `approved` : écrire une nouvelle version `-v2`.

## Sources & non-invention
- Chaque affirmation sur le roman ou l'époque est étiquetée **[roman]**, **[histoire]**, **[adaptation]** (choix du jeu) ou **[invention]**, avec source citée (URL) pour les deux premiers.
- Ne pas inventer de citations ni de détails du roman : écrire « à vérifier » en cas de doute.
- Pas de reproduction de passages longs du roman (droits d'auteur) : résumer et paraphraser.

## Conventions
- Langue : français (noms de fichiers/clés de données en anglais ou ASCII).
- Chapitres : `ch1`…`ch5`, `epilogue`. Dossiers de sortie : `factory/<étape>/<chapitre>/`.
- Identifiants de données : `snake_case` ASCII (`guilhem_d_ussel`, `coupe_jarret_port`).
- Style de jeu : Dragon Quest — textes courts, boîtes de dialogue rétro, menu Attaquer / Compétences / Objets / Fuir.
- Données structurées (JSON, stdlib seule) dans `data/` doivent valider `schemas/` : `python3 -I scripts/validate.py`.

## Pipeline
`lore → story → scenes → rpg → level` (voir `docs/workflow.md`). Orchestrateur : `/factory <chapitre>`.

## Retours de playtest
`feedback/remarques.md` : remarques de l'humain (entrées `R000`, statut `à faire` → `traité`), captures associées dans `feedback/screens/`. À lire avant tout travail sur `app/`, `data/` ou les sprites ; ouvrir les captures citées, traiter les entrées `à faire`, renseigner « Réponse de l'agent ». Ne pas supprimer les entrées de l'humain.

## Direction artistique
Référence visuelle : `docs/art/da-reference.jpeg` (hors texte/police). Pixel art détaillé et chaud : pierre dallée mousseuse, torches, tapisseries, tapis, coffres ; personnages chibi lisibles en vue 3/4 (~24×32), contours doux, palettes terreuses rehaussées de rouge/bleu/or ; boîte de dialogue sombre à cadre ouvragé. Planches de personnages : `assets/sprites-hd/` (importeur `scripts/import_gemini_sheet.py`, grille 3×4 : bas/gauche/droite/haut).

## Définition de « fait »
Un livrable est fini quand : gabarit `docs/templates/` respecté, canon cohérent, sources citées, données validées, `state.json` mis à jour, points ouverts listés pour l'humain.
