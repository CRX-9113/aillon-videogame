---
status: proposed
chapter: ch1
---

# DA des décors — chapitre 1

Voie retenue : **création sur mesure**, pour la cohérence avec les sprites des personnages. Les packs gratuits (Kenney Tiny Town / Roguelike-RPG, CC0, 16×16) restent possibles plus tard si tu les télécharges toi-même dans un navigateur (le téléchargement par script est bloqué en 403) ; ils demanderaient une recoloration vers cette palette.

## Lieux (cf. `docs/bible/lieux.md`)
1. **Quais du Vieux-Port** (extérieur) : eau, quai de pierre, pontons de bois, nef et barques amarrées, caisses, tonneaux, filets, bollards, pavés, façades et toits de tuiles rousses.
2. **Ruelles & cour** (Ville Basse/abords, embuscade et cour de l'enlèvement) : pavés, murs, portes, fenêtres, escalier, puits, arche, étal de marché, linge.
3. **Intérieurs** : Hôtel du Viguier (bureau, table, cheminée, bibliothèque, lit, tapis) et **Abbaye Saint-Victor** (sol de dalles, colonnes, arcades, autel, bancs, cloître).
4. **Carte du monde** (vue lointaine, 1 tuile = zone) : mer, côte, plage, collines/garrigue, forêt, route, rempart/ville Marseille, village, château. Utilisée surtout aux chapitres suivants mais posée dès maintenant.

## Règles
- Tuiles **16×16**, vue de dessus à 3/4 (Dragon Quest) ; murs et façades montrent leur face basse.
- Contour/ombre foncée teintée `#2a1f2d` seulement pour les objets (caisses, barques, meubles) ; les surfaces de sol (eau, pavés, herbe) sans contour, avec texture à 2-3 tons, **raccordables** (tuilables sans couture visible).
- Lumière en haut à gauche ; pas d'antialiasing ; transparence totale seulement.
- Chaque feuille ≤ 128×128 px (limite de l'éditeur), spec dans `assets/src/<id>.json` avec `kind: tileset` et une clé `"tiles"` listant le nom de chaque tuile ligne par ligne ; PNG généré dans `assets/tiles/<id>.png`.

## Palette partagée des décors
| Matériau | Tons (clair / moyen / foncé) |
|---|---|
| Pierre claire de Marseille | `#d8cfb4` / `#b5a98a` / `#8a7f66` |
| Pavés humides (Ville Basse) | `#8d8a85` / `#6b6864` / `#4a4846` |
| Toits de tuiles rousses | `#c2603a` / `#9a4527` / `#6e2f1c` |
| Mer turquoise | `#5fc0b8` / `#3fa7a3` / `#2b7f86` / profond `#1d5a66`, écume `#e8f4ee` |
| Bois (pontons, caisses, portes) | `#a8743f` / `#8a5a33` / `#5e3b20` |
| Herbe / garrigue | `#9bb35e` / `#7a9a4e` / `#56743a`, olivier `#7d8a62` |
| Terre / sable / route | `#d9b97a` / `#b8955a` / `#8a6d3f` |
| Enduit blanc crème (murs) | `#efe6d0` / `#c9bd9f` |
| Tissu/accents | bordeaux `#8c2f39`, bleu `#2f4a6b`, ocre `#d9a441` |
| Contour objets | `#2a1f2d` |
