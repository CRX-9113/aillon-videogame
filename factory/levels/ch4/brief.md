---
status: proposed
chapter: ch4
level: loc_chateau_baux_basse_cour, loc_chateau_baux_appartements, loc_chateau_baux_grande_salle, loc_chateau_baux_lices, loc_chateau_baux_salle_armes, loc_chateau_baux_etages, loc_chateau_baux_geoles, loc_chateau_baux_poudriere, loc_chateau_baux_donjon, loc_chateau_baux_remparts
---

# Chapitre 4 — Brief de niveaux (Le Château des Baux)

Sources : `factory/scenes/ch4/` (index + scènes 1-10, approved), `factory/scenes/ch4/index.md` (liste des lieux à créer), modèle `factory/levels/ch1/brief.md`. Plans, tailles et placements : **[adaptation]** (choix de level design). Les faits historiques ne sont pas repris ici : le contenu vient des scènes, qui les signalent eux-mêmes comme à vérifier.

Format : 1 caractère = 1 tuile ; légende dans chaque JSON ; un seul étage par carte (limite v0). Sorties = cases `stairs` (arches, portes, escaliers) avec `arrive`, `facing` et `condition` (documentation, non lue par l'app).

Parcours : `basse-cour (s1) → appartements (s2) → grande salle (s3) → lices (s4) → salle d'armes (s5) → étages (s6, s8) → geôles (s6, s7) → poudrière (s7) → donjon (s8, s9) → remparts (s10)`. Les cartes sont reliées entre elles : toutes les sorties ont leur retour.

Données : `data/levels/loc_chateau_baux_*.json` (10 fichiers, validés par `scripts/validate.py`).

## Carte des liaisons

| Depuis | Sortie | Vers | Arrivée |
|---|---|---|---|
| basse-cour | (4,1) porte | appartements | (4,9) |
| basse-cour | (23,7) arche | grande salle | (1,6) |
| basse-cour | (0,7) arche | lices | (22,6) |
| basse-cour | (23,11) porte de service | salle d'armes | (1,5) |
| basse-cour | (19,1) escalier | étages | (10,12) |
| basse-cour | (1,2) escalier | remparts | (1,2) |
| appartements | (4,10) porte | basse-cour | (4,2) |
| grande salle | (0,6) porte | basse-cour | (22,7) |
| grande salle | (18,3) escalier de service | étages | (18,1) |
| lices | (23,6) arche | basse-cour | (1,7) |
| salle d'armes | (0,5) porte | basse-cour | (22,11) |
| étages | (18,0) escalier | grande salle | (18,2) |
| étages | (10,13) escalier de la cour | basse-cour | (19,2) |
| étages | (1,12) escalier | geôles | (14,1) |
| étages | (21,7) pont de bois | donjon | (1,7) |
| geôles | (15,1) escalier | étages | (1,11) |
| geôles | (15,6) porte | poudrière | (10,7) |
| poudrière | (11,7) porte | geôles | (14,6) |
| donjon | (0,7) porte renforcée (`cle_donjon`) | étages | (20,7) |
| remparts | (0,2) escalier | basse-cour | (2,2) |
| remparts | (23,5) poterne | hors château (ch5, à définir) | — |

## 1. Basse-cour — `loc_chateau_baux_basse_cour` (ch4_s1, s10)

- **Fonction ludique** : hub du chapitre ; scène d'entrée (deux équipes, tutoriel de bascule) puis fuite finale.
- **Taille / étages** : 24 × 14, extérieur, 1 étage. Kind `hub`.
- **Plan général** :
```
AAAAAAAAAAAAAAAAAAAAAAAA   A/B/C murs   G herse (décor)   S arche/porte (sortie)
BBBBSBBBBBBBBBBBBBBEBBBB   E escalier vers étages   R escalier vers remparts
BR.....................B   Q puits   T tonneaux   K caisses (écuries)   L linge
B.h..L......VV....h....B   V pots   N olivier   h herbe   , terre   @ départ (12,11)
B.,....Q..........,....B
B.h....,.........T.....B
B......................B
S......,....h..........S
B.....L........,.......B
B..K.......h.....N.....B
B.h........,...........B
B......T....@....,.....S
B.N....h.........K.....B
CCCCCCCCCCCGGCCCCCCCCCCC
```
- **Progression** : arrivée par la herse (sud) → intendant (4,3) → bascule A/B → exploration libre (serviteurs) → examen du garde (`clue_insigne_baux_ecorcheur`) → sorties vers appartements, grande salle, lices, salle d'armes, étages (après capture), remparts (ch4_s10).
- **Rencontres** : aucune hors scénario. `fuite_basse_cour` (2 × `garde_des_baux`) et `fuite_basse_cour_renfort` (1 × `archer_des_baux`) en ch4_s10, `rate: null` (scriptées).
- **Coffres / objets** : aucun.
- **Énigmes** : aucune (examen du garde = indice).
- **PNJ / indices** : `npc_intendant_baux` (4,3), `npc_serviteur_baux` (17,8), `npc_serviteur_baux_2` (6,10), `npc_garde_insigne` (13,6).
- **Données** : `data/levels/loc_chateau_baux_basse_cour.json`
- **Points ouverts** : la scène 1 ne dit pas si B est contrôlable ; les deux équipes se séparent ici.

## 2. Appartements du Sire — `loc_chateau_baux_appartements` (ch4_s2)

- **Fonction ludique** : consultation médicale à choix ; rencontre de Baralle ; premier indice de drogue.
- **Taille / étages** : 16 × 11, intérieur. Kind `interior`.
- **Plan général** : chambre avec lit (11,2-3), cheminée, étagères et coffre à remèdes (13,8) ; tapis central ; porte sud (4,10).
- **Progression** : arrivée (7,9) → consultation d'Hugues des Baux (`clue_hugues_baux_malade`, Averroès requis) → coffre à remèdes (`clue_fiole_somnifere`, Averroès requis) → Baralle (`clue_revendication_baralle`) → sortie vers la basse-cour.
- **Rencontres** : aucune.
- **Coffres / objets** : aucun. Le coffre est un élément d'examen, sans objet (scène 2 : « Objet : aucun »). Option de soin (« à créer ») laissée à `rpg`.
- **Énigmes** : consultation (diagnostic à valider, « mal de langueur », [invention]) ; lecture du coffre (jusquiame et opium, même mélange que `fiole_somnifere`).
- **PNJ / indices** : `npc_hugues_des_baux` (10,2), `npc_baralle` (6,4), `npc_serviteur_baux_chambre` (13,6).
- **Données** : `data/levels/loc_chateau_baux_appartements.json`
- **Points ouverts** : rôle de Baralle dans le roman : à vérifier.

## 3. Grande salle — `loc_chateau_baux_grande_salle` (ch4_s3)

- **Fonction ludique** : mini-jeu de spectacle ; repérage du plan des geôles.
- **Taille / étages** : 20 × 12, intérieur. Kind `interior`.
- **Plan général** : estrade (`e`, x 7-12, y 1-3) ; cuisines à l'est (x 16-18) avec escalier de service (18,3) ; tables et bancs ; tapis ; porte ouest (0,6).
- **Progression** : arrivée (10,9) → `mech_spectacle` (rythme, trois numéros) → exploration libre (escalier derrière les cuisines) → serviteur bavard → `clue_plan_geoles` (plan mémorisé) → sortie vers la basse-cour ou l'escalier de service.
- **Rencontres** : aucune.
- **Coffres / objets** : aucun. Pièces jetées (or modeste, ch4_s3) non modélisées.
- **Énigmes** : mini-jeu de spectacle (forme à fixer par `rpg-systems`) ; bonus `flag_spectacle_reussi`.
- **PNJ / indices** : `npc_baralle` (10,4), `npc_serviteur_baux_bavard` (17,2).
- **Données** : `data/levels/loc_chateau_baux_grande_salle.json`
- **Points ouverts** : Baralle reconnaît-elle Guilhem ? (ouvert dans la scène).

## 4. Lices — `loc_chateau_baux_lices` (ch4_s4)

- **Fonction ludique** : concours d'archerie (tir) puis duel contre le champion ; faveur du Sire.
- **Taille / étages** : 24 × 12, extérieur. Kind `overworld`.
- **Plan général** : palissade (`P`) ; tribune de caisses (`K`, y 1, x 7-14) ; cibles (`T`) ; sortie est (23,6) vers la basse-cour.
- **Progression** : arrivée (22,6) → `mech_archerie_concours` (trois volées) → face-à-face avec le champion → duel (`duel_champion`) → faveur de Hugues des Baux (`clue_faveur_hugues_baux`) → sortie.
- **Rencontres** : `duel_champion` (1 × `champion_archer_baux`), `rate: null`. Reprise possible après défaite (scène 4).
- **Coffres / objets** : aucun. Récompense (or, flèche spéciale « à créer ») non placée : pas de coffre dans la scène.
- **Énigmes** : mini-jeu de tir (rpg-systems) ; duel.
- **PNJ / indices** : `npc_champion_archer_baux` (17,4), `npc_hugues_des_baux` (11,2), `npc_heraut_baux` (20,8).
- **Données** : `data/levels/loc_chateau_baux_lices.json`
- **Points ouverts** : issue du concours dans le roman : à vérifier (la scène fait gagner Locksley, choix d'adaptation).

## 5. Salle d'armes — `loc_chateau_baux_salle_armes` (ch4_s5)

- **Fonction ludique** : capture de Hugues de Fer, vue en témoin ; aucune action du joueur.
- **Taille / étages** : 14 × 10, intérieur. Kind `interior`.
- **Plan général** : râteliers (`K`) au nord ; tables de garde ; forge (`F`) ; porte de service (0,5) vers la basse-cour.
- **Progression** : arrivée (6,8) → cinématique `cin_ch4_capture_hugues` (commandes verrouillées) → Hugues de Fer emmené → sauvegarde `sv_ch4_apres_capture` → sortie par la porte de service.
- **Rencontres** : aucune.
- **Coffres / objets** : aucun.
- **Énigmes** : aucune (scénario ; choix de rébellion écarté).
- **PNJ / indices** : `npc_hugues_des_baux` (6,2), `npc_baralle` (6,6), `hugues_de_fer` (2,5, scripté), `npc_garde_baux_salle` (9,7).
- **Données** : `data/levels/loc_chateau_baux_salle_armes.json`
- **Points ouverts** : absence de choix du joueur : acceptable en cinématique ? (scène 5). Pas de passage direct vers les étages : le repli de ch4_s6 passe par la basse-cour.

## 6. Étages — `loc_chateau_baux_etages` (ch4_s6, s8)

- **Fonction ludique** : infiltration seul (Guilhem) ; obtention de la clé du donjon ; seul passage vers les geôles et le donjon.
- **Taille / étages** : 22 × 14, intérieur. Kind `dungeon`.
- **Plan général** :
```
TTTTTTTTTTTTTTTTTTSTTT   S escalier vers grande salle (18,0)
#.....#.....#........#   b tonneau (cache)   Y coffre (clé)   t table
#.b...#.....#.Y......#   D escalier vers geôles (1,12)
#.....#..bb.#........#   P pont de bois vers donjon (21,7)
#.....#.....#........#   X escalier vers basse-cour (10,13)
#.....#.....#...t....#   @ départ (9,11)
######.#####.........#   corps de garde : salle est, coffre Y (14,2)
#....................P
#.....#.......#......#
#.....#.......#......#
#.....#.......#......#
#.....#..@....#......#
#D....#.......#......#
##########X###########
```
- **Progression** : arrivée (depuis la basse-cour, (10,12)) → couloir central → corps de garde (sergent, `cle_donjon` dans le coffre) → descente vers les geôles (D) → pont vers le donjon (P, porte exigeant `cle_donjon`).
- **Rencontres** : `patrouilles_etages` (1 × `garde_des_baux`, 1 × `archer_des_baux`) et `corps_de_garde` (1 × `sergent_des_baux`, élite), `rate: null`. Évitables en partie (discrétion, tonneaux).
- **Coffres / objets** : `cle_donjon` dans le coffre Y (14,2) (scène 6 : « sur le sergent ou par vol discret »).
- **Énigmes** : `mech_infiltration_solo` (cônes de vue, caches, bluff plus facile si `flag_spectacle_reussi`) ; `cle_donjon_obtenue` (vaincre ou voler, à arbitrer).
- **PNJ / indices** : `npc_serviteur_baux_etages` (8,9).
- **Données** : `data/levels/loc_chateau_baux_etages.json`
- **Points ouverts** : la clé est dans un coffre, pas sur le sergent (choix de mise en œuvre, à valider). Durée et nombre des patrouilles : à régler (`level-designer`, `rpg-systems`).

## 7. Geôles — `loc_chateau_baux_geoles` (ch4_s6, s7)

- **Fonction ludique** : rencontre des captifs à travers la grille ; repérage de Roncelin ; passage vers la poudrière.
- **Taille / étages** : 16 × 8, souterrain. Kind `dungeon`.
- **Plan général** : trois cellules à grille (`G`) au nord-ouest, couloir central, tonneaux de vivres ; escalier nord-est (15,1) ; porte est (15,6) vers la poudrière.
- **Progression** : arrivée (depuis les étages, (14,1)) → grille : Hugues de Fer (7,1) et Bartoloméo (4,1) en captifs → `clue_cellule_roncelin` → après l'explosion (ch4_s7), cellules ouvertes (`liberation_geoles`, scripté).
- **Rencontres** : `gardien_geoles` (1 × `garde_des_baux`), `rate: null`.
- **Coffres / objets** : aucun.
- **Énigmes** : aucune.
- **PNJ / indices** : `npc_bartolomeo` (4,1, captif), `hugues_de_fer` (7,1, captif).
- **Données** : `data/levels/loc_chateau_baux_geoles.json`
- **Points ouverts** : la scène 3 dit « geôles sous la salle » et la scène 6 les atteint par les étages : chemin retenu (étages → geôles).

## 8. Poudrière — `loc_chateau_baux_poudriere` (ch4_s7)

- **Fonction ludique** : énigme de dosage et de mèche sous minuteur, avec vagues de gardes.
- **Taille / étages** : 12 × 9, souterrain. Kind `dungeon`.
- **Plan général** : tonneaux de poudre (`b`) dispersés ; spawn (3,4) ; porte ouest (11,7) vers les geôles.
- **Progression** : arrivée par le passage d'Anna (ouvert de l'intérieur) → `mech_incendie_minuteur` (dosage + mèche), vagues 1-3 de deux `garde_des_baux` → allumage → cinématique `cin_ch4_incendie` → sortie.
- **Rencontres** : `vague_1`, `vague_2`, `vague_3` (chacune 2 × `garde_des_baux`), `rate: null`.
- **Coffres / objets** : aucun. Consomme `poudre_noire`, `meche_lente` (`feu_persan` partiel selon la scène).
- **Énigmes** : `mech_incendie_minuteur` (requires : `poudre_noire`, `meche_lente`) ; `clue_secret_nedjm_poudre` (résolu).
- **PNJ / indices** : aucun PNJ ; gardes en vagues.
- **Données** : `data/levels/loc_chateau_baux_poudriere.json`
- **Points ouverts** : indulgence du minuteur et quantité de poudre : `rpg-systems`. Règle `mech_poudre_exploration` interdite dans la bibliothèque et l'armurerie : hors de cette carte, à reprendre pour les lieux concernés si ces lieux existent.

## 9. Donjon — `loc_chateau_baux_donjon` (ch4_s8, s9)

- **Fonction ludique** : libération de Roncelin ; boss Rostang en phases ; coffre de quittance.
- **Taille / étages** : 14 × 14, souterrain. Kind `dungeon`.
- **Plan général** :
```
TTTTTTTTTTTTTT   T mur   C coffre (12,2)   G grille cadenassée (2,8)
T............T   S porte renforcée (0,7)  @ départ (1,7)
T...........CT   salle haute (x 1-12, y 1-5) : arène du boss
T............T   cellule (x 1-5, y 9-12) : Roncelin (3,10), derrière G
T............T
T............T
######.#######
S@...........T
##G###########
#.....########
#.....########
#.....########
#.....########
##############
```
- **Progression** : arrivée (1,7) par le pont → porte renforcée (`cle_donjon`) → cellule de Roncelin (grille, `cellule_roncelin`) → retour sur le couloir → salle haute par la trouée (6,6) → boss `rostang_des_baux` (soutien de deux gardes en phase 1, `soutien_phase_1`) → coffre `quittance_scellee` (12,2) → sortie par la porte.
- **Rencontres** : `soutien_phase_1` (2 × `garde_des_baux`), `salle_haute_boss` (1 × `rostang_des_baux`), `rate: null`. Duo Guilhem + Anna recommandé (ch4_s9) : arrivée d'Anna en cours de combat, à scripter.
- **Coffres / objets** : `quittance_scellee` (coffre de Rostang, 12,2).
- **Énigmes** : `cellule_roncelin` (requires : `cle_donjon`) ; `clue_temoignage_rostang` ; `clue_sceau_corporation` (requires : `quittance_scellee`).
- **PNJ / indices** : `npc_roncelin` (3,10, derrière la grille), `npc_rostang_des_baux` (6,2).
- **Données** : `data/levels/loc_chateau_baux_donjon.json`
- **Points ouverts** : sauvegarde impossible pendant le boss (scène 9) : gérée par l'app. Pas de sortie directe vers la basse-cour : le retour passe par les étages, comme le dit la scène 9 (« retour vers la basse-cour »).

## 10. Remparts — `loc_chateau_baux_remparts` (ch4_s10)

- **Fonction ludique** : fuite finale ; barrage de l'escalier ; poterne.
- **Taille / étages** : 24 × 10, extérieur. Kind `dungeon`.
- **Plan général** : chemin de ronde (y 2-7) ; parapets (`B`, `C`) ; fenêtre de la tour (`W`, 19,1) ; escalier de tour (`E`, 5,4) ; escalier vers la basse-cour (0,2) ; poterne (23,5).
- **Progression** : arrivée (1,2) → Baralle à la fenêtre (vue de loin) → combats de fuite (`fuite_remparts`) → Nedjm barre l'escalier avec `feu_persan` (`barrage_escalier`) → poterne ouverte par Anna → fin de chapitre (`sv_ch4_fin`).
- **Rencontres** : `fuite_remparts` (1 × `garde_des_baux`, 1 × `archer_des_baux`), `rate: null`.
- **Coffres / objets** : aucun.
- **Énigmes** : `barrage_escalier` (requires : `feu_persan`) ; `clue_plan_infiltration` (résolu à la poterne).
- **PNJ / indices** : `npc_baralle` (19,2, décor), `npc_roncelin_escorte` (3,4, escorte).
- **Données** : `data/levels/loc_chateau_baux_remparts.json`
- **Points ouverts** : destination de la poterne (23,5) : `hors_chateau_ch5` est un placeholder, à remplacer par la carte de ch5_s1.

## Tuiles et assets manquants

Tuiles utilisées : `interieurs`, `ruelles_cour`, `vieux_port` (caisses seulement). Aucune tuile ajoutée à `assets/`. `carte_monde` n'est pas utilisé.

| Manque | Utilisé par | Contournement actuel |
|---|---|---|
| Créneaux / chemin de ronde | remparts | `mur_pierre_*` plats |
| Grille de cellule, herse (tuile dédiée) | geôles, donjon, basse-cour | `interieurs:window` (décor « grille ») ; herse = `porte_fermee` |
| Râtelier d'armes | salle d'armes | `shelf` |
| Cible de tir / palissade de bois | lices | `tonneau` (cible) ; `mur_pierre_bas` (palissade) |
| Tribune / gradins | lices | caisses (`vieux_port:caisse`) |
| Feu, brasier, flammes (état « incendie ») | poudrière, étages après explosion | aucun : tuile et animation à produire |
| Paille / litière, sol de cellule | geôles | `floor_stone_b` |
| Forge, écurie, sol de cour en terre battue | basse-cour, salle d'armes | `fireplace` (salle d'armes) ; `terre_cailloux` |
| Trappe / escalier de cave | (scène 3, non retenu) | non utilisé |
| Pont de bois, poterne | étages, remparts | `interieurs:door` ; `porte_fermee` |
| Poudre noire (sacs) | poudrière | `barrel` |
| Mécanisme de herse / porte renforcée à clé | donjon | `interieurs:door` + `key=cle_donjon` |
| Sprites PNJ : `npc_intendant_baux`, `npc_serviteur_baux`, `npc_garde_baux`, `npc_hugues_des_baux`, `npc_baralle`, `npc_roncelin`, `npc_rostang_des_baux`, `npc_champion_archer_baux`, `npc_heraut_baux`, `npc_bartolomeo`* | tous les PNJ nommés | ids réservés. *`bartolomeo`, `hugues_de_fer`, `averroes` existent dans `assets/sprites/` |

## Points ouverts

1. **Ids d'ennemis et d'objets** : l'index ch4 demande des ids `enemy_*` et `item_*` (« aucun n'existe »). Or `data/enemies/` et `data/items/` ont déjà `garde_des_baux`, `archer_des_baux`, `sergent_des_baux`, `champion_archer_baux`, `rostang_des_baux`, `cle_donjon`, `meche_lente`, `quittance_scellee`, `poudre_noire`, `feu_persan`, `fiole_somnifere`, `insigne_des_baux`. Ce brief utilise ces ids existants (le validateur exige qu'ils existent). À confirmer avec `rpg`.
2. **Objets à créer** : aucun ajouté ici. Restent à la charge de `rpg-systems` : flèche spéciale du concours, soin de coffre (appartements), butin de boss, `item_etoffe`/équipement du boss.
3. **Clé du donjon** : placée dans le coffre du corps de garde (étages) et non sur le sergent. À valider.
4. **Destination de la poterne** (remparts → ch5) : placeholder `hors_chateau_ch5`.
5. **Pas de liaison directe donjon ↔ basse-cour** : le retour passe par les étages (conforme à la scène 9 mais plus long). Option : un raccourci scripté.
6. **Pas de liaison salle d'armes ↔ étages** : le repli de la scène 6 passe par la basse-cour.
7. **Divergence scène 8/9** : `flag_anna_rejoint_guilhem` (signalée dans les scènes) : la carte donjon ne l'impose pas ; à poser en ch4_s9.
8. **Boss et Anna** : duo recommandé, arrivée scriptée d'Anna en cours de combat : mécanique à `rpg-systems`.
9. **Sauvegardes** : `sv_ch4_apres_capture`, `sv_ch4_avant_rostang`, `sv_ch4_fin` : points à placer dans l'app (pas de champ dans le schéma).
10. **Champs non contraints** : `npcs[].sprite/facing/behavior`, `exits[].condition/kind`, `puzzles[].requires/solution`, `legend` texte : hors contrat strict du schéma mais acceptés (comme ch1). À confirmer avec l'app.
11. **Validation** : `python3 -I scripts/validate.py` → OK.
