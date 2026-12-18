---
status: approved
chapter: ch4
scene: 10
---

# Scène 10 — La fuite (`ch4_s10`)

- **Lieu / carte** : `loc_chateau_baux_basse_cour`, puis `loc_chateau_baux_remparts`.
- **Compagnons présents** : les sept : `guilhem_d_ussel`, `averroes`, `robert_de_locksley`, `bartolomeo`, `anna_maria`, `nedjm_arslan`, `hugues_de_fer` (réintègre, `flag_hugues_reintegre`) ; `npc_roncelin` escorté.
- **Objectif joueur** : retrouver tous les compagnons, protéger Roncelin et quitter le château en feu par les remparts.
- **Déclencheur / condition de sortie** : entrée : quittance en poche, retour de Guilhem, Anna et Roncelin. Sortie : le groupe franchit les remparts ; sauvegarde `sv_ch4_fin` ; fin du chapitre (→ ch5_s1). Pose `flag_fuite_chateau_terminee`, `flag_ch4_termine`, `flag_hugues_reintegre`.
- **PNJ** : `npc_roncelin` (escorté, paniqué) ; `npc_baralle` (aperçue de loin, hors scène de dialogue) ; Hugues des Baux hors scène.
- **Déroulé** :
  1. Descente vers la basse-cour : retrouvailles avec les autres équipes (courtes répliques) ; Hugues de Fer reprend sa place (équipement rendu).
  2. Le groupe complet de sept (7) est recomposé : le joueur choisit les 3 à 4 combattants selon le menu habituel ; Roncelin au centre.
  3. Fuite par la basse-cour : combats courts contre `enemy_garde_des_baux` et `enemy_archer_des_baux` ; choix cosmétique d'épargner ou non un garde en fuite.
  4. Montée sur les remparts : tir de Locksley pour couvrir ; Nedjm utilise `item_feu_persan` pour barrer l'escalier ; Anna ouvre une poterne.
  5. Plan large : Baralle regarde la fuite depuis une fenêtre, immobile ; le château brûle.
  6. Descente par la corde ou la poterne ; Roncelin s'évanouit presque de peur ; retour sur le chemin. `clue_plan_infiltration` résolu (le plan a tenu « à peu près »). Sauvegarde.
- **Combat** : `enemy_garde_des_baux`, `enemy_archer_des_baux` (combats courts, 2-3 rencontres). Enseignement : retour du groupe complet, rôles (tank Hugues, soutien Averroès, tir Locksley).
- **Indices / objets gagnés** : résout `clue_plan_infiltration` ; indices ouverts à l'entrée de ch5 : `clue_roncelin_recit_enlevement`, `clue_sceau_corporation`, `clue_baux_prevenus` (facultatif). Butin du château : or (total ~400 + butin). Tenues d'infiltration obsolètes.
- **Dialogues-ébauche** :
  - Hugues de Fer : « Me revoilà. Par où ? »
  - Anna : « Les remparts ! Vite ! »
  - Roncelin : « Ne me laissez pas ici ! »
  - Locksley : « Courez. Je ferme la marche. »
  - Averroès : « Le plan a tenu. À peu près. »
  - Système : « Hugues de Fer rejoint l'équipe. »
- **Système** : message de bascule : « Le groupe est de nouveau réuni. » ; fin de `mech_equipes_separees` ; sauvegarde `sv_ch4_fin` (aucun retour à Marseille). Niveau de sortie : 11 (12 avec le camp du ch3).
- **Ambiance sonore** : incendie, effondrements, cloche d'alarme, cris, pas de course, cordes ; stinger de réussite à la poterne ; vent et silence frais après la sortie. Transition : le thème du boss s'éteint, l'incendie envahit.
- **Ambiance musicale** *[invention]* : reprise accélérée (~160 bpm) de tous les motifs (Baux, oud de A, tarentelle de B, cavalcade) en chiptune, tambours et flûtes ; émotion : soulagement, adrénaline. Boucle de 32 mesures ; fin sur un accord ouvert et un apaisement (luth seul) au moment de la sauvegarde.
- **Points ouverts** :
  - Sort ultérieur de Hugues des Baux et de Baralle : non traité (à vérifier [roman]).
  - Escorte de Roncelin : IA de suivi pendant le combat (`rpg-systems`).
  - Taille de groupe : sept compagnons, combats à 4 max ? à arbitrer (`rpg-systems`).
