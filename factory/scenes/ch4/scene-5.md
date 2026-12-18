---
status: approved
chapter: ch4
scene: 5
---

# Scène 5 — La capture de Hugues de Fer (`ch4_s5`)

- **Lieu / carte** : `loc_chateau_baux_salle_armes` (intérieur).
- **Compagnons présents** : équipe A comme **témoin caché** (`averroes`, `robert_de_locksley`, `nedjm_arslan`) ; `hugues_de_fer` entre en scène (puis ◐ captif).
- **Objectif joueur** : assister à la capture (cinématique `cin_ch4_capture_hugues`) ; garder son sang-froid et ne pas se trahir.
- **Déclencheur / condition de sortie** : entrée : à la suite de la faveur du Sire (ch4_s4), A est convié à la salle d'armes. Sortie : Hugues de Fer emmené ; sauvegarde `sv_ch4_apres_capture` ; bascule vers Guilhem seul (→ ch4_s6). Pose `flag_hugues_fer_capture`.
- **PNJ** : `npc_hugues_des_baux` (accuse, non combattant) ; `npc_baralle` (présente, glaciale) ; gardes (décor).
- **Déroulé** :
  1. Le groupe A est invité à récompenser le vainqueur ; ils attendent dans la salle d'armes (râteliers, haches, bois de lances).
  2. Hugues de Fer, en retrait jusque-là, apparaît à la porte et est reconnu par un garde ; les Baux « ont percé les complicités » [roman].
  3. Les gardes l'encerclent ; Hugues des Baux l'accuse d'avoir « volé » la vicomté à Baralle ; la faveur accordée à Locksley est **retirée** (`clue_faveur_hugues_baux` résolu).
  4. Le joueur peut seulement regarder : aucun combat, pas de choix de rébellion (les commandes sont verrouillées ; message système explicatif).
  5. Hugues de Fer est désarmé et emmené aux geôles ; Hugues des Baux dit : « Les autres ? Cherchez-les. » ; A s'éclipse par une porte de service.
  6. Sauvegarde automatique, puis bascule vers Guilhem.
- **Combat** : aucun. Cinématique `cin_ch4_capture_hugues`.
- **Indices / objets gagnés** : introduit `clue_accusation_vicomte` et `clue_baux_prevenus` (facultatif : « Les Baux savaient que nous venions », cause laissée ouverte) ; résout `clue_revendication_baralle` et `clue_faveur_hugues_baux`. Aucun objet.
- **Dialogues-ébauche** :
  - Garde : « Seigneur ! Cet homme... c'est le chevalier de Marseille ! »
  - Hugues des Baux : « Vous avez volé la vicomté à ma dame. »
  - Hugues de Fer : « Je n'ai volé rien. Le vicomte a été pris. »
  - Baralle : « Emmenez-le. »
  - Système : « Hugues de Fer quitte l'équipe. »
- **Système** : message de verrouillage ; sauvegarde : `sv_ch4_apres_capture` (fin de scène, point de campagne dans le château). Menu : Hugues de Fer passe ◐ captif (non contrôlable, non combattant).
- **Ambiance sonore** : silence tendu, tintement d'armes, pas lourds ; timbales sourdes au moment de la reconnaissance ; fracas de porte ; stinger sec à la capture. Transition : on quitte la fête des lices, les trompettes cessent d'un coup.
- **Ambiance musicale** *[invention]* : d'abord silence, puis timbales lentes (~50 bpm) et cors graves en tenue, thème « Baux » en mode mineur, cordes frottées ; émotion : sidération, trahison. Pas de boucle (cinématique), s'éteint sur un accord suspendu avant la sauvegarde.
- **Points ouverts** :
  - Cause de la découverte (`clue_baux_prevenus`) : laissée ouverte, révélée au ch5.
  - Ordre des événements (accusation par Hugues des Baux) : à confirmer avec le roman.
  - Absence de choix du joueur : acceptable en cinématique ? à valider.
