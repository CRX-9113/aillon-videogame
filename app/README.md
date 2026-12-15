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

Table unique : `src/core/keys.ts` (reconnaissance des entrées **et** texte affiché par la page « Commandes » et le rappel de l'accueil).

| Action | Touches |
|---|---|
| Déplacement | Flèches, WASD, ZQSD |
| A (action contextuelle, valider, faire défiler le texte) | Entrée, Espace, E |
| B (annuler, retour) | Échap, Retour arrière, X |
| Menu (en exploration) | Échap, M, X |

**A en exploration** agit sur la case en face de Guilhem : parler à un personnage, ouvrir un coffre, ouvrir la porte
verrouillée si on a la clé (sinon message), lire un décor. Un indice « ▶ Parler » / « ▶ Ouvrir » / « ▶ Fouiller »
apparaît au-dessus du héros arrêté quand une action est possible. Marcher sur un escalier change de carte (fondu).

**Menu** (Échap / M / X) : Statut, Objets, Commandes (page d'aide paginée), Sauvegarder, Charger, Quitter. Les entrées
inutilisables sont grisées et répondent par un message. Les confirmations (Oui / Non) démarrent sur Non ; B répond Non.
Dans la sandbox : coffre à droite (potion), coffre à gauche (clé du viguier) qui ouvre la porte du cabinet, escalier en
bas vers l'abbaye et retour.

**Accueil** : Lancer le jeu / Charger (grisé s'il n'y a aucune partie lisible) / Commandes.

## Architecture

```
app/
  index.html, vite.config.ts, tsconfig.json
  src/
    main.ts            point d'entrée : canvas, entrées, pile de scènes, boucle
    content.ts         cartes (data/levels/sandbox_*.json) et objets (data/items) importés via Vite
    assets.ts          PNG importés depuis assets/ (?url) : feuille interieurs + 3 planches de personnages
    core/              loop (pas fixe 60 Hz), keys (table des touches), input (clavier -> actions), scene (pile), renderer (échelle entière), script (touches rejouées)
    ui/                font-data (police 5×7 en données), text, window, dialogue (pagination + machine à états), menu, help (page Commandes), hint (indice contextuel), confirm (Oui/Non), slot-picker (3 emplacements)
    world/             level (parse de carte), world (collisions dynamiques), movement, camera, interactions (règles pures), tilesets
    state/             game-state (héros, inventaire, coffres/portes ouverts, temps de jeu), slots (3 emplacements localStorage, versionnés, slots illisibles, migration v0)
    render/            sprites, world-renderer
    scenes/            title-scene (accueil : lancer, charger, commandes), game-scene (exploration + menu + dialogue + fondu), pause-menu (menu du jeu : statut, objets, aide, sauvegarde, chargement, quitter), context (services : pile, assets, stockage, horloge, openGame/openTitle)
  tests/               Vitest : boucle, entrées, police, dialogue, menu, cartes, mouvement, caméra, interactions, emplacements, menus et confirmations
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

Manuelle uniquement, **aucune autosauvegarde**. 3 emplacements `localStorage` (`marseille1198.save.v2.slot1..3`, JSON
versionné) : carte, position, orientation, PV/PM/or/EXP/niveau, inventaire, coffres et portes ouverts, temps de jeu, date.
Chaque emplacement affiche lieu, niveau, PV, or, date/heure et temps de jeu.

- **Sauvegarder** : choix de l'emplacement ; confirmation avant d'écraser (emplacement occupé ou illisible) ; « Partie sauvegardée. ».
- **Charger** (menu ou accueil) : même liste ; depuis le jeu, confirmation s'il y a de la progression non sauvegardée.
  Le curseur démarre sur la première partie lisible.
- **Quitter** : confirmation, puis retour à l'accueil (la progression non sauvegardée est perdue).
- **Erreurs** : stockage absent ou qui lève (mode privé, quota) → Sauvegarder grisé ou message « La sauvegarde a échoué ».
  Un emplacement corrompu (JSON cassé, autre version, valeurs incohérentes) s'affiche « Données illisibles », ne se charge
  pas et peut être écrasé ; les autres emplacements restent utilisables. Aucun cas ne fait planter le jeu.
- **Migration** : au lancement, si aucun emplacement n'existe, l'ancienne sauvegarde unique de la v0 (`marseille1198.save`,
  version 1) est copiée dans l'emplacement 1 (daté du jour de la migration, temps de jeu 0) ; l'ancienne clé n'est pas effacée.

## Limites connues de la v0

- Stats de Guilhem : **placeholders** dans `src/state/game-state.ts` (les stats du JSON sont `null`, rôle de l'agent rpg-systems) ; effet de la potion (15 PV) dans `src/world/interactions.ts`.
- Hors v0 : combat, rencontres aléatoires, sorts, boutiques, équipement, niveaux, musique/sons, manette, PNJ qui marchent, vitesse de texte réglable.
- Police : pas de capitales accentuées (É, À…). Seule la feuille `interieurs` est chargée ; un seul étage (`floors[0]`) par carte.
- Sauvegardes liées au navigateur et à l'adresse du site (pas d'export, pas de synchronisation) ; tests de persistance faits en Chrome headless, pas sur clavier réel.
- Un emplacement illisible n'est pas réparé : il faut l'écraser.
- Les stats de départ (PV 12/30…) sont des placeholders et s'affichent telles quelles dans les emplacements.
- Assets manquants : coffre ouvert, porte ouverte (intérieur), escalier montant/descendant distincts, panneau, coins de tapis, PNJ génériques.
