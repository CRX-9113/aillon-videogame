---
status: proposed
title: Revue — points ouverts des scènes (ch1 à ch5, épilogue, bestiaire)
sources: factory/scenes/ch1/index.md ; factory/scenes/ch2/index.md ; factory/scenes/ch3/index.md ; factory/scenes/ch4/index.md ; factory/scenes/ch5/index.md ; factory/scenes/epilogue/index.md ; factory/rpg/general/bestiaire.md
---

# Revue — points ouverts

Checklist à cocher par l'humain. Points regroupés et dédoublonnés depuis les index de scènes et le bestiaire. Les options marquées **Reco** sont des propositions de l'agent ; rien n'a été tranché.

Légende des sections : **Bloquant** (empêche la suite de la chaîne) · **À trancher** (choix de design) · **À vérifier dans le roman** (faits à confirmer dans le livre ou la bible).

---

## 1. Bloquant

- [ ] **Qui a tué Madeleine**
  - Chapitres / scènes : ch1 (s2, hors-champ), ch4 (s9), ch5 (s2, s6)
  - Question : confirmer Rostang comme meurtrier (décision n°5), encore « en cours de clarification » dans ch1 et ch5.
  - Reco : confirmer Rostang ; si non confirmé, garder Madeleine strictement hors-champ dans les trois chapitres.

- [ ] **Divergence canon / contrat de l'épilogue**
  - Chapitre / scène : épilogue (s1 à s6)
  - Question : `factory/story/epilogue/chapter.md` envoie Bartoloméo et Anna à Rome ; `docs/bible/decisions.md` (canon, 2026-12-15) fait de Bartoloméo l'écuyer de Guilhem et envoie Anna avec Locksley en Angleterre.
  - Reco : aligner le contrat sur le canon (les scènes suivent déjà la décision). Hors périmètre des scènes : à corriger par l'orchestrateur.

- [ ] **Nombre de phases de Rostang des Baux**
  - Chapitre / scène : ch4 (s9) ; bestiaire §3
  - Question : la scène prévoit 3 phases (chevauchée, duel, rage) ; `combat-plan.md` en prévoit 2 (bascule à 50 %). Le bestiaire suit la scène.
  - Reco : garder 3 phases (scène et bestiaire) et mettre `combat-plan.md` à jour.

- [ ] **Ligne d'inventaire et flag d'Anna en ch4**
  - Chapitre / scène : ch4 (s8, s9)
  - Question : `flag_anna_rejoint_guilhem` est posé en s8 au registre, mais le contrat fait arriver Anna en cours de combat en s9.
  - Reco : poser le flag en s9.

- [ ] **Statut des contrats de chapitre**
  - Chapitre / scène : ch1 (`chapter.md`), ch4 (`chapter.md`), ch5 (`chapter.md`)
  - Question : les contrats sont `proposed` alors que `state.json` indique `story: approved` pour ch1. Les fiches ont été produites sur cette base.
  - Reco : l'humain confirme l'approbation des contrats ; l'orchestrateur met `state.json` à jour (non fait par les agents).

---

## 2. À trancher

### Structure et périmètre

- [ ] **Nombre de scènes de ch2 (trame + annexe)**
  - Chapitre / scène : ch2 (s1 à s9)
  - Question : 6 scènes de trame + 3 d'annexe (9 fichiers) au lieu de « 5 à 7 » du contrat.
  - Reco : accepter 9 fichiers, l'annexe étant hors trame.

- [ ] **Annexe de ch2 : lien et combat facultatif**
  - Chapitre / scène : ch2 (s7, s9)
  - Question : valider le lien `clue_annexe_sceau_borgne` ; le combat facultatif de s7 n'est pas listé au contrat ; sort du Borgne (capturé).
  - Reco : garder l'annexe, ajouter le combat s7 au contrat, Borgne capturé.

- [ ] **Nombre de combattants actifs**
  - Chapitre / scène : ch2 (s3, s4) ; ch4 (ensemble, dont s10)
  - Question : limiter à 4 combattants actifs avec réserve d'équipe, ou laisser les sept compagnons en combat ?
  - Reco : 4 actifs + réserve ; `rpg-systems` tranche.

- [ ] **Bascule d'équipes et IA d'escorte (ch4)**
  - Chapitre / scène : ch4 (s1, s3, s9, s10)
  - Question : définir la mécanique de bascule des groupes (A/B), l'état de chaque groupe et l'IA d'escorte de Roncelin.
  - Reco : `rpg-systems` et `level-designer` à consulter avant le prototype.

- [ ] **Placement des rencontres aléatoires**
  - Chapitre / scène : ch1 (rôdeur, chien enragé) ; ch2 (rue des tanneurs) ; ch3 (s2, s3) ; ch5 (s3)
  - Question : placement des rencontres aléatoires (rôdeur de port, chien enragé, pillard de route, bravo des Tanneries).
  - Reco : valider avec `level` zone par zone.

### Ennemis et combats

- [ ] **Nom et variante de l'Homme de main en ch5**
  - Chapitre / scène : ch2 (s5), ch5 (s4, s6)
  - Question : ch5 cite `enemy_homme_corporation` alors que le bestiaire propose une variante `homme_corporation_aguerri` (le schéma n'a pas de mise à l'échelle par chapitre). Références à `commanditaire_final` à nettoyer dans `ch5/index.md`, `registry.md` et `combat-plan.md`.
  - Reco : garder `homme_corporation` et ajouter un champ de niveau au schéma ; sinon valider la variante.

- [ ] **Champion archer en ch4_s4**
  - Chapitre / scène : ch4 (s4)
  - Question : le concours se joue en duel de combat contre le champion, ou en mini-jeu d'archerie ?
  - Reco : mini-jeu pour le concours, duel de combat seulement si la défaite de Locksley est retenue.

- [ ] **Fuite autorisée contre les mini-boss facultatifs**
  - Chapitre / scène : ch2 (s9, Borgne) ; ch3 (s5, chef des écorcheurs) ; ch4 (s4, champion)
  - Question : autoriser la fuite ?
  - Reco : fuite autorisée pour le Borgne et le chef des écorcheurs (facultatifs) ; interdite contre le champion (duel).

- [ ] **Boss de ch4 : solo ou duo**
  - Chapitre / scène : ch4 (s9)
  - Question : Rostang est affronté par Guilhem seul ou avec Anna ?
  - Reco : duo (Guilhem + Anna) comme prévu par le bestiaire.

- [ ] **Types de dégâts et faiblesses**
  - Chapitre / scène : tous (bestiaire §1, §6.7)
  - Question : les types Tranchant, Contondant, Perforant, Feu, Eau, Étourdi n'existent pas dans le schéma JSON.
  - Reco : décider et ajouter un champ `weaknesses` au schéma avant l'implémentation.

- [ ] **Niveau 3 en fin de ch1 et courbe d'EXP**
  - Chapitre / scène : ch1 (s3, s6)
  - Question : un seul combat (12 EXP) en fin de chapitre ; ajuster la courbe ou ajouter des EXP de quête ?
  - Reco : ajouter des EXP de quête (`rpg`).

- [ ] **Facteur k, courbe d'EXP et prix**
  - Chapitre / scène : tous (bestiaire §1, §6.6) ; ch2 (prix, niveau, deniers) ; ch5 (s7, récompense ≈ 300)
  - Question : valeurs indicatives à calibrer dans les `balance.md`.
  - Reco : calibrer après un premier prototype de combat.

- [ ] **Objets de butin et récompenses à créer**
  - Chapitre / scène : bestiaire §4 ; ch4 (concours, coffre, boss) ; ch2 (s1 à s9)
  - Question : valider la liste (`torche_de_resine`, `peau_de_loup`, `gantelet_des_baux`, etc.) ; définir la récompense du concours, le soin du coffre et le butin de boss.
  - Reco : valider la liste du bestiaire ; récompense de concours = flèche spéciale.

- [ ] **Mini-jeux (spectacle, archerie, dosage) et minuteur indulgent**
  - Chapitre / scène : ch4 (s3, s4, s7) ; épilogue (s3, mini-jeu de rythme)
  - Question : formes à fixer par `rpg-systems`.
  - Reco : mini-jeux facultatifs ; minuteur indulgent en ch4_s7.

### Données et registre

- [ ] **Ids audio (`bgm_*`) et pistes non au registre**
  - Chapitre / scène : ch2 (toutes), ch3, ch4, ch5, épilogue
  - Question : les noms de pistes sont des propositions [invention], sans ids au registre. Pistes de combat (route, camp) à ajouter ; motifs (Baux, A, B, cavalcade) à harmoniser.
  - Reco : créer les ids au registre si un agent audio les reprend ; sinon retirer les ids.

- [ ] **Mécanique `mech_analyse_averroes`**
  - Chapitre / scène : ch2 (s5)
  - Question : citée par le contrat, absente du registre.
  - Reco : l'ajouter au registre ou la retirer du contrat.

- [ ] **Données existantes à corriger (ch2)**
  - Chapitre / scène : ch2 (`joins` de Locksley, Bartoloméo, Anna, Nedjm ; `learned_at` de `vol_a_la_tire` ; comportement de `borgne_de_genes`)
  - Question : écarts entre `data/` et les scènes (non modifiés).
  - Reco : aligner les données sur les scènes.

- [ ] **Items d'entrée de ch4 sans usage**
  - Chapitre / scène : ch4 (état d'entrée)
  - Question : `item_cle_atelier_madeleine` et `item_cle_du_viguier` sont listés à l'entrée sans servir à aucune scène.
  - Reco : les retirer de l'état d'entrée.

- [ ] **Synchronisation de `chapter.md` et de `state.json`**
  - Chapitre / scène : ch1 (`state.json` non modifié)
  - Question : `state.json` doit être mis à jour par l'orchestrateur.
  - Reco : mise à jour après validation des contrats (voir bloquant « Statut »).

### Sauvegardes

- [ ] **Politique de sauvegarde**
  - Chapitre / scène : ch1 (s1 à s5) ; ch3 (s1, s2, s4, s5) ; épilogue (s2, sauvegarde libre de la taverne)
  - Question : seules les sauvegardes `sv_*` sont prévues ; faut-il d'autres points sûrs (avant s6 de ch1, sauvegarde libre hors `sv_*`, id de taverne en épilogue) ?
  - Reco : ajouter des sauvegardes aux points de repos (auberge, village, taverne) ; demander un id `sv_epilogue_taverne` au registre.

### Scénario et dialogues

- [ ] **Texte du garde de la maison de plaisir (ch1)**
  - Chapitre / scène : ch1 (s2)
  - Question : « enlèvement » adapté en « attaque de la maison de plaisir ». Formulation à valider.
  - Reco : garder l'adaptation, étiquetée [adaptation].

- [ ] **Phrases ajoutées [invention] en ch1**
  - Chapitre / scène : ch1 (s1, s2, s5, s6)
  - Question : badaud, répliques de Hugues et Averroès sur le commanditaire, Constance.
  - Reco : valider ou retirer les phrases ajoutées ; les dialogues canon de `chapitres.md` §7 restent inchangés.

- [ ] **Porte du cabinet (registre des portes)**
  - Chapitre / scène : ch1 (s6) ; ch5 (s5)
  - Question : ne pas expliquer la porte avant ch5_s5.
  - Reco : confirmer ; rien n'est expliqué avant ch5_s5.

- [ ] **Mention de la maladie de Hugues des Baux**
  - Chapitre / scène : ch2 (absente) ; ch3 (rumeurs en s3)
  - Question : absente en ch2 (rumeurs seulement en ch3_s2) ; le plan « médecin » s'en passe.
  - Reco : garder l'absence en ch2.

- [ ] **Plans énoncés devant Aurélien et le guide**
  - Chapitre / scène : ch2 (s6)
  - Question : validation humaine des plans énoncés devant Aurélien et le guide.
  - Reco : valider tel quel (intention de conception).

- [ ] **Origine des hommes de main (ch2)**
  - Chapitre / scène : ch2 (s5)
  - Question : non expliquée ; liens avec Aurélien réservés au ch5.
  - Reco : laisser pour ch5.

- [ ] **Lettre des saltimbanques (« Deo gratias »)**
  - Chapitre / scène : ch2 (s3)
  - Question : formulation ambiguë [invention], à valider ou simplifier.
  - Reco : simplifier.

- [ ] **Hugues des Baux en ch3 : rôle**
  - Chapitre / scène : ch3 (s6, s7) ; ch4 (s10)
  - Question : serviteur, pèlerin isolé, ou simple retrait ? Fixé sur « en retrait » ; motif « trop connu » [invention].
  - Reco : garder « en retrait ».

- [ ] **Prix des déguisements**
  - Chapitre / scène : ch3 (s6)
  - Question : « environ 120 deniers » par costume ou pour le lot ?
  - Reco : pour le lot (avance de Hugues garantie), à trancher par `rpg-systems`.

- [ ] **Camp d'écorcheurs : facultatif ou non**
  - Chapitre / scène : ch3 (s4, s5)
  - Question : le contrat rend palissade et coffre obligatoires ; seul le chef est facultatif (bible : « facultatif mais conseillé »).
  - Reco : palissade et coffre obligatoires, chef facultatif.

- [ ] **Figuration de Constance à la porte**
  - Chapitre / scène : ch3 (s1)
  - Question : hors contrat, à valider.
  - Reco : garder en figuration silencieuse, ou retirer.

- [ ] **Biographie d'Averroès (réplique robe de cour)**
  - Chapitre / scène : ch3 (s6)
  - Question : non canon.
  - Reco : retirer ou vérifier (voir section 3).

- [ ] **Forme du jugement (ch5)**
  - Chapitre / scène : ch5 (s7)
  - Question : forme du jugement sur le port à définir.
  - Reco : jugement public sobre, hors-champ de l'exécution (cinématique `cin_ch5_pendaison`).

- [ ] **Révélation à Constance (ch5)**
  - Chapitre / scène : ch5 (s2)
  - Question : mode de la révélation à Constance.
  - Reco : révélation directe par Roncelin, sans témoin.

- [ ] **Absence d'Aurélien en ch5_s4 et nombre de vagues**
  - Chapitre / scène : ch5 (s4, s6)
  - Question : Aurélien absent en s4 ; nombre de vagues (2-3 en s4, escorte puis vagues en s6).
  - Reco : valider le découpage du bestiaire.

- [ ] **Disposition de l'annexe ch2 (rouverte en ch5)**
  - Chapitre / scène : ch2 (annexe) ; ch5 (s3, s4)
  - Question : la disposition de l'annexe de ch2 est rouverte en ch5.
  - Reco : garder l'annexe telle que définie en ch2.

- [ ] **Itinéraire de Locksley et d'Anna**
  - Chapitre / scène : épilogue (s5, s6)
  - Question : Toulouse puis Angleterre, ou Angleterre directement ?
  - Reco : suivre `decisions.md` (Anna et Locksley vers l'Angleterre) ; confirmer.

- [ ] **Devenir d'Averroès et de Nedjm**
  - Chapitre / scène : épilogue (s5)
  - Question : « à définir » dans le contrat ; laissé ouvert dans les dialogues.
  - Reco : une phrase de dénouement en s5.

- [ ] **Lettre cachetée d'Anna**
  - Chapitre / scène : épilogue (s5)
  - Question : ajout ambigu entretenant le doute « espions d'Innocent III » [adaptation].
  - Reco : valider ou retirer.

- [ ] **Réplique cosmétique liée à `flag_choix_conscience_vu`**
  - Chapitre / scène : épilogue (s1)
  - Question : formulation à valider par `dialogues`.
  - Reco : valider.

- [ ] **Ton de Roncelin**
  - Chapitre / scène : épilogue (s6)
  - Question : ton faible et reconnaissant ; durée du siège (1209) volontairement non citée.
  - Reco : ne pas citer la date.

- [ ] **Mission des saltimbanques non résolue**
  - Chapitre / scène : ch2 (s3) ; épilogue (s5)
  - Question : `clue_mission_saltimbanques` reste sans résolution.
  - Reco : accepter le doute ou prévoir une résolution.

- [ ] **Diagnostic du Sire**
  - Chapitre / scène : ch4 (s2)
  - Question : « mal de langueur » proposé, sans prétention historique.
  - Reco : garder.

---

## 3. À vérifier dans le roman

- [ ] **Source faible du dénouement (ch5)**
  - Chapitre / scène : ch5 (s6, s7) ; mobile d'Aurélien [adaptation]
  - Question : le dénouement repose sur Wikipédia FR et un blog ; le livre prime.
  - Reco : vérifier dans le roman avant validation.

- [ ] **Parenté Madeleine / Constance**
  - Chapitre / scène : ch1 (s5)
  - Question : sources divergentes.
  - Reco : vérifier dans le roman.

- [ ] **Relation Rostang / Guilhem à Toulouse ; lieu du bateleur ; mission des saltimbanques**
  - Chapitre / scène : ch2 (s3, s4) ; épilogue (s6)
  - Question : [roman, à vérifier].
  - Reco : vérifier ; sinon reformuler.

- [ ] **Identité d'emprunt de Guilhem**
  - Chapitre / scène : ch3 (s3, s6)
  - Question : nature à vérifier.
  - Reco : vérifier.

- [ ] **Poudre noire en 1198 (« feu persan »)**
  - Chapitre / scène : ch3 (s4) ; ch4 (s7)
  - Question : anachronisme possible [histoire].
  - Reco : vérifier ; garder la présentation « feu persan » si douteux.

- [ ] **Biographie d'Averroès**
  - Chapitre / scène : ch3 (s6)
  - Question : réplique robe de cour non canon.
  - Reco : vérifier ou retirer.

- [ ] **Issue du concours, rôle de Baralle, sort de Hugues des Baux et de Baralle**
  - Chapitre / scène : ch4 (s4, s5, s9)
  - Question : [roman, à vérifier].
  - Reco : vérifier.

- [ ] **Faits de la bible sur Rostang, Hugues des Baux et Aurélien**
  - Chapitre / scène : ch4 (s9) ; ch5 (s6) ; bestiaire §6.10
  - Question : aucune confrontation au livre n'a été faite.
  - Reco : vérifier avant validation.

- [ ] **Terme « syndic » en 1198**
  - Chapitre / scène : ch5 (s6, objet « sceau du syndic »)
  - Question : anachronisme possible [histoire].
  - Reco : vérifier ; remplacer si nécessaire.

- [ ] **Clin d'œil à *Paris, 1199***
  - Chapitre / scène : épilogue (s3)
  - Question : nom du titre à l'écran [roman, à vérifier].
  - Reco : vérifier.

- [ ] **Guilhem et Locksley à Toulouse**
  - Chapitre / scène : épilogue (s6)
  - Question : non confirmé par le livre.
  - Reco : vérifier.

