---
status: proposed
title: Recherche v0 — écran d'accueil + sandbox room façon Dragon Quest
date: 2026-12-15
---

# Recherche v0 : accueil + sandbox room (Guilhem d'Ussel)

Légende : **[fait]** = sourcé (URL) ; **[reco]** = recommandation de cette note (choix du jeu) ; **[à vérifier]** = non confirmé.
Limite : plusieurs pages (Fandom, pastebin, StrategyWiki) n'ont pas pu être lues intégralement (403/troncature) ; les chiffres NES viennent de résumés de pages, à recouper avant de les graver dans du code.

---

## Partie 1 — Fonctionnalités de base d'un Dragon Quest classique

### 1.1 Faits sourcés (DQ I/II/III)

- **Contrôles NES** : A ouvre la fenêtre de commandes, fait avancer le texte et valide ; B annule et revient au menu précédent ; Start ouvre l'écran d'options ; croix = déplacement + curseur. [fait] https://archive.rpgamer.com/games/dq/dq2/text/info/dw2manual.txt (manuel DW II ; même schéma pour DW I).
- **Indicateur de texte** : un « ▼ » clignotant signale que le texte attend une validation. Vitesse de message réglable (lente / moyenne / rapide). La fenêtre de statut s'affiche d'elle-même quand le héros s'arrête. [fait] même source.
- **Fenêtre de texte** : trois types de fenêtres (choix, texte défilant, texte non défilant) ; texte écrit mot à mot / lettre à lettre à cadence fixe ; en bas de fenêtre, un signal de défilement attend une touche puis remonte le texte. [fait, via résumé de recherche web] https://criticalvideogamestudies.com/?p=1638 et https://www.hardcoregaming101.net/dragon-quest/ [à vérifier : lecture directe de ces deux pages non effectuée pour la citation exacte].
- **Commandes DQ I (8 actions)** : parler, sorts, statut, objets/équiper, escaliers, portes, fouiller, prendre (coffre). [fait] https://dragon-quest.org/wiki/Command_menu
- **DQ II** : les commandes Porte, Escalier et Prendre disparaissent (actions automatiques) ; ajout équipement, clés permanentes, « Parer » en combat. DQ III : menu inchangé par rapport à DQ II. [fait] même source.
- **Interaction DQ I** : il faut marcher sur un coffre pour l'ouvrir (commande Prendre) ; parler passe par le menu avec choix de direction. [fait] https://www.hardcoregaming101.net/dragon-quest/
- **Statut** : LV, HP, MP, Force, Agilité, PV/PM max, Attaque, Défense, EXP, Or ; équipement marqué. [fait] https://archive.rpgamer.com/games/dq/dq2/text/info/dw2manual.txt
- **Petite fenêtre de statut** en haut à gauche, activée quand le joueur ne bouge pas (LV/HP/MP/G/E). [fait] https://datacrystal.tcrf.net/wiki/Dragon_Warrior/RAM_map (adresse 0x004F).
- **Sauvegarde** : chez le roi (écrit dans les « Parchemins d'honneur ») en DQ I/II ; église/prêtre dans les suites ; mot de passe sur Famicom, pile sur NES US. [fait] https://archive.rpgamer.com/games/dq/dq2/text/info/dw2manual.txt ; https://en.wikipedia.org/wiki/Gameplay_of_Dragon_Quest ; https://www.hardcoregaming101.net/dragon-quest/
- **PNJ** : direction de chaque PNJ stockée (N/E/S/O) ; en DQ III, un PNJ qui bouge tire un nombre aléatoire dont 2 bits donnent la direction, déclenché par un compteur de frames global, un PNJ après l'autre. [fait] https://datacrystal.tcrf.net/wiki/Dragon_Warrior/RAM_map ; https://www.speedrun.com/dw3/guides/22w2v
- **Rencontres aléatoires NES** : tirage par pas, par type de tuile et par zone (grille 8×8 de zones). Plaine 1/24, marais/forêt 1/16, collines/désert 1/8, pont 1/48 ; zone de départ plus clémente ; l'article dit « indépendant du nombre de pas ». Répulsif = 128 pas. Donc **pas de compteur de pas** : tirage à chaque pas. [fait] https://dragon-quest.org/wiki/Encounter ; https://pastebin.com/pKkihMcv. Dans les donjons de DQ I : escaliers/coffre 1/24, murs de brique 1/16 (même pastebin).
- **Combat DQ I** : vue subjective, un héros contre un monstre, menu Combattre / Sorts / Fuir / Objet. [fait] https://www.hardcoregaming101.net/dragon-quest/ ; https://en.wikipedia.org/wiki/Gameplay_of_Dragon_Quest. Dégâts ennemis ≈ (Force − Défense/2)/4 à /2 ; héros ≈ ((ALÉA+256)×(Atq − Agi ennemi/2))>>10. [fait, pastebin] https://pastebin.com/pKkihMcv
- **Analyse de design** : deux approches de déclenchement (compteur de pas aléatoire vs probabilité par pas) ; frustrations (transitions longues, retours en arrière) ; remèdes (période de grâce, pas de combat sur escaliers, objet répulsif). [fait] https://www.gamedeveloper.com/game-platforms/revisiting-random-encounters
- **Non sourcé précisément** : vitesse de marche exacte (frames/case), durée d'un caractère de texte. Un indice : sur NES DQ, l'attente carte ne s'observe que par multiples de 16 frames, ce qui suggère un pas = 16 frames [à vérifier] https://tasvideos.org/Forum/Posts/60718.

### 1.2 Liste priorisée

| Prio | Fonction | Comportement / feel (reco sauf mention) |
|---|---|---|
| MUST | Grille + déplacement case par case | Case 16 px. Une pression lance un pas, interpolé linéairement sur 16 ticks à 60 Hz (~0,27 s/case, 3,75 cases/s ; réglable). Pas de diagonale. Entrée maintenue = enchaînement sans arrêt. Pas d'accélération. |
| MUST | Orientation | Un appui change toujours l'orientation. Si la case est bloquée : on tourne sur place (court délai ~4 ticks) sans bouger. Planche : bas×2, haut×2, gauche×2, droite×2 ; alternance des 2 frames à chaque case. Immobile = frame 0 de la direction. |
| MUST | Collisions | Test sur la case cible avant de démarrer le pas : tuile solide, bord de carte, PNJ, coffre. Pas de collision pendant le pas. Un seul mouvement en cours. |
| MUST | Caméra | Centrée sur le héros, suit la position interpolée, arrondie au pixel entier. Verrouillée aux bords de la carte (salle plus petite que l'écran : centrée avec fond noir). |
| MUST | Fenêtre de dialogue | Cadre bas d'écran, bordure claire, fond bleu foncé/palette du jeu. Texte lettre à lettre (~30–45 car/s, 3 vitesses plus tard). Valider pendant l'affichage = afficher tout. Fin de page : ▼ clignotant (~2 Hz) ; valider = page suivante ou fermeture. 2–3 lignes visibles, ~28 car. par ligne en 256 px. Le héros est figé pendant. |
| MUST | Entrées | Flèches/WASD, Entrée/Espace/Z = A (valider, ouvrir menu), Échap/X/Retour = B (annuler). Un « appui » = front montant, pas répétition automatique. |
| MUST | Menu de commandes | A en exploration (hors dialogue) ouvre une fenêtre en haut à gauche : Parler / Statut / Objets / Fouiller / Porte / Escalier (prendre un coffre en plus si on veut coller à DQ I ; sinon automatique à la DQ II). Curseur ▶ ; haut/bas ; A valide ; B ferme. Garder les 6 libellés français (CLAUDE.md liste Attaquer / Compétences / Objets / Fuir pour le combat). |
| MUST | Parler | Cible la case devant le héros. Si PNJ : il se tourne vers le héros et le dialogue s'ouvre. Sinon message « Personne ici. » |
| MUST | Statut | Fenêtre : nom, niveau, PV, PM, Or, EXP (+ Force/Défense/Agilité si dispo). Valeurs de `data/characters/guilhem_d_ussel.json` : hp/mp/atk/def/agi sont `null` → il faut des valeurs provisoires de sandbox (à définir, [invention]). |
| MUST | Objets | Fenêtre-liste (nom, ×quantité) ; sélection → effet (potion = soigne) ou message « Cela n'a aucun effet. » Inventaire vide : « Vous ne portez rien. » Capacité 8 ou illimitée au choix. |
| MUST | Coffres | Tuile coffre solide. Fouiller/Prendre (ou A en étant en face) : message « Vous trouvez X ! », ajout à l'inventaire, tuile devient « coffre ouvert » (voir 3.3 : sprite absent, contournable avec la frame pleine/fermée + flag). Une fois ouvert, vide pour toujours. |
| MUST | Portes | Porte fermée solide ; commande Porte (devant) ou contact. Clé : une clé (objet `key`) la déverrouille ; sans clé : « Elle est verrouillée. » Pour la v0, une porte non verrouillée + une porte verrouillée avec clé dans le coffre = boucle de gameplay minimale. |
| MUST | Escaliers / changement de carte | Commande Escalier sur la tuile d'escalier, ou automatique au contact. Fondu noir bref (~0,25 s) puis chargement de la carte cible, position et orientation d'arrivée définies. Sandbox : 2 cartes (salle + étage/cave) pour valider le mécanisme. |
| MUST | PNJ statiques | Entité solide, orientée, texte propre. Se tourne vers le héros en parlant. |
| SHOULD | PNJ qui marchent | Toutes les ~1–3 s, tirage d'une direction parmi 4 + « rester » ; même pas 16 ticks, mêmes collisions, confinés à un rayon autour de leur point d'origine ; figés pendant un dialogue. (DQ III : tirage aléatoire sur 2 bits, un PNJ à la fois — voir faits.) |
| SHOULD | Panneaux / plaques | Tuile ou objet parlable/fouillable qui affiche du texte. Aucune tuile « panneau » n'existe dans nos feuilles (voir 3.3) ; peut utiliser `desk` ou `shelf`. |
| SHOULD | Fouiller | Message pour la case sous les pieds (souvent « Vous ne trouvez rien. ») ; objets cachés plus tard. |
| SHOULD | Petite fenêtre de statut sur carte | Comme DQ I : s'affiche à l'arrêt (nom, PV, PM, Or). Peut être différée. |
| SHOULD | Pause/ESC propre | B ferme le menu ; Échap en exploration sans menu ouvre le menu ; retour à l'accueil via entrée de menu « Quitter » (à décider). |
| SHOULD | Gamepad | Gamepad API standard (voir 2). |
| SHOULD | Sauvegarde locale | `localStorage` : carte, position, PV/PM, or, EXP, inventaire, coffres ouverts. Commande dédiée (type « Parler au roi » = ici PNJ « scribe »). Version du format dans la sauvegarde. |
| LATER | Rencontres aléatoires | Voir 1.3. |
| LATER | Combat | Voir 1.3. |
| LATER | Sorts/Compétences | Menu présent mais grisé en v0 (« Chant de vielle » dans `data/skills`, `mp_cost: null`). |
| LATER | Boutiques / auberge | Hors v0. |
| LATER | Équipement, niveau (EXP → LV), musique/SFX, transitions de combat | Hors v0. |

### 1.3 Rencontres aléatoires et combat : minimum à prévoir

**Recommandation : laisser le combat hors v0** (« pas de combat, mais prévoir l'emplacement »). Raisons : c'est une scène entière (UI, ennemis 32×32, formules, état) qui ne se teste pas dans une salle intérieure ; DQ I n'a d'ailleurs pas de rencontre sur certaines zones sûres ; les données ennemies existent (`data/enemies/*`, stats probablement `null` [à vérifier]).

À prévoir côté architecture pour ne pas se bloquer :
- Un hook de fin de pas `onStepFinished(tile)` qui peut appeler un `EncounterSystem` (v0 : inactif).
- Un `scene stack` (voir 2.3) permettant d'empiler une `BattleScene` plus tard sans toucher la carte.
- Format de carte : la clé `encounters` du schéma (zone, enemies, rate) est déjà prévue ; ignorer en v0.
- Si on veut un prototype jouable ensuite : tirage à chaque pas avec `rate` de la carte (ex. 1/24), période de grâce de quelques pas, pas de tirage sur escaliers/intérieur ; écran de combat minimal = fenêtre de texte « Un X apparaît ! » + menu Attaquer / Fuir + 1 ennemi + formules de dégâts ci-dessus.

---

## Partie 2 — Choix technique

### 2.1 Comparaison

Faits communs : la mise à l'échelle nette se fait avec la taille du canvas = résolution logique, CSS `image-rendering: pixelated` et `imageSmoothingEnabled = false`, et un facteur entier [fait] https://developer.mozilla.org/en-US/docs/Games/Techniques/Crisp_pixel_art_look. Gamepad : polling `navigator.getGamepads()` à chaque frame, mapping standard A=0, B=1, croix=12–15 ; Firefox n'expose la manette qu'après un appui [fait] https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API. Pas fixe + interpolation : accumulateur, `dt` fixe, `alpha = reste/dt` [fait] https://gafferongames.com/post/fix_your_timestep/.

| Critère | (a) TS + Canvas 2D + Vite | (b) Phaser 3 | (c) Godot 4 (export web) |
|---|---|---|---|
| Lancement | `npm run dev` (Vite exige Node 20.19+/22.12+) [fait] https://vite.dev/guide/ ; `npm run build` donne un dossier statique (servi par n'importe quel serveur). | `npm run dev` via Vite aussi ; ou CDN. | Lancer depuis l'éditeur ; l'export web doit être servi en HTTP(S), pas `file://` ; threads → en-têtes COOP/COEP ; mono-thread par défaut depuis 4.3 [fait] https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html |
| Pixel-perfect | Total contrôle : canvas 256×224 ou 320×240, facteur entier calculé au resize. | `pixelArt: true` = `roundPixels` + sans antialias [fait, via changelog 3.x] https://app.unpkg.com/phaser@3.70.0/files/changelog/3.11/CHANGELOG-v3.11.md ; mode `Scale.FIT`/`zoom` entier à configurer. | Mode « viewport / integer scaling » du moteur ; OK mais réglages de projet à connaître [à vérifier]. |
| Clavier / gamepad | `keydown` + `event.code` ; Gamepad API à écrire (~60 lignes). | Clavier et gamepad intégrés. | Action Map intégrée (clavier + manette). |
| Tuiles / cartes | À écrire (~100 lignes : drawImage par tuile, cache dans un offscreen canvas). | Tilemap intégrée (Tiled / tableaux de données). | TileMap/TileSet natifs, éditeur visuel. |
| Taille | Quelques Ko + (dev) Vite, TypeScript, Vitest. | Bundle ~1 Mo minifié ; paquet npm lourd au disque (144 Mo décompressé) [fait, via résultats de recherche] https://npmjs.com/package/phaser | Modèle web : `.wasm` de plusieurs Mo (compressible ~×4) [fait pour le ratio, taille exacte à vérifier] https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html |
| Testabilité | Excellente : logique pure en TS (grille, déplacement, dialogue) testable par Vitest sans canvas. Vitest exige Vite ≥6.4 et Node ≥22.12 [fait] https://vitest.dev/guide/ | Moyenne : on peut isoler la logique, mais le moteur invite à la mélanger aux scènes. | Faible : GDScript + GUT/gdUnit, hors toolchain JS/Node du repo. |
| Licence | MIT (Vite, Vitest, TS Apache-2.0) | MIT [fait] https://phaser.io/oss/docs/phaser/getting-started/what-is-phaser | MIT (Godot) [à vérifier, bien connue] |
| PNG 16×16 existants | Chargement direct `Image` + `drawImage(sx,sy,16,16,…)`. | Spritesheet `frameWidth:16` natif. | Import en `AtlasTexture`/TileSet natif. |
| Coût de montée en compétence | Moyen (il faut écrire boucle, entrée, tuiles) mais le jeu est petit. | Bas à moyen ; dépendance et conventions Phaser. | Moyen ; nouvel outillage et dépôt de données (JSON du repo à réimporter). |

### 2.2 Recommandation [reco]

**Option (a) : TypeScript + Canvas 2D + Vite, sans moteur**, avec Vitest pour la logique.
Arguments :
1. Le périmètre v0 (une salle, déplacement par case, fenêtres de texte) est exactement ce qu'un moteur ajoute peu : pas de physique, pas d'animation complexe, pas de scène 3D. Tuiles + sprites = ~300 lignes.
2. DQ est piloté par des **fenêtres de texte et une grille discrète** ; on contrôle mieux le feel (délais de rotation, ▼, vitesse de texte) sans cadre imposé.
3. Testabilité : la logique pure (grille, mouvement, dialogue, menu) sans dépendance au canvas se couvre par des tests unitaires rapides, et le repo valide déjà les JSON en Python stdlib.
4. Les assets du repo sont des PNG 16×16 et des JSON de grille : aucune conversion nécessaire.
5. Lancement : `npm install && npm run dev`. Build statique ensuite. Pas de dépendance d'exécution (seulement dev : vite, typescript, vitest).
Risques assumés : écrire soi-même caméra/tuiles/gamepad (petit) ; si le jeu grossit (combat, effets), migrer vers Phaser reste possible car la logique pure reste indépendante. Phaser (b) est le plan B raisonnable ; Godot (c) est surdimensionné pour cette v0 et casse le flux `npm`.
Remarque : « ouvrir un fichier » (`file://`) ne marche pas avec les modules ES et `fetch` sur certains navigateurs [à vérifier] ; viser `npm run dev` / `npm run preview`.

### 2.3 Architecture minimale [reco]

```
game/
  index.html               # canvas + CSS image-rendering: pixelated
  src/
    main.ts                # démarre boucle, enregistre scènes
    core/
      loop.ts              # pas fixe 60 Hz, accumulateur, alpha de rendu
      input.ts             # clavier + gamepad -> actions {up,down,left,right,confirm,cancel}; fronts montants
      scene.ts             # interface Scene {update(dt), render(ctx, alpha), onEnter/onExit}; pile de scènes
      assets.ts            # chargement PNG/JSON (Promise.all)
      renderer.ts          # résolution logique 320x240 (ou 256x224), facteur entier, letterbox
    scenes/
      menu-scene.ts        # écran titre : « Nouvelle partie » (+ « Continuer » plus tard)
      game-scene.ts        # exploration : map, héros, PNJ, fenêtres
    world/
      tilemap.ts           # chargement carte, légende -> tuile + flags (solide, porte, escalier)
      entity.ts            # Entity {gridPos, facing, moving, progress}
      movement.ts          # logique pure : tentative de pas, collisions, interpolation
      npc.ts               # comportements static / wander
      interactions.ts      # parler, fouiller, coffre, porte, escalier
    ui/
      window.ts            # cadre de fenêtre (nine-patch dessiné)
      dialogue.ts          # machine à états : typing -> waiting(▼) -> closed
      command-menu.ts      # liste verticale avec curseur
      status-window.ts
    state/
      game-state.ts        # héros (PV, PM, or, EXP), inventaire, flags (coffres, portes), mapId
      save.ts              # localStorage, version
  tests/                   # Vitest : movement, dialogue, interactions, parser de carte
```

Principes : `world/` et `state/` et `ui/dialogue.ts` ne touchent ni DOM ni canvas (testables) ; le rendu est séparé. Boucle : `accumulator += frameTime; while (acc >= 1/60) update(); render(alpha)`. Écran d'accueil et jeu = deux scènes ; le bouton déclenche `scenes.replace(new GameScene('sandbox_room'))`. Prévoir la pile pour des scènes superposées (dialogue/menu/combat).
Mise à l'échelle : `scale = floor(min(innerWidth/W, innerHeight/H))`, canvas CSS = `W*scale × H*scale`, centré, fond noir. Résolution recommandée : **320×240** (20×15 cases) ; alternative **256×224** (16×14, ressemble à NES/SNES). Pour une salle de 20×15, 320×240 montre la pièce entière.

---

## Partie 3 — Brancher nos assets

### 3.1 Faits constatés dans le repo

- `assets/sprites/guilhem_d_ussel.png` : 128×16 RGBA, 8 frames de 16×16 ; ordre bas×2, haut×2, gauche×2, droite×2 (confirmé par `assets/src/guilhem_d_ussel.json` : 8 frames ; frames 4–5 regardent à gauche, 6–7 à droite, visuellement). Index frame = `dir*2 + step` avec dir : 0=bas, 1=haut, 2=gauche, 3=droite ; source x = frame×16.
- `assets/sprites/guilhem_d_ussel_portrait.png` : 32×32 RGBA (+ `@8x`, 256×256). Les `@8x` / `@6x` sont des aperçus : **ne pas les charger** dans le jeu.
- Autres personnages présents (même convention de nommage) : anna_maria, averroes, bartolomeo, hugues_de_fer, nedjm_arslan, robert_de_locksley, avec portraits. Aucun sprite de villageois générique. Taille de `anna_maria.png` vérifiée : 128×16 ; autres planches [à vérifier], supposées identiques.
- `assets/tiles/*.png` : 128×64 (8×4 tuiles 16×16) : `carte_monde`, `interieurs`, `ruelles_cour`, `vieux_port`. **`interieurs.png` existe** (et `assets/src/interieurs.json`), donc la feuille n'est plus en cours de création. Noms dans la clé `tiles` (4 lignes × 8) ; index = `ligne*8 + colonne`.
- Contrôle visuel de `interieurs@6x.png` : conforme aux noms ; `floor_stone_a/b` et `wall_abbey/floor_abbey` sont des tuiles de pierre sans bordure marquée. Transparence des tuiles d'objets (chest, barrel, chair…) : [à vérifier] ; si elles sont opaques, l'objet porte son propre fond ; sinon dessiner le sol dessous.
- `schemas/level.schema.json` : champs `id` (snake_case), `name`, `chapter` (`ch1..ch5|epilogue`), `kind` (`hub|dungeon|overworld|interior`), `legend` (caractère → sens, texte libre), `floors[]` {`name`, `tiles` (une chaîne par ligne, 1 car. = 1 tuile), `npcs` [{id, at:[x,y], dialogue}], `chests` [{at, item}], `encounters`, `puzzles`}, `exits` [{to, condition}]. `additionalProperties:false` au niveau racine et au niveau d'un floor ; **pas** sur les éléments de `npcs`, `chests`, `exits`. `scripts/validate.py` vérifie que `chest.item` existe dans `data/items` et les ennemis dans `data/enemies` ; ne vérifie pas les ids de PNJ. `data/levels/` est vide.
- `data/characters/guilhem_d_ussel.json` : name « Guilhem d'Ussel », class « Chevalier Troubadour », skills `chant_de_vielle` ; stats `hp/mp/atk/def/agi` = `null`.
- Objets existants (`data/items`) : `arc_renforce`, `epee_longue`, `bourse_du_viguier` (quest, 100 deniers), `parchemin_scelle` (key, lâché par le Borgne). Aucune clé de porte, aucune potion : pour la sandbox, il faudra ajouter 1–2 objets (ex. `cle_de_la_cave`, `fiole_de_soin`) dans `data/items` (nouvelle demande, hors périmètre de cette note) ou utiliser `bourse_du_viguier` pour le coffre.

### 3.2 Format de carte proposé [reco]

Compatible avec le schéma sans modification, en s'appuyant sur : la `legend` (un caractère = un sens, ici « `feuille:tuile` » + flags en suffixe), les clés libres dans `npcs`, `chests`, `exits`.

```json
{
  "id": "sandbox_room",
  "name": "Salle d'essai",
  "chapter": "ch1",
  "kind": "interior",
  "legend": {
    "#": "interieurs:wall_face|solid",
    "T": "interieurs:wall_top|solid",
    ".": "interieurs:floor_stone_a",
    ",": "interieurs:floor_stone_b",
    "w": "interieurs:floor_wood",
    "=": "interieurs:rug_center",
    "C": "interieurs:chest|solid|chest",
    "D": "interieurs:door|solid|door",
    "S": "interieurs:stairs|stairs",
    "B": "interieurs:bed_head|solid",
    "b": "interieurs:bed_foot|solid",
    "K": "interieurs:shelf|solid|readable",
    "F": "interieurs:fireplace|solid",
    "t": "interieurs:table|solid",
    "@": "spawn"
  },
  "floors": [
    {
      "name": "Salle d'essai",
      "tiles": ["…15 lignes de 20 caractères…"],
      "npcs": [
        {"id": "anna_maria", "at": [6, 5], "dialogue": "Bienvenue, chevalier !", "sprite": "anna_maria", "behavior": "static", "facing": "down"},
        {"id": "bartolomeo", "at": [12, 8], "dialogue": "On dit que le coffre cache une clé.", "sprite": "bartolomeo", "behavior": "wander", "radius": 2}
      ],
      "chests": [{"at": [17, 3], "item": "bourse_du_viguier"}]
    }
  ],
  "exits": [
    {"to": "sandbox_cellar", "at": [10, 1], "arrive": [3, 3], "facing": "down", "kind": "stairs"}
  ]
}
```

Règles de lecture :
- Chaque caractère de `legend` a la forme `feuille:nom_de_tuile|flag|flag`. Flags : `solid`, `door`, `chest`, `stairs`, `readable`. Le sprite de tuile se retrouve par le nom dans la clé `tiles` du JSON source de la feuille (le dev peut générer un index nom → (col,ligne) au build, ou le lire depuis `assets/src/*.json`).
- `@` (spawn) est une entrée de légende sans tuile (le sol sous `@` = tuile par défaut du floor, à convenir : `.`). Cela évite d'ajouter `spawn` au schéma, interdit au niveau floor.
- Les clés `sprite`, `behavior`, `radius`, `facing` (PNJ) et `at`, `arrive`, `facing`, `kind` (exit) sont des **extensions autorisées** par le schéma actuel (pas de `additionalProperties:false` sur ces objets) mais hors contrat : à documenter dans le schéma pour les rendre officielles.
- Les `exits` du schéma n'ont pas de position ; l'extension `at` est nécessaire. Extensions à proposer au schéma (changement `proposed`, à valider humainement) : `floors[].spawn`, `exits[].at/arrive/facing/kind`, `npcs[].sprite/behavior/radius/facing`, `chests[].opened_tile`, `legend` structuré. En attendant : tout passe par la légende et les clés libres.
- Plusieurs cartes ⇔ plusieurs fichiers `id` distincts, reliés par `exits[].to`. Le `floors[]` multiple du schéma peut aussi servir pour un étage (cave) ; choix à trancher.
- `chapter: "ch1"` est obligatoire par le schéma : la sandbox n'appartient à aucun chapitre → choix provisoire [adaptation]. Placer le fichier sous `data/levels/` le soumet à `validate.py` : tout objet référencé doit exister dans `data/items`. Alternative : `game/public/maps/` (hors pipeline).

### 3.3 Tuiles à utiliser (vérifiées dans `assets/src/interieurs.json`)

| Besoin | Tuile (`interieurs`) | Position (col,ligne) | Remarque |
|---|---|---|---|
| Sol principal | `floor_stone_a`, `floor_stone_b` | (0,0),(1,0) | Alterner pour casser la répétition |
| Sol bois (chambre) | `floor_wood` | (2,0) | |
| Mur (haut / face) | `wall_top`, `wall_face` | (6,0),(7,0) | Ligne du haut = `wall_top`, ligne suivante = `wall_face` [à vérifier visuellement] |
| Tapis | `rug_top`, `rug_left`, `rug_center`, `rug_right`, `rug_bottom`, `rug_corner_tl` | (4,0),(5,0),(3,0),(1,3),(2,3),(6,3) | Coins TR/BL/BR absents : faire un tapis sans coins (rectangle `top/left/center/right/bottom`) ou 2×2 |
| Fenêtre | `window` | (0,1) | À poser sur un mur |
| Décor | `column`, `candelabra`, `shelf`, `fireplace`, `barrel`, `table`, `desk`, `chair`, `pew`, `altar`, `fountain` | (1,1),(5,1),(0,2),(1,2),(4,2),(7,3),(6,1),(7,1),(4,1),(3,1),(0,3) | |
| Lit | `bed_head`, `bed_foot` | (2,2),(5,3) | 1×2 vertical |
| **Coffre** | `chest` | (3,2) | **Pas de variante ouverte** |
| **Porte** | `door` | (5,2) | **Pas de variante ouverte** dans `interieurs` ; `porte_ouverte` / `porte_fermee` existent dans `ruelles_cour` (4,1)/(5,1) mais style extérieur |
| **Escalier** | `stairs` | (6,2) | Un seul sens (pas de montant/descendant) ; `escalier_haut`/`escalier_bas` existent dans `ruelles_cour` (0,2)/(1,2) |

Manques à signaler (demandes d'assets, hors périmètre ici) : coffre ouvert, porte ouverte (intérieur), escalier descendant/montant distincts, panneau/plaque, coins de tapis, sprites de PNJ génériques (villageois, marchand), icône de curseur (▶ et ▼ à dessiner en code). Palette de fenêtre : à tirer de `interieurs.json` (`o` #2a1f2d, `b` #2f4a6b, `p` #efe6d0).
Contournement coffre ouvert en v0 : après ouverture, remplacer la tuile par `floor_*` (coffre « disparaît ») ou teinter la tuile ; c'est un choix visuel à valider.

Salle de test crédible [reco] (20×15) : mur du haut (`T`/`#` + 2 `window`) ; tapis central 5×3 ; lit (`B`/`b`) et cheminée dans un coin ; table + 2 chaises ; étagère (`K`, parlable) ; coffre à droite ; porte au mur ; escalier vers une seconde carte ; PNJ statique près de la cheminée, PNJ errant près de la table ; spawn devant le tapis.

---

## Points ouverts / à vérifier

1. Vitesse de marche NES exacte, cadence de texte exacte, durées de rotation sur place : non sourcées ; valeurs ci-dessus = [reco].
2. Lecture intégrale de Fandom/StrategyWiki/pastebin non faite ; les chiffres de rencontres viennent de https://dragon-quest.org/wiki/Encounter (page « Encounter » complète lue) et d'un pastebin communautaire (confiance moyenne).
3. Stats de Guilhem et des ennemis `null` : à fournir pour statut/combat.
4. Objets sandbox manquants (clé, potion) : décision d'ajout dans `data/items`.
5. Extensions du schéma de niveau et statut `chapter` de la sandbox : décision humaine.
6. Résolution logique (320×240 vs 256×224) : choix à valider.
7. Assets manquants listés en 3.3.

## Sources

- https://dragon-quest.org/wiki/Command_menu
- https://dragon-quest.org/wiki/Encounter
- https://pastebin.com/pKkihMcv
- https://www.gamedeveloper.com/game-platforms/revisiting-random-encounters
- https://archive.rpgamer.com/games/dq/dq2/text/info/dw2manual.txt
- https://en.wikipedia.org/wiki/Gameplay_of_Dragon_Quest
- https://www.hardcoregaming101.net/dragon-quest/
- https://criticalvideogamestudies.com/?p=1638
- https://datacrystal.tcrf.net/wiki/Dragon_Warrior/RAM_map
- https://www.speedrun.com/dw3/guides/22w2v
- https://tasvideos.org/Forum/Posts/60718
- https://developer.mozilla.org/en-US/docs/Games/Techniques/Crisp_pixel_art_look
- https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API
- https://gafferongames.com/post/fix_your_timestep/
- https://vite.dev/guide/
- https://vitest.dev/guide/
- https://phaser.io/oss/docs/phaser/getting-started/what-is-phaser
- https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html
