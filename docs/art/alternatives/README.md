---
status: proposed
date: 2026-12-15
---

# Alternatives de DA — style plus détaillé / réaliste

Aperçu : `apercu.png` (état actuel + 5 directions), captures individuelles `da-*.png`.

> **Ce que montrent ces captures.** Aucun sprite n'a été redessiné : ce sont la salle de l'Hôtel du Viguier telle que le jeu l'affiche aujourd'hui, avec des traitements de lumière, de couleur, de profondeur et de texture. Elles donnent l'**ambiance** de chaque direction, pas son niveau de détail. Le détail (plus de pixels, plus de nuances, proportions plus réalistes) exige de redessiner les assets : la colonne « Assets » chiffre cet effort.

| # | Direction | Ce qu'elle change | Assets | Moteur | Ton du roman |
|---|---|---|---|---|---|
| 1 | **16-bit soigné** | Même grille 16 px, persos 16×24 aux proportions plus réalistes, 32 couleurs, ombrage 4 tons, contour sélectif, occlusion ambiante, lumière des vitraux | Moyen : refaire persos + tuiles plus finement | Faible : calques de lumière 2D | Neutre |
| 2 | **HD-2D** (Octopath Traveler) | Sprites pixel (24×32) dans un décor en profondeur : inclinaison de caméra, flou de mise au point, bloom, éclairage | Moyen : persos plus grands, décor par couches | Élevé : rendu WebGL/shaders, plus de logique de caméra | Spectaculaire, plus « moderne » que « rétro » |
| 3 | **Pixel haute définition** (Eastward, Sea of Stars) | Tuiles 32×32, persos 32×48, 48 couleurs, animations riches, rayons de lumière, particules, grain | Élevé : ×4 de pixels, animations plus longues | Moyen : calques de lumière et particules | Chaleureux, cinéma |
| 4 | **Enluminure médiévale** | Aplats limités (ocre, vermillon, lapis), contours à l'encre épais, textures de parchemin, cadre | Moyen-élevé : style graphique à inventer, très identitaire | Faible : filtres et cadre | Très fidèle à 1198, le moins « réaliste » mais le plus distinctif |
| 5 | **Lumière dynamique sombre** | Pixel 16-24 px, pénombre éclairée par les sources (cheminée, candélabre, héros), vignettage | Faible à moyen : assets actuels + détails de matériaux | Moyen : éclairage 2D par masques | Complots, conspirations : colle au ton du roman |

## Points de vigilance
- La direction 2 inclinée oblige à revoir la lisibilité des cases (collisions, portes) et le défilement.
- Passer à 32×32 (direction 3) change la résolution logique : 320×240 donne 10×7,5 tuiles, il faudrait 640×480 ou un autre cadrage.
- Les directions 1 et 5 se combinent bien ; 5 peut s'ajouter à n'importe quelle autre.
- Rien n'est décidé : choisir une direction, puis produire un **échantillon réel** (Guilhem + 4 tuiles clés) avant de refaire tous les assets.
