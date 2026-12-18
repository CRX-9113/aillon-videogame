---
status: approved
chapter: ch4
scene: 7
---

# Scène 7 — L'incendie (`ch4_s7`)

- **Lieu / carte** : `loc_chateau_baux_poudriere`, puis `loc_chateau_baux_geoles`.
- **Compagnons présents** : équipe A : `nedjm_arslan` (vedette de l'énigme), `averroes`, `robert_de_locksley` (couverture depuis les murs) ; `anna_maria` les rejoint (ouvre un passage, `mech_franchissement_anna`). Hugues de Fer et Bartoloméo captifs, libérés en fin de scène.
- **Objectif joueur** : poser la charge dans la poudrière (énigme de dosage et de mèche), l'allumer à temps, puis ouvrir les geôles dans le chaos.
- **Déclencheur / condition de sortie** : entrée : bascule sur A + Anna après ch4_s6. Sortie : incendie déclenché, Hugues de Fer et Bartoloméo libres ; bascule vers Guilhem (→ ch4_s8). Pose `flag_incendie_declenche`, `flag_hugues_bartolomeo_liberes`.
- **PNJ** : aucun PNJ nommé ; gardes en panique (combattants).
- **Déroulé** :
  1. Retrouvailles d'Anna et de l'équipe A, échange rapide : plan, rôles ; usage de `clue_plan_geoles` : le plan situe la poudrière sous les geôles.
  2. Accès à la poudrière : Anna franchit un passage étroit et ouvre une porte de l'intérieur.
  3. `mech_incendie_minuteur` : énigme de dosage (quelle part de `item_poudre_noire` par tonneau), choix de `item_meche_lente` (longueur) ; minuteur indulgent (essais illimités, le temps ne punit pas durement). Nedjm explique sa poudre ; `clue_secret_nedjm_poudre` résolu.
  4. Pression : vagues courtes de `enemy_garde_des_baux` ; Locksley couvre depuis les murs, Averroès soigne, Nedjm règle la charge.
  5. Allumage : le groupe sort ; `cin_ch4_incendie` : explosions, flammes, poutres.
  6. Dans les geôles : les explosions ont ouvert les cellules ; Anna et Averroès libèrent Hugues de Fer et Bartoloméo (Locksley couvre).
- **Combat** : vagues de `enemy_garde_des_baux` (2-3 vagues de 2) pendant l'énigme. Enseignement : coordination Nedjm / Averroès sous minuteur.
- **Indices / objets gagnés** : résout `clue_plan_geoles`, `clue_secret_nedjm_poudre` ; objet `item_meche_lente` (**à créer**) ; consommation partielle de `item_poudre_noire` et `item_feu_persan`.
- **Dialogues-ébauche** :
  - Nedjm : « Trop de poudre et tout le château saute. Trop peu, rien. »
  - Averroès : « Dosez, mon ami. Nous gardons le reste. »
  - Locksley : « Je tiens les murs. Faites vite. »
  - Anna : « Par ici ! Le passage est étroit. »
  - Hugues de Fer : « Je savais que vous viendriez. »
  - Système : « La mèche est allumée. Quittez la poudrière ! »
- **Système** : `mech_poudre_exploration` **interdite** dans la bibliothèque et l'armurerie de bois (lieux inflammables) : message bloquant s'il est tenté. Choix OUI/NON : « Allumer maintenant ? ». Pas de sauvegarde (le château en feu rend la sauvegarde impossible ici). Hugues de Fer reste hors équipe jusqu'à ch4_s10.
- **Ambiance sonore** : poudre qui coule, mèche qui crépite, tic-tac de minuteur ; explosions sourdes, craquements de poutres, cris, cloche d'alarme ; stinger d'explosion à l'allumage. Transition : de l'infiltration silencieuse à l'action soudaine.
- **Ambiance musicale** *[invention]* : thème A de l'équipe (oud, daf et tambours persans en chiptune), tempo qui monte (~100 → 150 bpm) avec le minuteur ; émotion : urgence, exaltation. Boucle de 16 mesures à tempo croissant ; une explosion de percussions sur `cin_ch4_incendie`, puis réduction au silence avant les geôles.
- **Points ouverts** :
  - Indulgence exacte du minuteur : `rpg-systems`.
  - Quantité de poudre consommée : `rpg-systems`.
  - Rôle de Locksley « en couverture » : pas de contrôle direct ? à arbitrer.
