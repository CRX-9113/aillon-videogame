---
status: approved
chapter: ch3
scene: 4
---

# Scène 4 — Le camp d'écorcheurs (`ch3_s4`)

- **Lieu / carte** : `loc_camp_ecorcheurs` (mini-donjon : abords, palissade, cour du camp, tente de commandement). [adaptation]
- **Compagnons présents** : les sept ; `npc_guide_provence` **resté à l'arrière** (reste au bivouac avec les chevaux, hors de la carte).
- **Objectif joueur** : approcher du camp, franchir la palissade (obligatoire), battre les vagues d'écorcheurs, fouiller la tente de commandement et son coffre.
- **Déclencheur / condition de sortie** : entrée : zone ouverte depuis la carte après `sv_ch3_auberge`. Sortie : coffre ouvert (`item_insigne_des_baux`, `item_bourse_deniers_neufs`) ; la tente peut mener à `ch3_s5` (chef, facultatif) ; retour carte libre. Pose `flag_poudre_revelee`, `flag_palissade_detruite`.
- **PNJ** : aucun PNJ de dialogue ; les écorcheurs sont des ennemis. Le guide parle un instant à l'entrée du camp, avant de rester en arrière.
- **Déroulé** :
  1. Approche dans le sous-bois ; le guide s'arrête : « Je garde les mules. »
  2. Repérage : palissade haute, deux guetteurs, pas de brèche ; Locksley (`mech_tir_exploration`) élimine un guetteur mais l'entrée reste fermée.
  3. Nedjm propose son secret. Devant tout le groupe, il prépare la poudre noire (« feu persan ») ; compte à rebours bref ; l'explosion ouvre la palissade (`mech_poudre_exploration`). Tous le regardent ; Nedjm garde sa dignité, la poudre est impressionnante, pas bouffonne.
  4. Combats en 2 à 3 vagues dans la cour. Premier emploi de `mech_feu_persan` en combat (zone, stock limité, risque pour les alliés).
  5. Tente de commandement : coffre → `item_insigne_des_baux` et `item_bourse_deniers_neufs`. Averroès examine la bourse : deniers **neufs, frappés à Marseille**, il le note sans l'expliquer.
  6. Un chemin mène vers le fond du camp (chef) : le joueur peut s'y engager (`ch3_s5`) ou quitter le camp.
- **Combat** : obligatoire, 2 à 3 vagues.
  - `enemy_ecorcheur` (existant, `chapters` à corriger en `ch3`).
  - `enemy_ecorcheur_archer` (**à créer**, `rpg-systems`).
  - Enseignement : `mech_feu_persan` (zone) ; Locksley contre archers (cibles à distance) ; ne pas brûler ses alliés. Aucune cible possible sur le guide.
- **Indices / objets gagnés** :
  - `clue_secret_nedjm_poudre` (ouvert) ; `clue_nedjm_bateleur_accuse` (**résolu**).
  - `clue_insigne_baux_ecorcheur` (ouvert) via `item_insigne_des_baux`.
  - `clue_provenance_argent` (ouvert, **dormant**) via `item_bourse_deniers_neufs`.
  - Objets de fabrication : `item_poudre_noire`, `item_feu_persan` (stock confié à Nedjm). Butin : deniers.
  - Mécaniques : `mech_poudre_exploration`, `mech_feu_persan`.
  - Continuité : insigne → confirmé par les gardes au château (ch4_s1) ; poudre → incendie (ch4_s7) ; bourse → changeur (ch5_s3).
- **Dialogues-ébauche** :
  - **GUIDE** : « Moi, je ne me bats pas. Je garde les chevaux. »
  - **LOCKSLEY** : « Palissade solide. Un guetteur en moins, mais la porte ne bouge pas. »
  - **NEDJM** : « Laissez-moi faire. Reculez de dix pas. »
  - **BARTOLOMÉO** : « Qu'est-ce que c'est que cette poudre ? »
  - **NEDJM** : « Un feu de Perse. Ne le touchez pas, ne le craignez pas : respectez-le. »
  - **SYSTÈME** : « Nedjm allume la mèche… BOUM ! La palissade vole en éclats ! »
  - **GUILHEM** : « Voilà donc l'arme secrète du bateleur. »
  - **AVERROÈS** (bourse) : « Ces deniers sont neufs. Frappés à Marseille, et pas depuis longtemps. »
  - **HUGUES** : « Un insigne des Baux sur un écorcheur… Gardons-le. »
  - **SYSTÈME** : « Le Carnet s'enrichit : Nedjm révèle sa poudre. Un écorcheur porte l'insigne des Baux. Les écorcheurs sont payés en deniers de Marseille. »
- **Système** :
  - Messages de vagues : « Une nouvelle vague d'écorcheurs arrive ! ».
  - Objets-clés clairement mis en évidence dans l'inventaire.
  - Pas de sauvegarde dans le camp ; sauvegarde libre selon règles générales (le prochain point `sv_*` est à l'étape, `ch3_s6`).
  - Avertissement avant d'entrer dans le camp : « Le combat est proche. Se préparer ? » (OUI / NON).
- **Ambiance sonore** : tambours sourds au loin, cris de guet, bois qui grince, flammes de braseros ; explosion (impact grave + souffle) ; silence ébahi, puis retour des cuivres. Transition avec s3 : thème de route coupé, la forêt devient silencieuse.
- **Ambiance musicale** *[invention]* :
  - Piste « Camp des écorcheurs » : tempo pesant (≈ 96 bpm), puis ≈ 140 bpm en combat.
  - Instrumentation chiptune : cuivres rugueux en onde dent de scie, tambours sourds sur canal bruit, drone de cornemuse.
  - Motif « Poudre de Nedjm » : percussions persanes (daf, tombak en bruit filtré) en crescendo jusqu'à l'explosion, puis stinger. Émotion : tension, menace, puis stupeur admirative. Boucle de ~32 mesures avant l'explosion ; piste de combat dédiée.
- **Points ouverts** :
  - Écart signalé au contrat : la bible dit le camp « facultatif mais conseillé » ; ici la palissade et le coffre sont **obligatoires** (indices de trame). À valider.
  - `enemy_ecorcheur_archer` à créer ; stats de `enemy_ecorcheur` vides dans `data/`.
  - Anachronisme de la poudre noire : présenter comme « feu persan » ; à vérifier [histoire].
  - Cohérence : le guide n'est pas dans la zone de combat ; qu'en est-il si le groupe fuit le camp ? Retour au bivouac (`level-designer`).
