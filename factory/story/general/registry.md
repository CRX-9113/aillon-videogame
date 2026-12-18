---
status: proposed
chapter: general
source: factory/story/general/variant-A.md (approved, révisée) ; docs/bible/ ; factory/lore/general/ ; data/
---

# Registre d'identifiants — « Marseille, 1198 »

Ce registre est le **contrat commun** des six agents `scene-designer` (ch1, ch2, ch3, ch4, ch5, epilogue) et des agents `rpg-systems` / `level-designer` qui suivront. Il fixe les identifiants de la trame. Règle d'or : **un id = un seul sens**, `snake_case` ASCII, jamais renommé. Un id absent d'ici ne doit pas être utilisé : le signaler en « Points ouverts » de la fiche de scène.

Légende des étiquettes : **[roman]** · **[histoire]** · **[adaptation]** (choix du jeu) · **[invention]** (comblement minimal) · « à vérifier » (source unique ou non confirmée ; tout le dénouement repose sur Wikipédia FR et un blog, voir `docs/bible/decisions.md`).

## 0. Conventions

| Famille | Préfixe | Règle |
|---|---|---|
| Lieux / cartes | `loc_` | Une carte jouable ou une zone nommée du jeu. |
| PNJ | `npc_` | Personnage non jouable, **dialogue ou acteur de carte**. |
| Compagnons | (id de `data/characters/`, sans préfixe) | `guilhem_d_ussel`, `hugues_de_fer`, `averroes`, `bartolomeo`, `anna_maria`, `robert_de_locksley`, `nedjm_arslan`. |
| Ennemis | `enemy_` | Entité de combat. Id de registre = `enemy_` + id du fichier `data/enemies/` (ex. `enemy_coupe_jarret_port` ↔ `data/enemies/coupe_jarret_port.json`). |
| Objets | `item_` | Id de registre = `item_` + id du fichier `data/items/` (ex. `item_cle_du_viguier` ↔ `cle_du_viguier.json`). Équipement de boutique générique : préfixe `item_eq_` (ids laissés à `rpg-systems`). |
| Indices du Carnet | `clue_` | Une entrée du Carnet d'enquête. Trois états : inconnu → **ouvert** (introduit) → **résolu**. |
| Drapeaux | `flag_` | Booléen de progression (sauf mention). |
| Mécaniques | `mech_` | Compétence, système ou mini-jeu. Pour une compétence déjà dans `data/skills/`, l'id data est donné. |
| Cinématiques | `cin_` | Séquence non interactive. |
| Sauvegardes | `sv_` | Point de sauvegarde majeur (sauvegarde « dans le Carnet d'enquête », cf. canon). |
| Scènes | `chN_sK` / `epilogue_sK` | Pattern imposé par `schemas/scene.schema.json` (`^(ch[1-5]\|epilogue)_s[0-9]+$`). **Les scènes d'annexe facultative reçoivent des numéros hauts** (ch2 : `ch2_s7` à `ch2_s9`) ; l'ordre de jeu est celui de la fiche `chapter.md`, pas l'ordre numérique. |

Règles de cohérence :
- **Boss à deux ids** : un personnage à la fois acteur de dialogue et combattant a un `npc_` (dialogue, carte) et un `enemy_` (stats de combat). Paires : `npc_rostang_des_baux` / `enemy_rostang_des_baux` ; `npc_aurelien` / `enemy_aurelien`.
- **Nom affiché ≠ id** : `enemy_homme_corporation` s'affiche « Homme de main » au ch2 et « Homme de la corporation » au ch5 (même id, voir §4).
- Un compagnon **absent** (non présent dans la carte et le groupe de la scène) ne parle pas. Les états de présence sont dans `overview.md` (tableau « compagnons par chapitre »).
- Les noms propres de PNJ secondaires non attestés dans le roman sont **[invention]** : les scènes ne leur donnent pas de nom propre (rôle seulement) sauf validation humaine.

## 1. Lieux / cartes (`loc_*`)

« existant » = fichier présent dans `data/levels/` (sandbox). Sinon `level-designer` crée la carte.

| id | Nom | Type | Chapitres (scènes) | Notes |
|---|---|---|---|---|
| `loc_quais_vieux_port` | Quais du Vieux-Port | extérieur, hub d'ouverture | ch1_s1 ; ch5_s7 ; epilogue_s1, epilogue_s6 | Canon (`lieux.md`). |
| `loc_place_du_port` | Place du port | zone des quais | ch5_s7 | Zone de `loc_quais_vieux_port` (carte distincte ou zone : au `level-designer`). Lieu de la pendaison, hors-champ. |
| `loc_ruelle_embuscade` | Ruelle de l'embuscade | extérieur, petite carte | ch1_s3 | Combat tutoriel. |
| `loc_hotel_viguier` | Hôtel du Viguier | intérieur | ch1_s2, ch1_s6 ; ch2_s6 ; ch5_s1, ch5_s5 | **= « maison de Hugues »** dans les fiches : même carte (bureau, salle du conseil, cabinet verrouillé). Existant : `data/levels/sandbox_hotel.json`. |
| `loc_maison_rdv_vicomte` | Maison de rendez-vous du vicomte | intérieur, petite carte [adaptation] | ch1_s4 | Scène de crime. Appelée aussi « la tour » (identité confirmée par l'utilisateur, 2026-12-15). |
| `loc_rue_tanneurs` | Rue des Tanneurs | extérieur, quartier | ch1_s5 ; ch2_s5 (accès) ; ch5_s4 (accès) | Contient la maison de Constance (extérieur) et la **Porte des Tanneurs** (zone, citée par `clue_temoin_ecuyer_felon`). Hors-trame bible : [adaptation]. |
| `loc_tanneries` | Les Tanneries | mini-donjon d'enquête, **deux passages** [adaptation] | ch2_s5 ; ch5_s4, ch5_s6 | Zones : atelier familial de Constance/Madeleine, cuves, cour, **magasin de la corporation**, **bureau du syndic**. Le ch5 rouvre des zones fermées au ch2. |
| `loc_ville_basse` | La Ville Basse | hub urbain | ch2_s1 ; ch5_s3 ; epilogue_s2 | Hub canon. |
| `loc_armurerie_ville_basse` | Armurerie | intérieur (boutique) | ch2_s1 | |
| `loc_apothicaire_ville_basse` | Apothicaire | intérieur (boutique) | ch2_s1 ; ch5_s3 | |
| `loc_taverne_sanglier_borgne` | Taverne *Le Sanglier Borgne* | intérieur, repos/sauvegarde | ch2_s1 ; ch5_s3 ; epilogue_s2 à epilogue_s5 | Canon. |
| `loc_ville_basse_entrepots` | Abords des entrepôts | extérieur (zone de Ville Basse) | ch2_s2 ; ch2_s7 | Toits praticables (Locksley). Porte de l'annexe. |
| `loc_place_saltimbanques` | Place des Saltimbanques | extérieur (zone de Ville Basse) | ch2_s3 | Canon. |
| `loc_place_publique` | Place publique (place du bateleur) | extérieur | ch2_s4 | Seul reste de la « Ville Haute » [adaptation] ; lieu à vérifier [roman]. |
| `loc_abbaye_saint_victor` | Abbaye Saint-Victor | intérieur / cloître | ch5_s2 | Existant : `data/levels/sandbox_abbaye.json`. |
| `loc_entrepot_contrebandiers` | Entrepôt des contrebandiers | intérieur | ch2_s7 | **Annexe facultative** [invention]. Énigme d'accès (clé du contremaître ou levier). |
| `loc_caves_contrebandiers_n1` | Caves, niveau 1 | donjon | ch2_s8 | Annexe. |
| `loc_caves_contrebandiers_n2` | Caves, niveau 2 | donjon | ch2_s8 | Annexe. |
| `loc_quai_souterrain` | Quai souterrain | intérieur | ch2_s9 | Annexe ; arène du Borgne de Gênes. |
| `loc_carte_monde_provence` | Routes de Provence (carte du monde) | carte du monde | ch3_s1 à ch3_s7 | Les « nœuds » (sortie des remparts, auberge, camp, village, pied des Baux) sont des zones de cette carte. |
| `loc_porte_marseille` | Porte des remparts de Marseille | extérieur, petite carte | ch3_s1 | Sortie vers la carte du monde. |
| `loc_auberge_grand_chemin` | Auberge de grand chemin | intérieur, repos/sauvegarde | ch3_s3 | |
| `loc_camp_ecorcheurs` | Camp d'écorcheurs | mini-donjon facultatif mais conseillé | ch3_s4, ch3_s5 | Palissade (poudre de Nedjm). |
| `loc_village_etape` | Village-étape | extérieur, repos/sauvegarde | ch3_s6 | Boutiques, costumier. |
| `loc_pied_des_baux` | Pied du rocher des Baux | extérieur, petite carte | ch3_s7 | Vue sur le château ; dernier point de retour. |
| `loc_chateau_baux_basse_cour` | Château des Baux : porte et basse-cour | extérieur | ch4_s1, ch4_s10 | Remplace le « bastion » du dossier. |
| `loc_chateau_baux_appartements` | Château des Baux : appartements | intérieur | ch4_s2 | Chambre du Sire malade. |
| `loc_chateau_baux_grande_salle` | Château des Baux : grande salle | intérieur | ch4_s3 | Spectacle des saltimbanques. |
| `loc_chateau_baux_lices` | Château des Baux : lices | extérieur | ch4_s4 | Concours d'archerie. |
| `loc_chateau_baux_salle_armes` | Château des Baux : salle d'armes | intérieur | ch4_s5 | Capture de Hugues de Fer. |
| `loc_chateau_baux_etages` | Château des Baux : étages et corps de garde | intérieur, exploration solo | ch4_s6, ch4_s8 | Relie salle d'armes, geôles et donjon. |
| `loc_chateau_baux_geoles` | Château des Baux : geôles | intérieur | ch4_s6, ch4_s7 | |
| `loc_chateau_baux_poudriere` | Château des Baux : poudrière | intérieur | ch4_s7 | Énigme de dosage et de mèche. |
| `loc_chateau_baux_donjon` | Château des Baux : donjon | intérieur | ch4_s8, ch4_s9 | Cellule de Roncelin ; arène de Rostang. |
| `loc_chateau_baux_remparts` | Château des Baux : remparts | extérieur | ch4_s10 | Fuite collective. |

## 2. Compagnons (ids `data/characters/`)

| id | Nom | Rôle | Recrutement (scène) | Notes pour les agents |
|---|---|---|---|---|
| `guilhem_d_ussel` | Guilhem d'Ussel | héros | ch1_s1 | Jamais absent du groupe sauf hors-équipe ponctuel au ch4 (solo, voir `overview.md`). Compétence : `chant_de_vielle` (apprise ch1_s3). |
| `hugues_de_fer` | Hugues de Fer | tank | ch1_s2 | **Hors équipe** : ch3_s7 (« en retrait ») jusqu'à ch4_s10 ; capturé ch4_s5. |
| `averroes` | Averroès (Ibn Rushd) | soigneur | ch1_s2 | `onguent_d_ibn_rushd` (ch1_s3). |
| `robert_de_locksley` | Robert de Locksley | rôdeur | ch2_s2 | Quitte la trame avec Guilhem à l'épilogue. |
| `bartolomeo` | Bartoloméo | voleur | ch2_s3 | `vol_a_la_tire` (ch2_s3). Capturé ch4_s6, libéré ch4_s7. Espion d'Innocent III (doute entretenu). |
| `anna_maria` | Anna Maria | voleuse / acrobate | ch2_s3 | Espionne d'Innocent III (doute entretenu). |
| `nedjm_arslan` | Nedjm Arslan | mystique | ch2_s4 | Commence sans sa « poudre » ; `mech_feu_persan` révélé ch3_s4. |

Les champs `joins` de `data/characters/` sont obsolètes (voir §10).

## 3. PNJ (`npc_*`)

Aucun PNJ ci-dessous n'est compagnon. **Constance n'est jamais compagnon.**

| id | Rôle | Chapitres (scènes) | Notes |
|---|---|---|---|
| `npc_marchand_genois` | Marchand génois des quais | ch1_s1 | Canon (« tout s'achète, même le silence »). |
| `npc_vieux_pecheur` | Vieux pêcheur | ch1_s1 | Canon (poudrière, écorcheurs). |
| `npc_garde_port` | Garde du port | ch1_s1 | Canon (oriente vers le viguier). |
| `npc_badaud_quais` | Badauds des quais (rumeurs) | ch1_s1 ; epilogue_s1 | Rôles génériques. |
| `npc_garde_viguier` | Garde qui annonce l'attaque | ch1_s2 | Canon (« Catastrophe ! »). |
| `npc_envoye_consuls` | Envoyé des consuls | ch1_s4 | Pose `clue_ambition_consuls`. |
| `npc_madeleine` | Madeleine, tanneuse, maîtresse de Roncelin | ch1_s4 (corps, aucun dialogue) ; mentions ch1_s5 à ch5_s7 | **Victime**, tuée par Rostang [décision utilisateur]. **Hors-champ strict** (voir `decisions.md`) : jamais d'image ni de description des violences ; maximum « violentée et tuée ». |
| `npc_constance` | Constance, tanneuse, sœur de Madeleine | ch1_s5, ch1_s6 ; ch2_s2, ch2_s5, ch2_s6 ; ch5_s2, ch5_s6, ch5_s7 ; epilogue_s4 | Moteur émotionnel. Demande justice [roman]. Reçoit la fin de Rostang (ch5_s2) et assiste à la pendaison (ch5_s7). Non combattante. |
| `npc_docker` | Docker, témoin du corps porté vers la Ville Basse | ch1_s6 | Canon, relocalisé à l'Hôtel du Viguier (amené par la garde). |
| `npc_tavernier_sanglier` | Tavernier du *Sanglier Borgne* | ch2_s1 ; ch5_s3 ; epilogue_s2 | |
| `npc_habitue_taverne` | Habitués (rumeurs : bateleur, saltimbanques, entrepôt) | ch2_s1 ; ch2_s4 (déclencheur de l'annexe) | Rôle générique. |
| `npc_armurier` | Armurier | ch2_s1 | |
| `npc_apothicaire` | Apothicaire | ch2_s1 ; ch5_s3 | Vend l'antidote ; au ch5, témoin d'un achat d'opium (voir §6, `clue_fiole_somnifere`, note). |
| `npc_ecuyer_felon` | Écuyer félon de Locksley | ch2_s2 | [roman] ; témoin. |
| `npc_clerc_accusateur` | Clerc accusateur (autorité religieuse) | ch2_s4 | Menace du bûcher [roman, lieu à vérifier]. |
| `npc_foule_place` | Foule de la place | ch2_s4 | Acteur collectif ; combat via `enemy_fanatique_bucher`. |
| `npc_aurelien` | Aurélien, syndic des tanneurs | ch2_s5 (apparition), ch2_s6 ; ch5_s3 (mention), ch5_s5, ch5_s6, ch5_s7 | **Complice et financeur des Baux, caché jusqu'au ch5.** Mobile **tranché** : ambition des métiers dans la commune [adaptation, le livre prime s'il diffère, à vérifier] ; l'exprimer seulement à partir de ch5_s4 (aveux ch5_s6). Paire de combat : `enemy_aurelien`. Pendu ch5_s7. |
| `npc_guide_provence` | Guide fourni par Aurélien | ch2_s6 ; ch3_s1 à ch3_s6 ; ch5_s3 | Suiveur non combattant, **quitte le groupe au village-étape** (ch3_s6) en « rentrant à Marseille » ; il rapportait à Aurélien [invention, voir `clue_guide_d_aurelien`]. Retrouvé au ch5. |
| `npc_ouvrier_tanneur` | Ouvrier / apprenti de l'atelier de Constance | ch2_s5 | Rôle générique (témoin passif). |
| `npc_aubergiste_grand_chemin` | Aubergiste | ch3_s3 | |
| `npc_voyageur_rumeurs` | Voyageurs de l'auberge (rumeurs sur les Baux) | ch3_s3 | Rôle générique. |
| `npc_costumier_etape` | Costumier / marchand du village-étape | ch3_s6 | Vend les déguisements (`mech_deguisement`). |
| `npc_villageois_etape` | Villageois (rumeurs, plan du château) | ch3_s6, ch3_s7 | |
| `npc_intendant_baux` | Intendant du château des Baux | ch4_s1 | Admet médecin et saltimbanques [roman]. |
| `npc_hugues_des_baux` | Hugues des Baux, le Sire malade | ch4_s2, ch4_s5 | Antagoniste, **non combattant**. Frère de Rostang. |
| `npc_baralle` | Baralle, épouse de Hugues des Baux | ch4_s2, ch4_s5 | [roman, à vérifier]. |
| `npc_champion_archer_baux` | Champion archer, proche de Hugues des Baux | ch4_s4 | Adversaire du concours. Paire de combat : `enemy_champion_archer_baux`. Issue du concours : à vérifier [roman]. |
| `npc_rostang_des_baux` | Rostang des Baux, frère du Sire | ch4_s8 (première vue en cinématique), ch4_s9 | Auteur du raid, de l'enlèvement et du meurtre de Madeleine [décision]. Paire : `enemy_rostang_des_baux`. |
| `npc_roncelin` | Roncelin, vicomte de Marseille | ch4_s8 à ch4_s10 ; ch5_s1, ch5_s2 ; epilogue_s2 | « Homme faible, lâche » [roman] ; non combattant (escorté). |
| `npc_serviteur_baux` | Serviteurs et domestiques du château | ch4_s1 à ch4_s3 | Rôle générique (ressource de rumeurs). |
| `npc_consul_delegue` | Délégué des consuls | ch5_s1 | Exige des comptes [roman, rôle détaillé non trouvé]. |
| `npc_eveque_delegue` | Délégué de l'évêque | ch5_s1 | Idem. |
| `npc_prieur_saint_victor` | Prieur de Saint-Victor | ch5_s2 | Rôle générique (cadre du récit de Roncelin). |
| `npc_valet_roncelin` | Valet du vicomte (suspect écarté) | ch5_s3 | Suspect n°2, hors de cause (drogué cette nuit-là). |
| `npc_changeur_ville_basse` | Changeur de la Ville Basse | ch5_s3 | Origine des deniers neufs (`clue_provenance_argent`). |

## 4. Antagonistes et ennemis (`enemy_*`)

Statut : **existant** = fichier `data/enemies/<id sans préfixe>.json` ; **à créer** = pour `rpg-systems`. Rappel : les **stats sont `null`** dans tous les fichiers existants.

| id | Nom | Palier | Chapitres | Statut | Notes |
|---|---|---|---|---|---|
| `enemy_coupe_jarret_port` | Coupe-jarret du port | base | ch1_s3 | existant (chapters: ch1) | Tutoriel, attaque simple. |
| `enemy_ruffian_bas_fonds` | Ruffian des bas-fonds | base | ch2_s2, ch2_s3 | existant (chapters: ch2) | Groupes de trois. |
| `enemy_fanatique_bucher` | Fanatique du bûcher | base | ch2_s4 | **à créer** [adaptation] | Peuple exalté ; combat court, non létal en intention. Évite d'attaquer « l'Église » comme faction. |
| `enemy_homme_corporation` | Homme de main / Homme de la corporation | base | ch2_s5 ; ch5_s4, ch5_s6 | **à créer** [invention] | **Même id deux chapitres** : « Homme de main » (aucune allégeance affichée) au ch2 ; « Homme de la corporation » au ch5 (phase 2 du boss). Indice dormant : mains tachées de tan. En ch5, la variante `enemy_homme_corporation_aguerri` est utilisée à la place. |
| `enemy_homme_corporation_aguerri` | Homme de main / Homme de la corporation | base | ch5_s3, ch5_s4, ch5_s6 | existant (data/enemies/homme_corporation_aguerri.json) [invention] | Variante aguerrie de `enemy_homme_corporation`, remplace celui-ci en ch5. |
| `enemy_ecorcheur` | Écorcheur | base | ch3_s2, ch3_s4, ch3_s5 | existant (chapters: **ch4**, à corriger en ch3) | Bandes des routes [roman : présence, rôle exact non trouvé]. |
| `enemy_ecorcheur_archer` | Écorcheur archer | base | ch3_s4, ch3_s5 | **à créer** | Pour mettre Locksley en valeur. |
| `enemy_chef_ecorcheurs` | Chef des écorcheurs | mini-boss **facultatif** | ch3_s5 | **à créer** [invention] | Combat facultatif ; aucun indice de trame sur lui (les indices sont dans le coffre de ch3_s4). |
| `enemy_loup_garrigue` | Loup de la garrigue | base (rencontre aléatoire) | ch3_s2 | **à créer** [adaptation] | |
| `enemy_sanglier_garrigue` | Sanglier de la garrigue | base (rencontre aléatoire) | ch3_s2 | **à créer** [adaptation] | |
| `enemy_garde_des_baux` | Garde des Baux | base | ch4_s6, ch4_s7, ch4_s10 | **à créer** | Insigne des Baux visible dès ch4_s1 (non combattant à ce moment). |
| `enemy_archer_des_baux` | Archer des Baux | base | ch4_s6, ch4_s10 | **à créer** | |
| `enemy_sergent_des_baux` | Sergent des Baux | élite | ch4_s6 | **à créer** | Détient `item_cle_donjon`. |
| `enemy_champion_archer_baux` | Champion archer des Baux | duel | ch4_s4 | **à créer** [roman, issue à vérifier] | Duel joué en mini-jeu d'archerie (décision validée) ; pas de combat. |
| `enemy_rostang_des_baux` | Rostang des Baux | **boss** | ch4_s9 | **à créer** | Boss du château. **Il meurt** à la fin du ch4 (décision utilisateur). |
| `enemy_aurelien` | Aurélien, syndic des tanneurs | **boss final** (2 phases) | ch5_s6 | **à créer** | Phase 1 : Aurélien (avec escorte) ; phase 2 : ses hommes de la corporation (`enemy_homme_corporation_aguerri`), voir `ch5/chapter.md`. Remplace `enemy_commanditaire_final`. |
| `enemy_borgne_de_genes` | Le Borgne de Gênes | mini-boss **facultatif** | ch2_s9 | existant (chapters: ch2) | Annexe. Son comportement actuel (« fuit à la nage et lâche le Parchemin scellé ») est à **réécrire** : plus de lien à la trame. |
| `enemy_mercenaire_genois` | Mercenaire génois | donjon | ch2_s8, ch2_s9 | existant | Annexe. |
| `enemy_contrebandier_genois` | Contrebandier génois | donjon | ch2_s7, ch2_s8 | existant | Annexe. |
| `enemy_chien_de_garde` | Chien de garde | donjon | ch2_s8 | existant | Annexe. |
| `enemy_commanditaire_final` | Commanditaire final | boss | **aucun** | existant, **supprimé** (fichier absent) | N'existe plus dans la trame ni dans `data/enemies/` (remplacé par `enemy_aurelien`). Ne pas utiliser ni recréer. |

Non-combattants (pas d'`enemy_`) : Hugues des Baux, Baralle, Roncelin, Constance, les délégués.

## 5. Objets (`item_*`)

Types : `weapon`, `consumable`, `key`, `quest`, `evidence` (pièce à conviction : sert au Carnet), `equipment`. « existant » = `data/items/<id sans préfixe>.json`.

| id | Nom | Type | Statut | Obtenu | Utilisé / rôle |
|---|---|---|---|---|---|
| `item_potion_d_herbes` | Potion d'herbes | consumable | existant | boutique dès ch1 ; cabinet ch1_s6 | Soigne 15 PV. |
| `item_bourse_du_viguier` | Bourse du Viguier | quest | existant | ch1_s6 | Convertie en 100 deniers à l'obtention. |
| `item_cle_du_viguier` | Clé du viguier | key | existant | ch1_s6 | Ouvre le **cabinet** de `loc_hotel_viguier`. Réutilisée **ch5_s5** : le cabinet contient le registre des portes (`item_registre_portes_ville`). |
| `item_antidote_herbes` | Antidote d'herbes | consumable | à créer | boutique ch2_s1 | Guérit le poison. |
| `item_etoffe_des_baux` | Étoffe aux armes des Baux | evidence | à créer | ch1_s4 | Comparée aux étoffes du magasin de la corporation (ch5_s4). Sent le tan et l'alun (dormant). |
| `item_fiole_somnifere` | Fiole de somnifère | evidence | à créer [invention du dossier] | ch1_s4 | Comparée à la pharmacie du Sire (ch4_s2). |
| `item_cle_atelier_madeleine` | Clé de l'atelier de Madeleine | key | à créer | ch2_s5 (donnée par Constance) | Ouvre l'atelier ch2_s5 ; **réutilisée ch5_s4** (porte de communication avec le magasin de la corporation). |
| `item_epee_longue` | Épée longue | weapon | existant | annexe ch2_s8 (coffre) | Guilhem. |
| `item_arc_renforce` | Arc renforcé | weapon | existant | annexe ch2_s8 (coffre) | Locksley. |
| `item_cle_contremaitre` | Clé du contremaître | key | à créer | annexe ch2_s7 | Ouvre l'accès aux caves (alternative : levier d'Anna). |
| `item_parchemin_scelle` | Parchemin scellé | key | existant | annexe ch2_s9 (Borgne) | **Réemploi proposé** [adaptation] : support du reçu de `clue_annexe_sceau_borgne` ; l'effet « pointe vers la Ville Haute » est caduc, à réécrire par `rpg-systems`. |
| `item_deguisement_medecin` | Tenues du cortège du médecin | key | à créer | ch3_s6 | Averroès, Locksley, Nedjm : admis au château (ch4_s1). |
| `item_deguisement_saltimbanque` | Tenues de saltimbanques | key | à créer | ch3_s6 | Bartoloméo, Anna Maria. |
| `item_deguisement_menestrel` | Identité d'emprunt de Guilhem | key | à créer [roman, nature à vérifier] | ch3_s6 | Guilhem déguisé (ménestrel de la troupe). Obsolète après ch4_s10. |
| `item_insigne_des_baux` | Insigne des Baux | evidence | à créer [invention] | ch3_s4 (coffre du camp, obligatoire) | Trouvé dans le coffre de la tente de commandement, avant le chef. |
| `item_bourse_deniers_neufs` | Bourse de deniers neufs de Marseille | evidence | à créer [invention] | ch3_s4 (coffre du camp) | Identifiée par le changeur (ch5_s3). |
| `item_poudre_noire` | Poudre noire (« feu persan ») | consumable / quest | à créer | ch3_s4 (Nedjm) | Stock limité, fabriquée par Nedjm. Anachronisme assumé (voir `mech_feu_persan`). |
| `item_feu_persan` | Feu persan | consumable | à créer | Nedjm (fabrication), dès ch3_s4 | Dégâts de zone, risque pour les alliés. |
| `item_meche_lente` | Mèche lente | quest | à créer | ch4_s7 | Énigme de dosage / minuteur. |
| `item_cle_donjon` | Clé du donjon | key | à créer | ch4_s6 (`enemy_sergent_des_baux`) | Ouvre `loc_chateau_baux_donjon` et la cellule (ch4_s8). |
| `item_quittance_scellee` | Quittance scellée | evidence | à créer [invention] | ch4_s9 (coffre de Rostang) | Sceau inconnu (couteau à écharner + peau tendue) ; identifié au ch5_s4. |
| `item_registre_corporation` | Registre de la corporation des tanneurs | evidence | à créer [invention] | ch5_s4 | Retrait de deniers neufs ; recoupement ch5_s5. |
| `item_lettre_promesse_siege` | Lettre des Baux promettant un siège | evidence | à créer [invention] | ch5_s4 (bureau du syndic) | Preuve du mobile (ch5_s5, ch5_s6). |
| `item_registre_portes_ville` | Registre des clés des portes de la ville | evidence | à créer [invention] | ch5_s5 (cabinet) | La clé de la Porte des Tanneurs est confiée au syndic. |
| `item_eq_*` | Équipement de boutique (armes, armures, accessoires) | equipment | à créer | boutiques ch2_s1, ch3_s6 | Ids à définir par `rpg-systems`. |

Or (deniers) : départ 20 [adaptation] ; valeurs indicatives par chapitre dans `overview.md` (à calibrer par `rpg-systems`).

## 6. Indices du Carnet d'enquête (`clue_*`)

« Intro » = scène où l'entrée apparaît (état ouvert) ; « Résolu » = scène où elle passe à l'état résolu. **Tous les indices se résolvent, sauf `clue_mission_saltimbanques` (ouvert par conception).** Les indices marqués *dormant* n'ont aucun sens apparent à l'introduction : fair-play, ils sont relus au ch5.

| id | Texte court (Carnet) | Intro | Résolu | Lien logique |
|---|---|---|---|---|
| `clue_etoffe_des_baux` | « Un lambeau d'étoffe aux armes des Baux, serré dans la main de Madeleine. Trop évident ? » | ch1_s4 | ch2_s6 | **Piste vraie** : confirmée par Bartoloméo/Anna (`clue_roncelin_prisonnier_baux`) puis par le témoignage de Guilhem. L'odeur de tan et d'alun, notée discrètement, est un indice *dormant* (voir `clue_odeur_tan_alun`). |
| `clue_fiole_somnifere` | « Jusquiame mêlée d'opium d'Orient : un somnifère puissant et coûteux. » | ch1_s4 | ch4_s2 | Averroès retrouve le même mélange dans la pharmacie du Sire malade : le somnifère vient des Baux. *Note facultative* : au ch5_s3, l'apothicaire ne se souvient d'aucun achat suspect à Marseille (écarte une fausse piste). |
| `clue_ambition_consuls` | « Si le vicomte reste introuvable, les consuls gouverneront seuls. » | ch1_s4 | ch5_s5 | Fausse piste politique : les consuls profitent du vide mais ne sont reliés ni à l'argent ni au sceau. Écartés au recoupement. |
| `clue_madeleine_tanneuse` | « Madeleine, tanneuse, maîtresse du vicomte, sœur de Constance. Violentée et tuée. » | ch1_s5 | ch5_s7 | Moteur émotionnel. Résolue par la justice rendue (pendaison d'Aurélien, fin de Rostang). Ton : hors-champ. |
| `clue_piste_ville_basse` | « Trois cavaliers en capes sombres ont porté un corps vers la Ville Basse. » | ch1_s6 | ch2_s3 | Le « corps » était Roncelin drogué, emmené vers les Baux (révélé par Bartoloméo/Anna). |
| `clue_raid_bien_renseigne` | « Le raid visait un lieu et des habitudes que peu de gens connaissaient. La porte dérobée n'a pas été forcée. » | ch1_s6 | ch5_s2 | *Dormant* : informateur interne. Confirmé par Roncelin (ch5_s2), désigné par le recoupement (ch5_s5). |
| `clue_temoin_ecuyer_felon` | « Un écuyer a vu des cavaliers quitter la ville avant l'aube par la Porte des Tanneurs : quelqu'un leur a ouvert. » | ch2_s2 | ch5_s5 | *Dormant* : la clé de la Porte des Tanneurs est confiée au syndic (`item_registre_portes_ville`, cabinet ouvert avec `item_cle_du_viguier`). |
| `clue_roncelin_prisonnier_baux` | « Bartoloméo et Anna : Roncelin est prisonnier de Hugues des Baux. » | ch2_s3 | ch4_s8 | Résolu à la libération de Roncelin. |
| `clue_mission_saltimbanques` | « Les saltimbanques cachent une mission. Pour qui ? » (secret) | ch2_s3 | — (ouvert par conception) | Espions d'Innocent III [roman, à vérifier]. Le jeu laisse planer le doute ; un indice seulement à l'épilogue (epilogue_s5), **sans confirmation**. |
| `clue_nedjm_bateleur_accuse` | « Nedjm, bateleur persan, accusé de sorcellerie. Il parle d'une arme secrète. » | ch2_s4 | ch3_s4 | Résolu par la démonstration de la poudre. |
| `clue_odeur_tan_alun` | « Une odeur âcre de tan et d'alun, dans l'atelier de Madeleine. » | ch2_s5 | ch5_s4 | *Dormant* : l'explication évidente (Madeleine était tanneuse) est une fausse lecture ; la même odeur imprègne l'étoffe des Baux et les étoffes stockées au magasin de la corporation. |
| `clue_guide_d_aurelien` | « Aurélien met un guide à notre disposition. » | ch2_s6 | ch5_s3 | *Dormant* [invention] : le guide rapportait à Aurélien. Retrouvé et interrogé au ch5. |
| `clue_temoignage_rostang` | « Guilhem affirme avoir vu Rostang des Baux enlever Roncelin. » | ch2_s6 | ch4_s9 | Témoignage **exact** [décision]. Confirmé en face de Rostang. |
| `clue_plan_infiltration` | « Plan : un médecin, des saltimbanques, un ménestrel : identités multiples. » | ch2_s6 | ch4_s10 | Se termine dans la fuite (le plan a tenu en partie). |
| `clue_annexe_sceau_borgne` | « Le reçu du Borgne de Gênes porte le sceau d'une corporation. » **(facultatif)** | ch2_s9 | ch5_s5 | **Bonus optionnel** [invention, lien à valider] : corrobore le sceau de la corporation des tanneurs. Jamais requis pour la trame. Absent si l'annexe est sautée. |
| `clue_hugues_baux_malade` | « Hugues des Baux serait malade. » | ch3_s3 | ch4_s2 | Rumeur d'auberge, puis diagnostic d'Averroès. |
| `clue_secret_nedjm_poudre` | « La poudre noire de Nedjm : un feu persan capable d'ouvrir une palissade. » | ch3_s4 | ch4_s7 | Sert l'incendie du château. |
| `clue_insigne_baux_ecorcheur` | « Un écorcheur porte l'insigne des Baux. » | ch3_s4 | ch4_s1 | Les Baux emploient les écorcheurs ; confirmé par les gardes du château. |
| `clue_provenance_argent` | « Les écorcheurs sont payés en deniers de Marseille tout neufs. » | ch3_s4 | ch5_s3 | *Dormant* : le changeur identifie le lot ; il vient de la corporation des tanneurs. |
| `clue_plan_chateau_rumeurs` | « Rumeurs : le château est bien défendu ; les geôles sous la grande salle. » | ch3_s7 | ch4_s3 | Précisé par `clue_plan_geoles`. |
| `clue_revendication_baralle` | « Baralle réclame la vicomté de Marseille. » | ch4_s2 | ch4_s5 | Motif des Baux [histoire à vérifier]. |
| `clue_plan_geoles` | « Plan des geôles repéré pendant le spectacle. » | ch4_s3 | ch4_s7 | Guide l'équipe de Nedjm et d'Averroès vers la poudrière et les cellules. |
| `clue_faveur_hugues_baux` | « Le Sire des Baux nous accorde sa faveur (concours gagné). » | ch4_s4 | ch4_s5 | Retirée à la capture de Hugues de Fer. |
| `clue_accusation_vicomte` | « Hugues des Baux accuse Hugues de Fer d'avoir volé la vicomté à Baralle. » | ch4_s5 | ch4_s8 | Roncelin libéré : la revendication des Baux est démontée. |
| `clue_baux_prevenus` | « Les Baux savaient que nous venions. » (facultatif) | ch4_s5 | ch5_s3 | *Dormant* [invention] : le guide d'Aurélien avait rapporté le plan. |
| `clue_cellule_roncelin` | « Cellule du donjon, gardée : Roncelin y est détenu. » | ch4_s6 | ch4_s8 | Résolu à la libération. |
| `clue_roncelin_recit_enlevement` | « Roncelin confirme : Rostang l'a enlevé. Il ne dit pas tout. » | ch4_s8 | ch5_s2 | Évasif jusqu'au ch5. |
| `clue_sceau_corporation` | « Une quittance scellée d'un sceau inconnu (couteau et peau tendue), trouvée chez Rostang. » | ch4_s9 | ch5_s4 | Identifié comme la matrice de la corporation des tanneurs (emblème vu en décor ch2_s5). |
| `clue_ravisseurs_renseignes` | « Roncelin : les ravisseurs étaient renseignés de l'intérieur. » | ch5_s2 | ch5_s5 | Ouvre la liste de suspects ; résolu par le recoupement. |
| `clue_valet_vicomte` | « Le valet du vicomte était drogué cette nuit-là : hors de cause. » | ch5_s3 | ch5_s3 | Suspect écarté, résolu dans la même scène. |
| `clue_registre_corporation` | « Le registre de la corporation : un retrait de deniers neufs avant le raid (comptes). » | ch5_s4 | ch5_s5 | Preuve financière. |
| `clue_aurelien_informateur` | « Aurélien, syndic des tanneurs : informateur et financeur des Baux. » | ch5_s5 | ch5_s6 | Conclusion du recoupement ; confirmée par ses aveux. |
| `clue_aveux_aurelien` | « Aveux d'Aurélien : il a renseigné et financé les Baux pour obtenir un siège aux consulats ; il nie le meurtre. » | ch5_s6 | ch5_s7 | Mobile : ambition des métiers [adaptation]. Confirme `clue_lettre_promesse_siege`. |
| `clue_metiers_ecartes` | « Les métiers réclament une place à la commune ; consuls et vicomte la refusent. » | ch2_s6 | ch5_s6 | *Dormant* [adaptation] : Aurélien et Constance en parlent comme d'une doléance de corporation, sans lien avec le crime. Éclaire le mobile aux aveux. |
| `clue_lettre_promesse_siege` | « Une lettre des Baux promet au syndic un siège aux consulats si Marseille bascule. » | ch5_s4 | ch5_s6 | Preuve du mobile, trouvée dans le bureau du syndic (`item_lettre_promesse_siege`). |

Total : 35 indices ; 2 facultatifs ou bonus (`clue_annexe_sceau_borgne`, `clue_baux_prevenus`) ; 1 ouvert par conception (`clue_mission_saltimbanques`).

## 7. Drapeaux de progression (`flag_*`)

Booléens. « Posé » = scène qui le met à vrai ; « Lu » = scènes qui en dépendent.

### Chapitre 1
| id | Sens | Posé | Lu |
|---|---|---|---|
| `flag_cavalcade_vue` | Guilhem a aperçu la cavalcade de nuit | ch1_s1 | ch2_s6 |
| `flag_hugues_recrute` | Hugues dans le groupe | ch1_s2 | ch1_s3+ |
| `flag_averroes_recrute` | Averroès dans le groupe | ch1_s2 | ch1_s3+ |
| `flag_tutoriel_combat_termine` | Combat de la ruelle gagné | ch1_s3 | ch1_s4 |
| `flag_maison_rdv_inspectee` | Scène de crime inspectée | ch1_s4 | ch1_s5 |
| `flag_etoffe_des_baux_obtenue` | `item_etoffe_des_baux` en poche | ch1_s4 | ch1_s5, ch5_s4 |
| `flag_constance_prevenue` | Constance a appris la mort de sa sœur | ch1_s5 | ch2_s2, ch2_s5 |
| `flag_serment_constance` | Guilhem promet justice | ch1_s5 | ch5_s7 |
| `flag_bourse_recue` | Bourse du Viguier reçue | ch1_s6 | ch2_s1 |
| `flag_ville_basse_ouverte` | Accès à la Ville Basse | ch1_s6 | ch2_s1 |
| `flag_ch1_termine` | Chapitre 1 terminé | ch1_s6 | ch2_s1 |

### Chapitre 2
| id | Sens | Posé | Lu |
|---|---|---|---|
| `flag_locksley_recrute` | Locksley dans le groupe | ch2_s2 | ch2_s3+ |
| `flag_saltimbanques_recrutes` | Bartoloméo et Anna dans le groupe | ch2_s3 | ch2_s4+ |
| `flag_roncelin_aux_baux_connu` | On sait que Roncelin est aux Baux | ch2_s3 | ch2_s6 |
| `flag_nedjm_recrute` | Nedjm dans le groupe | ch2_s4 | ch2_s5+ |
| `flag_annexe_caves_debloquee` | Rumeur reçue : l'entrepôt aux caves est accessible | ch2_s4 | ch2_s7, ch5_s3 |
| `flag_annexe_entrepot_ouvert` | Accès aux caves ouvert (clé ou levier) | ch2_s7 | ch2_s8 |
| `flag_borgne_vaincu` | Le Borgne de Gênes est vaincu | ch2_s9 | ch5_s5 |
| `flag_annexe_caves_terminee` | Annexe terminée (ou clôturée) | ch2_s9 | `overview.md` |
| `flag_tanneries_visitees` | Premier passage aux Tanneries fait | ch2_s5 | ch5_s4 |
| `flag_cle_atelier_obtenue` | `item_cle_atelier_madeleine` reçue | ch2_s5 | ch5_s4 |
| `flag_aurelien_rencontre` | Aurélien présenté (rôle de protecteur) | ch2_s5 | ch2_s6, ch5_s5 |
| `flag_temoignage_rostang` | Guilhem a témoigné contre Rostang | ch2_s6 | ch4_s9 |
| `flag_guide_aurelien_accepte` | Le guide d'Aurélien rejoint le convoi | ch2_s6 | ch3_s1 |
| `flag_plan_infiltration_valide` | Plan d'infiltration arrêté | ch2_s6 | ch3_s3, ch4_s1 |
| `flag_ch2_termine` | Chapitre 2 terminé | ch2_s6 | ch3_s1 |

### Chapitre 3
| id | Sens | Posé | Lu |
|---|---|---|---|
| `flag_depart_marseille` | Le groupe a quitté Marseille | ch3_s1 | ch2 annexe (fermée), ch5_s1 |
| `flag_carte_monde_ouverte` | Carte du monde disponible | ch3_s1 | ch3_s2+ |
| `flag_auberge_rumeurs` | Rumeurs de l'auberge entendues, rôles attribués | ch3_s3 | ch3_s6 |
| `flag_poudre_revelee` | La poudre de Nedjm est révélée au groupe | ch3_s4 | ch4_s7 |
| `flag_palissade_detruite` | Palissade du camp détruite | ch3_s4 | ch3_s5 |
| `flag_camp_ecorcheurs_nettoye` | Chef des écorcheurs vaincu (facultatif) | ch3_s5 | ch3_s6 (récompense de village), `overview.md` |
| `flag_deguisements_obtenus` | Costumes acquis | ch3_s6 | ch4_s1 |
| `flag_guide_parti` | Le guide quitte le convoi | ch3_s6 | ch5_s3 |
| `flag_vue_baux` | Cinématique du rocher vue | ch3_s7 | ch4_s1 |
| `flag_hugues_en_retrait` | Hugues hors équipe, suit à distance | ch3_s7 | ch4_s1, ch4_s5 |
| `flag_ch3_termine` | Chapitre 3 terminé | ch3_s7 | ch4_s1 |

### Chapitre 4
| id | Sens | Posé | Lu |
|---|---|---|---|
| `flag_chateau_entre` | Entrée dans le château | ch4_s1 | ch4_s2+ |
| `flag_equipes_separees` | Le groupe est scindé (équipes A et B) | ch4_s1 | ch4_s10 |
| `flag_hugues_baux_consulte` | Consultation du Sire faite | ch4_s2 | ch4_s5 |
| `flag_baralle_rencontree` | Baralle rencontrée | ch4_s2 | ch4_s5 |
| `flag_spectacle_reussi` | Spectacle réussi (sans effet de trame, bonus de ch4_s6) | ch4_s3 | ch4_s6 |
| `flag_concours_archerie_gagne` | Concours gagné (scripté : reprise possible, pas d'échec définitif) | ch4_s4 | ch4_s5 |
| `flag_faveur_baux` | Faveur du Sire accordée | ch4_s4 | ch4_s5 (retirée) |
| `flag_hugues_fer_capture` | Hugues capturé, quitte l'équipe | ch4_s5 | ch4_s7 |
| `flag_bartolomeo_capture` | Bartoloméo capturé | ch4_s6 | ch4_s7 |
| `flag_guilhem_seul` | Guilhem explore seul | ch4_s6 | ch4_s8 |
| `flag_cle_donjon_obtenue` | `item_cle_donjon` en poche | ch4_s6 | ch4_s8 |
| `flag_incendie_declenche` | Poudrière sabotée, château en feu | ch4_s7 | ch4_s8 à ch4_s10 |
| `flag_hugues_bartolomeo_liberes` | Hugues et Bartoloméo libérés | ch4_s7 | ch4_s10 |
| `flag_anna_rejoint_guilhem` | Anna rejoint Guilhem avant le boss | ch4_s9 | ch4_s9 |
| `flag_roncelin_libere` | Roncelin libéré | ch4_s8 | ch4_s9, ch5_s1 |
| `flag_rostang_vaincu` | Rostang vaincu (quel que soit son sort) | ch4_s9 | ch4_s10, ch5_s2 |
| `flag_rostang_mort` | Rostang mort (décision utilisateur) | ch4_s9 | ch5_s2 |
| `flag_quittance_obtenue` | `item_quittance_scellee` en poche | ch4_s9 | ch5_s4 |
| `flag_fuite_chateau_terminee` | Fuite réussie | ch4_s10 | ch5_s1 |
| `flag_hugues_reintegre` | Hugues de retour dans l'équipe | ch4_s10 | ch5_s1+ |
| `flag_ch4_termine` | Chapitre 4 terminé | ch4_s10 | ch5_s1 |

### Chapitre 5
| id | Sens | Posé | Lu |
|---|---|---|---|
| `flag_retour_marseille` | Retour à Marseille | ch5_s1 | ch5_s2+ |
| `flag_consuls_rencontres` | Consuls et évêque ont exigé des comptes | ch5_s1 | ch5_s5 |
| `flag_roncelin_a_parle` | Roncelin a donné son récit complet | ch5_s2 | ch5_s3 |
| `flag_constance_informee_rostang` | Constance apprend la fin de Rostang | ch5_s2 | ch5_s6, ch5_s7 |
| `flag_ravisseurs_renseignes` | Piste de l'informateur interne ouverte | ch5_s2 | ch5_s3 |
| `flag_provenance_argent_resolue` | Origine des deniers neufs établie | ch5_s3 | ch5_s5 |
| `flag_guide_interroge` | Le guide d'Aurélien a parlé | ch5_s3 | ch5_s5 |
| `flag_valet_ecarte` | Valet du vicomte écarté | ch5_s3 | ch5_s5 |
| `flag_magasin_corporation_fouille` | Magasin de la corporation fouillé (clé d'atelier utilisée) | ch5_s4 | ch5_s5 |
| `flag_registre_portes_lu` | Registre des portes lu (cabinet du viguier) | ch5_s5 | ch5_s5 |
| `flag_recoupement_termine` | Recoupement du Carnet réussi | ch5_s5 | ch5_s6 |
| `flag_aurelien_demasque` | Aurélien démasqué | ch5_s6 | ch5_s7 |
| `flag_aurelien_vaincu` | Boss en deux phases gagné | ch5_s6 | ch5_s7 |
| `flag_choix_conscience_vu` | Cas de conscience passé (valeur cosmétique, sans effet sur la fin) | ch5_s7 | epilogue_s1 |
| `flag_aurelien_pendu` | Aurélien pendu (hors-champ) | ch5_s7 | epilogue_s1 |
| `flag_ch5_termine` | Chapitre 5 terminé | ch5_s7 | epilogue_s1 |

### Épilogue
| id | Sens | Posé | Lu |
|---|---|---|---|
| `flag_chant_epilogue_joue` | Chant final de Guilhem | epilogue_s3 | epilogue_s4 |
| `flag_adieux_faits` | Adieux aux compagnons faits | epilogue_s5 | epilogue_s6 |
| `flag_depart_toulouse` | Guilhem et Locksley partent pour Toulouse | epilogue_s6 | fin du jeu |
| `flag_jeu_termine` | Fin de partie | epilogue_s6 | titre / crédits |

## 8. Mécaniques et compétences (`mech_*`)

| id | Nom | Nature | Introduite | Détail et contraintes |
|---|---|---|---|---|
| `mech_combat_tour_par_tour` | Combat au tour par tour | système | ch1_s3 | Menu Attaquer / Compétences / Objets / Fuir. |
| `mech_carnet_enquete` | Carnet d'enquête | système | ch1_s4 | États inconnu / ouvert / résolu ; sauvegarde « dans le Carnet ». |
| `mech_sauvegarde_carnet` | Sauvegarde dans le Carnet | système | ch1_s6 | Sauvegarde manuelle aux points sûrs (`sv_*`). |
| `mech_recoupement_carnet` | Recoupement du Carnet | système [adaptation] | ch5_s5 (annoncé ch5_s3) | Le joueur relie indices et suspects (Aurélien, consuls, valet). **Aucun échec définitif** : une mauvaise association est corrigée par un dialogue. |
| `mech_chant_de_vielle` | Chant de vielle | compétence (`chant_de_vielle`) | ch1_s3 | Buff d'attaque et de courage de toute l'équipe. |
| `mech_onguent_ibn_rushd` | Onguent d'Ibn Rushd | compétence (`onguent_d_ibn_rushd`) | ch1_s3 | Soin par les plantes ; guérit le poison. |
| `mech_garde_hugues` | Garde du viguier | rôle de combat | ch1_s3 | Hugues protège les alliés (nom de compétence à définir par `rpg`). |
| `mech_acces_officiel` | Accès aux quartiers officiels | exploration | ch1_s4 | Hugues ouvre portes et cordons de garde. |
| `mech_analyse_averroes` | Analyse du médecin | exploration | ch1_s4 | Averroès analyse fioles, étoffes, poudres (indices chimiques). |
| `mech_boutique_repos` | Boutiques et repos | système | ch2_s1 | Armurerie, apothicaire, taverne. |
| `mech_tir_precis` | Tir précis | compétence | ch2_s2 | Critiques à distance de Locksley. |
| `mech_tir_exploration` | Tir d'exploration | exploration | ch2_s2 | Neutralise guetteurs, déclenche leviers à distance. |
| `mech_reserve_equipe` | Réserve d'équipe | système | ch2_s3 | Si le moteur limite à 4 combattants actifs (6 compagnons dès ch2_s3, 7 dès ch2_s4). |
| `mech_vol_a_la_tire` | Vol à la tire | compétence (`vol_a_la_tire`) | ch2_s3 | Dérobe un objet à un ennemi. |
| `mech_franchissement_anna` | Franchissement d'Anna | exploration | ch2_s3 (première démonstration), ch2_s8 (levier), ch4_s7 | Passages étroits, leviers, escalade. |
| `mech_tour_de_bateleur` | Tours de bateleur | compétence | ch2_s4 | Kit de départ de Nedjm : étourdit ou égare (sans poudre). |
| `mech_donjon_enquete` | Mini-donjon d'enquête | système | ch2_s5 | Points d'inspection + combats, Carnet. |
| `mech_enigme_levier` | Énigme du levier | énigme | ch2_s7 (annexe) | Clé du contremaître ou levier (Anna). |
| `mech_carte_monde` | Carte du monde | système | ch3_s1 | Exploration libre. |
| `mech_combats_aleatoires` | Combats aléatoires | système | ch3_s2 (aussi annexe ch2_s8) | Taux et zones à définir par `rpg` / `level`. |
| `mech_feu_persan` | Feu persan | compétence [adaptation] | ch3_s4 | Zone, stock limité (`item_feu_persan`), risque de dégâts sur alliés. Anachronisme : présenter comme « feu persan » ; la poudre noire en 1198 est **à vérifier [histoire]**. |
| `mech_poudre_exploration` | Poudre d'exploration | exploration | ch3_s4 | Ouvre palissades et portes ; interdit en lieu inflammable. |
| `mech_deguisement` | Déguisements | système [adaptation] | ch3_s3 (rôles), ch3_s6 (costumes) | Détermine qui est admis où au ch4. |
| `mech_equipes_separees` | Équipes séparées | système [adaptation] | ch4_s1 | Deux équipes A (médecin) et B (saltimbanques + Guilhem), puis Guilhem seul. |
| `mech_bascule_equipe` | Bascule d'équipe | système [adaptation] | ch4_s1 | Le joueur passe d'une équipe à l'autre aux scènes prévues. |
| `mech_spectacle` | Spectacle des saltimbanques | mini-jeu [adaptation] | ch4_s3 | Rythme / choix de dialogue, sans échec définitif. |
| `mech_archerie_concours` | Concours d'archerie | mini-jeu [roman, issue à vérifier] | ch4_s4 | Épreuve puis duel, tous deux en mini-jeu (décision validée ; `enemy_champion_archer_baux` non affronté en combat). |
| `mech_infiltration_solo` | Infiltration solo | exploration [adaptation] | ch4_s6 | Guilhem seul : gardes, clés, repli possible. |
| `mech_incendie_minuteur` | Incendie à minuteur | énigme [adaptation] | ch4_s7 | Dosage de poudre et mèche ; minuteur indulgent. |
| `mech_boss_deux_phases` | Boss en deux phases | combat [adaptation] | ch5_s6 | Aurélien puis ses hommes. |
| `mech_choix_conscience` | Cas de conscience | choix | ch5_s7 | Choix de dialogue sans effet sur la fin [roman, blog]. |

## 9. Cinématiques (`cin_*`) et sauvegardes majeures (`sv_*`)

| id | Description | Scène |
|---|---|---|
| `cin_ch1_ouverture` | Texte défilant « An de grâce 1198… » | ch1_s1 |
| `cin_ch1_cavalcade` | Cavalcade nocturne aperçue par Guilhem depuis la nef [invention] | ch1_s1 |
| `cin_ch2_bucher` | Foule et fagots autour de Nedjm | ch2_s4 |
| `cin_ch3_vue_baux` | Le rocher des Baux au loin | ch3_s7 |
| `cin_ch4_capture_hugues` | Hugues de Fer capturé, accusation du Sire | ch4_s5 |
| `cin_ch4_incendie` | L'incendie embrase le château | ch4_s7 |
| `cin_ch4_fin_rostang` | Fin de la cavalcade de Rostang | ch4_s9 |
| `cin_ch5_retour_roncelin` | Retour de Roncelin à Marseille | ch5_s1 |
| `cin_ch5_pendaison` | Pendaison d'Aurélien, **cadrage hors-champ** | ch5_s7 |
| `cin_epilogue_chant` | Chant de Guilhem à la vielle | epilogue_s3 |
| `cin_epilogue_depart` | Départ de Guilhem et Locksley pour Toulouse | epilogue_s6 |

| id | Lieu / moment |
|---|---|
| `sv_ch1_serment` | `loc_hotel_viguier`, fin ch1 (ch1_s6) |
| `sv_ch2_taverne` | `loc_taverne_sanglier_borgne` (repos et sauvegarde libres) |
| `sv_ch2_conseil` | `loc_hotel_viguier`, fin ch2 (ch2_s6) |
| `sv_ch3_auberge` | `loc_auberge_grand_chemin` (ch3_s3) |
| `sv_ch3_village` | `loc_village_etape` (ch3_s6) |
| `sv_ch3_pied_des_baux` | `loc_pied_des_baux`, **dernier retour possible** (ch3_s7) |
| `sv_ch4_apres_capture` | Fin de ch4_s5, sauvegarde de campagne dans le château [adaptation] |
| `sv_ch4_avant_rostang` | Fin de ch4_s8, avant le boss |
| `sv_ch4_fin` | Fin de ch4_s10 |
| `sv_ch5_abbaye` | `loc_abbaye_saint_victor`, fin de ch5_s2 |
| `sv_ch5_avant_tanneries` | Fin de ch5_s5, **avant la confrontation** |
| `sv_ch5_fin` | Fin de ch5_s7 |
| `sv_epilogue_fin` | Fin du jeu |

## 10. Écarts entre ce registre et `data/` (pour `rpg-systems`, sans modification par moi)

| Fichier | Champ | Valeur actuelle | Valeur de la trame |
|---|---|---|---|
| `data/characters/anna_maria.json` | `joins` | `ch2.s2` | `ch2_s3` |
| `data/characters/bartolomeo.json` | `joins` | `ch2.s2` | `ch2_s3` |
| `data/characters/robert_de_locksley.json` | `joins` | `ch2.s3` | `ch2_s2` |
| `data/characters/nedjm_arslan.json` | `joins` | `tbd` | `ch2_s4` |
| `data/characters/hugues_de_fer.json` | `joins` | `ch1.s2` | `ch1_s2` (format de scène `chN_sK`) |
| `data/skills/vol_a_la_tire.json` | `learned_at` | `ch2.s2` | `ch2_s3` |
| `data/enemies/ecorcheur.json` | `chapters` | `ch4` | `ch3` |
| `data/enemies/aurelien.json` | `tout` | boss ch5 (remplace `commanditaire_final.json`, supprimé) | **existant** (voir §4) |
| `data/enemies/borgne_de_genes.json` | `behavior`, `chapters` | « lâche le Parchemin scellé » | facultatif, annexe ch2 ; comportement à réécrire |
| `data/items/parchemin_scelle.json` | `effect` | « pointe vers la Ville Haute » | caduc ; réemploi annexe (voir §5) |
| `data/items/cle_du_viguier.json` | `effect` | « objet de sandbox » | objet de trame (ch1_s6, ch5_s5) |

## 11. Points ouverts (pour l'humain)
- **Mobile d'Aurélien : tranché** (ambition des métiers [adaptation] ; le livre prime s'il donne un autre mobile, à vérifier).
- Identité de la « tour » : tranchée (= maison de rendez-vous du vicomte).
- **Sort de Rostang : tranché, il meurt** (`flag_rostang_mort`).
- **Sous réserve de confirmation** : qui a tué Madeleine (Rostang selon la décision n°5 ; point en cours de clarification auprès de l'utilisateur).
- **Lien optionnel annexe / corporation** (`clue_annexe_sceau_borgne`) et **guide d'Aurélien / Baux prévenus** (`clue_guide_d_aurelien`, `clue_baux_prevenus`) : inventions proposées, à valider.
- **Équipes séparées** : choix technique (`rpg` / `level`) ; solo ou duo pour le boss de ch4 : voir `ch4/chapter.md`.
- **Direction sonore** : chaque `chapter.md` note une direction sonore (note seulement, rien n'est produit).
