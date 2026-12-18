---
status: proposed
chapter: ch5
level: loc_hotel_viguier_ch5, loc_abbaye_saint_victor, loc_rue_tanneurs_ch5, loc_tanneries, loc_ville_basse, loc_apothicaire_ville_basse, loc_taverne_sanglier_borgne, loc_quais_vieux_port
---

# Chapitre 5 — Brief de niveaux (La Vérité de Marseille)

Sources : `factory/scenes/ch5/` (index + scènes 1-7, approuvées), `factory/levels/ch1/brief.md` (cartes ch1 réutilisées), `data/levels/sandbox_abbaye.json` (base de l'abbaye). Tout le plan et la disposition des lieux sont [adaptation] (choix de level design) ; les dialogues et faits viennent des scènes.

Parcours : `hôtel (s1) → abbaye Saint-Victor (s2) → Ville Basse (s3) → rue des Tanneurs (s4) → tanneries (s4, s6) → hôtel, cabinet (s5) → quais, place du port (s7)`.

Principe de réutilisation : les cartes ch1 sont reprises telles quelles quand possible. Trois variantes ch5 sont dérivées de cartes ch1 (`_ch5`) : les cartes ch1 restent intactes.

Format : 1 caractère = 1 tuile ; une seule carte = un seul étage (limite v0). Les sorties sont des `exits` avec `at` / `arrive` / `facing`.

## 1. Hôtel du Viguier (ch5) — `loc_hotel_viguier_ch5` (ch5_s1, ch5_s5)

- **Fonction ludique** : salle du conseil (s1, délégués et Roncelin) ; cabinet verrouillé où se trouve le registre des portes (s5).
- **Taille / étages** : 20 × 15, intérieur, 1 étage. Dérivé de `loc_hotel_viguier` (ch1 §2) : même plan.
- **Plan général** : identique à ch1 §2 (cabinet, lit de camp, pièce fermée à clé `D` à l'est).
- **Différences avec ch1** :
  - Sortie ouest (4, 14) : vers `loc_ville_basse` (remplace la ruelle de l'embuscade, ch1 §3, sans objet en ch5).
  - Coffre (17, 10) : `registre_portes_ville` (dans la pièce fermée `D`, « cabinet » de ch5_s5).
  - Coffre (1, 12) : `potion_d_herbes` (la clé est déjà acquise en ch1 ; à arbitrer).
  - PNJ ajoutés : `npc_roncelin` (5, 5), `npc_eveque_delegue` (14, 6), `npc_consul_delegue` (13, 7). Hugues, Averroès et le garde restent.
- **Progression** : arrivée par les quais (cinématique s1) → délégués et choix OUI/NON (conduire Roncelin à l'abbaye) → sortie ouest vers la Ville Basse ; à la scène 5, `cle_du_viguier` ouvre `D`.
- **Rencontres** : aucune.
- **Coffres / objets** : voir ci-dessus.
- **Énigmes** : aucune (le recoupement du Carnet est un mécanisme de scène, `mech_recoupement_carnet`, non un puzzle de carte).
- **PNJ / indices** : délégués et Roncelin sans nom propre (rôles, [invention]). Indices relus, pas introduits.
- **Données** : `data/levels/loc_hotel_viguier_ch5.json`

## 2. Abbaye Saint-Victor — `loc_abbaye_saint_victor` (ch5_s2)

- **Fonction ludique** : récit de Roncelin, liste des suspects, annonce de la mort de Rostang à Constance.
- **Taille / étages** : 24 × 18, intérieur, 1 étage. Base : `sandbox_abbaye.json` (nef, piliers, cloître d'arcades, autel, fontaine).
- **Plan général** : celui du sandbox, sans modification de plan. Sortie sud (11, 17) vers `loc_ville_basse`.
- **Progression** : entrée (sud) → le prieur ouvre la salle → Roncelin parle (`clue_roncelin_recit_enlevement`, `clue_raid_bien_renseigne`) → Constance dans le cloître → sauvegarde `sv_ch5_abbaye` (hors carte, script).
- **Rencontres** : aucune.
- **Coffres / objets** : `potion_d_herbes` (21, 3) (repris du sandbox).
- **Énigmes** : aucune.
- **PNJ / indices** : `npc_roncelin` (9, 6), `npc_prieur_saint_victor` (14, 2), `npc_constance` (19, 12). Averroès retiré des PNJ (compagnon de la troupe, non PNJ). Indice `clue_ravisseurs_renseignes` ouvert par script.
- **Données** : `data/levels/loc_abbaye_saint_victor.json`

## 3. Rue des Tanneurs (ch5) — `loc_rue_tanneurs_ch5` (ch5_s4, accès)

- **Fonction ludique** : barrage de nuit, adieux de Constance avant l'entrée dans les tanneries.
- **Taille / étages** : 20 × 12, extérieur, 1 étage. Dérivé de `loc_rue_tanneurs` (ch1 §5), plan identique sauf une ligne.
- **Différences avec ch1** :
  - Sortie ouest (0, 5) : vers `loc_tanneries`, conditionnée à la levée du barrage (`mech_acces_officiel`, ch5_s4).
  - Sortie est (19, 5) : vers `loc_ville_basse` (remplace la sortie vers la maison de rendez-vous, ch1 §4, qui n'existe plus en ch5).
- **Progression** : Ville Basse → rue (barrage) → tanneries.
- **Rencontres** : aucune en rue (les combats sont dans les tanneries).
- **Coffres / objets** : aucun.
- **PNJ** : `npc_constance` (9, 2) reste dehors (texte ch5 : « Ma clé ouvre l'atelier. »), `npc_tanneur_1` (14, 6) (texte du barrage), `npc_passante_tanneries` (4, 4).
- **Données** : `data/levels/loc_rue_tanneurs_ch5.json`

## 4. Les Tanneries — `loc_tanneries` (ch5_s4, ch5_s6 ; partagée avec ch2)

- **Fonction ludique** : mini-donjon d'enquête (ch2, second passage en ch5) puis arène du boss Aurélien (deux phases).
- **Taille / étages** : 26 × 15, intérieur + cour, 1 étage (donjon).
- **Plan général** (1 caractère = 1 tuile ; `A` murs, `B` cloisons, `o` atelier, `m` magasin, `b` bureau, `G` seuils ouverts, `D` porte à clé, `T` cuves) :
```
AAAAAAAAAAAAAAAAAAAAAAAAAA
AoRoooooBmRmmmKmBbbtbbbbbA
AoooooooBmmmmmmmBbcbbbbbbA
AoooooooDmmXmmmmBbbbbbYbbA
AoooooooBmmmKmmmBbbbbbbbbA
AoooooooBmmmmmmmBbbbbbbbbA
AAAGAAAAAAAAAAAAAAAAGAAAAA
A.,.;.TT.,.;e...p,.;.,..TA
A..e.,.L..;.f..,..p.,.;..A
A,..p..T.,..;.,e..f.;..p,A
Ap.,.;..,.e.,..;.,..p.f..A
S.,.p;..,.e..;..Tf.,.p,..A
A.,..;.Q..,..p.;.,.e..s.,A
A..;.,.p..,..f;e.,..T.,..A
AAAAAAAAAAAAAAAAAAAAAAAAAA
```
- **Progression** :
  - Entrée ouest (0, 11) depuis la rue (barrage levé) → cour.
  - Atelier (ouest-nord) par le seuil (3, 6) ; porte `D` (8, 3) vers le magasin, verrouillée par `cle_atelier_madeleine` (ch5_s4 : la clé de Constance ouvre `D`).
  - Magasin (`X` coffre, 11, 3) : `registre_corporation`, étoffes (`R`), alun (`K`).
  - Bureau du syndic (est, seuil (21, 6)) : `lettre_promesse_siege` (`Y`, 22, 3) ; bureau vide, Aurélien absent.
  - Cour centrale : cuves, linge, puits, sang séché. Arène du boss = cour, sud (lignes 7-13).
  - Sortie ouest (0, 11) vers la rue (retour après s4 vers l'hôtel).
- **Rencontres** (scriptées, `rate: null`) :
  - `cour_vague_1` : 2 × `homme_corporation` (s4).
  - `cour_vague_2` : `homme_corporation` + `homme_corporation_aguerri` (s4).
  - `cour_vague_3_a_calibrer` : 2 × `homme_corporation` (s4, nombre de vagues à calibrer : 2 ou 3).
  - `arene_boss_phase_1` : `aurelien` + 2 × `homme_corporation` (s6).
  - `arene_boss_phase_2` : 2 × `homme_corporation_aguerri` + `aurelien` (s6, phase 2 ; équilibrage `rpg`).
  - Pas de sauvegarde dans le donjon (s4) ; retour à `sv_ch5_avant_tanneries` si défaite (s6).
- **Coffres / objets** : `registre_corporation` (magasin), `lettre_promesse_siege` (bureau). `cle_atelier_madeleine` et `etoffe_des_baux` sont des objets déjà possédés (ch2/ch3) : pas de coffre.
- **Énigmes** : aucune énigme de carte. Le contrôle `D` par clé est la seule contrainte. L'analyse d'Averroès (odeur, tissu) est un mécanisme de scène (`mech_analyse_averroes`).
- **PNJ / indices** : `npc_aurelien` (13, 10), dialogue avant combat (aveux ; `clue_aveux_aurelien`) ; `npc_constance` (4, 12), présente mais non combattante (s6 ; absente s4, où elle reste dehors : la scène la retire, la carte la place à l'entrée).
- **Données** : `data/levels/loc_tanneries.json`

## 5. Ville Basse — `loc_ville_basse` (ch5_s3) — carte ch2, non modifiée ici

- **Fonction ludique** : hub de la piste de l'argent, du guide, du valet et de l'apothicaire ; embuscade facultative après interrogatoire du guide.
- **Statut** : `loc_ville_basse.json` est produit par le chantier ch2 (en cours, non touché dans ce brief). La fiche ch5 ne modifie pas ce fichier.
- **Ce qu'il faut ajouter côté ch2 pour ch5 (sorties et PNJ absents)** :
  - Sorties vers les cartes ch5 (coordonnées proposées, cases libres de la carte ch2 actuelle) :
    - `loc_hotel_viguier_ch5` : sortie au tile (3, 10), arrivée (4, 13) de l'hôtel.
    - `loc_abbaye_saint_victor` : sortie au tile (0, 9), arrivée (11, 16) de l'abbaye.
    - `loc_rue_tanneurs_ch5` : sortie au tile (21, 8), arrivée (18, 5) de la rue ; conditionnée à `flag_provenance_argent_resolue`, `flag_guide_interroge`, `flag_valet_ecarte`.
  - PNJ de ch5_s3 à poser : `npc_changeur_ville_basse` (près de l'étal), `npc_valet_roncelin` (ruelle est, texte « J'ai dormi comme une pierre »). Embuscade `ruelle_embuscade_guide` : 2 × `homme_corporation`, `rate: null`, déclenchée par script.
- **Cartes de ch5 qui pointent vers elle** : `loc_hotel_viguier_ch5` (4, 14) ; `loc_abbaye_saint_victor` (11, 17) ; `loc_rue_tanneurs_ch5` (19, 5).
- **Données** : `data/levels/loc_ville_basse.json` (ch2).

## 6. Apothicaire et taverne — `loc_apothicaire_ville_basse`, `loc_taverne_sanglier_borgne` (ch5_s3 ; carte ch2)

- **Apothicaire** (facultatif, ch5_s3) : `npc_apothicaire` présent ; ajouter aucun PNJ ch5 ici. Note sur `clue_fiole_somnifere` par dialogue (pas de coffre).
- **Taverne** (guide d'Aurélien, ch5_s3) : `npc_tavernier_sanglier` présent. **À ajouter** : `npc_guide_provence` (table centrale, ch5_s3) ; choix OUI/NON (laisser partir ou livrer). Partagée avec l'épilogue (voir `factory/levels/epilogue/brief.md`).
- **Données** : `data/levels/loc_apothicaire_ville_basse.json`, `data/levels/loc_taverne_sanglier_borgne.json` (ch2, non touchées).

## 7. Quais du Vieux-Port, place du port — `loc_quais_vieux_port` (ch5_s7) — carte ch1, réutilisée telle quelle

- **Fonction ludique** : place du port pour le jugement et la pendaison (hors-champ), discours et choix de conscience.
- **Plan** : carte ch1 §1, inchangée. La « place du port » est la zone centrale des quais.
- **Progression** : entrée depuis l'hôtel (sortie existante `E` (19, 13) vers `loc_hotel_viguier`, arrivée (9, 14) de l'hôtel ch5 ; script de cinématique). Pas de combat.
- **Rencontres** : aucune. **Sauvegarde** : `sv_ch5_fin` (script).
- **Données** : `data/levels/loc_quais_vieux_port.json` (ch1, non modifiée).

## Tuiles et assets manquants

Aucune tuile nouvelle : les cartes utilisent `interieurs`, `ruelles_cour` et `vieux_port` (tokens existants). Sprites PNG absents (référencés par les cartes, non bloquants pour la validation) :

| Sprite manquant | Utilisé par |
|---|---|
| `roncelin` | hôtel ch5, abbaye |
| `consul_delegue`, `eveque_delegue` | hôtel ch5 |
| `prieur` | abbaye |
| `aurelien` | tanneries |
| `tanneur`, `passante` | rue ch5 |
| `changeur`, `valet`, `guide_provence` (à créer) | Ville Basse, taverne (ch2 à compléter) |
| `garde_viguier` | hôtel ch5 |

Sprites présents et utilisés : `hugues_de_fer`, `averroes`, `constance`. Sprites manquants aussi : `tavernier_sanglier`, `apothicaire` (cartes ch2).

Tuile à noter : aucune tuile de drap/civière n'est requise (corps non représentés).

## Points ouverts

1. **Ville Basse (ch2)** : sorties vers `loc_hotel_viguier_ch5`, `loc_abbaye_saint_victor`, `loc_rue_tanneurs_ch5` et PNJ ch5 à ajouter dans `loc_ville_basse.json` (chantier ch2 en cours, fichier non touché). Sans cela, ch5 n'est pas jouable de bout en bout.
2. **Cabinet** : la scène dit « cabinet verrouillé jusqu'ici », mais la carte ch1 montre le cabinet ouvert. Choix retenu : la pièce fermée `D` (clé `cle_du_viguier`) tient lieu de cabinet en ch5. À confirmer.
3. **Coffre (1, 12) de l'hôtel ch5** : contenu à arbitrer (potion retenue par défaut).
4. **Nombre de vagues** dans les tanneries (2 ou 3) et équilibrage des phases du boss : `rpg-systems`.
5. **Barrage de la rue** : traité par condition de sortie (`mech_acces_officiel`), pas par tuile. À confirmer par l'app.
6. **Ruelle de l'embuscade (ch1)** : non réutilisée. `loc_ruelle_embuscade` garde sa sortie vers l'hôtel en ch1.
7. **Sauvegardes** : `sv_ch5_abbaye`, `sv_ch5_avant_tanneries`, `sv_ch5_fin` sont des ids de scène (script), non portés par les cartes.
8. **Qui a tué Madeleine** : décision n° 5 en cours (Rostang selon les scènes) : rien dans les cartes.
9. **Validation** : `python3 -I scripts/validate.py` → OK (106 fichiers).
