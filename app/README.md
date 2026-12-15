# Marseille, 1198 — application (v0)

Jeu web TypeScript + Canvas 2D (Vite, Vitest ; aucune dépendance d'exécution, aucun moteur).
La v0 contient un écran d'accueil et une **sandbox** : deux salles d'intérieur où l'on joue Guilhem d'Ussel
avec les bases d'un Dragon Quest. Recherche et décisions : `docs/research/dragon-quest-sandbox.md`.

## Lancer

Node 20+ requis (testé avec Node 20.11 ; Vite 5, Vitest 2).

```bash
cd app
npm install
npm run dev      # http://localhost:5173/
npm run build    # typecheck + build statique dans app/dist/
npm test         # Vitest (logique pure)
```

Raccourcis de test : `http://localhost:5173/?autostart=hotel` (ou `abbaye`) saute l'accueil.
`&keys=ArrowUp:90,Enter,wait:60` rejoue des touches (`touche[:ticks maintenus]`, `wait:ticks`) : utilisé pour les
captures d'écran en Chrome headless, où l'on passe alors par une boucle à timer car `requestAnimationFrame`
n'avance pas en temps virtuel.

## Touches

| Action | Touches |
|---|---|
| Déplacement | Flèches, WASD, ZQSD |
| A (valider, ouvrir le menu, faire défiler le texte) | Entrée, Espace, E |
| B (annuler) | Échap, Retour arrière, X |

Menu de commandes (A en exploration) : Parler, Statut, Objets, Fouiller, Porte, Escalier. Les commandes
inutilisables sont grisées et répondent par un message si on les choisit. Marcher sur un escalier change de carte
(fondu au noir). Dans la sandbox : coffre à droite (potion), coffre à gauche (clé du viguier) qui ouvre la porte du cabinet
(à droite, via la commande Porte), escalier en bas vers l'abbaye et retour.

## Architecture

```
app/
  index.html, vite.config.ts, tsconfig.json
  src/
    main.ts            point d'entrée : canvas, entrées, pile de scènes, boucle
    content.ts         cartes (data/levels/sandbox_*.json) et objets (data/items) importés via Vite
    assets.ts          PNG importés depuis assets/ (?url) : feuille interieurs + 3 planches de personnages
    core/              loop (pas fixe 60 Hz), input (clavier -> actions), scene (pile), renderer (échelle entière), script (touches rejouées)
    ui/                font-data (police 5×7 en données), text, window, dialogue (pagination + machine à états), menu
    world/             level (parse de carte), world (collisions dynamiques), movement, camera, interactions (règles pures), tilesets
    state/             game-state (héros, inventaire, coffres/portes ouverts), save (localStorage, versionnée)
    render/            sprites, world-renderer
    scenes/            title-scene (accueil), game-scene (exploration + menus + dialogue + fondu)
  tests/               Vitest : boucle, entrées, police, dialogue, menu, cartes, mouvement, caméra, interactions, sauvegarde
```

Principes : tout ce qui est règle (mouvement, collisions, dialogue, menus, interactions, sauvegarde) est pur et testé
sans canvas ; `scenes/` et `render/` sont la colle. Résolution logique 320×240 (20×15 tuiles de 16 px), canvas
mis à l'échelle par facteur entier, centré, `image-rendering: pixelated`. Un pas du héros dure 16 ticks (1 px/tick), donc
pas d'interpolation de rendu. Le hook `onStepFinished` de `game-scene.ts` (escaliers aujourd'hui) est l'endroit où
brancher les rencontres aléatoires ; la `SceneStack` permettra d'empiler une scène de combat.

## Format de carte (`data/levels/`, schéma inchangé)

Entrée de `legend` : `couche[+couche][|flag…]`, couche = `feuille:tuile` (le nom vient de la clé `tiles` de
`assets/src/<feuille>.json`). Les objets se posent sur un sol par superposition (`interieurs:floor_wood+interieurs:chest`).
Flags : `solid`, `chest`, `door`, `stairs`, `key=<id objet>`, `text=<message de Fouiller>`.
`@` = `spawn|<couche de sol>` (exactement un par carte). Extensions libres : `npcs[].sprite/facing/behavior`,
`chests[]` (`at`, `item`), `exits[]` (`to`, `at`, `arrive`, `facing`, `kind`). Un `\n` dans `dialogue` = nouvelle page.
Un coffre ou une porte ouverts perdent leur couche d'objet (il n'existe pas de tuile « ouvert »).

## Sauvegarde

`localStorage` (clé `marseille1198.save`, version 1) : carte, position, orientation, PV/PM/or/EXP, inventaire,
coffres et portes ouverts. Sauvegarde automatique à chaque changement de carte, ouverture de coffre/porte, usage d'objet
et à l'ouverture du menu de commandes. Lecture et écriture sont protégées (erreurs de stockage ignorées).

## Limites connues de la v0

- Stats de Guilhem : **placeholders** dans `src/state/game-state.ts` (les stats du JSON sont `null`, rôle de l'agent rpg-systems) ; effet de la potion (15 PV) dans `src/world/interactions.ts`.
- Hors v0 : combat, rencontres aléatoires, sorts, boutiques, équipement, niveaux, musique/sons, manette, PNJ qui marchent, vitesse de texte réglable.
- Police : pas de capitales accentuées (É, À…). Seule la feuille `interieurs` est chargée ; un seul étage (`floors[0]`) par carte.
- Pas de commande « Sauvegarder » explicite ni de retour à l'accueil depuis le jeu.
- Assets manquants : coffre ouvert, porte ouverte (intérieur), escalier montant/descendant distincts, panneau, coins de tapis, PNJ génériques.
