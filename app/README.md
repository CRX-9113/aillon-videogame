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

**Menu** (Échap / M / X) : Statut, Objets, Commandes (page d'aide paginée), Son (100 % / 50 % / coupé), Sauvegarder, Charger, Quitter. Les entrées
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
    audio/             sound-ids, backend (interface + Web Audio réel + nul + factice), manager (variantes, jitter, voix, limite de fréquence, réglages), manifest + loader (chargement tolérant), sfx-files (import Vite), events (table événement -> son, matériaux de sol, compteur de blips), settings (volume/mute persistés)
    core/battle/       combat pur (sans canvas) : types, defaults (valeurs de repli), rules (dégâts, ordre, fuite, statuts, IA), battle (machine à états), factory (JSON -> combattants), rewards (EXP/niveaux), sfx (événement -> son)
    battle-data.ts     charge data/enemies, characters, skills (stats `null` -> repli) et construit l'embuscade de démonstration
    state/             game-state (héros, inventaire, coffres/portes ouverts, temps de jeu), slots (3 emplacements localStorage, versionnés, slots illisibles, migration v0)
    render/            sprites, world-renderer
    scenes/            battle-scene (combat : menus, boîtes de dialogue, sons), title-scene (accueil : lancer, charger, commandes), game-scene (exploration + menu + dialogue + fondu), pause-menu (menu du jeu : statut, objets, aide, sauvegarde, chargement, quitter), context (services : pile, assets, stockage, horloge, openGame/openTitle)
  tests/               Vitest : boucle, entrées, police, dialogue, menu, cartes, mouvement, caméra, interactions, emplacements, menus et confirmations
```

Principes : tout ce qui est règle (mouvement, collisions, dialogue, menus, interactions, sauvegarde) est pur et testé
sans canvas ; `scenes/` et `render/` sont la colle. Résolution logique 320×240 (20×15 tuiles de 16 px), canvas
mis à l'échelle par facteur entier, centré, `image-rendering: pixelated`. Un pas du héros dure 16 ticks (1 px/tick), donc
pas d'interpolation de rendu. Le hook `onStepFinished` de `game-scene.ts` (escaliers aujourd'hui) est l'endroit où
brancher les rencontres aléatoires ; la `SceneStack` empile la scène de combat sur l'exploration.

## Combat

Module pur `src/core/battle/` (testé dans `tests/battle.test.ts`), scène `src/scenes/battle-scene.ts`. Règles : `factory/rpg/general/combat-plan.md` §2-3 ; formules et valeurs marquées **[invention]** à calibrer.

- **Tour** : chaque membre vivant reçoit un ordre (B revient au membre précédent), puis les actions se résolvent par Agilité décroissante (× 0,9-1,1 d'aléa, égalité : joueur d'abord). Équipe de 1 à 4 (`RangeError` au-delà), 1 à 6 ennemis.
- **Dégâts** : `max(1, (Attaque × puissance − Défense) × [0,9 ; 1,1])`, critique 1/16 ×1,5. Courage : Attaque ×1,25.
- **Statuts** : étourdi et sommeil (tour passé ; un coup réveille), saignement (maxPV/16), poison (maxPV/8), brûlure (maxPV/10), courage ; durée décomptée en fin de tour. Un ennemi peut infliger un statut (`onHit`).
- **Fuite** : une fuite engage toute l'équipe ; chance `50 % + 5 %` par point d'Agilité moyenne d'écart (10-95 %) ; impossible si `canFlee: false` (boss, combat imposé).
- **IA ennemie** : attaque une cible vivante au hasard (`random`) ou la plus blessée (`weakest`, champ `ai` optionnel du JSON ; le texte libre `behavior` n'est pas interprété).
- **Compétences** : `chant_de_vielle` (courage d'équipe), `onguent_d_ibn_rushd` (soin de 15 PV) ; coûts en PM par défaut (2) tant que `mp_cost` est `null`. Les types sans règle (ex. `steal`) sont ignorés. **Objets** : potion d'herbes (15 PV).
- **Fin** : victoire (EXP, deniers, drops à 50 % chacun ; niveau 2 à 10 EXP, 3 à 30 : `5·(n−1)·n`, +6 PV et +1 PM par niveau), défaite (dans la sandbox : Guilhem est remis sur pied, deniers conservés ; le retour au point de sauvegarde viendra avec les `sv_*`), fuite.
- **Données** : stats de `data/enemies` et `data/characters` lues champ par champ ; un `null` retombe sur `core/battle/defaults.ts` (Guilhem 30 PV/12 ATK/4 DEF/8 AGI, Hugues, Averroès, ennemis par palier). Les PV/PM de Guilhem viennent de la partie en cours (`state.hero`).
- **Sons** : uniquement les événements existants (`audio/events.ts`), table `core/battle/sfx.ts` : coup `bump`, soin `potionUse`, courage `menuConfirm`, statut/échec `error`, fuite `stairs`, victoire `itemGet`, menus `menu*`, texte `text_blip`. Aucun son de combat dédié n'existe : à commander.
- **Démo** : dans l'abbaye (`sandbox_abbaye`), marcher sur la case (11, 10) de la nef déclenche l'embuscade de ch1 (2 coupe-jarrets contre Guilhem seul), une fois par visite de la scène. Raccourci : `?autostart=abbaye&battle` (combat direct), `&party=hugues_de_fer,averroes` ajoute des compagnons. Le combat n'est pas sauvegardé : récompenses et PV passent dans la partie, la case n'est pas mémorisée.
- **Dessin** : fenêtre d'équipe (PV/PM/statut), fond d'image (`assets/backgrounds/`, selon la carte ou le champ `background` de `battle`), ennemis en sprites `assets/sprites/<id>_battle[_v2].png` (silhouette de brigand si absent), commandes à gauche, listes (compétences, objets, cibles) à droite, messages qui défilent seuls (A accélère).

## Format de carte (`data/levels/`, schéma inchangé)

Entrée de `legend` : `couche[+couche][|flag…]`, couche = `feuille:tuile` (le nom vient de la clé `tiles` de
`assets/src/<feuille>.json`). Les objets se posent sur un sol par superposition (`interieurs:floor_wood+interieurs:chest`).
Flags : `solid`, `chest`, `door`, `stairs`, `key=<id objet>`, `text=<message de Fouiller>`.
`@` = `spawn|<couche de sol>` (exactement un par carte). Extensions libres : `npcs[].sprite/facing/behavior`,
`chests[]` (`at`, `item`), `exits[]` (`to`, `at`, `arrive`, `facing`, `kind`). Un `\n` dans `dialogue` = nouvelle page.
Un coffre ou une porte ouverts perdent leur couche d'objet (il n'existe pas de tuile « ouvert »).

## Son (effets des actions du joueur)

Fichiers produits hors de l'app : `assets/audio/sfx/manifest.json` (`{"version":1,"sounds":{"<id>":{"files":[…],"volume":0..1,"pitchJitter":0..0.15}}}`)
et les WAV. Vite les importe (`import.meta.glob`, manifeste en `?raw`, WAV en `?url`) ; aucun son n'est généré par le code.

- **Moteur** (`src/audio/`) : Web Audio derrière l'interface `AudioBackend` (réel, nul, factice pour les tests). `AudioManager.play(id)` choisit une
  variante sans jamais répéter la précédente, applique `playbackRate = 1 ± pitchJitter`, plafonne à 8 voix et limite `bump` à un toutes les 350 ms.
- **Tolérance** : manifeste ou fichier absent, JSON cassé, WAV non décodable = silence pour ce son, une ligne `[audio] …` dans la console, jamais de plantage.
  L'`AudioContext` est créé et débloqué au premier geste clavier/pointeur (autoplay) ; avant, les sons sont ignorés.
- **Réglages** : entrée « Son » du menu (100 % -> 50 % -> coupé), persistée dans `localStorage` sous `marseille1198.audio.v1` (`{version, volume, muted}`) ; stockage absent ou en erreur = réglage valable pour la session seulement.
- **Événements** : le jeu n'émet que des `SfxEvent` (`ctx.audio.emit`), traduits par la table pure `cuesFor` (`audio/events.ts`) :

| Événement | Son(s) |
|---|---|
| Pas terminé | `step_wood` (`floor_wood`), `step_rug` (`rug_*`), `step_stone` (`floor_stone_*`, `floor_abbey`, défaut) selon la tuile d'arrivée |
| Marcher contre mur / PNJ / coffre / bord | `bump` (limité en fréquence) |
| Clé utilisée sur la porte | `door_unlock` puis `door_open` (+0,25 s) |
| Porte verrouillée sans clé | `door_locked` |
| Coffre ouvert | `chest_open` puis `item_get` (+0,4 s) |
| Menu : ouvrir / fermer | `menu_open` / `menu_close` |
| Menu : curseur, valider, annuler | `menu_move`, `menu_confirm`, `menu_cancel` |
| Dialogue | `text_blip` une lettre visible sur deux (jamais sur un espace) ; `text_advance` à chaque page et à la fermeture |
| Potion utilisée | `potion_use` |
| Escalier | `stairs_step` puis `transition_fade` (+0,12 s, pendant le fondu) |
| Sauvegarde réussie | `save_ok` |
| Action impossible (entrée grisée, objet sans effet, sauvegarde ou chargement impossible) | `error` |

`door_close` et `chest_close` sont chargés et prêts (`SfxEvent` `doorClose` / `chestClose`) mais **aucune action de fermeture n'existe** dans le jeu : ils ne sont pas câblés.
`item_get` n'a pas d'autre source que le coffre aujourd'hui (l'événement `itemGet` existe pour les futures récompenses).

- **Diagnostic** : en `npm run dev`, `?audiodebug` débloque l'audio, joue chaque son et journalise `[audio-debug] contexte=running … lancés=23 voixRestantes=0`.
  Le chargement affiche `[audio] 23/23 sons prêts (31 fichiers décodés)` (aussi en production).
- **Exécutable Electron** : la CSP de `desktop/src/main.js` (`connect-src 'self' data: blob:`, MIME `audio/wav`, `supportFetchAPI`) autorise `fetch` + `decodeAudioData` des WAV (voir « Limites »).

## Musique

Les 65 WAV de `assets/audio/music/` sont chargés **à la demande** (URLs via `import.meta.glob ?url` dans `src/audio/music-files.ts`, décodage au premier usage, émis comme assets par Vite). `src/audio/music.ts` (`MusicPlayer`) : un seul thème en boucle, fondu enchaîné 0,6 s, un thème déjà en cours n'est pas relancé ; jingles one-shot (sans `then` la musique est mise en sourdine puis reprend ; avec `then` elle est coupée puis le thème demandé démarre). Volume musique 0,5 sous le volume maître ; le menu « Son » (mute/volume) s'applique ; sortie indisponible = silence, aucune exception.

- Script : `{"op":"music","track":"bgm_ch1_quais"}` / `{"op":"music","stop":true}` ; `{"op":"jingle","track":"bgm_ch1_jingle_fin"}` ; `music` optionnel sur `battle`. Les ids de piste sont validés par `validateBook` (`facts.tracks`).
- `src/content/music.json` : thème par carte (`chN/carte`, sinon `carte`), thème de combat (ennemi > carte > chapitre), jingles de victoire / sauvegarde / recrutement. Une commande `music` dure jusqu'au prochain changement de carte ; après un combat gagné : jingle de victoire puis reprise du thème de la carte.
- Choix des thèmes d'après `docs/audio/music.md` ; rien n'a été écouté en jeu.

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

## Chapitres (moteur de scripts)

Un chapitre = un JSON `src/content/chN.json` (types dans `src/engine/types.ts`), sans code spécifique : `Lancer le jeu` ouvre `ch1` (`?autostart=ch1` en dev).

- `scripts` : commandes `say`, `system`, `card`, `choice` (`again` repose la question), `set/clear/if/run/end`, `join/leave` (compagnons), `clue` (Carnet, +8 EXP à l'équipe), `give/take/gold/exp/heal`, `battle` (combat scripté, `onVictory/onFlee` ; `onDefeat` : `checkpoint` par défaut = retour au dernier point `sv_*` du chapitre ou au début de la scène, équipe soignée, `retry` = on recommence le combat, `continue`), `fade/wait/teleport`, `save` (point `sv_*`), `showNpc/hideNpc/moveNpc/faceNpc`, `openChest`, `openDoor` (déverrouille une porte sans clé), `night`, `chapter` (enchaîne sur le livre d'un autre chapitre, état conservé).
- `maps.<carte>` : `onEnter` (`once`), `triggers` (case ou rectangle), `npcs` (visibilité, dialogues conditionnels), `addNpcs`, `cells` (remplace texte/coffre), `guards` (case infranchissable tant que la condition est fausse).
- `maps.<carte>.encounters` : zones de rencontres aléatoires (`at` = rectangle, `rate` par pas, `groups` d'ennemis tirés au hasard, `when`, `intro`) ; 6 pas de grâce après chaque arrivée/combat, fuite possible, défaite = équipe remise sur pied.
- `start` peut porter l'état d'entrée d'un chapitre : `level`, `companions`, `flags`, `clues` (utilisé par `?autostart=chN`).
- Conditions : `flag`, `!flag`, `item:x`, `clue:x`, `party:x`, `gold:n` (au moins n deniers), tableau = ET, `{or}`, `{not}`.
- `engine/validate.ts` vérifie un livre (références, coordonnées, drapeaux jamais posés, glyphes de la police) : `tests/chapter.test.ts`. Pas de capitales accentuées dans les textes (la police n'en a pas).
- Le Carnet (menu pause) liste les indices ; l'état de partie sauvegarde drapeaux, indices et compagnons.

**ch3** (« Les Chemins de Provence », `?autostart=ch3`) : carte du monde, auberge, camp d'écorcheurs (poudre/feu persan, 3 vagues, chef facultatif), village-étape (costumier, boutique), pied des Baux. Boutiques et repos d'auberge sont écrits en JSON (`choice` + `gold:n` + `gold` négatif + `give`). Feu persan : objet de combat de zone (40 dégâts, brûlure 30 %), sans tir ami. Au plus 4 combattants (Guilhem + 3 premiers compagnons) ; les autres restent en réserve et gagnent l'EXP.
Limites ch3 : équipement (costumes exceptés, sans effet), compétences nouvelles (Anna, Locksley, Hugues, Nedjm), phases du chef, flèches/résine en combat et composition d'équipe non gérés.

**ch2** (« Sept contre les Baux », fin de ch1 → ch2 automatique, ou `?autostart=ch2`) : Ville Basse (achats et repos écrits en JSON), recrutements de Locksley, Bartolomeo, Anna et Nedjm, tanneries (3 vagues), conseil de guerre, annexe facultative (entrepôt, caves, Borgne de Gênes). Équipe : Guilhem + 3 compagnons combattent ; menu pause **Equipe** pour échanger actifs et réserve (la réserve gagne la moitié de l'EXP de combat). Le point de reprise après défaite n'est gardé qu'en mémoire (après un chargement : début de la scène).
Limites ch2 : équipement sans effet sur les stats, compétences nouvelles (tir précis, vol à la tire…) non gérées, enchaînement ch2 → ch3 non câblé.

## Limites connues de la v0

- Stats de Guilhem : **placeholders** dans `src/state/game-state.ts` (les stats du JSON sont `null`, rôle de l'agent rpg-systems) ; effet de la potion (15 PV) dans `src/world/interactions.ts`.
- Combat : une seule rencontre de démonstration, pas de rencontres aléatoires, pas d'équipement, boss à phases ni composition d'équipe dans un menu ; la composition de la démo est fixée par l'URL.
- Hors v0 : rencontres aléatoires, sorts, boutiques, équipement, niveaux, manette, PNJ qui marchent, vitesse de texte réglable.
- Police : pas de capitales accentuées (É, À…). Seule la feuille `interieurs` est chargée ; un seul étage (`floors[0]`) par carte.
- Sauvegardes liées au navigateur et à l'adresse du site (pas d'export, pas de synchronisation) ; tests de persistance faits en Chrome headless, pas sur clavier réel.
- Un emplacement illisible n'est pas réparé : il faut l'écraser.
- Les stats de départ (PV 12/30…) sont des placeholders et s'affichent telles quelles dans les emplacements.
- Son : rien n'a été écouté par les développeurs de l'app ; l'équilibre des volumes, le rythme des pas et la hauteur des variantes sont à valider à l'oreille. Le premier appui de touche sert à débloquer l'audio (son éventuel de cet appui perdu). Pas de musique d'écran-titre, pas de curseur de volume fin (3 positions).
- Assets manquants : coffre ouvert, porte ouverte (intérieur), escalier montant/descendant distincts, panneau, coins de tapis, PNJ génériques.

## Chapitre 4 (château des Baux)

`?autostart=ch4` — contenu : `src/content/ch4.json`. Extensions du moteur (toutes optionnelles) :
- `team` (op + `start.team`) : équipe active ; `partyFromState` ne garde que ces ids. Sans `team`, comportement inchangé.
- `minigame` (`rhythm` | `archery` | `dosage`, `onWin`, `onFail`, `retry`) ; logique pure dans `src/core/minigames.ts`.
- `timer` / `timerStop` : compte à rebours d'exploration (en pause pendant les combats), `onExpire`.
- `battle` : `enemyHp` (fraction initiale du boss), `atkMult`, `phase {below?, turns?}` + `onPhase` pour les combats de boss en phases.
- Une sortie vers une carte non chargée est ignorée ; `arrive` est facultatif.

## Chapitre 5 et épilogue

`?autostart=ch5` (hôtel du Viguier, niveau 11, 6 compagnons) et `?autostart=epilogue` (quais, niveau 14) — contenu : `src/content/ch5.json`, `src/content/epilogue.json`. Sans extension du moteur : enquête finale (Ville Basse reliée par `triggers`/`guards` du livre), tanneries en vagues, recoupement du Carnet en choix, boss Aurélien en 2 phases (`phase` + `onPhase`, puis `enemyHp: 0.5`), jugement, adieux, mini-jeu de rythme facultatif (`minigame rhythm`) et carton FIN. Limite : la défense −30 % de la phase 2 n'est pas gérée par le moteur de phases.
