---
status: approved
chapter: ch3
scene: 3
---

# Scène 3 — Auberge de grand chemin (`ch3_s3`)

- **Lieu / carte** : `loc_auberge_grand_chemin` (intérieur : salle commune, écurie, chambres ; repos et sauvegarde). [adaptation]
- **Compagnons présents** : les sept + `npc_guide_provence`.
- **Objectif joueur** : se reposer, écouter les rumeurs, apprendre que Hugues des Baux est malade, et arrêter l'attribution des rôles d'infiltration.
- **Déclencheur / condition de sortie** : entrée : arrivée sur la zone d'auberge. Sortie : après la scène des rôles (déclenchée en parlant au groupe à la table ou en montant se coucher) → `flag_auberge_rumeurs`, `sv_ch3_auberge` ; la carte du monde rouvre vers le camp d'écorcheurs.
- **PNJ** : `npc_aubergiste_grand_chemin` (repos, nourriture, sauvegarde) ; `npc_voyageur_rumeurs` (rôle générique : un colporteur, un pèlerin, un muletier) ; `npc_guide_provence`.
- **Déroulé** :
  1. Entrée dans la salle commune ; musique chaleureuse, feu de cheminée.
  2. Exploration : parler à l'aubergiste (repos payant, rumeurs sur les routes et les écorcheurs), aux voyageurs.
  3. Rumeur-clé (voyageur) : le Sire des Baux se meurt, on cherche un médecin jusqu'aux cours voisines → `clue_hugues_baux_malade`. Averroès relève l'idée.
  4. Scène à la table : Hugues, Guilhem, Averroès et les autres fixent les rôles : **médecin Averroès** (garde du corps Locksley, apprenti Nedjm) ; **saltimbanques Bartoloméo et Anna** ; **Guilhem ménestrel d'emprunt** [roman : « déguisé », nature à vérifier] ; **Hugues serviteur ou pèlerin isolé, sur une route à part**. `mech_deguisement` annoncé.
  5. Le guide écoute poliment, s'occupe des mules, ne pose aucune question suspecte (on le voit, sans que ce soit souligné, retenir les noms).
  6. Choix OUI / NON : « Dormir à l'auberge ? » → repos complet, sauvegarde proposée.
  7. Fondu à l'aube.
- **Combat** : aucun (une petite bagarre de taverne facultative n'est **pas** prévue).
- **Indices / objets gagnés** : `clue_hugues_baux_malade` (ouvert). Mécanique annoncée : `mech_deguisement`. Éventuellement potions en vente chez l'aubergiste (`item_potion_d_herbes`). Aucun dialogue sur le mobile d'Aurélien.
- **Dialogues-ébauche** :
  - **AUBERGISTE** : « Une chambre ? Un bon feu et du vin coupé, voilà ce que j'offre. »
  - **VOYAGEUR** : « Le Sire des Baux est au plus mal, dit-on. Il lui faudrait un vrai médecin. »
  - **AVERROÈS** : « Un médecin… voilà qui nous ouvre la porte. »
  - **HUGUES** : « Moi, je suis trop connu dans la région. Je suivrai la troupe de loin. » *(annonce du retrait ; confirmé en s7)*
  - **ANNA MARIA** : « Saltimbanques ! Enfin un rôle taillé pour nous. »
  - **LOCKSLEY** : « Garde du corps d'un médecin. Je ferai mon plus beau visage sévère. »
  - **NEDJM** : « Apprenti… soit. J'apprends vite. »
  - **GUILHEM** : « Ménestrel d'emprunt. Je chanterai faux, rien que pour la couleur. » *(humour)*
  - ▶ **OUI / NON** : « Passer la nuit à l'auberge ? »
- **Système** :
  - « Le Carnet s'enrichit : Hugues des Baux serait malade. »
  - « Les rôles sont attribués. »
  - « Sauvegarder dans le Carnet ? » (`sv_ch3_auberge`). Repos : PV/PM restaurés pour un prix modeste.
- **Ambiance sonore** : crépitement du feu, murmures, chopes, rires, chien qui dort ; luth discret dans un coin. Stinger de « rumeur » (deux notes de flûte montantes) à l'obtention de l'indice. Transition avec s2 : la musique de route s'éteint à la porte, la porte se referme sur le bruit du vent.
- **Ambiance musicale** *[invention]* :
  - Piste « Auberge du grand chemin » : tempo lent-modéré (≈ 84 bpm), 3/4 façon danse paisible.
  - Instrumentation chiptune : luth en onde pulse 12,5 %, flûte douce en triangle, bourdon grave de vielle, léger tambourin.
  - Émotion : chaleur, repos, complicité du groupe, sous-texte discret d'inquiétude à la mention de la maladie. Boucle de ~24 mesures ; jingle de repos de 4 mesures à la nuit (cloche de chapelle).
- **Points ouverts** :
  - Hugues serviteur ou pèlerin ? Le contrat laisse les deux ; trancher en s7 (`story`).
  - Nature exacte de l'identité d'emprunt de Guilhem : à vérifier [roman].
  - Prix du repos : `rpg-systems`.
