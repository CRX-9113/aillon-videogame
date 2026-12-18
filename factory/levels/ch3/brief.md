---
status: proposed
chapter: ch3
level: loc_porte_marseille, loc_carte_monde_provence, loc_auberge_grand_chemin, loc_camp_ecorcheurs, loc_village_etape, loc_pied_des_baux
---

# Chapitre 3 — Brief de niveaux (Sur les routes de Provence)

Sources : `factory/scenes/ch3/` (index + scènes 1-7, approuvées), `docs/bible/chapitres.md` (ch. 3), `docs/bible/lieux.md` (routes de Provence). Tout le contenu de ce brief est [adaptation] (choix de level design) ou [invention] (plans des lieux) : le roman ne décrit ni le trajet ni ces cartes (à vérifier). Les dialogues viennent des scènes. Aucun fait historique n'est affirmé ici.

Parcours : `porte de Marseille → carte du monde → auberge → camp d'écorcheurs (palissade) → village-étape → pied des Baux`. Le trajet entre lieux se fait sur la carte du monde, qui est une carte à part entière.

Format : 1 caractère = 1 tuile, légende dans chaque JSON, un étage par carte (limite v0). Sorties = cases `stairs` avec `arrive` et `facing`. Tuiles uniquement issues de `assets/src/` (`carte_monde`, `interieurs`, `ruelles_cour`, `vieux_port`) ; les manques sont listés plus bas.

## 1. Porte de Marseille — `loc_porte_marseille` (ch3_s1)

- **Fonction ludique** : sortie de la ville, dernier achat facultatif (charrette), départ du guide.
- **Taille / étages** : 16 × 10, extérieur (rue fermée par les remparts), 1 étage.
- **Plan général** (`A` rempart, `B` muret, `W` façades, `T` tour de guet, `S` arche de sortie, `C` charrette) :
```
AAAAAAASAAAAAAAA
BBBBBBB.BBBBBBBB
.,.;.,..,.;.,..,
W,.T.,..C..;.,.W
W.,..;..,...,..W
W.,...,..,..;.,W
W;.,..,.;.,..,.W
W..,.;...,..,..W
W.,...@..;.,...W
AAAAAAAAAAAAAAAA
```
- **Progression** : spawn (6, 8) → garde (4, 2) → sortie `S` (7, 0) vers la carte du monde (arrivée (3, 15), au nord de Marseille). Pas de verrou dans la carte : les conditions d'entrée (`flag_ch2_termine`, etc.) sont portées par la scène.
- **Rencontres** : aucune.
- **Coffres / objets** : `C` (8, 3) charrette → `potion_d_herbes` (scène 1, point 3).
- **Énigmes** : aucune.
- **PNJ / indices** : `npc_garde_porte` (4, 2, figurant générique), `npc_guide_provence` (9, 6, suiveur non combattant). Aucun indice.
- **Données** : `data/levels/loc_porte_marseille.json`
- **Points ouverts** : retour « NON » vers la ville (scène 1, point 4) : pas de carte de ville pour ch3, la sortie sud est fermée (voir section finale).

## 2. Routes de Provence — `loc_carte_monde_provence` (ch3_s2, carte du monde)

- **Fonction ludique** : carte ouverte, combats aléatoires, accès aux lieux du chapitre par le jeu des zones et des sorties.
- **Taille / étages** : 32 × 20, extérieur, 1 étage. Mer à l'ouest et au sud, massif des Baux au nord-est.
- **Plan général** (`m` mer, `f` pins, `g` garrigue, `.` plaine, `c` collines, `h v x y z k` routes, `V` Marseille, `A` auberge, `T` camp, `X` village, `P` sentier, `R` rocher des Baux, `C` coffre, `@` spawn) :
```
mmmmMMMMmmmmmmmmmmcccccccccccmmm
mmMMMMmmmmmmmmmmmmccccRcccccmmmm
mmmmmmmmmmmmmmmmmcccccPcccccmmmm
mmccccfffffffffcccccccvcccccmmmm
mmccccfffffffffcccccccvcccccmmmm
mmccccfffffffffcccccccvcccccmmmm
mmccccfffffffffcccccccvcccccmmmm
mmggggfffffffffgggggggvgggggmmmm
mmggggffffTffffgggggggvgggggmmmm
mmggggffffvffffgggggggvgggggmmmm
mmggggffffvffffgggggggvgggggmmmm
mmgggg....v...........v.....mmmm
mmggggggggAhhhhhhhhhhhX.....mmmm
mmgzhhhhhhy..................mmm
mmpvgggggg................C.mmmm
mmp@gggggg...C..............mmmm
mmpVgggggg..................mmmm
mmpppppppp..................mmmm
mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm
mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm
```
- **Progression** : spawn (3, 15) → auberge `A` (10, 12) → camp `T` (10, 8) → village `X` (22, 12) → sentier `P` (22, 2) vers le pied des Baux. Les sorties sont verrouillées par des conditions (colonne « Données ») : l'ordre de l'histoire est respecté, pas de saut direct aux Baux.
- **Zones de rencontre** (géométrie indicative, le schéma n'a pas de zones spatiales) :

| Zone | Cases indicatives | Ennemis | Taux |
|---|---|---|---|
| `garrigue_sud` | x 2-9, y 13-18 | 2 × `loup_garrigue` | 0,08 |
| `garrigue_nord` | x 2-9, y 7-12 | `sanglier_garrigue` | 0,08 |
| `plaine_centrale` | x 11-21, y 13-17 | `loup_garrigue`, `sanglier_garrigue` | 0,08 |
| `bois_de_pins` | x 6-14, y 3-9 (hors route) | 2 × `loup_garrigue` | 0,08 |
| `route_du_camp` | x 9-11, y 9-11 | 2 × `ecorcheur` | 0,08 |

- **Coffres / objets** : `C` (13, 15) → `potion_d_herbes` ; `C` (26, 14) → `dague_de_marche` (coffres cachés, scène 2 point 3). Équipement « simple » : à confirmer par `rpg`.
- **Énigmes** : aucune.
- **PNJ / indices** : `npc_colporteur_route` (15, 11), figurant de rencontre de route (scène 2, « à décider par level-designer » : retenu). Aucun indice.
- **Données** : `data/levels/loc_carte_monde_provence.json`
- **Points ouverts** : voir section finale (seuil d'accès à l'auberge, taux, semantique des virages).

## 3. Auberge de grand chemin — `loc_auberge_grand_chemin` (ch3_s3)

- **Fonction ludique** : repos et sauvegarde, rumeur-clé (Hugues malade), scène des rôles à la grande table.
- **Taille / étages** : 16 × 11, intérieur, 1 étage. Salle commune (x 1-14), chambres au nord-est (x 10-14, y 1-3), comptoir au nord-ouest.
- **Plan général** (`T` murs, `#` façades, `d` comptoir, `F` cheminée, `B b` lit, `t` table, `R` grande table des rôles, `c` chaise, `o` tonneau, `S` sortie, `@` arrivée) :
```
TTTTTTTTTTTTTTTT
#..dd..F.#.BB..#
#........#.bb..#
#........#.....#
#.c.t.c........#
#..............#
#.c.t.c.....o..#
#.......R......#
#.......c......#
#......@.......#
TTTTTTTSTTTTTTTT
```
- **Progression** : arrivée (7, 9) → voyageur (rumeur `clue_hugues_baux_malade`) → table `R` (8, 7) : scène des rôles → « Dormir à l'auberge ? » → repos et `sv_ch3_auberge` → sortie `S` (7, 10), arrivée carte (10, 13). La carte du monde rouvre le camp (`flag_auberge_rumeurs`).
- **Rencontres** : aucune.
- **Coffres / objets** : aucun coffre ; repos payant et vente de potions (aubergiste, scène 3, point 2 : objets de boutique, à modéliser).
- **Énigmes** : aucune.
- **PNJ / indices** : `npc_aubergiste_grand_chemin` (3, 2, face au comptoir ; repos et sauvegarde), `npc_voyageur_rumeurs` (12, 5, rumeur-clé), `npc_guide_provence` (5, 9, suiveur). Indice ouvert : `clue_hugues_baux_malade`. Mécanique annoncée : `mech_deguisement`.
- **Données** : `data/levels/loc_auberge_grand_chemin.json`

## 4. Camp d'écorcheurs — `loc_camp_ecorcheurs` (ch3_s4, ch3_s5)

- **Fonction ludique** : première démonstration de la poudre (ouverture de la palissade), combat en vagues, coffre de la tente, chef facultatif.
- **Taille / étages** : 20 × 16, mini-donjon extérieur, 1 étage. Abords (y 9-15), palissade (y 8) avec porte scénarisée (9, 8), cour (y 1-7), tente de commandement (8-10, 1-2), enclos du chef (x 14-17, y 1-2, entrée (15, 3)).
- **Plan général** (`f` pins, `g` garrigue, `.` terre battue, `,` cailloux, `s` sang séché, `P` palissade, `D` porte de palissade, `W` enclos, `E` tente, `C K` coffres, `S` sortie, `@` arrivée) :
```
fffffffffffffWWWWWWf
ff......EEC..W....Wf
ff......EEK..W....Wf
ff...........WW.WWWf
ff..,.s..,.,..,.,.ff
ff.,..,..s.,...,.,ff
ff..s..,..,.,..,..ff
ff,.,..s.,...,.,..ff
ffPPPPPPPDPPPPPPPPff
ffgggfggggggggfgggff
ffggggggggggggggggff
ffggggfgggggfgggggff
ffggggggggggggggggff
ffgggggggg@gggggggff
ffggggfffgggggggggff
ffggggggggSgggggggff
```
- **Progression** : arrivée (10, 13) → guetteurs (zone `guetteurs_palissade`) → la palissade ne cède que par la poudre : `D` (9, 8) s'ouvre sur l'événement de scène `ch3_s4` (point 3) → vagues `cour_vague_1` (y 4-5), `cour_vague_2` (y 6-7), `cour_vague_3` (près de la tente) → tente : deux coffres `C` (10, 1) et `K` (10, 2) → chef facultatif `enclos_chef` (entrée (15, 3)) → sortie `S` (10, 15), arrivée carte (10, 9). Pas de sauvegarde dans le camp.
- **Rencontres** (scénarisées, `rate: null`) :

| Zone | Ennemis |
|---|---|
| `guetteurs_palissade` | 2 × `ecorcheur_archer` |
| `cour_vague_1` | 2 × `ecorcheur`, 1 × `ecorcheur_archer` |
| `cour_vague_2` | `ecorcheur`, `ecorcheur_archer` |
| `cour_vague_3` | `ecorcheur`, `ecorcheur_archer` |
| `enclos_chef` (facultatif, s5) | `chef_ecorcheurs`, 2 × `ecorcheur` |

- **Coffres / objets** : `C` (10, 1) → `insigne_des_baux` (indice `clue_insigne_baux_ecorcheur`) ; `K` (10, 2) → `bourse_deniers_neufs` (indice dormant `clue_provenance_argent`). Ces objets sont des indices de trame : ils ne doivent pas être perdus, donc derrière la palissade seulement.
- **Énigmes** : aucune. La palissade est une « serrure » scénarisée (voir points ouverts).
- **PNJ / indices** : `npc_guide_provence` (11, 14), resté à l'entrée, qui ne se bat pas et n'est jamais ciblé. Indices : `clue_secret_nedjm_poudre` (ouvert), `clue_nedjm_bateleur_accuse` (résolu).
- **Données** : `data/levels/loc_camp_ecorcheurs.json`

## 5. Village-étape — `loc_village_etape` (ch3_s6)

- **Fonction ludique** : hub de ch3 : équipement, costumes (objets de quête), sauvegarde, adieu du guide.
- **Taille / étages** : 20 × 14, extérieur, 1 étage. Chapelle à l'ouest (`C`, porte `D` sans usage), maisons à l'est, place centrale avec puits, étal du costumier (6-7, 5), banc sous l'olivier (4, 9).
- **Plan général** (`o` oliviers, `F T` toits, `C` chapelle, `#` façades, `W` volets, `K` étal, `p` puits, `b` banc, `S` sortie, `@` arrivée) :
```
oFFFFFF.....TTTTTToo
oCWCCCC.....#W##W#oo
oCCCCCC.....#W##W#oo
oCCDCCC.....#W#D#Woo
o..gg..,..,..,gg...o
o.,...KK......,..,.o
o..,......p........o
o..g..,....,..g..,.o
o..o...,....,....,.o
o..,b...,....,..g..o
o...,......,.,.....o
o.........@........o
o..,.....,......,..o
ooooooooooSooooooooo
```
- **Progression** : arrivée (10, 11) → costumier `npc_costumier_etape` (6, 4) : trois costumes (`deguisement_medecin`, `deguisement_saltimbanque`, `deguisement_menestrel`) → villageois (13, 8) : rumeur du château → banc `b` (4, 9) : repos et sauvegarde `sv_ch3_village` → adieu du guide (8, 10) → sortie `S` (10, 13), arrivée carte (22, 13). Le sentier vers les Baux (carte, `P`) s'ouvre après les costumes et le départ du guide.
- **Rencontres** : aucune.
- **Coffres / objets** : aucun coffre. Boutique (armes, armures, potions) : le costumier vend aussi l'équipement ; le schéma n'a pas de modèle de boutique (voir points ouverts).
- **Énigmes** : aucune.
- **PNJ / indices** : `npc_costumier_etape` (6, 4), `npc_villageois_etape` (13, 8, rumeur `clue_plan_chateau_rumeurs` consolidée en ch3_s7), `npc_guide_provence` (8, 10, adieux, `flag_guide_parti`).
- **Données** : `data/levels/loc_village_etape.json`

## 6. Pied des Baux — `loc_pied_des_baux` (ch3_s7)

- **Fonction ludique** : vue sur le château, adieux de Hugues (sortie de l'équipe), dernier retour possible.
- **Taille / étages** : 16 × 12, extérieur, 1 étage. Lacet de route qui monte du sud-est vers le rocher ; le château est au sommet.
- **Plan général** (`M` montagne, `G` rocher des Baux, `c` collines, routes `v h x y z k`, `S` sentier de retour, `@` arrivée) :
```
MMMMMMMGMMMMMMMM
MMMMMMMvMMMMMMMM
cccccccvcccccccc
cccccccxhhhhkccc
ccccccccccccvccc
ccccccccccccvccc
ccczhhhhhhhhyccc
cccvcccccccccccc
cccvcccccccccccc
cccxhhhhkccccccc
cccccccc@ccccccc
ccccccccSccccccc
```
- **Progression** : arrivée (8, 10) → cinématique `cin_ch3_vue_baux` (hors carte) → villageois (4, 8) : rumeur des geôles → Hugues (9, 2) : adieux, `flag_hugues_en_retrait` → la porte `G` (7, 0) : avertissement « Passé ce point… Continuer ? » → `sv_ch3_pied_des_baux` → fin de chapitre et passage vers `ch4_s1`. Tant que le joueur n'a pas accepté, le retour `S` (8, 11) vers la carte reste ouvert.
- **Rencontres** : aucune (scène 7 : pas de combat prévu).
- **Coffres / objets** : aucun. Hugues peut laisser une bourse ou une potion (scène 7, à décider par `rpg`) : non posé ici.
- **Énigmes** : aucune.
- **PNJ / indices** : `hugues_de_fer` (9, 2, quitte l'équipe), `npc_villageois_etape` (4, 8). Indice `clue_plan_chateau_rumeurs` ouvert.
- **Données** : `data/levels/loc_pied_des_baux.json`

## Données & conditions de sortie

| Sortie (de → vers) | Arrivée | Condition (documentation, non lue par le schéma) |
|---|---|---|
| porte → carte | carte (3, 15) | aucune |
| carte `V` → porte | porte (7, 1) | aucune |
| carte `A` → auberge | auberge (7, 9) | ch3_s2 : seuil de progression ou de niveau (à fixer) |
| carte `T` → camp | camp (10, 13) | `flag_auberge_rumeurs` (ch3_s3 terminée) |
| carte `X` → village | village (10, 11) | `flag_palissade_detruite` (ch3_s4) |
| carte `P` → pied | pied (8, 10) | `flag_deguisements_obtenus` et `flag_guide_parti` (ch3_s6) |
| auberge → carte | carte (10, 13) | aucune |
| camp → carte | carte (10, 9) | aucune (retour libre hors combat) |
| village → carte | carte (22, 13) | aucune |
| pied → carte | carte (22, 3) | aucune avant « Continuer ? » (ch3_s7) |

## Tuiles et assets manquants

Aucune tuile n'a été ajoutée : tout est composé avec les tilesets existants. Proxies utilisés, à remplacer si un asset est produit (`/sprite`) :

| Manque | Utilisé par | Proxy actuel |
|---|---|---|
| Sprites PNJ : `garde_porte`, `guide_provence`, `colporteur_route`, `aubergiste_grand_chemin`, `voyageur_rumeurs`, `costumier_etape`, `villageois_etape` | toutes les cartes ch3 | ids réservés, PNG absents (`hugues_de_fer` existe) |
| Palissade de pieux (et porte de palissade) | camp | `ruelles_cour:mur_pierre_milieu` |
| Tente de commandement | camp | `ruelles_cour:etal_ocre` |
| Charrette / coffre extérieur | porte, carte du monde | `interieurs:chest` sur pavé ou plaine |
| Chapelle et maisons de village | village | `mur_pierre_haut`, `mur_enduit`, toits de `ruelles_cour` |
| Enseigne d'auberge extérieure (la carte du monde utilise `route_croisement`) | carte | tuile de croisement |
| Brasiers / feu de camp | camp | aucun (non posé) |
| Sens des virages de route (`route_ne`, `route_no`, `route_se`, `route_so` : hypothèse « relie les deux sens nommés ») | carte, pied | à vérifier visuellement dans SpriteForge |

## Points ouverts

1. **Retour vers Marseille** (scène 1, « NON ») : aucune sortie ajoutée. Candidat existant : `loc_ville_basse` (fichier présent dans `data/levels/`, hors de ce brief) ; la sortie sud de la porte est fermée en attendant la décision de l'owner ville.
2. **Palissade du camp** : c'est une porte à `key=poudre_noire` (clé logique). Le schéma n'a pas d'événement : l'ouverture doit être scriptée par `ch3_s4` (explosion de Nedjm, `flag_palissade_detruite`). Si le script échoue, le camp est bloqué (soft-lock). À valider avec l'app.
3. **Zones de rencontre** : le schéma n'a pas de géométrie ; les rectangles de la carte du monde sont à coder côté app ou à ajouter au schéma.
4. **Taux de rencontre** : 0,08 proposé sur la carte du monde (unité implicite : par pas). À valider par `rpg-systems` et l'app.
5. **Seuil d'accès à l'auberge** (scène 2, point 5) : niveau 6 ou distance, non tranché ; la condition est documentaire.
6. **Sauvegardes** : `sv_ch3_auberge` (aubergiste), `sv_ch3_village` (banc `b`), `sv_ch3_pied_des_baux` (porte `G`). Le banc et l'aubergiste sont des cases/PNJ avec texte ; le mécanisme de sauvegarde est à confirmer (`mech_sauvegarde_carnet`).
7. **Boutiques** : le schéma n'a pas de modèle de boutique ; armes, armures, potions (scène 6) et objets de l'aubergiste sont à modéliser (`rpg` / app).
8. **Guide** : suiveur dans la scène, placé en PNJ sur chaque carte (porte, auberge, camp, village). L'app doit le traiter comme compagnon (jamais ciblé). Les dialogues de départ ne doivent pas le soupçonner (scène 6, point 4).
9. **Enclos du chef** (scène 5) : pas de modèle « avertissement OUI / NON ». Le combat démarre à l'entrée de la zone `enclos_chef` ; l'avertissement est à scripter.
10. **Pied des Baux → château** : la transition vers `ch4_s1` n'a pas de sortie (scriptée après « Continuer ? »). Candidat existant : `loc_chateau_baux_basse_cour` (fichier présent, hors de ce brief) ; à confirmer avec le brief ch4.
11. **Ids** : les scènes écrivent `item_*` / `enemy_*` ; les données existantes sont sans préfixe (`potion_d_herbes`, `loup_garrigue`…). Le brief suit les données. `enemy_ecorcheur` : le `chapters` ch3 est déjà corrigé dans `data/`.
12. **Figuration de Constance** à la porte (scène 1, non validée) : non placée.
13. **Validation** : `python3 -I scripts/validate.py` → OK (129 fichiers). Contrôles supplémentaires faits hors validateur (parité avec `app/src/world/level.ts`) : largeur des lignes, tuiles présentes dans `assets/src/`, un spawn, sorties = cases `stairs`, coffres = cases `chest`, PNJ sur case libre, accessibilité de toutes les sorties et coffres depuis le spawn, arrivées valides dans la carte cible. Les coffres du camp ne sont accessibles qu'après ouverture de la palissade (voulu).
