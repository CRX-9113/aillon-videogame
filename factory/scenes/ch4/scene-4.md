---
status: approved
chapter: ch4
scene: 4
---

# Scène 4 — Le concours d'archerie (`ch4_s4`)

- **Lieu / carte** : `loc_chateau_baux_lices` (extérieur).
- **Compagnons présents** : équipe A : `robert_de_locksley` (vedette), `averroes`, `nedjm_arslan` (spectateurs, conseils).
- **Objectif joueur** : gagner le concours : mini-jeu de tir puis duel tour par tour contre le champion du Sire.
- **Déclencheur / condition de sortie** : entrée : bascule sur A après ch4_s3. Sortie : victoire de Locksley ; faveur du Sire ; bascule scriptée vers la cinématique de ch4_s5. Pose `flag_concours_archerie_gagne`, `flag_faveur_baux`.
- **PNJ** : `npc_champion_archer_baux` (arrogant, adversaire) ; `npc_hugues_des_baux` (présent sur une chaise, drapé de couvertures) ; foule et hérauts (décor).
- **Déroulé** :
  1. Lices pavoisées ; Locksley s'inscrit (A : « le médecin a un archer de cortège »).
  2. `mech_archerie_concours` : manche de tir à cibles fixes puis mobiles (mini-jeu, 3 volées) ; Locksley passe en finale.
  3. Face-à-face avec le champion ; provocation ; mise en place du duel.
  4. Duel en mini-jeu d'archerie (voir Combat) ; Locksley seul, Averroès et Nedjm en soutien hors-jeu.
  5. Victoire : acclamations ; Hugues des Baux fait appeler le vainqueur et accorde sa faveur (`flag_faveur_baux`).
  6. Nedjm et Averroès se retrouvent : « Beaucoup de gardes aux lices ; la poudrière est au nord » (indice de lieu sans résolution).
- **Combat** : aucun. Le duel est un **mini-jeu d'archerie** (`mech_archerie_concours`, 2e manche face au champion) [décision validée 2026-12-18 ; fiche `enemy_champion_archer_baux` conservée comme repli]. Obligatoire, reprise possible, aucun échec définitif. Enseignement : Locksley en vedette (tir ciblé, esquive, tir à longue portée).
- **Indices / objets gagnés** : introduit `clue_faveur_hugues_baux` ; récompense : bourse de monnaie (or modeste) et, selon `rpg-systems`, une flèche spéciale (**à créer**).
- **Dialogues-ébauche** :
  - Champion : « Un archer de médecin ? Voyons ça. »
  - Locksley : « Les mots ne touchent pas la cible. Tirez. »
  - Hugues : « Beau tir, étranger. Vous aurez ma faveur. »
  - Nedjm (bas) : « La faveur d'un Sire... Utile. Et dangereuse. »
  - Système : « Locksley remporte le concours ! »
- **Système** : choix OUI/NON : « Retenter le concours ? » après une défaite (reprise possible). Pas de sauvegarde. Message : « Carnet : la faveur du Sire des Baux. »
- **Ambiance sonore** : trompettes, foule, cordes d'arc, flèches qui sifflent ; roulement de tambour avant chaque volée ; stinger de victoire court. Transition : on quitte l'intérieur silencieux, bruit de plein air soudain.
- **Ambiance musicale** *[invention]* : fanfare de trompettes (~120 bpm), tambours militaires et flûtes en chiptune, rythme de marche ; émotion : fierté sportive, rivalité. Boucle de 24 mesures ; version de duel plus tendue (même thème, tempo +10 bpm, basse en croches) pour le combat.
- **Points ouverts** :
  - Issue du concours dans le roman : à vérifier (ici : victoire, choix d'adaptation).
  - Mécanique exacte des volées (3 volées proposées) : `rpg-systems`.
  - Équilibrage du duel (niveau cible 8) : `rpg-systems`.
