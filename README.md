# Marseille, 1198 : Le Chant du Troubadour

Usine agentique de conception pour un JRPG rétro (style Dragon Quest) inspiré du roman
*Marseille, 1198* de Jean d'Aillon (aventures de Guilhem d'Ussel).

Le repo produit les documents et données de design (lore, scénario, scènes, mécaniques RPG, niveaux)
via une équipe d'agents Claude Code, plus une **v0 jouable** dans `app/` (voir « Lancer le jeu » ci-dessous).

Source de vérité : `docs/source/dossier-scenario.pdf`, dérivée dans `docs/bible/`.

## Les agents (`.claude/agents/`)

| Agent | Rôle | Sortie |
|---|---|---|
| `lore-researcher` | Contexte sourcé sur le roman et l'époque | `factory/lore/` |
| `story-architect` | 2-3 variantes de découpage scénaristique | `factory/story/` |
| `scene-designer` | Découpage précis scène à scène | `factory/scenes/` |
| `rpg-systems` | Classes, stats, compétences, ennemis, équilibrage | `data/`, `factory/rpg/` |
| `level-designer` | Cartes, donjons, rencontres, énigmes | `data/levels/`, `factory/levels/` |
| `sprite-artist` | Sprites, tuiles et tilesets pixel art à partir de descriptions | `assets/src/`, `assets/sprites/`, `assets/tiles/` |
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
/sprite guilhem_d_ussel   # sprite à partir d'une fiche ou d'une description libre
```

Les sous-agents ne pouvant pas en lancer d'autres, l'orchestrateur tourne dans la session principale
(`/factory`) ou comme agent principal : `claude --agent orchestrator`.

Les livrables sont produits en `status: proposed` ; vous les passez à `approved`.

## Lancer le jeu (v0)
```bash
cd app && npm install && npm run dev   # http://localhost:5173/
npm test                               # tests Vitest ; npm run build pour un build statique
```
Écran d'accueil, puis une sandbox (Hôtel du Viguier, Abbaye Saint-Victor) où l'on joue Guilhem d'Ussel :
déplacement case par case, dialogues, action contextuelle (A : parler, ouvrir un coffre, ouvrir la porte avec la clé),
menu (Échap / M / X : Statut, Objets, Commandes, Sauvegarder, Charger, Quitter), escaliers, sauvegarde manuelle sur
3 emplacements (pas d'autosauvegarde, stockage local du navigateur). Touches : Flèches/ZQSD/WASD pour bouger,
Entrée/Espace/E = A, Échap/Retour/X = B ; la page « Commandes » (accueil et menu) les rappelle.
Architecture, sauvegarde et limites : `app/README.md`.

## Validation des données
```bash
python3 -I scripts/validate.py
```
Valide `data/**/*.json` contre `schemas/` (stdlib seule) + références croisées.

Conversion sprite ↔ PNG : `python3 -I scripts/sprite_tool.py render|import` (voir `docs/art-style.md`).

## Checklist de smoke test
- [ ] `python3 -I scripts/validate.py` → `OK`
- [ ] `/agents` liste les 7 agents
- [ ] `/mcp` montre `spriteforge-editor` connecté ; `/sprite coffre en bois` crée `assets/sprites/*.png`
- [ ] `/lore ch1` crée une note sourcée dans `factory/lore/ch1/`
- [ ] `/scenes ch1` affine les scènes sans contredire `docs/bible/chapitres.md`
- [ ] `/factory ch3` s'arrête après `story` pour validation et met à jour `factory/state.json`

## Sprites (SpriteForge Editor)

Le connecteur MCP `spriteforge-editor` (`.mcp.json`, HTTP, sans compte) fournit un éditeur de pixels
et de tilesets. Au premier lancement, Claude Code demande d'approuver ce serveur de projet.

Pour les panneaux d'édition dans le terminal (optionnel, plugin à installer toi-même) :
```text
/plugin marketplace add OndrejKnizat/spriteforge-editor
/plugin install spriteforge-editor@spriteforge-editor
```

Confidentialité : les liens d'édition et les cartes du chat envoient pixels + palette à spriteforge.tech
(lien non devinable, expire 24 h après la dernière édition). Les panneaux du terminal n'envoient rien.
