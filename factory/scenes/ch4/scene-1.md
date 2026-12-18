---
status: approved
chapter: ch4
scene: 1
---

# Scène 1 — L'entrée (`ch4_s1`)

- **Lieu / carte** : `loc_chateau_baux_basse_cour` (extérieur).
- **Compagnons présents** : les six, en deux équipes. A : `averroes`, `robert_de_locksley`, `nedjm_arslan` ; B : `bartolomeo`, `anna_maria`, `guilhem_d_ussel` (ménestrel). `hugues_de_fer` absent de la carte (`flag_hugues_en_retrait`). Tenues : `item_deguisement_medecin`, `item_deguisement_saltimbanque`, `item_deguisement_menestrel` [adaptation].
- **Objectif joueur** : franchir la porte sous identités d'emprunt, apprendre à gérer deux équipes, observer la basse-cour, repérer l'insigne des Baux.
- **Déclencheur / condition de sortie** : entrée : cinématique `cin_ch3_vue_baux` déjà vue (`flag_vue_baux`), `flag_ch3_termine`. Sortie : les deux équipes ont parlé à l'intendant et se séparent ; le joueur est basculé vers l'équipe A (→ ch4_s2). Pose `flag_chateau_entre`, `flag_equipes_separees`.
- **PNJ** : `npc_intendant_baux` (admet médecin et saltimbanques, sans difficulté [roman]) ; `npc_serviteur_baux` (rumeurs : malaise du Sire, concours annoncé aux lices, spectacle ce soir) ; gardes porteurs de l'insigne (décor, non combattants).
- **Déroulé** :
  1. Plan sur la porte du château ; le joueur contrôle d'abord le cortège du médecin (A), à la porte.
  2. Dialogue avec l'intendant : il admet « le médecin » avec empressement (le Sire souffre), puis la troupe de saltimbanques (on a besoin de divertir la cour).
  3. Tutoriel `mech_equipes_separees` / `mech_bascule_equipe` : boîte système expliquant que la bascule est décidée par l'histoire.
  4. Courte exploration libre de la basse-cour (A puis B) : forge, écuries, puits ; 2-3 serviteurs à interroger (concours, spectacle, « la dame Baralle »).
  5. Examen d'un garde : l'insigne cousu est identique à `item_insigne_des_baux` → `clue_insigne_baux_ecorcheur` résolu.
  6. Les équipes se saluent à distance, fiction de n'être pas liées : A vers les appartements, B vers la grande salle.
- **Combat** : aucun. Les gardes sont non combattants à ce stade.
- **Indices / objets gagnés** : résout `clue_insigne_baux_ecorcheur` (les Baux emploient les écorcheurs). Aucun objet. Rien n'est vendu (pas de boutique).
- **Dialogues-ébauche** :
  - Intendant : « Un médecin ? Le Ciel vous envoie. Le Sire souffre. Suivez-moi. »
  - Intendant (aux saltimbanques) : « Des jongleurs ? Bien. Ici, on s'ennuie. »
  - Averroès (bas) : « Ne parlons pas trop, mes amis. »
  - Serviteur : « Le Sire a promis un prix à l'archer. Tout le monde en parle. »
  - Système : « Le groupe se divise en deux équipes. L'histoire décide quand changer d'équipe. »
- **Système** : message de tutoriel équipes ; pas de sauvegarde (le château n'offre un point de sauvegarde qu'à sv_ch4_apres_capture) ; menu Objets verrouillé sur les objets d'infiltration (les tenues ne s'enlèvent pas). Rappel de `mech_deguisement` : chaque PNJ réagit selon la tenue.
- **Ambiance sonore** : basse-cour : sabots, forge au loin, sentinelles, poules ; grincement de la herse (effet d'entrée) ; stinger discret à la découverte de l'insigne. Transition : fondu depuis la vue du rocher (ch3_s7), la musique de route s'arrête net à la porte.
- **Ambiance musicale** *[invention]* : thème des Baux, tempo modéré (~84 bpm), cors graves et cordes pincées (luth) en ostinato, carillon chiptune en contre-chant ; émotion : prudence et tension sourde sous l'apparence cordiale. Boucle de 32 mesures, thème A « Baux » introduit ici ; un motif oud léger pour A, un motif de flûte pour B.
- **Points ouverts** :
  - Le joueur contrôle-t-il A puis B dans cette scène ou seulement A ? (proposé : les deux, courte exploration).
  - Compte exact d'objets d'infiltration à bloquer dans le menu : `rpg-systems`.
  - Nom et apparence de l'intendant : à définir (aucune donnée du roman).
