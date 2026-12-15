# Laboratoire de textures (échantillons, pas d'assets définitifs)

Page `index.html` + modules ES sans dépendance (Canvas 2D, `getImageData`). Elle charge les **vraies** ressources du jeu
(`assets/tiles/interieurs.png`, `assets/sprites/{guilhem_d_ussel,hugues_de_fer}.png`, leurs specs `assets/src/*.json` pour la palette,
`data/levels/sandbox_hotel.json`), applique des traitements de remaster **cuits** (ici en mémoire ; en production, ce seraient des PNG)
et rend la salle de l'Hôtel du Viguier. Rien n'est calculé par frame : le runtime ne fait que des `drawImage`.

```bash
# depuis la racine du dépôt (les modules ES et getImageData exigent http, pas file://)
python3 -m http.server 8099 --bind 127.0.0.1
# http://127.0.0.1:8099/tools/texture-lab/index.html?variant=0..5
#   &view=close    gros plan ×12 (Guilhem, Hugues, sol, tapis)     &view=atlas | sprites | layers   inspection des atlas
#   &perf=1        mesure ms/frame ; &debug=1 moyennes de couleur
# overview.html    planche des 6 rendus (avec le bilan mémoire / perf)
node --experimental-websocket tools/texture-lab/measure.mjs --out perf.json   # ms/frame dans Chrome (DevTools), --gpu ou logiciel
tools/texture-lab/capture.sh                                                  # régénère docs/art/alternatives-sprites/*.png
```

| Fichier | Rôle |
|---|---|
| `src/noise.js` | bruit de valeur, fbm, bruit **périodique** (raccord de tuiles) |
| `src/palette.js` | lecture des PNG, pixel -> lettre de palette |
| `src/upscale.js` | EPX/Scale2x, Scale3x, Scale4x sur grilles indexées |
| `src/materials.js` | classification pixel -> matériau et textures procédurales (pierre, bois, laine, enduit, cuir, mailles, métal, cheveux, verre, feu) |
| `src/shade.js` | hauteur -> fausses normales -> lumière haut-gauche cuite, ombrage régional, AO de cavité, contours teintés, liseré, ombre de contact |
| `src/bake.js` | les 5 variantes (paramètres) + atlas de tuiles (variantes de dalles) et de sprites |
| `src/scene.js` | composition de la salle (mêmes règles que `app/src/render/world-renderer.ts`) + calques cuits : AO, ombres portées, patine, tilt-shift/vignette, bloom/lueurs |
| `src/perf.js`, `measure.mjs` | comptage de `drawImage` et durée d'une image |

Les `Scene.renderBaked` et `Scene.render` donnent les deux modes mesurés : « atlas » (une `drawImage` par tuile, comme le moteur actuel)
et « map pré-cuite » (une texture pour tout le décor statique).
