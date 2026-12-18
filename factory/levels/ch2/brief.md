---
status: proposed
chapter: ch2
level: loc_ville_basse, loc_armurerie_ville_basse, loc_apothicaire_ville_basse, loc_taverne_sanglier_borgne, loc_ville_basse_entrepots, loc_place_saltimbanques, loc_place_publique, loc_entrepot_contrebandiers, loc_caves_contrebandiers_n1, loc_caves_contrebandiers_n2, loc_quai_souterrain
---

# Chapitre 2 — Brief de niveaux (Sept contre les Baux)

Sources : `factory/scenes/ch2/` (index + scènes 1-9, approuvées), `factory/levels/ch1/brief.md` (modèle), `data/levels/` (ch1), tilesets `vieux_port`, `interieurs`, `ruelles_cour`. Tout le contenu de ce brief est [adaptation] (choix de level design) sauf mention contraire ; les dialogues et rôles viennent des scènes. Format : 1 caractère = 1 tuile ; légende dans chaque JSON ; une carte = un étage.

Parcours : `Ville Basse (marché) → armurerie / apothicaire / taverne → place des saltimbanques (s3) → place publique (s4) → entrepôts (s2, puis annexe s7) → rue des Tanneurs → Tanneries (s5) → conseil à l'hôtel (s6)`. Annexe facultative (s7-s9) : `entrepôts → entrepôt aux caves → caves n1 → caves n2 → quai souterrain`.

**Réutilisées, non modifiées** (fichiers ch1 hors périmètre) : `loc_rue_tanneurs` (s2, s5), `loc_hotel_viguier` (s6). **Partagée, non modifiée** : `loc_tanneries` (existe déjà, version ch5 : voir points ouverts).

## 1. Ville Basse, le marché — `loc_ville_basse` (ch2_s1)

- **Fonction ludique** : hub de la ville basse ; accès aux boutiques, à la taverne et aux deux zones de scène.
- **Taille / étages** : 22 × 12, extérieur, 1 étage, `kind: hub`.
- **Plan général** :
```
RRRRRRRRRRRRRRRRRRRRRR   R toits   M façade   W volets   A arche (sortie)
MWMMMMMWMMMMMMWMMMMMMM   E/O étals   P pots   L linge   X puits   V olivier
MMAMMMMMMAMMMMMMAMMMMM   . pavé clair   ; pavé ombre   , terre battue   @ départ
..;..L..,..V..P.,.....
.....E.....O....E.....
..,..........;.....X..
A..;..P.......,.....LA
...........E.....O....
.,.....;.....,........
..........X.....P.....
......@..,...........V
MMMMMMMMMMMMMMMMMMMMMM
```
- **Progression** : arrivée au centre ; armurerie (2,2), apothicaire (9,2), taverne (16,2) ; ouest (0,6) vers la place des saltimbanques ; est (21,6) vers les entrepôts. Aucune sortie vers les quais (voir points ouverts).
- **Rencontres** : aucune (scène de respiration, [adaptation]).
- **Coffres / objets** : aucun.
- **Énigmes** : aucune.
- **PNJ / rumeurs** : `npc_marchande_olives` (7, 4), `npc_portefaix` (3, 8) : rumeur du vicomte « parti en voyage » ; `npc_gamin_place` (14, 9) : indice des Romains. Rôles seulement, sans noms propres.
- **Données** : `data/levels/loc_ville_basse.json`

## 2. Armurerie — `loc_armurerie_ville_basse` (ch2_s1)

- **Fonction ludique** : boutique d'équipement de base pour le trio.
- **Taille / étages** : 12 × 8, intérieur. Sortie (5, 7) → hub (2, 3).
- **Plan général** :
```
TTTTTTTTTTTT   T toit/mur   # mur   W fenêtre   K étagère   d comptoir   S sortie
#K..W..W..K#   . sol pierre   , sol pierre (variante)   @ départ (5, 6)
#..dddd....#
#.,......,.#
#..........#
#.K......K.#
#....@.....#
TTTTTSTTTTTT
```
- **Progression** : entrée et sortie directes ; boutique via `npc_armurier` (8, 2).
- **Rencontres / coffres / énigmes** : aucune.
- **Boutique** : `mech_boutique_repos` (stock et prix) : **pas de champ dans le schéma** ; la liste `item_eq_*` reste à créer par `rpg-systems`.
- **PNJ** : `npc_armurier` (8, 2).
- **Données** : `data/levels/loc_armurerie_ville_basse.json`

## 3. Apothicaire — `loc_apothicaire_ville_basse` (ch2_s1)

- **Fonction ludique** : boutique de potions et d'antidote ; ambiance (fil de l'opium dormant, ch5_s3 : rien d'explicite).
- **Taille / étages** : 12 × 8, intérieur. Sortie (5, 7) → hub (9, 3).
- **Plan général** :
```
TTTTTTTTTTTT   K bocaux   d comptoir   b jarre (solide)   S sortie   @ départ (6, 6)
#KK.W..W.KK#
#..dddd....#
#.,......,.#
#b........b#
#.........b#
#.....@....#
TTTTTSTTTTTT
```
- **Progression / rencontres / coffres / énigmes** : boutique uniquement ; aucune rencontre.
- **PNJ** : `npc_apothicaire` (8, 2). Averroès commente les simples (texte de scène, pas de puzzle).
- **Données** : `data/levels/loc_apothicaire_ville_basse.json`

## 4. Le Sanglier Borgne — `loc_taverne_sanglier_borgne` (ch2_s1)

- **Fonction ludique** : repos et sauvegarde `sv_ch2_taverne`, rumeurs (bateleur, saltimbanques romains).
- **Taille / étages** : 16 × 10, intérieur. Sortie (7, 9) → hub (16, 3).
- **Plan général** :
```
TTTTTTTTTTTTTTTT   K bouteilles   F cheminée   d comptoir   t table   c chaise   b fût
#KK.W...F...KKK#   S sortie   @ départ (8, 8)
#..............#
#.dddddddd.....#
#..............#
#.tt..c..tt...c#
#..c..t..c.....#
#...bb.........#
#.......@......#
TTTTTTTSTTTTTTTT
```
- **Progression** : repos (OUI/NON) auprès du tavernier ; sauvegarde au comptoir ; rumeurs des habitués.
- **Rencontres / coffres / énigmes** : aucune.
- **Points de sauvegarde** : `sv_ch2_taverne`, au comptoir (6, 3) : **non représentable** dans le schéma (voir points ouverts).
- **PNJ** : `npc_tavernier_sanglier` (6, 2) ; `npc_habitue_taverne` (2, 6) ; `npc_habitue_taverne_2` (12, 7).
- **Données** : `data/levels/loc_taverne_sanglier_borgne.json`

## 5. Place des saltimbanques — `loc_place_saltimbanques` (ch2_s3)

- **Fonction ludique** : combat d'ouverture avec alliés temporaires ; tutoriel de vol à la tire ; franchissement d'Anna (lucarne du chariot).
- **Taille / étages** : 18 × 10, extérieur. Sortie (17, 5) → hub (1, 6).
- **Plan général** :
```
MMMMMMMMMMMMMMMMMM   M façade   W volets   V flanc du chariot   U lucarne   Q porte du chariot
MWMMMMMWMMMMWMMMMM   E tréteaux   O tambourins   P pot   Z corde (basse)   A sortie   @ départ
MMMMMMMMMMMVUVVMMM
MMMMMMMMMMMVVQVMMM
M.,..E..;.O...P..M
M..Z..,....;..,..A
M.....E..O....P..M
M..,..;..@,..,...M
M....,...;.......M
MMMMMMMMMMMMMMMMMM
```
- **Progression** : arrivée depuis le hub (16, 5) ; encerclement par trois ruffians ; vol à la tire ; recrutement de Bartoloméo et Anna ; sortie est vers le hub.
- **Rencontres** : zone `encerclement_place`, 3 × `ruffian_bas_fonds`, taux `null` (scripté).
- **Coffres / objets** : aucun coffre ; butin de combat (objet dérobé, scène 3).
- **Énigmes** :
  - `mech_vol_a_la_tire` : voler la bourse du ruffian porteur (requiert `bartolomeo`).
  - `mech_franchissement_anna` : Anna passe par la lucarne `U` et ouvre la porte `Q` de l'intérieur (requiert `anna_maria`).
- **PNJ** : aucun nommé (figurants décoratifs, [adaptation]).
- **Données** : `data/levels/loc_place_saltimbanques.json`

## 6. Place publique du bûcher — `loc_place_publique` (ch2_s4)

- **Fonction ludique** : cinématique du bûcher, premier combat à sept, libération du bateleur ; rumeur de l'annexe.
- **Taille / étages** : 20 × 11, extérieur. Sortie (19, 8) → rue des Tanneurs (18, 5).
- **Plan général** :
```
kkkkkkkkkkkkkkkkkkkk   k mur (église)   c colonne   Q porte close   G fagots (bûcher)
kcckkkkkQkkkkkkkckkk   E/O étals   . pavé clair   , terre battue   ; pavé ombre
kkkkkkkkkkkkkkkkkkkk   A sortie   @ départ (9, 7)
k..........E.....O.k
k..,.........G.....k
k....;......,......k
k..;..........E....k
k........@.........k
k..,.........;.....A
k.........,........k
kkkkkkkkkkkkkkkkkkkk
```
- **Progression** : cinématique `cin_ch2_bucher` ; dialogue OUI/NON ; combat ; recrutement de Nedjm ; sortie est (condition `flag_nedjm_recrute`).
- **Rencontres** : zone `bucher_place`, 2 × `fanatique_bucher` (fiche : 2-3), taux `null`.
- **Coffres / énigmes** : aucun.
- **PNJ** : `npc_clerc_accusateur` (14, 3) ; `nedjm_arslan` (12, 4), lié au bûcher (`bound_scripted`) ; `npc_habitue_taverne` (16, 7), arrive en rumeur. La foule est un acteur collectif, sans PNJ.
- **Données** : `data/levels/loc_place_publique.json`

## 7. Entrepôts de la Ville Basse — `loc_ville_basse_entrepots` (ch2_s2, accès s7)

- **Fonction ludique** : combat de l'archer (ruffians acculant l'écuyer) ; accès à l'annexe par la porte `D`.
- **Taille / étages** : 22 × 12, extérieur. Sorties : ouest (0, 6) → hub (20, 5) ; est (21, 8) → rue des Tanneurs (1, 5) ; porte `D` (4, 2) → entrepôt aux caves.
- **Plan général** :
```
FFFFFFFFFFFFFFFFFFFFFF   F façade   W volets   D porte (sortie annexe)   A sortie
FWFFFWFFFFFFWFFFFWFFFF   . pavé   , pavé (variante)   q quai   h ponton   e eau
FFFFDFFFFFFFFFFFFFFFFF   C caisses   G caisses empilées   T tonneau   L filets   b bollard
..,..C..,...G..L..qqqq
.;...T....;....bh.....
.,....,.....h......G..
A.,........;....b...L.
..,.....T..........GG.
..,...CC.....q.qqqq..A
eeeeeeeeeeeqqqqqeeeeee
eeeeeeeeeeeeeeeeeeeeee
eeeeeeeeeeeeeeeeeeeeee
```
- **Progression** : arrivée par l'ouest ; combat scripté ; sortie est vers la rue ; porte `D` ouverte après confirmation de l'annexe.
- **Rencontres** : zone `entrepots_acculee`, 3 × `ruffian_bas_fonds`, taux `null`. Les toits praticables (s2) ne sont pas représentés (tir scripté, [adaptation]).
- **Coffres / énigmes** : aucun.
- **PNJ** : `npc_ecuyer_felon` (8, 4).
- **Données** : `data/levels/loc_ville_basse_entrepots.json`

## 8. Entrepôt aux caves — `loc_entrepot_contrebandiers` (ch2_s7, annexe)

- **Fonction ludique** : énigme d'accès à deux solutions (clé du contremaître ou levier d'Anna).
- **Taille / étages** : 16 × 10, intérieur. Sortie basse (8, 9) → entrepôts (4, 3) ; trappe `D` (12, 8) → caves n1 (3, 2).
- **Plan général** :
```
TTTTTTTTTTTTTTTT   C caisses   G caisses empilées   v trou (solide)   p poutre (passage)
#CC....G.....C.#   L levier (solide)   D trappe verrouillée   S sortie   @ départ (8, 8)
#..G...........#
#..............#
#...vvvvvvvv...#
#.ppppppppppp.L#
#...vvvvvvvv...#
#......C.......#
#.......@..,D..#
TTTTTTTTSTTTTTTT
```
- **Progression** : entrée par la porte annexe ; combat facultatif pour la clé ; Anna traverse la poutre `p` et actionne `L` (sans clé) ; la trappe ouvre vers les caves.
- **Rencontres** : zone `porteur_de_cle`, 2 × `contrebandier_genois` (facultatif si levier), taux `null`.
- **Énigmes** : `mech_enigme_levier` (requiert `anna_maria`) ; clé `cle_contremaitre` ouvre `D`.
- **PNJ** : aucun.
- **Données** : `data/levels/loc_entrepot_contrebandiers.json`

## 9. Caves des contrebandiers, niveau 1 — `loc_caves_contrebandiers_n1` (ch2_s8, annexe)

- **Fonction ludique** : exploration ; coffre de l'Épée longue ; grille de raccourci.
- **Taille / étages** : 16 × 12, souterrain. Sorties : escalier `U` (3, 1) → entrepôt (12, 7) ; escalier `N` (13, 10) → niveau 2.
- **Plan général** :
```
################   # mur   m mur (milieu)   . . , ; sol humide   f flaque
#..U...#...T...#   w eau (solide)   T tonneau   C caisses   G caisses empilées
#..@...ww....C.#   Y coffre   X grille (raccourci Anna)   U escalier haut   N escalier bas
#.ff...#....Y..#   @ arrivée (3, 2)
#...ff.....#...#
#..........X...#
#.........#....#
#..,......ff...#
#...C....G.....#
#.....#........#
#......#.....N.#
################
```
- **Progression** : arrivée depuis l'entrepôt ; galeries ; grille `X` en raccourci ; escalier `N` vers le niveau 2.
- **Rencontres** : zone `galeries_aleatoires`, `contrebandier_genois` + `mercenaire_genois`, **taux 0.10 proposé** (à valider par `rpg-systems`).
- **Coffres** : `epee_longue` (12, 3).
- **Énigmes** : `mech_franchissement_anna` (raccourci optionnel, requiert `anna_maria`).
- **Données** : `data/levels/loc_caves_contrebandiers_n1.json`

## 10. Caves des contrebandiers, niveau 2 — `loc_caves_contrebandiers_n2` (ch2_s8, annexe)

- **Fonction ludique** : galeries inondées ; coffre de l'Arc renforcé ; sortie vers le quai.
- **Taille / étages** : 16 × 12, souterrain. Sorties : escalier `U` (3, 1) → niveau 1 (13, 9) ; tunnel `A` (14, 6) → quai souterrain.
- **Plan général** :
```
################   w eau (solide, galerie inondée)   Y coffre   C caisses   G caisses empilées
#..U.....w...#.#   U escalier haut   A tunnel (sortie)   @ non posé (arrivée par N du niveau 1)
#...ww...w.....#
#.ff...#.wwww..#
#.wwwww....#...#
#..............#
#.........#...A#
#..,......ww...#
#..C....G......#
#.....#........#
#..Y...#.......#
################
```
- **Progression** : arrivée par l'escalier ; passage entre les galeries inondées (contourner l'eau) ; tunnel `A` (avertissement OUI/NON) vers le quai.
- **Rencontres** : zone `galeries_inondees`, `chien_de_garde` + `mercenaire_genois`, **taux 0.10 proposé**.
- **Coffres** : `arc_renforce` (3, 10).
- **Énigmes** : aucune.
- **Données** : `data/levels/loc_caves_contrebandiers_n2.json`

## 11. Quai souterrain — `loc_quai_souterrain` (ch2_s9, annexe)

- **Fonction ludique** : mini-boss, arène ; sortie seulement par le tunnel.
- **Taille / étages** : 16 × 10, souterrain. Sortie (0, 5) → caves n2 (13, 6).
- **Plan général** :
```
################   # mur   e eau profonde (solide)   b barque (solide)   C caisses
#..............#   A tunnel (sortie)   @ départ (2, 8)
#..C.....ee....#
#..b...eeeeeb..#
#.....eeeeeee..#
A.....eeeeeee..#
#....eeeeeee...#
#..eeeeeeeeeee.#
#.@............#
################
```
- **Progression** : arrivée par le tunnel ; le Borgne et deux mercenaires attendent côté est ; la rive nord est franchissable à pied ; retour possible par le tunnel.
- **Rencontres** : zone `arene_borgne`, `borgne_de_genes` + 2 × `mercenaire_genois`, taux `null` (mini-boss).
- **Coffres / butin** : pas de coffre ; le reçu `item_parchemin_scelle` et le sceau sont un butin d'ennemi (non modélisé, voir points ouverts).
- **PNJ** : aucun (dialogue du Borgne dans la scène 9, [adaptation] pour le placement).
- **Données** : `data/levels/loc_quai_souterrain.json`

## Tuiles et assets manquants

**Aucune tuile ajoutée** : tout est composé avec `vieux_port`, `interieurs`, `ruelles_cour`. Stand-ins utilisés (à remplacer par des tuiles dédiées si besoin) :

| Manque | Utilisé par | Stand-in actuel |
|---|---|---|
| Sprites PNJ : `armurier`, `apothicaire`, `tavernier_sanglier`, `habitue_taverne`, `marchande_olives`, `portefaix`, `gamin_place`, `clerc_accusateur`, `ecuyer_felon`, `tanneur`, `aurelien` | tous les PNJ nommés ci-dessus | ids réservés, PNG absents (existent : `constance`, `nedjm_arslan`) |
| Bûcher / fagots | place publique | `vieux_port:pile_caisses` |
| Levier | entrepôt aux caves | `vieux_port:bollard` |
| Trappe | entrepôt aux caves | `interieurs:door` verrouillée |
| Chariot de troupe, lucarne, porte de chariot | place des saltimbanques | `vieux_port:facade`, `fenetre_ouverte`, `porte_fermee` |
| Corde basse, tréteaux | place des saltimbanques | `vieux_port:filet`, `etal_bordeaux` |
| Cuve de tan dédiée | tanneries | `ruelles_cour:tonneau` |
| Peaux tendues | tanneries | `ruelles_cour:linge` |
| Tileset souterrain (caves, quai) | caves n1, n2, quai | `ruelles_cour` (pierre, humide) + `vieux_port:eau_b` / `eau_profonde` |
| Barque de droite, quai souterrain | quai souterrain | `vieux_port:barque_g` seule |
| Objets : `item_eq_*` (boutique), `item_antidote_herbes` (existe) | armurerie, apothicaire | à créer par `rpg-systems` |

## Points ouverts

1. **`loc_tanneries` partagée avec ch5** : le fichier `data/levels/loc_tanneries.json` existe déjà, écrit par un autre travail (version ch5 : magasin, arène de boss, sortie vers `loc_rue_tanneurs_ch5`). Il n'a **pas été modifié**. Le ch2 (cour, atelier, porte intérieure barrée, 4 vagues, Aurélien) doit soit y ajouter des zones fermées (flags), soit devenir une variante `loc_tanneries_ch2`. Décision humaine.
2. **`loc_rue_tanneurs` (ch1)** : n'a qu'une sortie (maison de rendez-vous). Manquent les sorties vers le portail des Tanneries, vers les entrepôts et la place publique. Réutilisée telle quelle ; à ajouter (fichier ch1 hors périmètre) ou variante ch2.
3. **`loc_hotel_viguier` (ch1)** : réutilisé pour le conseil (s6). Il garde les dialogues ch1 (« Le vicomte reste introuvable… »). Constance, Aurélien et le guide (`npc_guide_provence`) ne sont pas placés : à prévoir en variante ou par conditions.
4. **Accès à la Ville Basse** : aucune sortie des cartes ch1 (quais, hôtel) ne mène à `loc_ville_basse`, et le hub n'a pas de sortie vers les quais.
5. **Sauvegardes** (absentes du schéma) : `sv_ch2_taverne` au comptoir de la taverne (6, 3) ; `sv_ch2_conseil` dans la salle du conseil (hôtel) ; aucune dans l'annexe (ch2_s8).
6. **Repos et boutiques** (`mech_boutique_repos`) : pas de champ dans le schéma. Les listes d'achat et les prix restent à définir (`rpg-systems`).
7. **Trappe de l'entrepôt** : la sortie `D` (12, 8) est une porte verrouillée, pas un escalier. Le schéma le permet, mais l'app doit savoir l'ouvrir par la clé ou le levier.
8. **Butin du Borgne** : `item_parchemin_scelle` et `clue_annexe_sceau_borgne` sont des butins d'ennemi, non modélisés (pas de champ `drops`).
9. **Taux de rencontres** : 0.10 proposé pour les caves n1 et n2 (scène 8 : taux à définir). Combats scriptés en `null`.
10. **Effectifs** : bûcher à 2 fanatiques (fiche 2-3) ; entrepôts et place des saltimbanques à 3 ruffians (fiche). À calibrer avec `rpg-systems`.
11. **Schéma** : `sprite`, `facing`, `behavior`, `condition`, `requires`, et les textes `text=` de légende sont hors contrat strict (tolérés, comme en ch1). `encounters` et `puzzles` sont posés au niveau de l'étage, comme le schéma l'exige.
12. **Toits praticables** (s2) et élévation : non représentés (tir scripté).
13. **Validation** : `python3 -I scripts/validate.py` passe (129 fichiers). Les 11 cartes ch2 sont cohérentes (dimensions, légende, sorties, ennemis, objets).
14. **Ids de sortie non créés** : `loc_tanneries` (voir point 1) et `loc_rue_tanneurs` (point 2) sont référencés tels quels.
