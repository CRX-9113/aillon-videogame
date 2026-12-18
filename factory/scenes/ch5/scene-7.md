---
status: approved
chapter: ch5
scene: 7
---

# Scène 7 — Justice sur le port (`ch5_s7`)

- **Lieu / carte** : `loc_place_du_port` (zone de `loc_quais_vieux_port`).
- **Compagnons présents** : les sept ; `npc_constance`, `npc_roncelin`, `npc_consul_delegue`, `npc_aurelien` (prisonnier).
- **Objectif joueur** : assister au jugement, répondre au cas de conscience, conclure la quête de justice de Constance.
- **Déclencheur / condition de sortie** : entrée = `flag_aurelien_vaincu`. Sortie = `flag_aurelien_pendu`, `flag_choix_conscience_vu`, `flag_ch5_termine` ; sauvegarde `sv_ch5_fin` ; ouverture de l'épilogue.
- **PNJ** : `npc_aurelien` ; `npc_constance` ; `npc_roncelin` ; `npc_consul_delegue` ; foule (figurants).
- **Déroulé** :
  1. Place du port au matin : foule silencieuse, vent, nefs au repos. Jugement sommaire sous l'autorité de Hugues de Fer et des consuls (forme et délai à décider) : l'ironie est soulignée, ceux qui lui refusaient un siège le condamnent.
  2. Aurélien est entendu une dernière fois ; ses aveux sont lus. `clue_aveux_aurelien` résolu. Il reste digne.
  3. Constance se tourne vers Guilhem. `mech_choix_conscience` : Guilhem, lié à son passé violent [roman, blog], répond ; trois réponses : **vengeance** (« Qu'il paie. »), **loi** (« Que la loi décide. »), **silence**. Sans effet sur la fin (réplique cosmétique en épilogue via `flag_choix_conscience_vu`).
  4. Cinématique `cin_ch5_pendaison` : **hors-champ**. Cadrage sur Constance et les visages, plan sur le ciel ; jamais le supplice. Cloche, vent. `flag_aurelien_pendu`.
  5. Constance dit quelques mots : justice rendue, deuil non fini. `clue_madeleine_tanneuse` résolu (fin de Rostang et d'Aurélien). Flûte de deuil.
  6. Roncelin remercie (maladroit, évasif sur sa part), le délégué des consuls confirme la récompense : +300 deniers (indicatif, à calibrer).
  7. Hugues clôt le chapitre ; sauvegarde `sv_ch5_fin` ; fin du chapitre.
- **Combat** : aucun.
- **Indices / objets gagnés** : résolus `clue_madeleine_tanneuse`, `clue_aveux_aurelien` ; reste ouvert `clue_mission_saltimbanques` (par conception). Récompense en deniers (≈ 300) ; objets de quête de ch5 rendus ou archivés (registre, lettre, quittance, etc.). Niveau 13 (14 avec annexes et camp).
- **Dialogues-ébauche** [invention] :
  - HUGUES : « Aurélien, syndic des tanneurs, vous êtes convaincu d'avoir livré Marseille aux Baux. »
  - AURÉLIEN : « Ceux qui me jugent me refusaient un siège. »
  - CONSTANCE : « Guilhem... Que dois-je penser ? »
  - ▶ GUILHEM : « 1) Qu'il paie. 2) La loi décide. 3) (se tait) »
  - CONSTANCE : « Madeleine ne reviendra pas. Mais on ne dira plus qu'on l'a oubliée. »
  - RONCELIN : « Je... je vous remercie. Tous. »
  - SYSTÈME : « Chaque compagnon reçoit des deniers ! Chapitre 5 : La Vérité de Marseille — TERMINÉ. Sauvegarder dans le Carnet d'enquête ? »
- **Système** : « Choix enregistré. » (sans effet visible) ; « Récompense du vicomte : 300 deniers. » ; « Indice résolu : Madeleine, tanneuse. » ; « Indice résolu : Aveux d'Aurélien. » ; sauvegarde `sv_ch5_fin`.
- **Ambiance sonore** : vent marin, mouettes lointaines, cloche unique ; silence total pendant `cin_ch5_pendaison` (pas de bruitage du supplice) ; retour lent des mouettes.
- **Points ouverts** :
  - Forme du jugement (consuls, viguier, délai) à décider par `scene-designer` (ici : sommaire, sur la place).
  - Réplique cosmétique de l'épilogue selon `flag_choix_conscience_vu` : à écrire côté épilogue.
  - Montant de la récompense : `rpg-systems`.
  - Branche non retenue : épargner Aurélien (le roman le fait pendre).
  - Tout le dénouement : source faible (Wikipédia FR, blog) ; à vérifier.

## Ambiance musicale [invention]
Titre de travail : « Cloche sur le port ». Tempo très lent (♩ ≈ 50), vielle seule puis flûte de deuil du ch1 (motif de Constance), cloche unique, bourdon grave. Pas de percussion. Émotion : gravité, deuil, justice sans joie. Boucle de 24 mesures, résolution douce en fin de scène ; silence complet pendant la pendaison. Transition : du martial de ch5_s6 au dépouillement ; la musique revient sur le thème de Guilhem apaisé pour la sauvegarde.
