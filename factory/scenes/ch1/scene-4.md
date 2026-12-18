---
status: approved
chapter: ch1
scene: 4
id: ch1_s4
---

# Scène 4 — La maison de rendez-vous

- **Lieu / carte** : `loc_maison_rdv_vicomte` (aussi « la tour » ; **à créer** : petite carte intérieure [adaptation], pour `level-designer`).
- **Compagnons présents** : trio.
- **Objectif joueur** : inspecter la scène de crime, découvrir le Carnet d'enquête, relever trois indices.
- **Déclencheur / condition de sortie** : arrivée après `ch1_s3`. Sortie : les trois indices sont ouverts (`flag_maison_rdv_inspectee`) puis l'envoyé des consuls a parlé. Suite : `ch1_s5`.
- **PNJ** : `npc_madeleine` (corps couvert d'un drap, hors cadrage, **aucun dialogue**) ; `npc_envoye_consuls` ; gardes du cordon (génériques, sans nom).
- **Déroulé** :
  1. Cordon de gardes : Hugues ouvre l'accès (`mech_acces_officiel`).
  2. Gravité immédiate : musique coupée, silence. Message d'introduction du **Carnet d'enquête** (`mech_carnet_enquete`).
  3. Exploration de la maison : points d'examen (pièce principale, couloir, porte dérobée visible mais non commentée).
  4. Examen de l'étoffe aux armes des Baux, serrée dans la main de Madeleine (le texte ne décrit pas le corps) : indice 1. Averroès l'analyse (`mech_analyse_averroes`), note une **odeur âcre, tenace**, sans conclure.
  5. Averroès analyse une fiole : jusquiame et opium d'Orient : indice 2.
  6. L'envoyé des consuls arrive et lâche sa phrase : indice 3.
  7. Hugues décide d'aller prévenir la famille de la victime : sortie vers la Rue des Tanneurs.
- **Combat** : aucun.
- **Indices / objets gagnés** : `clue_etoffe_des_baux` + `item_etoffe_des_baux` (**à créer**, evidence) ; `clue_fiole_somnifere` + `item_fiole_somnifere` (**à créer**, evidence) ; `clue_ambition_consuls`. Flags : `flag_maison_rdv_inspectee`, `flag_etoffe_des_baux_obtenue`.
- **Dialogues-ébauche** :
  - **HUGUES** (au cordon) : « Laissez passer. Le viguier, c'est moi. »
  - **GUILHEM** : « Ici, plus de plaisanteries. »
  - *Système* : « Nouveau ! Le Carnet d'enquête consigne les indices. »
  - **AVERROÈS** (étoffe) : « Un lambeau aux armes des Baux, serré dans sa main. Presque trop évident... Et cette odeur, âcre, tenace. » [odeur : dormant, ne pas expliquer]
  - **HUGUES** : « Trop évident, oui. Ou alors on nous a laissé exactement ce qu'il fallait voir. » [roman : « trop évidente »]
  - **AVERROÈS** (fiole) : « De la jusquiame mêlée à de l'opium d'Orient. Un somnifère puissant et coûteux. Ils voulaient le vicomte vivant, et sans bruit. »
  - **ENVOYÉ DES CONSULS** : « Si le vicomte reste introuvable, nous devrons bien assurer seuls le gouvernement de Marseille. »
  - **HUGUES** [invention] : « Venez. Sa famille doit l'apprendre de ma bouche. »
  - *Système* (Carnet, jamais détaillé) : « Madeleine, tanneuse, est parmi les victimes. » (la mention « violentée et tuée » vient en `ch1_s5`).
- **Système** : « Indice ajouté au Carnet : Étoffe des Baux / Fiole de somnifère / Ambition des Consuls. » ; « Objet obtenu : Étoffe aux armes des Baux. » Pas de sauvegarde.
- **Ambiance sonore** : quasi-silence, grincement de plancher, mouches, pas feutrés ; aucun rire ni bruit de fête ; stinger bref à chaque indice (note de vielle tenue).
- **Ambiance musicale** [invention] :
  - Pas de mélodie légère : bourdon grave (cornemuse/vielle) en nappe, ≈ 50 bpm, quasi sans percussions. Boucle de 40 s, très discrète.
  - Indices : petite phrase de luth/oud (3 notes) en stinger.
  - Arrivée de l'envoyé : tension froide, cuivres graves. Respect de Madeleine = silence plutôt qu'effet.
- **Points ouverts** :
  - Ton : Madeleine hors-champ strict ; rien ne doit établir qui l'a tuée (Rostang, sous réserve de confirmation) avant `ch2_s6`.
  - Forme du tutoriel d'accès officiel (`mech_acces_officiel`) : `rpg`/`level`.
  - Lien de parenté Madeleine/Constance : sources divergentes (à vérifier).
  - Lieu et cadavres : « cadavres » au pluriel dans le canon : nombre de victimes secondaires non décrit.
