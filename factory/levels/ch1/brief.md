---
status: proposed
chapter: ch1
level: loc_quais_vieux_port, loc_hotel_viguier, loc_ruelle_embuscade, loc_maison_rdv_vicomte, loc_rue_tanneurs
---

# Chapitre 1 — Brief de niveaux (L'Ombre sur le Port)

Sources : `factory/scenes/ch1/` (index + scènes 1-5), `data/levels/sandbox_hotel.json` (base de l'hôtel), tilesets `vieux_port`, `interieurs`, `ruelles_cour`. Tout le contenu de ce brief est [adaptation] (choix de level design) sauf mention contraire ; les dialogues viennent des scènes. Parcours linéaire :

`quais → hôtel du viguier → ruelle (combat) → maison de rendez-vous → rue des Tanneurs` (s6 : retour à l'hôtel, nuit).

Format : 1 caractère = 1 tuile ; légende dans chaque JSON. Une seule carte = un seul étage (limite v0 de l'app). Les sorties sont des cases `stairs` (arches ou portes) avec `arrive` et `facing`.

## 1. Quais du Vieux-Port — `loc_quais_vieux_port` (ch1_s1)

- **Fonction ludique** : tutoriel de déplacement et de dialogue, rumeurs, orientation vers le viguier.
- **Taille / étages** : 24 × 16, plein air, 1 étage.
- **Plan général** :
```
WWWWWWWWWWWWWWWWWWWWWWWW   W/w eau   M/H nef   j ponton   q quai
WWwWMWWWwWWWWWMWWWWWwWWW   p/P pavé  b bollard t tonneau c/C caisses n filet
WWWWHWWWWWWWWWHWWWWWWWWW   F/r/R toits  h façade f fenêtre
WWWW@WWWWWWWWWjWWWWWWWWW   E porte (sortie)  @ départ
qqqqjqqqqqqqqqjqqqqqqqqq
ppPppppppPpppppppPpppppp
pbppcCpptpppppppbpppnnpp
pppppppppppppppppppppppp
ppPppppppppPpppppppppPpp
pppppppppppppppppppppppp
FFFFFFFFppppppppFFFFFFFF
rrrrrrrrppppppppRRRRRRRR
hhfhhhfhppppppppfhhhfhhh
hhhhhhhhpppppppphhhEhhhh
pppppppppppppppppppppppp
pppppppppppppppppppppppp
```
- **Progression** : départ sur le ponton (4, 3) → quai → place. Sortie `E` (19, 13) vers l'hôtel, **bloquée tant que `npc_garde_port` n'a pas parlé** (message : « Un garde du port te fait signe. Écoute-le d'abord. »). Marchand et pêcheur facultatifs.
- **Rencontres** : aucune.
- **Coffres / objets** : aucun (scène 1 : rumeurs seulement). Textes d'examen décoratifs sur bollards, caisses, filets, nef.
- **Énigmes** : aucune.
- **PNJ / indices** : `npc_marchand_genois` (7, 7), `npc_vieux_pecheur` (12, 4), `npc_badaud_quais` (10, 8), `npc_garde_port` (18, 14). Dialogues = canon de `chapitres.md` §7 repris dans la scène 1. Aucun indice du Carnet. Les cinématiques d'ouverture et de cavalcade sont hors carte.
- **Données** : `data/levels/loc_quais_vieux_port.json`
- **Points ouverts** : voir section finale.

## 2. Hôtel du Viguier — `loc_hotel_viguier` (ch1_s2, ch1_s6)

- **Fonction ludique** : recrutement de Hugues et Averroès ; point de départ de la quête ; sauvegarde en s6.
- **Taille / étages** : 20 × 15, intérieur, 1 étage. Dérivé de `sandbox_hotel` (même plan, sortie vers l'abbaye remplacée).
- **Plan général** : cabinet (bureau, cheminée, étagères, tapis central), lit de camp et pièce de rangement fermée à l'est (porte `D`, clé `cle_du_viguier`). Deux arches au sud : (9, 14) retour aux quais, (4, 14) vers la ruelle.
- **Progression** : arrivée (9, 13) → Hugues (7, 3) et Averroès (9, 3) → choix OUI/NON → recrutement (`flag_hugues_recrute`, `flag_averroes_recrute`) → la sortie (4, 14) s'ouvre et déclenche `ch1_s3`.
- **Rencontres** : aucune.
- **Coffres / objets** : repris du sandbox : `potion_d_herbes` (18, 6), `cle_du_viguier` (1, 12), `bourse_du_viguier` (17, 10, derrière la porte à clé). En s6, ces objets sont des récompenses de scène (voir `index.md`) : coffres à retirer ou verrouiller selon l'arbitrage.
- **Énigmes** : aucune (la porte à clé est la boucle clé/coffre du sandbox ; son « registre des portes » ne doit pas être expliqué avant `ch5_s5`).
- **PNJ / indices** : `hugues_de_fer`, `averroes` (futurs compagnons), `npc_garde_viguier` (11, 12) : le garde entre en scène pour annoncer l'attaque.
- **Données** : `data/levels/loc_hotel_viguier.json`

## 3. Ruelle de l'embuscade — `loc_ruelle_embuscade` (ch1_s3)

- **Fonction ludique** : combat tutoriel (Attaquer / Compétences / Objets / Fuir désactivé).
- **Taille / étages** : 16 × 9, extérieur (couloir de 3 cases de large), 1 étage.
- **Plan général** :
```
AAAAAAAAAAAAAAAA   A/B/C murs   w fenêtre   D porte close
BBwBBDBBBwBBBwBB   . , ; pavés humides   f flaque   s sang séché
CCCCCCCCCCCCCCCC   L linge   P pot   T tonneau
..,.L..,..f..;..   S arche (sortie)   @ arrivée
S@...s.f.s...,.S
..,.P..;.T...,..
CCCCCCCCCCCCCCCC
BBBBBBBBBBBBBBBB
AAAAAAAAAAAAAAAA
```
- **Progression** : entrée ouest (0, 4) depuis l'hôtel → marche d'environ 7 cases → **déclenchement scripté** vers x = 8 (deux flaques de sang séché en (5, 4) et (9, 4) annoncent le danger) → victoire → sortie est (15, 4) vers la maison de rendez-vous (condition : `flag_tutoriel_combat_termine`). Pas de retour possible vers l'hôtel pendant le combat ; la défaite recommence le combat.
- **Rencontres** : zone `milieu_ruelle_scripte`, 2 × `coupe_jarret_port`, taux `null` (rencontre scriptée, pas aléatoire ; stats à chiffrer par `rpg`).
- **Coffres / objets** : aucun (butin = deniers seulement, scène 3).
- **Énigmes** : aucune.
- **PNJ / indices** : aucun PNJ (les ennemis parlent pendant la cinématique).
- **Données** : `data/levels/loc_ruelle_embuscade.json`

## 4. Maison de rendez-vous du vicomte — `loc_maison_rdv_vicomte` (ch1_s4)

- **Fonction ludique** : première enquête, introduction du Carnet d'enquête, trois indices.
- **Taille / étages** : 16 × 12, intérieur, 1 étage : grande salle (x 1-9) et chambre (x 11-14) reliées par une ouverture en (10, 6).
- **Plan général** :
```
TTTTTTTTTTTTTTTT   T/# murs   W fenêtre   K étagère   l chandelier
###W######W#####   t/V table (V = fiole)   c chaise   o tonnelet
#K..l.tc.V#wwBw#   B/b lit couvert d'un drap   Y coffre   Z porte dérobée
#.........#wwbw#   ^<=>v tapis   S sortie   @ arrivée
#.........#wwww#
#.,.......#wwwY#
#..........wwww#
#...^^^^^.#wwww#
#...<===>.#wwwZ#
#...vvvvv.#wwww#
#o......@.#wwww#
TTTSTTTTSTTTTTTT
```
- **Progression** : arrivée par l'arche (3, 11) depuis la ruelle, cordon de deux gardes en (5, 10) et (7, 10) (`mech_acces_officiel`) → exploration libre → trois indices → sortie (8, 11) vers la rue des Tanneurs, ouverte quand `flag_maison_rdv_inspectee` est posé et l'envoyé des consuls a parlé.
- **Rencontres** : aucune.
- **Coffres / objets** : `potion_d_herbes` (14, 5). `item_etoffe_des_baux` et `item_fiole_somnifere` sont des objets-indices (à créer par `rpg`), donnés par l'examen, pas par un coffre.
- **Énigmes (points d'examen = indices)** :
  - `clue_etoffe_des_baux` : examiner le lit couvert (13, 3) ; Averroès requis pour l'analyse (odeur âcre notée sans conclusion).
  - `clue_fiole_somnifere` : examiner la table (9, 2) ; Averroès requis.
  - `clue_ambition_consuls` : parler à l'envoyé des consuls (8, 6) après les deux premiers.
- **PNJ / indices** : `npc_garde_cordon_1`, `npc_garde_cordon_2` (génériques), `npc_envoye_consuls`. **Madeleine n'est pas représentée** : ni PNJ ni sprite, seul le lit couvert d'un drap, texte sobre. Porte dérobée `Z` (14, 8) visible, **sans commentaire** (verrouillée par `porte_derobee`, à ne pas expliquer avant ch5).
- **Données** : `data/levels/loc_maison_rdv_vicomte.json`

## 5. Rue des Tanneurs — `loc_rue_tanneurs` (ch1_s5)

- **Fonction ludique** : scène de dialogue, serment de Guilhem ; ambiance de quartier.
- **Taille / étages** : 20 × 12, extérieur, 1 étage.
- **Plan général** :
```
rrrrrrrrrrrrrrrrrrrr   r toits   h/w façades, fenêtres   D porte de Constance (9, 1)
hhwhhhwhhDhhhwhhhwhh   . , ; pavés   f flaque   e terre battue
..,...;..,..;....,..   L peaux tendues   Q puits   T cuves   S arche   @ arrivée
..,..L..;...L..,..;.
..;....,.....;...,..
S@..,..f..Q..,...;..
..,....;.....,....,.
ee..eTTeeeeTTeeee..e
eeTe..eeeTeeeTeeeeee
eeeeeeeeeeeeeeeeeeee
AAAAAAAAAAAAAAAAAAAA
CCCCCCCCCCCCCCCCCCCC
```
- **Progression** : arrivée par l'arche (0, 5) → Constance devant sa porte (9, 2) → dialogue, choix OUI/NON → `flag_serment_constance` ; la suite (`ch1_s6`) renvoie à l'hôtel par la même arche (sortie vers la maison de rendez-vous, puis retour scripté ; voir points ouverts).
- **Rencontres** : aucune.
- **Coffres / objets** : aucun.
- **Énigmes** : aucune.
- **PNJ / indices** : `npc_constance` (9, 2), `npc_tanneur_1` (14, 6), `npc_passante_tanneries` (4, 4). Indice `clue_madeleine_tanneuse` à l'issue du dialogue. L'odeur de tan et d'alun ne doit pas être mentionnée (indice dormant) : textes d'examen sans odeur.
- **Données** : `data/levels/loc_rue_tanneurs.json`

## Tuiles et assets manquants

**Aucune tuile ajoutée** : tout est composé avec `vieux_port`, `interieurs`, `ruelles_cour`. Manques constatés (à produire via `/sprite`, non bloquants) :

| Manque | Utilisé par | Contournement actuel |
|---|---|---|
| Sprites PNJ : `marchand_genois`, `vieux_pecheur`, `badaud_quais`, `garde_port`, `garde_viguier`, `garde_cordon`, `envoye_consuls`, `constance`, `tanneur`, `passante` | tous les PNJ nommés | ids réservés, PNG absents (seuls `hugues_de_fer` et `averroes` existent) |
| Tuile « porte de maison » dans `ruelles_cour` marquée comme sortie, et façade de la maison de Constance distincte | rue des Tanneurs | `porte_fermee` décorative |
| Variante nuit de l'hôtel (palette ou éclairage) | `ch1_s6` | même carte, à gérer par l'app |
| Tuile de drap / civière | maison de rendez-vous | lit couvert d'un drap (texte seul, pas de corps représenté) |
| Tuile de cuve de tanneur dédiée (actuellement `tonneau`) | rue des Tanneurs | `tonneau` |
| Objets-indices `etoffe_des_baux`, `fiole_somnifere` | maison de rendez-vous | à créer par `rpg` (`data/items/`) |
| Compétences manquantes dans `data/characters/` (`estocade`, `garde_de_hugues`, `provocation`) | — (hors périmètre level) | erreurs de validation préexistantes, côté `rpg` |

## Points ouverts
1. **Sprites des PNJ** : voir tableau ; les cartes référencent des ids qui n'existent pas encore.
2. **Schéma** : `exits[].condition` et `kind`, `npcs[].sprite/facing/behavior`, `puzzles[].solution` en texte libre sont utilisés hors du contrat strict du schéma (acceptés car non contraints) ; à confirmer par l'humain / l'app (la `condition` n'est pour l'instant lue que comme documentation).
3. **Coffres de l'hôtel (s6)** : les objets du sandbox (clé, bourse, potion) sont repris tels quels ; la scène 6 les attribue par script. À arbitrer.
4. **Retour de la rue des Tanneurs** : la scène 6 se passe à l'hôtel ; le trajet (rue → maison → ruelle → hôtel) est long. Option : téléportation scriptée après le serment.
5. **Position de l'exit de la ruelle vers l'hôtel** : le retour est possible hors combat ; à bloquer (comme « Fuir ») le temps du tutoriel ?
6. **Quais sans sauvegarde** et sans rencontre aléatoire (conforme à s1) ; le point de sauvegarde unique reste `sv_ch1_serment`.
7. **Faits non vérifiés** : aucun fait historique n'est affirmé dans ce brief ; plan des lieux **[invention]**, le roman ne décrit pas ces cartes (à vérifier).
8. **Parenté Madeleine/Constance** : sources divergentes (voir `scenes/ch1/index.md`), non affirmée ici.
9. **Validation** : `python3 -I scripts/validate.py` signale 3 erreurs préexistantes hors de mes fichiers (compétences de `guilhem_d_ussel` et `hugues_de_fer`) ; les 5 cartes sont valides.
