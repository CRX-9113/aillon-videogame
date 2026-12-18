---
status: approved
chapter: epilogue
scene: 6
---

# Scène 6 (`epilogue_s6`) — Vers Toulouse

- **Lieu / carte** : `loc_quais_vieux_port` (au matin).
- **Compagnons présents** : Guilhem, Locksley (partants) ; Bartoloméo et Anna Maria les accompagnent (décision du 2026-12-15) ; Hugues, Averroès, Nedjm en présence ◐ (silhouettes d'adieu, sans contrôle). Constance, Roncelin : hors-champ.
- **Objectif joueur** : regarder le départ ; aucune action requise.
- **Déclencheur / condition de sortie** : `flag_adieux_faits` (scène 5). Sortie : fin de la cinématique `cin_epilogue_depart`, pose de `flag_depart_toulouse` puis `flag_jeu_termine`, sauvegarde `sv_epilogue_fin`, retour au titre / crédits.
- **PNJ** : `npc_badaud_quais` (figurants : pêcheur, mousse, marchande), brefs saluts.
- **Déroulé** :
  1. Fondu : quais à l'aube, brume légère ; les voyageurs sont sur le quai avec leurs sacs.
  2. Les amis restés à Marseille s'approchent un à un (Hugues, Averroès, Nedjm) : gestes d'adieu, une réplique chacun (voir dialogues).
  3. Un badaud ou le mousse crie : « Revenez chanter ! » ; Guilhem sourit sans répondre.
  4. Le groupe de départ quitte les quais par la route (hors-écran) ; plan sur le port qui s'éveille.
  5. Clin d'œil à la suite : Guilhem lève les yeux vers le nord : « Paris... un jour, peut-être. » [roman : suite *Paris, 1199*, à vérifier]. Aucune promesse ferme.
  6. Carton final : « FIN » + titre ; option : texte « À suivre... ? » à valider.
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun.
- **Dialogues-ébauche** :
  - Hugues : « Bonne route, Guilhem. Marseille tient, pour l'instant. »
  - Averroès : « Que la route vous soit légère. »
  - Nedjm : « Je ne ferai pas de feu pour vous dire adieu. Presque. »
  - Locksley : « Toulouse d'abord. Les autres pays plus tard. »
  - Bartoloméo : « Je porte les sacs, c'est ça ? »
  - Guilhem : « Allons-y. La route chante toute seule. »
  - Guilhem (clin d'œil) : « On dit que Paris a des histoires à raconter. »
- **Système** :
  - Message : « Guilhem et ses compagnons quittent Marseille. »
  - Pose des drapeaux : `flag_depart_toulouse`, `flag_jeu_termine`.
  - Sauvegarde automatique : `sv_epilogue_fin` (fin du jeu), message : « Votre aventure est sauvegardée. »
  - Pas de choix OUI/NON ; pas de menu pendant la cinématique.
- **Ambiance sonore** : mer, mouettes, cordages, pas sur les pavés, cloche de port ; au dernier plan, son de mer seule après la dernière note. Transition : la musique de taverne s'arrête, la mer matinale de la scène 1 revient comme en miroir.
- **Ambiance musicale** [invention] :
  - Humeur : départ doux-amer, horizon ouvert, légèreté retrouvée sans triomphe. Tempo médium (~100 bpm), 4/4, marche de route, boucle de 8 mesures puis coda non bouclée.
  - Instruments : flûte et luth en avant, tambourin de marche, vielle en bourdon ; chiptune 2 pulse + triangle + bruit léger ; reprise du refrain de la scène 3 en version instrumentale.
  - Référence de boucle : « thème de route » (motif de voyage ch3-ch4) ; sur le clin d'œil à *Paris, 1199*, citation de quelques notes d'un motif nouveau, en suspension [invention] ; dernière note tenue sur le carton « FIN ».
- **Points ouverts** :
  - Faut-il nommer *Paris, 1199* à l'écran ? Proposition : allusion seulement (« Paris »).
  - Qui part exactement à l'écran (4 voyageurs selon la décision canon) ; contrat de chapitre à aligner.
  - Crédits / titre : pas de gestion dans cette fiche (hors périmètre).
  - Sauvegarde finale : ouvrir un « Nouvelle partie + » est hors périmètre.
