---
status: proposed
date: 2026-12-15
---

# Sprites et textures « remaster » : 5 variantes cuites hors ligne

Suite de `docs/art/alternatives/` : là, des filtres d'ambiance sur un rendu inchangé ; ici, de **vrais changements de pixels**.
Le laboratoire `tools/texture-lab/` charge les vraies feuilles (`assets/tiles/interieurs.png`, `assets/sprites/*.png`, palettes de
`assets/src/*.json`, `data/levels/sandbox_hotel.json`) et les retraite dans des atlas qui seraient livrés en PNG : **aucun filtre par frame**,
le runtime ne fait que des `drawImage`. Ce sont des **échantillons**, pas des assets : `assets/`, `app/` et la bible ne sont pas touchés.

- Planche d'ensemble : `apercu.png` ; scène 960×720 : `v0-actuel.png` … `v5-x3-hd2d.png` ; gros plans (Guilhem, Hugues, sol, tapis) : `close-v0.png` … `close-v5.png`.
- Mesures brutes : `perf-software.json` (Chrome 159 headless, rendu logiciel `--disable-gpu`) et `perf-gpu.json` (même Chrome, GPU par défaut).
- Reproduire : `tools/texture-lab/README.md` (`capture.sh`, `measure.mjs`, `index.html?variant=N`).

## Ce qui est réellement fait (et pourquoi ces techniques)

| Étape | Technique | Pourquoi |
|---|---|---|
| Lecture | pixel -> lettre de **palette connue** (specs `assets/src`) | l'égalité exacte rend EPX fiable et permet de classer les pixels par matériau sans IA |
| Classification | lettre + tuile/sprite (+ ligne pour Hugues) -> matériau : pierre, bois, laine, enduit, papier, cuir, or, métal, mailles, peau, cheveux, verre, feu | un même ton (`#b5a98a`) est un joint de dalle ici, un cheveu ailleurs ; la couleur d'origine reste la base, la matière la **module** |
| Upscale | EPX/Scale2x, Scale3x (AdvMAME), Scale4x = 2×2x, sur lettres | lisse les diagonales sans inventer de couleur ; le lissage à partir de pixels isolés (grain) est évité pour le relief (« despeckle ») |
| Matériaux | bruit de valeur / fbm **périodique** (raccord parfait des tuiles) : grain, pores, fissures, veines et nœuds du bois, trame de laine, anneaux de mailles, brossé du métal, mèches | c'est ce qui donne une matière crédible à 3-4× ; tout est déterministe (graine) |
| Relief | hauteur (ton + chanfrein des zones + bruit) -> fausses normales -> lumière directionnelle **haut-gauche** cuite + spéculaire | donne les joints creusés, les bords de dalle, les plis ; même lumière partout, comme exigé par `docs/art-style.md` |
| Ombrage régional | dégradé par zone (haut-gauche clair, bas-droite sombre), lissage de l'albédo par matériau | volume « peint » sans toucher aux contours |
| Contours | `#2a1f2d` remplacé par un sombre **teinté de la couleur voisine** ; liseré clair sur le bord haut-gauche ; bord alpha adouci | plus de noir plat, moins d'effet « autocollant » |
| Scène | AO + ombres portées de la lumière haut-gauche + patine basse fréquence (calque RGBA cuit), ombre de contact elliptique cuite dans chaque frame de sprite, variantes de dalles/planches/mur/tapis | casse la répétition des tuiles et colle les objets au sol |
| V5 seulement | calque « bloom + lueurs de la cheminée et du candélabre » (additif, basse résolution), calque « tilt-shift + vignette » (copie floue basse résolution, opaque en haut et en bas) | pré-cuits en 240×180 / 320×240 : 1 `drawImage` chacun |

## Les 5 variantes

| | Résolution (tuile) | Parti pris |
|---|---|---|
| V0 | 16 px | rendu actuel, pour référence |
| V1 « ×2 net » | 32 px, EPX | grain **aligné sur le pixel d'origine** (« matière discrète »), contours teintés, aucun lissage des couleurs, ombre de contact des sprites |
| V2 « ×3 ombré lisse » | 48 px, Scale3x | peu de grain, dégradés régionaux, albédo lissé, relief doux, AO + ombres portées (calque 320×240), liseré, bords adoucis |
| V3 « ×4 peint » | 64 px, Scale4x | coups de pinceau directionnels, variation de teinte, fissures, nœuds, patine violacée, ombres teintées, 4 variantes de dalles |
| V4 « ×2 relief cuit » | 32 px, EPX | **quasi aucune couleur ajoutée** (albédo ±0,15) : la matière vit dans la hauteur ; normales + lumière + ombres nettes, contours d'origine |
| V5 « ×3 HD-2D hybride » | 48 px, Scale3x | matériaux complets + AO + ombres de contact + patine + lueurs/bloom + tilt-shift/vignette basse résolution |

## Bilan comparatif

Mesures : Chrome 159 headless sur macOS, scène 320×240 logique rendue dans un canvas 2D à la résolution cuite, médiane de 150 images × 3 lancements,
**flush forcé** (lecture d'un pixel) ; durée de la seule composition, sans la mise à l'échelle finale (qui est faite par le compositeur du navigateur).
Colonne « logiciel » = `--disable-gpu` (pessimiste), colonne « GPU » = réglages par défaut (le rendu d'une page headless n'est pas celui d'une fenêtre : ordre de grandeur, pas garantie).
Budget d'une image à 60 Hz : 16,7 ms. VRAM = largeur × hauteur × 4 octets, atlas de tuiles + 2 feuilles de sprites + calques ; elle ne compte que Guilhem et Hugues, pas les 5 autres personnages.

| | Atlas tuiles | VRAM (atlas + sprites + calques) | PNG total | `drawImage`/image (mode atlas) | ms/image logiciel · GPU (mode atlas) | Variante « niveau pré-cuit » : VRAM, `drawImage`, ms logiciel · GPU |
|---|---|---|---|---|---|---|
| V0 | 128×64 | 48 Ko | 6 Ko | 317 | 0,5 · 1,6 | 300 Ko, 3, 0,0 · 0,9 |
| V1 | 256×128 | 228 Ko | 75 Ko | 317 | 0,8 · 2,1 | 1,17 Mo, 3, 0,1 · 1,4 |
| V2 | 384×240 | 885 Ko (dont calque 300 Ko) | 232 Ko | 318 | 3,2 · 3,0 | 2,64 Mo, 3, 0,2 · 2,1 |
| V3 | 512×448 | 2,44 Mo (dont calque 1,17 Mo) | 718 Ko | 318 | 5,3 · 5,6 | 4,69 Mo, 3, 0,4 · 2,9 |
| V4 | 256×192 | 592 Ko (dont calque 300 Ko) | 132 Ko | 318 | 1,7 · 2,4 | 1,17 Mo, 3, 0,1 · 1,5 |
| V5 | 384×336 | 2,34 Mo (dont calques 1,17 Mo + 0,3 Mo + 0,17 Mo) | 624 Ko | 320 | 8,0 · 2,9 | 2,64 Mo, 4, 2,7 · 5,4 |

Lecture honnête : tous tiennent largement dans 16,7 ms et dans quelques Mo de VRAM. Le coût vient moins du nombre de `drawImage` (≈ 317 dans tous les cas,
comme le moteur actuel) que des **calques plein écran mis à l'échelle avec lissage** (V2, V3, V5) et de la composition additive (V5) : en logiciel,
V5 coûte 16 fois V0. Le mode « niveau pré-cuit » (une texture pour le décor statique) supprime presque tout le coût de dessin mais ajoute une texture de décor de 5 à 10 fois l'atlas de tuiles
(0,3 à 4,7 Mo par salle de 20×15 tuiles) et ne vaut que si les cartes sont découpées en blocs ; en GPU, les écarts se resserrent et la mesure est dominée par le bruit
(V5 pré-cuit est même plus lent que V5 atlas, ce que je ne sais pas expliquer : probable surcoût de la lecture de pixel sur une grande texture). Aucune de ces
mesures n'a été prise sur un appareil cible (mobile, Switch) : **inconnu**.

| | Rendu obtenu | Points faibles constatés | Automatisable | À redessiner | Coût de production réel pour **tous** les assets (estimation, non mesurée) |
|---|---|---|---|---|---|
| V1 | proche de l'original, grain fin et contours teintés ; l'œil voit surtout « un peu plus propre » | différence faible ; à 960×720 l'échelle ×1,5 est non entière (lissée) ; pas de relief | tout (un script) | rien d'obligatoire | ≈ 1-2 j de réglage de l'outil ; 0 j d'art |
| V2 | lisse, volumes doux, ombres au sol, sprites mieux décollés du fond | dalles en « coussins » (chanfrein trop uniforme), sol plus clair que l'original, visages un peu lissés | 80 % : upscale, ombrage, AO, ombres | visages, plis, objets fins (cheminée, coffre) pour tirer parti de 48 px | outil 3-5 j ; retouche sprites (7 persos × 8 frames, 7 portraits) et ≈ 130 tuiles : ≈ 2-3 semaines |
| V3 | le plus « peint » : matière riche, teintes variées, fissures | patine violacée qui salit ; coups de pinceau qui masquent le charme pixel-art ; 4 Mo de VRAM par salle en pré-cuit ; échelle ×0,75 lissée à 960×720 ; très loin de la DA 16 px | 60 % (les textures riches ne remplacent pas un repeint) | presque tout pour une vraie peinture numérique cohérente | ≈ 6-10 semaines de repeint à ×4 (64 px) ; automatiser donne un brouillon seulement |
| V4 | pierre et bois en relief, couleurs d'origine conservées ; très lisible | effet « gaufre » : la régularité de la grille de dalles ressort ; relief dépendant des hauteurs déduites de la luminance ; peu de variation de teinte | 90 % | éventuellement des heightmaps dessinées à la main pour les pièces clés | ≈ 3-5 j d'outil ; ≈ 1 semaine si on dessine quelques cartes de hauteur |
| V5 | le plus proche d'un remaster HD-2D : matières, AO, ombres, lueur de la cheminée, bloom | tilt-shift rend les fenêtres du haut quasi illisibles et ne floute pas les sprites (dessinés après) ; seuils de bloom réglés à la main ; ombres figées (pas de lumière dynamique) ; moteur à modifier pour les calques ; 8 ms en logiciel | 75 % | sprites et portraits (visages, proportions), motifs de sol (dalles décalées) | outil ≈ 1-2 semaines ; repeint ciblé des personnages et objets clés ≈ 3-5 semaines |

## Ce qui est automatisable et ce qui exige de redessiner

Automatisable (déjà fait dans le lab) : upscale sans nouvelle couleur, matières par pixel, relief et lumière cohérente haut-gauche, AO, ombres de contact et
portées, contours teintés, liseré, variantes de tuiles, lueurs/bloom/vignette statiques.

Ne s'automatise **pas** : tout détail plus petit qu'un pixel d'origine (regard, mains, boucle de ceinture, vielle de Guilhem, mailles lisibles à l'échelle réelle),
les proportions et la vraie perspective 3/4 des façades, une disposition de dalles irrégulière (les joints suivent la grille de 8 px de la tuile d'origine : toutes
les variantes ont l'air « carrelage »), les animations plus riches que 2 frames, et la cohérence artistique du repeint. Aucun traitement ne remplace un
passage de l'artiste sur les visages et les silhouettes ; le lab les rend crédibles à distance, pas convaincants à ×8.

## Réserves à connaître

- **Écart avec la DA approuvée** : `docs/art/protagonistes.md` impose 16×16, « pas d'antialiasing ». V2-V5 adoucissent les bords (alpha) et V1/V4 changent la résolution : toute adoption demande une décision humaine et une nouvelle version de ces fiches (`-v2`).
- Les captures 960×720 des variantes ×2 et ×4 sont mises à l'échelle avec lissage (×1,5 et ×0,75) ; seules V0 (×3) et V2/V5 (1:1) sont entières. En jeu, V1/V4 se joueraient à 640×480 ou ×3 de 640 (1920×1440).
- Gros plans : zoom ×12 sur les pixels du **rendu 320×240** (et non ×8), seul multiple commun entier de 1, 2, 3 et 4 ; une région de 112×84 pixels logiques est montrée, les variantes haute résolution y exposent donc 2 à 4 fois plus de pixels réels.
- Les tuiles/sprites non utilisés par la scène (fontaine, abbaye, 5 autres personnages) sont cuits mais **non relus** visuellement.
- La mesure de performance n'a pas été validée sur matériel cible ni dans la boucle du jeu (pas de défilement, pas de caméra).
- Le laboratoire tourne sur un serveur HTTP (les modules ES et `getImageData` n'ouvrent pas `file://`).

## Recommandation

**V5, sans le tilt-shift par défaut** (et V2 en repli si le coût de repeint doit rester minimal). Raisons : c'est la seule variante qui change à la fois la matière (pierre, bois, laine,
mailles), la lumière (cohérente haut-gauche, ombres portées, lueurs) et le contact au sol (AO, ombres sous les personnages) ; elle reste à 48 px, donc 9 fois les pixels d'origine
au lieu de 16 pour V3, 2,4 Mo de VRAM par salle et un atlas de tuiles de 0,5 Mo ; et la grande majorité du travail (≈ 75 %) est un script rejouable. Le tilt-shift et la vignette
gênent la lisibilité des cases du haut (fenêtres, bibliothèque) : à garder optionnels. V3 est trop loin de la DA et trop cher à repeindre ; V1 et V4 sont les plus sûres mais ne produisent pas le
saut de qualité demandé (V4 est un bon second choix si le budget d'art est nul et que le relief suffit).
Prochaine étape raisonnable : repeindre à la main Guilhem et Hugues à 24×24 (ou 48×48) en gardant les matériaux du lab pour le décor, puis comparer à ces échantillons.
