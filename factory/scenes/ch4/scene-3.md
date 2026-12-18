---
status: approved
chapter: ch4
scene: 3
---

# Scène 3 — Spectacle dans la grande salle (`ch4_s3`)

- **Lieu / carte** : `loc_chateau_baux_grande_salle` (intérieur).
- **Compagnons présents** : équipe B : `bartolomeo`, `anna_maria`, `guilhem_d_ussel` (ménestrel, vielle : `chant_de_vielle` est joué comme numéro).
- **Objectif joueur** : réussir le spectacle (mini-jeu) tout en repérant les accès aux geôles.
- **Déclencheur / condition de sortie** : entrée : bascule sur B après ch4_s2. Sortie : spectacle terminé, plan des geôles mémorisé ; bascule vers A (→ ch4_s4). Pose `flag_spectacle_reussi` (bonus, non requis).
- **PNJ** : `npc_baralle` (spectatrice, froide) ; `npc_serviteur_baux` (serviteurs, un porte-clefs bavard) ; convives et gardes (décor).
- **Déroulé** :
  1. Préparation : l'équipe B s'installe sur l'estrade ; choix du premier numéro (chanson de Guilhem, jonglage d'Anna, bouffonneries de Bartoloméo).
  2. `mech_spectacle` : mini-jeu de rythme (touches à suivre) et de choix de réplique ; pas d'échec définitif, le joueur peut recommencer le morceau.
  3. Pendant les pauses, exploration libre de la salle : une trappe et un escalier derrière les cuisines, un garde qui change de poste ; Bartoloméo repère les clefs.
  4. Le serviteur bavard confirme : « les geôles sont sous la salle ». `clue_plan_chateau_rumeurs` résolu, `clue_plan_geoles` introduit (plan mémorisé).
  5. Final du spectacle : applaudissements ; Baralle observe Guilhem un instant de trop (tension, sans suite).
- **Combat** : aucun.
- **Indices / objets gagnés** : résout `clue_plan_chateau_rumeurs` ; introduit `clue_plan_geoles` ; bonus : pièces jetées (or modeste) ; `flag_spectacle_reussi` donne l'indulgence des gardes à ch4_s6.
- **Dialogues-ébauche** :
  - Bartoloméo : « Mesdames, messeigneurs, voici l'homme à la vielle ! »
  - Anna (bas) : « Regarde l'escalier, derrière les cuisines. »
  - Serviteur : « Les geôles ? Juste sous nos pieds. Ne descendez pas. »
  - Guilhem : « Une dernière chanson. Pour la maison des Baux. »
  - Système : « Spectacle réussi ! Les gardes se souviendront de vous. »
- **Système** : choix OUI/NON : « Rejouer le morceau ? » en cas de raté ; résultat affiché en étoiles (cosmétique). Pas de sauvegarde. Message : « Plan des geôles mémorisé. »
- **Ambiance sonore** : salle bruyante, couverts, rires, foule ; la musique est **diégétique** (le groupe joue réellement) ; stinger de fanfare à la réussite, silence net à l'échec d'un morceau.
- **Ambiance musicale** *[invention]* : tarentelle provençale endiablée (~140 bpm), vielle à roue, tambourin et galoubet en chiptune à trois canaux, percussions de table ; émotion : fête factice, tension contenue sous le rire. Boucle de 16 mesures répétable pendant le mini-jeu, avec une variation pour les pauses d'exploration (même mélodie, tempo ralenti).
- **Points ouverts** :
  - Forme exacte du mini-jeu (rythme vs. choix) : `rpg-systems`.
  - Baralle reconnaît-elle Guilhem ? Laissé ouvert (aucun fait).
  - Le « Chant de vielle » comme numéro : cohérence avec `chant_de_vielle` (ch1_s3) à confirmer.
