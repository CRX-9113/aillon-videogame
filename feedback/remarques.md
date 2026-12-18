# Remarques de playtest

Fichier à remplir par l'humain. Les agents le lisent avant tout travail sur `app/`, `data/` ou les sprites, traitent les entrées `à faire` et passent leur statut à `traité` (avec le commit).

## Comment remplir

Une entrée par remarque, à la suite, en copiant le modèle. Les captures vont dans `feedback/screens/` (nom libre, ex. `ch2-taverne-bug-dialogue.png`) et se référencent par leur nom de fichier.

- **Chapitre** : `ch1`…`ch5`, `epilogue`, `général`
- **Type** : `bug` · `gameplay` · `équilibrage` · `texte` · `sprite/graphisme` · `musique/son` · `idée`
- **Priorité** : `haute` · `normale` · `basse`
- **Statut** : `à faire` · `en cours` · `traité` · `refusé`

## Modèle

```
### R000 — titre court
- Chapitre :
- Type :
- Priorité :
- Statut : à faire
- Où (carte / scène / URL `?autostart=…`) :
- Remarque :
- Captures : screens/nom-du-fichier.png
- Réponse de l'agent :
```

## Remarques

- Chapitre : 1
- Type : bug
- Priorité : haute
- Statut : traité
- Où (carte / scène / URL `?autostart=…`) : carte, personnages apparaissent/disparaissent aléatoirement quand on leur parle
- Remarque :
- Captures : screens/persos-disapear.png
- Réponse de l'agent : Cause : la quasi-totalité des PNJ n'ont qu'une planche de 2 frames (face) alors que le moteur attend 8 frames ; quand on parle au PNJ il se tourne vers le joueur (haut/gauche/droite selon d'où on l'aborde) et la frame demandée est hors de l'image, donc rien n'est dessiné. Correctif : `usableFrame` (`app/src/render/sprites.ts`) retombe sur la frame de face de même phase si la direction n'existe pas. Test : `app/tests/battle-visuals.test.ts`. Aucune modification des assets.

- Chapitre : 1
- Type : bug
- Priorité : haute
- Statut : traité
- Où (carte / scène / URL `?autostart=…`) : pas de fond pendant les combats -> je veux une image. + pb de skins pour les coupe jarrets
- Remarque :
- Captures : screens/fight.png
- Réponse de l'agent : (a) 8 fonds 320×96 générés par `python3 -I scripts/gen_battle_backgrounds.py` dans `assets/backgrounds/` (quais, ruelle, interieur, abbaye, route, chateau, tanneries, caves), choisis selon la carte courante (`app/src/render/battle-backdrop.ts`) ou par le champ optionnel `background` de la commande `battle` ; repli sur `ruelle`. (b) Les sprites `coupe_jarret_port_battle_v2` existaient mais n'étaient jamais chargés (silhouette codée en dur) : ils sont maintenant chargés par id d'ennemi (`<id>_battle_v2` > `<id>_battle`, 2 frames animées) ; silhouette conservée pour les ennemis sans sprite. Sprites OK : coupe_jarret_port (ch1), ruffian_bas_fonds (ch2), chef_ecorcheurs, ecorcheur, ecorcheur_archer (ch3), + rodeur_de_port, loup_garrigue, sanglier_garrigue. Encore en silhouette placeholder dans les chapitres : ch2 borgne_de_genes, mercenaire_genois, contrebandier_genois, fanatique_bucher, homme_corporation, homme_corporation_aguerri ; ch4 garde_des_baux, archer_des_baux, sergent_des_baux, rostang_des_baux ; ch5 aurelien (+ homme_corporation*). Sans sprite et non utilisés par un script : champion_archer_baux, chien_de_garde, chien_enrage, pillard_de_route, pilleur_d_incendie. À valider visuellement par l'humain.
