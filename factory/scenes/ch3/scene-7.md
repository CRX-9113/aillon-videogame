---
status: approved
chapter: ch3
scene: 7
---

# Scène 7 — Au pied du rocher (`ch3_s7`)

- **Lieu / carte** : `loc_pied_des_baux` (extérieur, petite carte ; vue sur le château). [adaptation]
- **Compagnons présents** : six (`guilhem_d_ussel`, `averroes`, `robert_de_locksley`, `bartolomeo`, `anna_maria`, `nedjm_arslan`) + `hugues_de_fer` qui **quitte l'équipe** en fin de scène.
- **Objectif joueur** : contempler le château, recueillir le plan d'après rumeurs, accepter le retrait de Hugues, vérifier ses préparatifs avant le point de non-retour.
- **Déclencheur / condition de sortie** : entrée : `flag_deguisements_obtenus`, `flag_guide_parti` (zone ouverte depuis le village). Sortie : fin de la scène → `flag_vue_baux`, `flag_hugues_en_retrait`, `flag_ch3_termine` ; `sv_ch3_pied_des_baux` ; passage vers `ch4_s1`.
- **PNJ** : `npc_villageois_etape` (un paysan croisé sur le chemin, reprend les rumeurs) ; `npc_marchand_ambulant` (étal sous la montée, boutique de dernier recours avant le château, décision validée, stock dans `rpg/ch4/balance.md`).
- **Déroulé** :
  1. Arrivée sur le chemin en lacet ; le groupe s'arrête.
  2. Cinématique `cin_ch3_vue_baux` : plan large sur le rocher, le château, le vent ; thème des Baux annoncé.
  3. Le villageois (ou un paysan croisé) donne les rumeurs : château bien défendu, geôles sous la grande salle → `clue_plan_chateau_rumeurs`.
  4. Conseil de dernière heure : Hugues explique qu'il est trop connu (viguier de Marseille) [invention du motif] et s'engage à suivre « en retrait » [roman] ; il reste à distance et peut intervenir si besoin.
  5. Adieux : poignée de main, mots de confiance ; Hugues quitte l'équipe (retiré du menu de groupe) → `flag_hugues_en_retrait`.
  6. Dernier retour possible : le jeu avertit clairement que, passé ce point, on entre dans le château (OUI / NON). Sauvegarde proposée.
  7. Le groupe enfile ses tenues et part vers la montée.
- **Combat** : aucun.
- **Indices / objets gagnés** : `clue_plan_chateau_rumeurs` (ouvert). Objets : aucun nouveau ; les tenues sont équipées d'office pour l'entrée au château (ch4_s1). Hugues peut laisser une dernière bourse ou potion (à décider).
- **Dialogues-ébauche** :
  - **SYSTÈME** : « Devant vous se dresse le rocher des Baux. »
  - **ANNA MARIA** : « C'est… immense. »
  - **LOCKSLEY** : « Un nid d'aigle. Mon genre d'endroit, tiens. »
  - **VILLAGEOIS** : « Le château est solide, et les geôles sont sous la grande salle, dit-on. »
  - **HUGUES** : « Mon visage est connu d'ici aux Baux. Je vous suivrai de loin. »
  - **GUILHEM** : « Garde-nous une porte de sortie, viguier. »
  - **HUGUES** : « Toujours. Soyez prudents. »
  - **SYSTÈME** : « Hugues de Fer quitte l'équipe. » / « Passé ce point, vous ne pourrez plus revenir en arrière. Continuer ? » OUI / NON.
  - **SYSTÈME** : « Chapitre 3 : Sur les routes de Provence — TERMINÉ. Sauvegarder dans le Carnet ? »
- **Système** :
  - `sv_ch3_pied_des_baux` : **dernier retour possible**. Avertissement explicite : achats, repos, retour au village encore autorisés avant d'accepter.
  - Mise à jour du groupe : six compagnons actifs ; Hugues hors équipe jusqu'à `ch4_s10`.
  - Récapitulatif de fin de chapitre (niveau 7-9, or env. 400 libres).
- **Ambiance sonore** : vent fort, corbeaux ou milans, pas sur gravier ; stinger solennel à la révélation du rocher (cors graves), puis silence. Transition avec s6 : le pastoral s'éteint, le vent monte, la musique du village se fond dans le thème des Baux.
- **Ambiance musicale** *[invention]* :
  - Piste « Le Rocher des Baux » : tempo lent (≈ 66 bpm), 4/4 majestueux.
  - Instrumentation chiptune : cors graves en onde pulse large, vielle en bourdon, tambour de timbale sur canal bruit espacé, quelques notes de flûte seule.
  - Émotion : gravité, admiration, appréhension ; pour la scène d'adieu, la mélodie se resserre en un motif d'amitié (Hugues). Boucle de ~16 mesures ; jingle de fin de chapitre de 6 mesures.
- **Points ouverts** :
  - Hugues serviteur ou pèlerin (contrat s3) : à trancher ; ici on garde « en retrait ».
  - Le motif du retrait (« trop connu ») est une invention ; le roman dit seulement « en retrait » [à vérifier].
  - Pas de combat prévu ; si le joueur souhaite un dernier combat d'entraînement, utiliser la carte du monde.
  - `cin_ch3_vue_baux` : durée et cadrage à régler avec `level-designer`.
