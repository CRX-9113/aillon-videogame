---
status: proposed
title: Recherche — look HD-2D (remake Dragon Quest III) en 2D navigateur, sans coût runtime
date: 2026-12-15
---

# Look HD-2D du remake DQIII : ce que c'est, comment l'approcher en Canvas 2D

Légende : **[fait]** = sourcé (URL) ; **[estim.]** = estimation/calcul de cette note ; **[reco]** = recommandation pour le jeu ; **[à vérifier]** = non confirmé.
Limites de la recherche : les pages Unreal Engine (spotlights Octopath, interview OT2), Siliconera et l'article Creative Bloq ont renvoyé 403 ou un contenu tronqué ; aucun article Digital Foundry dédié à DQIII n'a été trouvé ; aucun talk GDC/CEDEC technique n'a pu être lu. Les chiffres de **taille de sprite du remake ne sont publiés dans aucune source lue** : tout ce qui est dit là-dessus est [à vérifier] ou [estim.].

Contexte projet : sprites/tuiles 16×16, résolution logique 320×240 (20×15 tuiles), canvas mis à l'échelle par facteur entier, `image-rendering: pixelated` (`app/README.md`, `docs/art-style.md`).

---

## 1. Ce qu'est le look HD-2D du remake DQIII

### 1.1 Faits sourcés

- **Principe** : sprites pixel art 2D (personnages) posés dans des décors 3D, avec des effets modernes par-dessus. [fait] https://blog.playstation.com/2024/11/08/dragon-quest-iii-hd-2d-remake-interview-how-the-classic-rpg-was-revamped-for-its-ps5-debut/ ; https://en.wikipedia.org/wiki/HD-2D
- **Décors « entièrement rendus en 3D »**, avec caméra travaillée ; l'équipe d'Octopath a ajouté des éléments 3D qui « donnent un sens de profondeur » (pixel designer Shizuka Morimoto). [fait] https://en.wikipedia.org/wiki/HD-2D
- **Effets listés** : tilt-shift, profondeur de champ, bloom, éclairage volumétrique et brouillard, particules, parallaxe, le tout donnant un aspect de diorama. Un point de lumière fait projeter des ombres aux personnages et objets. [fait] https://en.wikipedia.org/wiki/HD-2D
- **Moteur** : Octopath Traveler = Unreal Engine 4 (petite équipe, 6 programmeurs au pic) ; DQIII HD-2D = Unreal Engine 5 (remake développé avec Artdink pour le portage ; PC/PS5/Xbox/Switch). [fait] https://en.wikipedia.org/wiki/HD-2D ; https://www.unrealengine.com/spotlights/octopath-traveler-s-hd-2d-art-style-and-story-make-for-a-jrpg-dream-come-true (via résultats de recherche, page non lisible) ; moteur UE5 pour DQIII via https://www.rpgsite.net/feature/18345-which-is-the-best-version-of-dragon-quest-iii-hd-2d-remake-ps5-switch-2-xbox-switch-and-pc-tested (recoupement indirect, [à vérifier] côté officiel).
- **Éclairage dynamique jour/nuit** appliqué aux graphismes HD (Octopath II, Triangle Strategy). [fait] résultat de recherche sur https://www.unrealengine.com/developer-interviews/octopath-traveler-ii-builds-a-bigger-bolder-world-in-its-stunning-hd-2d-style (page non lisible directement).
- **Couleurs** : palette « riche et vive » de Dragon Quest ; les palettes sont proches de l'original pour que le jeu reste reconnaissable ; couleurs de classe conservées (Toriyama). [fait] https://blog.playstation.com/2024/11/08/dragon-quest-iii-hd-2d-remake-interview-how-the-classic-rpg-was-revamped-for-its-ps5-debut/
- **Profondeur de champ** : Yuji Horii a jugé le flou initial « bien trop intense » (gêne visuelle) ; il a été réduit, ce qui distingue DQIII des autres HD-2D. [fait] même source PlayStation Blog. **Leçon directe : flou subtil.**
- **Proportions des personnages et taille des cartes ont changé** entre teaser et trailers finaux ; carte du monde rééchelonnée. [fait] https://www.inverse.com/gaming/dragon-quest-3-remake-interview-hd-2d-final-fantasy-vi ; PlayStation Blog.
- **Coût de production du pixel art** : une idée d'animation de combat plus riche (mouvements des membres du groupe) a été abandonnée car la « bande passante de production du pixel art serait trop énorme ». Le HD-2D « demande plus de sensibilité artistique ». [fait] Inverse (URL ci-dessus).
- **Les sprites restent du pixel art** : le producteur considère le style très compatible avec des jeux d'origine pixel art ; FFVI cité comme référence de qualité pixel. [fait] Inverse.
- **Rendu côté perf** : 60 fps visés (PS5/Xbox) ; mode performance = baisse de résolution ; sur Switch 2, le mode perf est « nettement plus doux », ce qui nuit à la netteté des sprites. [fait] RPGSite (URL ci-dessus). Enseignement : **la netteté des sprites dépend de la résolution de rendu**, pas seulement de l'art.
- **Implémentation type (non officielle)** : sprites billboard à axe Y, test de profondeur pour projeter des ombres sur le terrain, directionnelle + points lumineux (torches), glow à seuil HDR élevé, brouillard volumétrique, DoF qui floute les bords du cadre, FOV étroit (~25–35°), caméra inclinée (~35–45°). C'est la recette d'un projet tiers Godot, pas Square Enix. [fait, tiers] https://github.com/Phaazoid/Godoiosis/issues/176

### 1.2 Non confirmé / absent des sources lues

- Résolution de sprite précise (hauteur en pixels, nombre de couleurs, épaisseur de contour) du remake DQIII : **[à vérifier]**. Observation générale sur captures : sprites petits par rapport au décor, grain de pixel visible, contour sombre, ombrage peu nuancé. Ce n'est pas une donnée sourcée.
- Textures détaillées vs lowpoly des décors, usage de billboards pour objets/arbres, techniques d'ombrage des sprites (normal maps ou non) : **[à vérifier]**. Un talk Unreal Fest Europe 2019 sur Octopath existe (https://www.unrealengine.com/events/unreal-fest-europe-2019/the-fusion-of-nostalgia-and-novelty-in-the-development-of-octopath-traveler) mais n'a pas pu être lu.
- Chiffres Digital Foundry pour DQIII : non trouvés. Pour Octopath (2018) : 720p natif en dock, 1024×576 en portable, 30 fps. [fait, indirect] https://www.nintendolife.com/news/2018/07/video_octopath_traveler_earns_digital_foundryrs_respect_for_blending_old_with_new (résumé).

### 1.3 Ce qu'il faut retenir pour la copie en 2D

Le « réalisme » HD-2D ne vient pas de sprites plus réalistes mais de : (a) sprites pixel art nets, (b) décors texturés avec relief et lumière cohérente, (c) lumière/ombres/couleur, (d) flou et bloom légers. **[reco]** Ne pas viser des sprites « réalistes » : viser un pixel art plus riche + un décor à lumière cuite.

---

## 2. Obtenir ce rendu en 2D navigateur sans coût runtime

### 2.1 Faits techniques sourcés

- Canvas 2D : pré-rendre les formes répétées sur canvas hors écran puis `drawImage` ; convertir en `ImageBitmap` ; coordonnées entières ; ne pas redimensionner dans `drawImage` ; plusieurs canvas superposés (fond statique / jeu / UI) ; `getContext("2d", { alpha: false })` ; éviter `shadowBlur` ; mise à l'échelle par CSS transform. [fait] https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
- WebGL : `MAX_TEXTURE_SIZE` minimum garanti 4096 (les systèmes bas de gamme peuvent avoir moins de marge en pratique) ; mipmaps ≈ +33 % de mémoire, inutiles pour du 2D non réduit ; éviter RGB8 (émulé en RGBA) ; compression (Basis Universal) pour réduire la VRAM ; atlas de textures pour batcher ; batcher les appels. [fait] https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- Une texture RGBA non compressée coûte largeur × hauteur × 4 octets, ×1,333 avec mipmaps ; un 4096×4096 avec mipmaps ≈ 90 Mo ; recommandation citée : rester sous ~10 Mo de textures pour du WebGL desktop et ~3 Mo pour des niveaux mobiles (guide de budget d'un tiers, valeur indicative). [fait, secondaire] résultats de recherche renvoyant à https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices et https://www.donmccurdy.com/2024/02/11/web-texture-formats/ ; **[à vérifier]** les chiffres 10/3 Mo.
- PixiJS : un lot peut combiner jusqu'à 16 textures selon matériel ; grouper par type/blend mode (sprite/sprite/graphic/graphic = 2 appels, sprite/graphic/sprite/graphic = 4) ; sur vieux mobiles, préférer des textures plus petites (variantes @0.5x). [fait] https://pixijs.com/8.x/guides/concepts/performance-tips
- Scale2x/EPX : agrandit chaque pixel en 2×2 à partir de son voisinage 3×3 ; Scale3x existe ; Scale4x = Scale2x appliqué deux fois. [fait] https://www.scale2x.it/algorithm.html
- Normal maps pour pixel art : on génère souvent un height map à partir de la couleur puis un filtre de Sobel ; Laigter génère normales et parallaxe automatiquement depuis un sprite. [fait] https://ar5iv.labs.arxiv.org/html/2212.09692 ; https://azagaya.itch.io/laigter
- Budget de frame : 60 fps = 16,67 ms par image (calcul).

### 2.2 Techniques et verdict (coût runtime)

| Technique | Offline / runtime | Coût runtime | Remarque |
|---|---|---|---|
| Matériaux procéduraux (pierre, bois, enduit, laine) | Offline (script Python/Node qui génère les PNG) | 0 | Bruit + gradient + éclairage en script ; palette contrainte pour rester cohérent avec le pixel art. |
| Relief « fake normal » (height depuis luminance → Sobel) | Offline | 0 si **cuit** dans la couleur | Appliquer le relief **dans la texture** (bords éclairés haut-gauche, creux sombres). Une carte de normales réelle exige WebGL + shader par pixel : à éviter pour le MVP. [reco] |
| Ombres de contact / AO sous les sprites et contre les murs | Offline (dans la tuile/sprite) ; ombre portée du perso = un ovale sombre pré-fait, 1 `drawImage` | ~0 | Les ombres dynamiques réelles sont coûteuses (HD-2D en 3D les fait par shader). Faux ovale suffit. [reco] |
| Upscale EPX/Scale2x/xBR/hqx puis ombrage régional | Offline | 0 | Scale2x/3x conservent les arêtes nettes ; xBR/hqx lissent davantage et risquent de faire « flou » (à tester, [à vérifier] rendu sur ce style). Ne **pas** upscaler automatiquement des sprites de personnages sans retouche : l'upscale donne de la résolution, pas du détail. |
| Éclairage cuit par carte (lightmap basse résolution multipliée) | Offline | 1 `drawImage` + `multiply` par frame | Lightmap 1/4 ou 1/8 de résolution, lissée à l'agrandissement. |
| Lueurs de torches / bloom | Sprites de halo pré-rendus (radial 64×64), `globalCompositeOperation = 'lighter'` | ~1 appel par source visible (≤ ~10) | Bloom plein écran par shader = non. Halo pré-rendu = pas cher. [estim.] |
| Tilt-shift / flou de profondeur | Offline : version floue de la carte cachée + bandes haut/bas | ~4–6 `drawImage` de bandes par frame, ou 0 si caméra fixe | Avec défilement, le flou dépend de la position à l'écran : superposer 2–3 bandes pré-floutées avec dégradé alpha pré-calculé. Garder subtil (cf. avis de Horii). [reco/estim.] |
| Vignette, brouillard, couleur d'ambiance | Offline (PNG plein écran basse résolution) | 1 appel | |
| Shader par frame (WebGL post-process DoF, bloom, normales dynamiques) | Runtime | Élevé sur GPU intégré/mobile | À reporter ; le projet n'a aucune dépendance d'exécution (`app/README.md`). |
| `ctx.filter = 'blur()'` par frame | Runtime | Élevé / support navigateur variable | À éviter dans la boucle ; éventuellement à l'initialisation (cache). [à vérifier] support Safari. |

### 2.3 Résolution des textures et mémoire (calculs [estim.] sauf mention)

Octets = L × H × 4 (RGBA). Les images décodées en VRAM prennent cette taille, quelle que soit la taille du PNG sur disque.

| Élément | ×1 (16 px) | ×2 (32 px) | ×3 (48 px) |
|---|---|---|---|
| 1 tuile | 1 Ko | 4 Ko | 9 Ko |
| Atlas de 256 tuiles | 256×256 = 256 Ko | 512×512 = 1 Mo | 768×768, arrondi 1024×1024 = 4 Mo (3 Mo non arrondi) |
| Sprite perso | 16×16 = 1 Ko | 32×48 = 6 Ko | 48×72 = 13,5 Ko |
| 7 protagonistes × 12 frames (4 dir × 3) | 84 Ko | ~0,5 Mo | ~1,1 Mo |
| Carte 40×30 tuiles pré-rendue en une image | 640×480 = 1,2 Mo | 1280×960 = 4,7 Mo | 1920×1440 = 10,5 Mo |
| Canvas d'affichage 20×15 tuiles | 320×240 = 0,3 Mo | 640×480 = 1,2 Mo | 960×720 = 2,6 Mo |

- Atlas en puissances de 2 : exigé seulement pour mipmaps/repeat en WebGL 1 ; inutile avec Canvas 2D. À garder par commodité pour un futur passage WebGL. [reco] (contexte : MDN WebGL ci-dessus).
- Un jeu complet 2D tient aisément en < 50 Mo de textures décodées même en ×3 (somme : atlas décor ~4 Mo + persos ~1 Mo + quelques cartes cachées ~10 Mo chacune, en gardant 1–2 cartes en mémoire). Largement sous le budget de n'importe quel GPU intégré ; vérifier toutefois la limite de taille de canvas sur iOS/Safari (historiquement ~16,7 M pixels par canvas) **[à vérifier]**.
- Compression GPU (Basis/KTX2) : inutile en Canvas 2D (le navigateur décode les PNG en RGBA) ; pertinent seulement en WebGL. [reco]

### 2.4 Appels de dessin

- Naïf : 21×16 = 336 tuiles visibles × 2 couches (sol + objets) ≈ 700 `drawImage` + sprites + UI ≈ ~750–800 par frame. Canvas 2D accélérée le tolère généralement à 60 fps sur desktop, plus incertain sur mobile bas de gamme. **[estim., à mesurer]** — aucune source lue ne chiffre un seuil.
- Cible [reco] : **< 100 `drawImage` par frame** en mettant en cache chaque carte (ou chaque bande de 2 écrans) dans un canvas hors écran à l'entrée de la scène, puis 1 blit de la fenêtre caméra + sprites animés/dynamiques (PNJ, héros, halos) + 4–6 bandes d'effets + UI. Les tuiles animées (eau, torches) sont dessinées à part (peu nombreuses).
- Le jeu avance en pas fixe 60 Hz, 1 px/tick, sans interpolation (`app/README.md`) : avec tuile 32 ou 48, il faudra 2 ou 3 px/tick ou un pas de 32/48 ticks ; la caméra doit rester alignée sur des entiers pour le défilement net. [reco]
- Si un jour WebGL : un lot unique par atlas (jusqu'à 16 textures par lot selon PixiJS) ; mais cela introduit une dépendance (Pixi) ou ~300 lignes de code maison. [reco: pas avant mesure]

### 2.5 Budgets recommandés [estim.]

| Budget | Valeur proposée | Justification |
|---|---|---|
| Frame | 16,67 ms au total, dont ≤ 4–6 ms de dessin sur GPU intégré | Marge pour logique + navigateur ; valeur de prudence, non sourcée |
| `drawImage` / frame | < 100 (idéal ~30–60) | Voir 2.4 |
| Textures décodées chargées | ≤ 32 Mo cible ; < 100 Mo plafond | Tient sur mobile ; plus bas que les limites courantes (à valider sur appareil) |
| Atlas décor | ≤ 1024×1024 (≤ 4 Mo) ; jamais > 2048×2048 | MDN : 4096 minimum garanti, mais prudence en bas de gamme |
| Canvas hors écran de carte | ≤ 2048×2048 px chacun | Compat. Safari/mobile [à vérifier] |
| Effets plein écran runtime | 0 en v1 | Flou/bloom pré-rendus |

---

## 3. Recommandation

### 3.1 Principe

[reco] Garder le **pixel art** (pas de sprites « photoréalistes »), augmenter la **densité de pixels** pour ajouter du détail d'ombrage, et cuire lumière et matière **offline**. Le rendu temps réel reste du `drawImage` entier.

### 3.2 Trois options chiffrées (écran fixe 20×15 tuiles, ratio 4:3 actuel)

| | A — « Lumière cuite » | B — « HD léger » | C — « HD-2D marqué » |
|---|---|---|---|
| Tuile | 16 px (inchangé) | 32 px | 48 px |
| Perso carte | 16×16 → 16×24 (ou inchangé) | 32×48 | 48×72 |
| Résolution logique | 320×240 | 640×480 | 960×720 |
| Fenêtre navigateur courante (facteur entier) | ×3 = 960×720, ×4 = 1280×960 | ×1,5 non entier ; ×2 = 1280×960 | ×1 = 960×720, ×2 = 1920×1440 (trop grand pour 1080p) |
| Textures décodées (décor + persos) | ~0,5 Mo | ~2–3 Mo | ~6–8 Mo |
| Canvas principal | 0,3 Mo | 1,2 Mo | 2,6 Mo |
| Redessin à faire | Retouche de l'existant (+ calques de lumière) | Tout redessiner (4× les pixels) ou upscaler Scale2x + retouche | Tout redessiner (9× les pixels) |
| Détail gagné | Faible : relief et lumière par overlay ; sprites plats | Bon : ombrage 3–4 tons, textures matière, contact | Très bon ; proche de la densité des captures HD-2D |
| Risque principal | Look presque inchangé | Facteur d'échelle fractionnaire (flou), temps de production | Temps de production, scaling, hitboxes |
| Perf [estim.] | Aucun risque | Faible (avec cache de carte) | Faible à moyen sur mobile (canvas 2,6 Mo + cartes 10 Mo) |

Chiffres de taille [estim.] ; tailles de sprite 32×48 et 48×72 sont des **propositions**, pas des valeurs observées dans le remake.

**Reco** : **B**, en passant par **A comme première étape** (lumière/ombres/AO/bloom cuits sur l'existant, test visuel) avant de lancer la production en masse. La logique de jeu reste en unités de **tuile** : changer `TILE` (16 → 32) et la résolution logique, sans toucher aux règles (mouvement, collisions, interactions sont purs et testés — `app/README.md`). Éviter un facteur non entier (`image-rendering: pixelated` + échelle fractionnaire = pixels inégaux) : prévoir 640×480 → ×2 (1280×960) ou laisser des bandes. Le 960×720 d'option C ne tient en ×2 que sur écrans > 1440 px de haut ; sinon ×1 (petit sur grand écran).

Détail sur les sprites : un personnage 32×48 sur tuile 32 est plus haut qu'une tuile (corps ~1,5 tuile), comme dans les HD-2D (têtes/torses qui dépassent) ; la **boîte de collision reste 1 tuile** aux pieds et le tri de profondeur se fait par Y des pieds. [reco, à valider en capture]

### 3.3 Pipeline de production (ordre)

1. **Prototype A (1 salle)** : calque de lumière multiplicatif + ombre ovale sous les sprites + halo des torches + vignette ; mesurer `drawImage`/frame et ms de dessin sur un portable bas de gamme. Décision B ou C sur capture + mesure.
2. **Palette globale + règles de lumière** (haut-gauche, déjà dans `docs/art-style.md`) étendues : 4 tons par matière, contour teinté sombre.
3. **Générateur de matériaux procéduraux** (script offline, pierre/bois/enduit/tuile/laine) → tuiles ×2 ; AO et ombres de contact cuites entre tuiles (liaison mur/sol).
4. **Tuiles** : atlas ≤ 1024×1024 + JSON ; une carte = 1 canvas hors écran caché à l'entrée de la scène.
5. **Un protagoniste pilote** (Guilhem) en 32×48 : 4 directions × 3 frames, valider la lisibilité, puis les 6 autres (palette de classe, cf. `docs/art/protagonistes.md`). Scale2x peut servir de brouillon pour des PNJ secondaires, pas pour les protagonistes.
6. **Effets cuits** : lightmaps par carte (1/4 de résolution), bandes tilt-shift pré-floutées (subtiles), brouillard/ambiance par heure, halos.
7. **Mesure** (outil de profilage intégré : compter `drawImage`, temps de frame) ; ne passer à WebGL que si budget dépassé.

**Cuit offline** : matière, relief, AO, ombres de contact, lightmaps, flou, halos, vignette. **Temps réel** : blit de carte, sprites, halos additifs, bandes d'effet, UI.

### 3.4 Risques

- **Cohérence de style** : mélanger 16 px existants et 32 px neufs → rupture. Convertir tout le jeu d'un coup par carte/tileset, pas de mélange à l'écran. Les protagonistes déjà approuvés (`docs/art/protagonistes.md`) doivent être redessinés, pas seulement agrandis.
- **Coût de redessin** : 7 protagonistes × 12 frames = 84 frames ; en B chaque frame a 4× les pixels. Inverse cite justement le coût du pixel art comme limite des animations du remake : garder 2–3 frames de marche, pas d'animation de combat riche. [fait/reco]
- **Lisibilité des collisions** : relief, ombres et sprites hauts peuvent masquer ce qui est bloquant ; ajouter un marquage visuel cohérent (bords sombres sur murs, ombre de contact) et tester. [reco]
- **Flou trop fort** : Horii l'a trouvé inconfortable ; rester subtil. [fait/reco]
- **Netteté** : à résolution de rendu réduite les sprites deviennent mous (RPGSite sur Switch 2) ; rester en entier. [fait/reco]
- **Outils** : `scripts/sprite_tool.py` limite à 16 couleurs/asset et 64×64–128×128 pour l'édition ; des tuiles 32–48 px entrent dans la limite mais la palette de 16 couleurs peut être trop contraignante pour l'ombrage cuit (à relever à 32 couleurs ?) [à vérifier].

---

## Résumé

1. Le HD-2D = sprites pixel art + décors 3D + lumière/ombres/bloom/tilt-shift/DoF légers ; ce n'est pas du « réalisme » de sprite. [fait]
2. Horii a fait réduire le flou de DQIII : l'effet doit être subtil. [fait]
3. Aucune source lue ne donne la résolution des sprites du remake : tout chiffre de taille est une proposition. [à vérifier]
4. En Canvas 2D, tout peut être cuit offline : matières procédurales, relief et AO dans la texture, lightmaps, halos, bandes de flou.
5. Mémoire : RGBA = 4 octets/pixel ; un jeu complet en tuiles 32 px tient en quelques Mo de textures [estim.].
6. Cibler < 100 `drawImage`/frame via une carte pré-rendue en canvas hors écran ; budget dessin ≤ 4–6 ms [estim.].
7. Pas de shader par frame ni de `ctx.filter` dans la boucle en v1.
8. Options : A (16 px, lumière cuite), B (32 px, persos 32×48, 640×480, ×2), C (48 px, persos 48×72, 960×720).
9. Reco : prototype A sur une salle, puis B ; un seul niveau de résolution par carte, jamais de mélange.
10. Risques : cohérence de style, redessin des 84 frames de protagonistes, lisibilité des collisions, facteur d'échelle entier.

## Sources principales
- https://blog.playstation.com/2024/11/08/dragon-quest-iii-hd-2d-remake-interview-how-the-classic-rpg-was-revamped-for-its-ps5-debut/
- https://www.inverse.com/gaming/dragon-quest-3-remake-interview-hd-2d-final-fantasy-vi
- https://en.wikipedia.org/wiki/HD-2D
- https://github.com/Phaazoid/Godoiosis/issues/176 (implémentation tierce)
- https://www.rpgsite.net/feature/18345-which-is-the-best-version-of-dragon-quest-iii-hd-2d-remake-ps5-switch-2-xbox-switch-and-pc-tested
- https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
- https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- https://pixijs.com/8.x/guides/concepts/performance-tips
- https://www.scale2x.it/algorithm.html
- https://ar5iv.labs.arxiv.org/html/2212.09692 ; https://azagaya.itch.io/laigter
