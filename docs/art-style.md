---
status: proposed
---

# Direction artistique & conventions d'assets

Fiches des protagonistes : `docs/art/protagonistes.md` (approuvée).

Cible : JRPG rétro 2D vue de dessus, esprit Dragon Quest (16 bits), médiéval Provence 1198.
Ce document est une **proposition** : à valider/ajuster avant production en masse.

## Tailles
| Type | Taille | Notes |
|---|---|---|
| Sprite de personnage (carte) | 16×16 | 4 directions × 2 frames de marche (planche 8 frames : bas×2, haut×2, gauche×2, droite×2) |
| Portrait (dialogue) | 32×32 | optionnel, un par compagnon/PNJ clé |
| Ennemi (combat) | 32×32 | vue de face, 1-2 frames d'idle |
| Tile de décor | 16×16 | tilesets Wang 16 tuiles pour les terrains (pavés, herbe, eau, sable…) |
| Objet / icône | 16×16 | coffre, clé, fiole, parchemin… |

Limite de l'éditeur : 64×64 en panneau terminal, 128×128 en lien d'édition ; 256 couleurs max.

## Palette
- **Palette partagée de 16 couleurs max** par asset, tirée d'une palette globale du jeu (à définir : proposer d'abord une base DB32 réduite, ocres/terre cuite/bleu méditerranée).
- Contour sombre teinté (pas de noir pur), 1 px ; ombrage à 2-3 tons ; pas d'antialiasing ; transparence totale uniquement.
- Éclairage venant du haut-gauche.

## Identité visuelle (fidèle au canon `docs/bible/`)
- Guilhem : tunique et cape de chevalier-troubadour, vielle dans le dos. Hugues : cotte de mailles, tabard de viguier. Averroès : robe et turban de médecin, sacoche d'herbes. Bartoloméo & Anna Maria : tenues colorées de saltimbanques. Robert de Locksley : vert forestier, arc long.
- Marseille : pierre claire, toits de tuiles rousses, mer turquoise ; Ville Basse sombre et humide ; Ville Haute plus ordonnée ; caves en pierre brute.
- Toute description physique qui n'est pas dans la bible est **[invention]** et listée en point ouvert.

## Fichiers
- Sources versionnées : `assets/src/<id>.json` (spec grille + palette, voir `scripts/sprite_tool.py`).
- PNG générés : `assets/sprites/<id>.png` (sprites) et `assets/tiles/<id>.png` (tiles/tilesets).
- `id` en `snake_case` ASCII, aligné sur `data/` (`guilhem_d_ussel`, `coupe_jarret_port`, `tuile_pave_vieux_port`).
- Convention : `<id>` pour la planche d'un personnage (frames dans l'ordre ci-dessus), `<id>_portrait`, `<id>_battle`.

## Décision d'échelle HD — option C (2026-12-15)

Décision de l'utilisateur après `docs/research/hd2d-remake.md` : cible visuelle « remaster HD-2D » en **option C**.

| Élément | Valeur retenue |
|---|---|
| Tuile | **48×48 px** |
| Personnage | **48×72 px** (planche : 8 frames, bas×2, haut×2, gauche×2, droite×2) |
| Résolution logique de l'app | **960×720** (20×15 tuiles de 48 px), facteur d'échelle ×1 |
| Portrait de dialogue | à redéfinir à l'échelle (≥ 96×96) |

Contraintes : tout est **cuit hors ligne** en atlas PNG (aucun filtre par frame au runtime), budgets de la note de recherche (≈ moins de 100 `drawImage` par frame, atlas ≤ 1024×1024). Les tailles 16 px ci-dessus restent valables pour l'état actuel de la v0 jusqu'à migration. Prochaines étapes : choisir le traitement de texture parmi les échantillons de `docs/art/alternatives-sprites/` (en cours), prototyper une salle, puis migrer l'app (taille de tuile et résolution paramétrables) avant de redessiner les 7 protagonistes et les tuiles. Aucun asset définitif à cette échelle n'existe encore.
