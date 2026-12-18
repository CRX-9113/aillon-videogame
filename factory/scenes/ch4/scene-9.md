---
status: approved
chapter: ch4
scene: 9
---

# Scène 9 — Rostang des Baux (`ch4_s9`)

- **Lieu / carte** : `loc_chateau_baux_donjon`.
- **Compagnons présents** : `guilhem_d_ussel` seul au début ; `anna_maria` arrive en cours de combat (duo). `npc_roncelin` escorté, à l'abri en retrait.
- **Objectif joueur** : vaincre Rostang des Baux, boss du château, puis fouiller son coffre.
- **Déclencheur / condition de sortie** : entrée : `sv_ch4_avant_rostang` en poche. Sortie : Rostang vaincu et mort (`cin_ch4_fin_rostang`), quittance prise ; retour vers la basse-cour (→ ch4_s10). Pose `flag_rostang_vaincu`, `flag_rostang_mort`, `flag_quittance_obtenue`, `flag_anna_rejoint_guilhem` (voir Points ouverts).
- **PNJ** : `npc_rostang_des_baux` (cavalier cruel, arrogant) ; `npc_roncelin` (spectateur terrorisé).
- **Déroulé** :
  1. Guilhem entre dans la salle haute du donjon ; Rostang l'attend, en armes : « l'homme à la vielle ».
  2. Face à face : Guilhem reconnaît l'homme qu'il a vu lors du raid ; son témoignage était exact → `clue_temoignage_rostang` résolu. Mention rituelle de Madeleine : « ce qu'il lui a fait » (hors-champ).
  3. Combat de boss en phases (voir Combat) ; Guilhem seul au début.
  4. Après la phase 1, Anna arrive (escalade ou passage étroit) ; pose `flag_anna_rejoint_guilhem` ; duo Guilhem + Anna, `chant_de_vielle` en buff d'équipe.
  5. Fin de la cavalcade : `cin_ch4_fin_rostang`, Rostang tombe (fin du duel ou effondrement du donjon en feu) ; il ne révèle rien sur l'informateur de Marseille.
  6. Coffre de Rostang : `item_quittance_scellee` (sceau : couteau à écharner sur peau tendue) ; Guilhem ne la relie à rien ; `clue_sceau_corporation` introduit.
- **Combat** : `enemy_rostang_des_baux` (boss, **à créer**), éventuellement soutenu par deux `enemy_garde_des_baux` en phase 1. Pic de difficulté du jeu ; phases : chevauchée (charge), duel au corps à corps, rage dans les flammes. Enseignement : synergie Guilhem + Anna, buff de `chant_de_vielle`, gestion de soins. Niveau cible ~10.
- **Indices / objets gagnés** : résout `clue_temoignage_rostang` ; introduit `clue_sceau_corporation` ; objet `item_quittance_scellee` (**à créer**) ; butin de boss (or, équipement : **à créer** par `rpg-systems`).
- **Dialogues-ébauche** :
  - Rostang : « L'homme à la vielle. Je t'attendais. »
  - Guilhem : « C'est bien toi que j'ai vu. Tu l'as enlevé, ce soir-là. »
  - Rostang : « Et alors ? Le monde appartient à ceux qui galopent. »
  - Guilhem (mention rituelle) : « Tu sais ce que tu lui as fait. »
  - Anna : « Je suis là ! Je prends l'aile gauche. »
  - Système : « Rostang des Baux est vaincu. »
- **Système** : message avant le boss : « Un adversaire redoutable. » ; sauvegarde non disponible pendant le combat ; reprise au `sv_ch4_avant_rostang` en cas de défaite. Choix OUI/NON : « Ouvrir le coffre ? ». Fuite impossible pendant le boss. Aucun choix de capture (branche écartée).
- **Ambiance sonore** : feu qui gronde, poutres qui s'effondrent, sabots et armes qui claquent ; tambour de guerre ; stinger de victoire sobre, sans triomphe. Transition : de la gravité de la cellule au tonnerre.
- **Ambiance musicale** *[invention]* : tambour de guerre et sabots chiptune (~144 bpm), cors à l'unisson, basse martelée ; **écho du motif de la cavalcade** du ch1, repris en mineur ; émotion : colère froide, enjeu moral. Boucle de 24 mesures par phase (3 phases, intensité croissante) ; la mort de Rostang se fait en silence, à une seule note de vielle.
- **Points ouverts** :
  - Boss en solo ou en duo : duo recommandé (arrivée d'Anna en fin de phase 1, décision 3).
  - Qui a tué Madeleine : sous réserve de confirmation utilisateur (Rostang, selon la décision n°5) ; seuls ch4_s9, ch5_s2 et ch5_s6 seraient à revoir.
  - Mort de Rostang : tranchée (décision utilisateur du 2026-12-15) ; sans effet sur l'accès à la quittance.
