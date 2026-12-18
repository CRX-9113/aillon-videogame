---
status: approved
chapter: ch4
scene: 6
---

# Scène 6 — Les étages et les geôles (`ch4_s6`)

- **Lieu / carte** : `loc_chateau_baux_etages` (exploration), `loc_chateau_baux_geoles` (grille).
- **Compagnons présents** : `guilhem_d_ussel` **seul** (`flag_guilhem_seul`). `bartolomeo` capturé (◐) ; `anna_maria` s'esquive par les toits puis rejoint A. Les autres hors carte.
- **Objectif joueur** : explorer les étages seul, obtenir `item_cle_donjon`, parler à Hugues de Fer à travers la grille et apprendre où est Roncelin.
- **Déclencheur / condition de sortie** : entrée : après `sv_ch4_apres_capture`, Bartoloméo capturé en cours de scène. Sortie : clé obtenue, cellule repérée ; Guilhem se terre en attendant l'incendie ; bascule vers A + Anna (→ ch4_s7). Pose `flag_bartolomeo_capture`, `flag_cle_donjon_obtenue`.
- **PNJ** : `npc_serviteur_baux` (indications, un valet complice potentiel) ; Hugues de Fer et Bartoloméo en ◐ captifs (parlent à la grille) ; gardes et sergent (combattants).
- **Déroulé** :
  1. Bartoloméo est pris lors d'une fouille (court plan) ; Anna lui fait signe puis s'esquive par les toits (mouvement de `mech_franchissement_anna`, cinématique brève).
  2. `mech_infiltration_solo` : Guilhem seul, tenue de ménestrel ; patrouilles de gardes, cônes de vue, caches (tentures, tonneaux), repli possible vers la salle d'armes.
  3. Le bonus `flag_spectacle_reussi` rend les gardes plus indulgents (dialogue de bluff plus facile ; un garde laisse passer).
  4. Combats évitables : `enemy_garde_des_baux`, `enemy_archer_des_baux` ; l'élite `enemy_sergent_des_baux` garde le corps de garde et détient `item_cle_donjon`.
  5. Descente vers les geôles : à une grille, Hugues de Fer chuchote que Roncelin est au donjon, sous bonne garde → `clue_cellule_roncelin` introduit. Bartoloméo glisse un mot depuis sa cellule.
  6. Guilhem remonte, cache la clé ; il entend au loin le château s'agiter : il doit attendre un signe.
- **Combat** : `enemy_garde_des_baux` (×1-2), `enemy_archer_des_baux` (×1), `enemy_sergent_des_baux` (élite, clé). Évitables en partie par la discrétion. Enseignement : gestion des ressources en solo (PV/PM, objets, fuite possible).
- **Indices / objets gagnés** : introduit `clue_cellule_roncelin` ; objet `item_cle_donjon` (sur le sergent ou par vol discret) ; butin de combat (or, soins).
- **Dialogues-ébauche** :
  - Garde : « Halte, ménestrel ! Que fais-tu ici ? »
  - Guilhem : « Je cherche la cuisine, messire. J'ai perdu mon chemin. »
  - Hugues de Fer (grille, bas) : « Roncelin est dans le donjon. Il y a une clé. »
  - Bartoloméo : « Ne t'inquiète pas pour moi, garçon. »
  - Système : « Guilhem est seul. Les alliés ne peuvent pas aider. »
- **Système** : choix OUI/NON : « Éviter le combat et se cacher ? » ; point de repli ; pas de sauvegarde (le dernier est `sv_ch4_apres_capture`). Message : « Clé du donjon obtenue. »
- **Ambiance sonore** : goutte à goutte, chaînes, pas de ronde, murmures étouffés derrière la grille ; stinger d'alerte (repéré) et stinger de soulagement à l'esquive. Transition : coupure de la cinématique, le silence s'installe.
- **Ambiance musicale** *[invention]* : thème de l'infiltration (~72 bpm), basse de luth pincée, vielle seule et pizzicato chiptune, caisse claire étouffée ; émotion : solitude et vigilance. Boucle de 32 mesures avec sur-couche percussive si un garde est alerté ; retour à la boucle calme à la fuite.
- **Points ouverts** :
  - Combats évitables : durée et nombre de patrouilles à régler (`level-designer`, `rpg-systems`).
  - Vol discret vs. combat pour la clé : à arbitrer.
  - Anna est-elle contrôlable pendant sa fuite aux toits ? (proposé : non, cinématique).
