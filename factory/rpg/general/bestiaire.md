---
status: proposed
chapter: general
title: Bestiaire — Marseille, 1198
source: factory/rpg/general/combat-plan.md ; factory/story/general/overview.md (§4 courbe de niveau) ; factory/scenes/*/index.md ; docs/bible/antagonistes.md ; data/enemies/*.json
---

# Bestiaire

Étiquettes : **[adaptation]** = choix du jeu (ennemi prévu par les scènes ou le plan), **[invention]** = proposition à valider, **[histoire]** / **[roman]** = uniquement pour les faits de la bible (à vérifier). Aucune citation du roman n'est reproduite. Toutes les valeurs chiffrées sont des **[invention]** à calibrer dans les `balance.md` par chapitre.

## 1. Hypothèses d'équilibrage [invention]
- Héros niveau L (approximation) : PV ≈ 30 + 14 L ; Attaque ≈ 8 + 3 L ; Défense ≈ 4 + 2 L. Dégâts ≈ `max(1, atk − def)` ±10 % (facteur k du plan à fixer).
- Combats communs de 3 à 6 tours, boss de 8 à 12 tours (`combat-plan.md` §1).
- Statuts utilisés (plan §2) : Étourdi, Saigné, Empoisonné, Endormi, Enflammé, Courage. Aucun usage d'Endormi ici (réservé à l'intrigue du somnifère).
- Faiblesses/résistances : types proposés « Tranchant / Contondant / Perforant / Feu / Eau / Étourdi » ; ils n'existent pas encore dans le schéma (informations markdown seulement).
- Le schéma JSON ne porte ni PM, ni niveau, ni faiblesses, ni phases : ces données vivent dans ce document et dans les fiches `factory/rpg/enemies/<id>.md`.

## 2. Courbe de niveau (rappel de l'overview §4)
| Chapitre | Entrée → sortie | Pic | Boss / mini-boss |
|---|---|---|---|
| ch1 | 1 → 3 | Embuscade (tutoriel) | — |
| ch2 | 3 → 5 (6) | Tanneries ; Borgne niveau 6 | Borgne de Gênes (facultatif) |
| ch3 | 5 → 7 (9) | Camp d'écorcheurs (niv. 7) | Chef des écorcheurs (facultatif) |
| ch4 | 7 → 11 (12) | Rostang (niv. 11-12) | Rostang des Baux |
| ch5 | 11 → 13 (14) | Aurélien (niv. 13) | Aurélien (2 phases) |

## Chapitre 1 — Marseille, la nuit (niveaux 1 → 3)

| Ennemi (fiche) | Tier | Niv. | Rôle | PV | PM | Att. | Déf. | Agi. | IA (résumé) | Faiblesses / résistances | Statuts infligés | EXP | Deniers | Butin | Scènes | Étiquette |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [Coupe-jarret du port](enemies/coupe_jarret_port.md) `coupe_jarret_port` | base | 1-2 | Tutoriel, attaquant simple | 20 | 0 | 14 | 3 | 5 | Attaque simple sur une cible au hasard ; ne se défend jamais | Faib. : aucune ; rés. : aucune | aucun | 6 | 8 | Potion d'herbes (10 %) | ch1_s3 (2 ×, embuscade tutoriel) | [adaptation] |
| [Rôdeur de port](enemies/rodeur_de_port.md) `rodeur_de_port` | base | 2-3 | Agile, fuyard | 24 | 0 | 16 | 4 | 9 | Attaque simple ; sous 25 % PV, tente de fuir (peut être achevé avant) | Faib. : Feu (torche) ; rés. : aucune | Étourdi (coup de sac, 10 %) | 9 | 12 | Potion d'herbes (10 %) | ch1 : quais et ruelles, rencontres aléatoires éventuelles (placement à valider par `level`) | [invention] |
| [Chien enragé](enemies/chien_enrage.md) `chien_enrage` | base | 2-3 | Rapide, saignement | 18 | 0 | 15 | 2 | 14 | Agit en premier (agi élevée) ; vient par 1 à 2 ; cible le plus faible en PV | Faib. : Feu ; rés. : aucune | Saigné (morsure, 20 %) | 7 | 0 | aucun | ch1 : ruelles du port ; ch2 : rue des tanneurs (rencontres aléatoires éventuelles, placement à valider) | [invention] |

## Chapitre 2 — Ville Basse, Tanneries (niveaux 3 → 5/6)

| Ennemi (fiche) | Tier | Niv. | Rôle | PV | PM | Att. | Déf. | Agi. | IA (résumé) | Faiblesses / résistances | Statuts infligés | EXP | Deniers | Butin | Scènes | Étiquette |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [Chien enragé](enemies/chien_enrage.md) `chien_enrage` | base | 2-3 | Rapide, saignement | 18 | 0 | 15 | 2 | 14 | Agit en premier (agi élevée) ; vient par 1 à 2 ; cible le plus faible en PV | Faib. : Feu ; rés. : aucune | Saigné (morsure, 20 %) | 7 | 0 | aucun | ch1 : ruelles du port ; ch2 : rue des tanneurs (rencontres aléatoires éventuelles, placement à valider) | [invention] |
| [Ruffian des bas-fonds](enemies/ruffian_bas_fonds.md) `ruffian_bas_fonds` | base | 3-4 | Racketteur, nombre | 30 | 0 | 19 | 5 | 7 | Par groupe de trois ; concentre ses coups sur un seul héros ; l'un des trois « vole » quelques deniers s'il touche (rendus à la victoire) | Faib. : aucune ; rés. : aucune | Étourdi (10 %) | 12 | 15 | Potion d'herbes (15 %) | ch2_s2, ch2_s3 (3 ×) | [adaptation] |
| [Fanatique du bûcher](enemies/fanatique_bucher.md) `fanatique_bucher` | base | 4 | Foule exaltée, soutien | 34 | 0 | 20 | 4 | 6 | Combat court, non létal en intention : à 0 PV il s'enfuit | Faib. : Étourdi / illusions de Nedjm ; rés. : aucune | aucun | 15 | 10 | Torche de résine (20 %) | ch2_s4 (2-3 ×, obligatoire) | [adaptation] |
| [Homme de main](enemies/homme_corporation.md) `homme_corporation` | dungeon | 4-5 | Hommes de main des Tanneries, vagues | 40 | 0 | 20 | 7 | 8 | Vagues de 2 à 3 ; attaque simple, passe en défense 1 tour sur 4 | Faib. : aucune ; rés. : aucune | Étourdi (coup de manche, 10 %) | 17 | 20 | Potion d'herbes (15 %) | ch2_s5 (3-4 vagues) | [adaptation] |
| [Contrebandier génois](enemies/contrebandier_genois.md) `contrebandier_genois` | dungeon | 4-5 | Garde d'entrepôt | 44 | 0 | 21 | 8 | 8 | Attaque simple ; accompagné de chiens de garde, appelle l'un d'eux s'il est seul (1 fois) | Faib. : Contondant ; rés. : aucune | aucun | 18 | 25 | Potion d'herbes (15 %) | ch2_s7 (2 ×, annexe), ch2_s8 (aléatoire, annexe) | [adaptation] |
| [Chien de garde](enemies/chien_de_garde.md) `chien_de_garde` | dungeon | 4-5 | Rapide, saignement | 28 | 0 | 21 | 3 | 15 | Accompagne les contrebandiers ; agit en premier ; cible un héros déjà blessé | Faib. : Feu ; rés. : aucune | Saigné (30 %) | 14 | 0 | aucun | ch2_s7, ch2_s8 (annexe) | [adaptation] |
| [Mercenaire génois](enemies/mercenaire_genois.md) `mercenaire_genois` | dungeon | 5-6 | Bruiser, défense haute | 52 | 0 | 24 | 12 | 6 | Une fois sur trois, se met en garde (défense ×2 jusqu'à son prochain tour) ; escorte le Borgne | Faib. : Contondant, Étourdi ; rés. : Tranchant (cotte de mailles) | aucun | 26 | 35 | aucun | ch2_s8 (aléatoire, annexe), ch2_s9 (2 ×, annexe) | [adaptation] |
| [Le Borgne de Gênes](enemies/borgne_de_genes.md) `borgne_de_genes` | mini_boss | 6 | Mini-boss facultatif, hache | 190 | 0 | 30 | 12 | 9 | Escorté de 2 mercenaires ; cible en priorité le soigneur (Averroès) | Faib. : Étourdi ; rés. : aucune | Saigné (coup de hache, 25 %) | 120 | 150 | Parchemin scellé (100 %) | ch2_s9 (annexe, niveau 6 conseillé) | [adaptation] |

## Chapitre 3 — Routes de Provence (niveaux 5 → 7/9)

| Ennemi (fiche) | Tier | Niv. | Rôle | PV | PM | Att. | Déf. | Agi. | IA (résumé) | Faiblesses / résistances | Statuts infligés | EXP | Deniers | Butin | Scènes | Étiquette |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [Loup de garrigue](enemies/loup_garrigue.md) `loup_garrigue` | base | 5-6 | Meute rapide, faible défense | 34 | 0 | 26 | 5 | 18 | Meute de 2 à 4 ; attaque rapide ; hurle (1 fois) pour appeler un loup supplémentaire | Faib. : Feu ; rés. : aucune | Saigné (25 %) | 20 | 0 | Peau de loup (30 %) | ch3_s2 (aléatoire, route de Provence) | [adaptation] |
| [Sanglier de garrigue](enemies/sanglier_garrigue.md) `sanglier_garrigue` | dungeon | 6 | Bête robuste, charge | 78 | 0 | 32 | 10 | 8 | Seul ; annonce sa charge (« Le sanglier baisse la tête ! ») puis frappe ×1,5 au tour suivant ; esquivable en se mettant en garde | Faib. : Perforant (flèches) ; rés. : aucune | Étourdi (charge, 15 %) | 34 | 0 | Viande de sanglier (50 %) | ch3_s2 (aléatoire) | [adaptation] |
| [Pillard de route](enemies/pillard_de_route.md) `pillard_de_route` | base | 5-6 | Voleur de grand chemin | 42 | 0 | 27 | 8 | 10 | Attaque simple ; 1 fois par combat, tente de dérober un objet (rendu s'il est vaincu avant de fuir) | Faib. : aucune ; rés. : aucune | Étourdi (coup bas, 10 %) | 24 | 30 | Potion d'herbes (20 %) | ch3_s2 (aléatoire), ch3_s3 (abords de l'auberge, éventuel) | [invention] |
| [Écorcheur](enemies/ecorcheur.md) `ecorcheur` | base | 6-7 | Bandit de base, camp | 50 | 0 | 29 | 10 | 10 | Attaque simple ; sous 25 % PV, 50 % de chances de fuir ; protège l'archer allié | Faib. : aucune ; rés. : aucune | Saigné (15 %) | 30 | 36 | Potion d'herbes (20 %) | ch3_s4 (2-3 vagues), ch3_s2 (aléatoire) | [adaptation] |
| [Écorcheur archer](enemies/ecorcheur_archer.md) `ecorcheur_archer` | base | 6-7 | Distance, fragile | 36 | 0 | 31 | 6 | 14 | Tire depuis l'arrière-ligne, cible le héros le moins défendu ; en mêlée il recule d'abord (perd un tour) | Faib. : Corps à corps ; rés. : aucune | Empoisonné (flèche, 20 %) | 32 | 36 | Flèche empoisonnée (25 %) | ch3_s4 (vagues 2-3) | [invention] |
| [Chef des écorcheurs](enemies/chef_ecorcheurs.md) `chef_ecorcheurs` | mini_boss | 8 | Mini-boss facultatif (« Maître de la route ») | 320 | 0 | 38 | 15 | 11 | Phase 1 : duel au corps à corps | Faib. : Étourdi ; rés. : aucune | Saigné (30 %), Étourdi (pommeau, 15 %) | 220 | 300 | Gantelets cloutés (équipement, 100 %) | ch3_s5 (facultatif, camp d'écorcheurs, niveau 7 conseillé) | [adaptation] |

## Chapitre 4 — Château des Baux (niveaux 7 → 11/12)

| Ennemi (fiche) | Tier | Niv. | Rôle | PV | PM | Att. | Déf. | Agi. | IA (résumé) | Faiblesses / résistances | Statuts infligés | EXP | Deniers | Butin | Scènes | Étiquette |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [Garde des Baux](enemies/garde_des_baux.md) `garde_des_baux` | dungeon | 8-9 | Soldat du château, tank | 72 | 0 | 36 | 18 | 9 | Attaque simple ; se met en garde (défense ×1,5) quand un allié tombe ; donne l'alerte (appel de renfort) s'il est seul, 1 fois | Faib. : Contondant ; rés. : Tranchant | aucun | 48 | 55 | aucun | ch4_s1, s3, s6, s7 (patrouilles), ch4_s9 (2 ×, phase 1 de Rostang) | [adaptation] |
| [Archer des Baux](enemies/archer_des_baux.md) `archer_des_baux` | dungeon | 8-9 | Distance, dégâts élevés | 54 | 0 | 40 | 10 | 15 | Tire depuis l'arrière-ligne ; vise le soigneur si Averroès est actif, sinon le plus faible en PV | Faib. : Corps à corps ; rés. : aucune | aucun | 52 | 55 | aucun | ch4_s6 (étages), ch4_s7, ch4_s10 (remparts) | [invention] |
| [Sergent des Baux](enemies/sergent_des_baux.md) `sergent_des_baux` | dungeon | 9-10 | Chef d'escouade, buff | 120 | 0 | 44 | 20 | 11 | Tour 1 : cri (Courage, +atk) sur l'escouade ; appelle un garde supplémentaire sous 50 % PV (1 fois) ; cible Hugues ou le tank en priorité | Faib. : Étourdi ; rés. : aucune | Étourdi (bouclier, 15 %) | 90 | 100 | Potion d'herbes (30 %) | ch4_s6, ch4_s7, ch4_s10 (1 par zone au plus) | [invention] |
| [Pilleur d'incendie](enemies/pilleur_d_incendie.md) `pilleur_d_incendie` | dungeon | 10-11 | Enflammé, pression de temps | 66 | 0 | 42 | 12 | 14 | Profite du chaos de l'incendie : lance une torche (enflammé) sur toute l'équipe tous les 3 tours ; priorité à l'élimination avant la fin du compte à rebours | Faib. : Eau ; rés. : aucune | Enflammé (torche, 35 %) | 62 | 60 | Résine inflammable (30 %) | ch4_s7 (poudrière, geôles, incendie minuté) | [adaptation] |
| [Champion archer des Baux](enemies/champion_archer_baux.md) `champion_archer_baux` | mini_boss | 10 | Duel d'archerie | 210 | 0 | 50 | 14 | 20 | Alterne tir précis (×1,5, annoncé) et tir rapide (2 flèches) ; recule d'une ligne tous les 4 tours | Faib. : Corps à corps (esquive moindre de près) ; rés. : aucune | Saigné (flèche barbelée, 20 %) | 150 | 120 | Carquois de champion (100 %) | ch4_s4 (concours d'archerie, duel avec Locksley) | [invention] |
| [Rostang des Baux](enemies/rostang_des_baux.md) `rostang_des_baux` | boss | 12 | Boss du jeu (sommet de difficulté), 3 phases | 480 | 0 | 56 | 24 | 16 | Boss : fuite impossible | Faib. : Étourdi (phase 2), Eau (phase 3) ; rés. : aucune | Étourdi (charge, 20 %), Enflammé (phase 3, 30 %) | 900 | 500 | Gantelet des Baux (équipement, 100 %) | ch4_s9 (donjon) | [adaptation] |

## Chapitre 5 — La vérité de Marseille (niveaux 11 → 13/14)

| Ennemi (fiche) | Tier | Niv. | Rôle | PV | PM | Att. | Déf. | Agi. | IA (résumé) | Faiblesses / résistances | Statuts infligés | EXP | Deniers | Butin | Scènes | Étiquette |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [Homme de main aguerri](enemies/homme_corporation_aguerri.md) `homme_corporation_aguerri` | dungeon | 11-12 | Bruiser, vagues finales | 88 | 0 | 42 | 22 | 13 | Variante endurcie de l'Homme de main ; vagues de 2 à 3 ; se met en garde 1 tour sur 4 ; protège Aurélien | Faib. : Contondant ; rés. : aucune | Étourdi (10 %) | 70 | 70 | Potion d'herbes (30 %) | ch5_s4 (2-3 vagues), ch5_s6 (escorte en phase 1, vagues en phase 2) | [invention] |
| [Bravo des Tanneries](enemies/bravo_des_tanneries.md) `bravo_des_tanneries` | dungeon | 11-12 | Tirailleur agile, lame | 80 | 0 | 44 | 16 | 18 | Frappe puis esquive (agi élevée) ; cible les héros fragiles (archère, soigneur) ; coordonne une embuscade en début de combat (tour d'avance) | Faib. : Étourdi ; rés. : aucune | Saigné (lame, 25 %) | 75 | 80 | Résine inflammable (15 %) | ch5_s3 (embuscade éventuelle), ch5_s4 (vague 2-3) | [invention] |
| [Aurélien](enemies/aurelien.md) `aurelien` | boss | 13 | Boss final, 2 phases | 420 | 20 | 50 | 22 | 12 | Boss : fuite impossible, pas de défaite définitive (retour avant la scène) | Faib. : Étourdi (phase 2) ; rés. : aucune | Saigné (couteau à écharner, 25 %) | 800 | 400 | Sceau du syndic (100 %) | ch5_s6 (confrontation, Tanneries) | [adaptation] |

## 3. Boss : phases
### Chef des écorcheurs (`chef_ecorcheurs`, niv. 8)
- Phase 1 (100-50 %) : duel, coup puissant tous les 3 tours.
- Phase 2 (< 50 %) : 2 écorcheurs en renfort, atk +15 %.

### Rostang des Baux (`rostang_des_baux`, niv. 12)
- Phase 1 (100-66 %) « Chevauchée » : charge (×1,5, annoncée), soutenu par 2 gardes des Baux ; Guilhem seul au début, Anna arrive en fin de phase.
- Phase 2 (66-33 %) « Duel au corps à corps » : défense ↓, coups enchaînés ×2 ; fenêtre d'Étourdi.
- Phase 3 (< 33 %) « Rage dans les flammes » : incendie minuté (compteur de tours visible), atk +20 %, Enflammé ; fin du compte à rebours = défaite.

### Aurélien (`aurelien`, niv. 13)
- Phase 1 (100-50 %) : avec 2 hommes de main aguerris ; attaques au couteau à écharner. À 50 % PV, il rappelle ses hommes (cri, cloche d'alarme, brève cinématique).
- Phase 2 (< 50 %) : vagues d'hommes de main aguerris, puis Aurélien seul, vulnérable (déf −30 %, fenêtre d'Étourdi) ; à 0 PV il cède (aveux), sans mort au combat.

## 4. Objets de butin à créer [invention]
`torche_de_resine`, `peau_de_loup`, `viande_de_sanglier`, `fleche_empoisonnee`, `resine_inflammable`, `gantelets_cloutes`, `carquois_de_champion`, `gantelet_des_baux`, `sceau_du_syndic`. Existants : `potion_d_herbes`, `parchemin_scelle`.

## 5. Modifications des données
- Créés : 18 fichiers `data/enemies/` (dont `aurelien.json`) ; mis à jour (stats remplies) : les 7 fichiers existants ; `commanditaire_final.json` supprimé, remplacé par `aurelien.json`. Total : 25 ennemis.
- `ecorcheur.json` : chapitre corrigé ch4 → ch3.
- `borgne_de_genes.json` : comportement aligné sur ch2_s9 (il se rend, plus de fuite à la nage).

## 6. Points ouverts
1. **Phases de Rostang** : la scène ch4_s9 prévoit 3 phases (chevauchée, duel, rage), `combat-plan.md` en prévoit 2 (bascule à 50 %). Le bestiaire suit la scène ; `combat-plan.md` n'a pas été modifié.
2. **`homme_corporation` en ch5** : ch5_s4/ch5_s6 citent `enemy_homme_corporation` ; on propose la variante `homme_corporation_aguerri` (le schéma n'a pas de mise à l'échelle par chapitre). À valider ou à retoucher dans les scènes.
3. **`commanditaire_final.json` remplacé par `aurelien.json`** : cohérent avec la bible (Aurélien = boss de ch5, décision du 2026-12-15) ; références restantes à nettoyer dans `factory/scenes/ch5/index.md`, `factory/story/general/registry.md` et `combat-plan.md` (non modifiés).
4. **Champion archer des Baux** : combat ou mini-jeu d'archerie en ch4_s4 ? Sa présence comme ennemi est une [invention].
5. **Placement des rencontres aléatoires** (rôdeur de port, chien enragé, pillard de route, bravo des Tanneries) : à confirmer avec `level`.
6. **Facteur de dégâts k**, courbe d'EXP et niveaux des héros : hypothèses du §1 à calibrer ; les EXP/deniers sont indicatifs.
7. **Types de dégâts et faiblesses** (Tranchant, Contondant, Perforant, Feu, Eau) : absents du schéma (non modifié) ; à décider avant l'implémentation.
8. **Objets de butin** du §4 à créer dans `data/items/`.
9. **Fuite** autorisée contre le Borgne, le chef des écorcheurs et le champion archer ? (question déjà ouverte dans `combat-plan.md`).
10. Faits de la bible concernant Rostang, Hugues des Baux et Aurélien : [roman, à vérifier] ; aucune confrontation au livre n'a été faite ici.
