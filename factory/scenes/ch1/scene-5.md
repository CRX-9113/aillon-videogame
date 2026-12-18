---
status: approved
chapter: ch1
scene: 5
id: ch1_s5
---

# Scène 5 — Constance et le serment

- **Lieu / carte** : `loc_rue_tanneurs` (**à créer**, extérieur de quartier ; la maison de Constance est vue de l'extérieur, l'atelier s'ouvre en `ch2_s5`).
- **Compagnons présents** : trio.
- **Objectif joueur** : annoncer la mort de Madeleine à sa sœur ; accepter sa demande de justice.
- **Déclencheur / condition de sortie** : arrivée de la maison de rendez-vous. Sortie : choix de promesse validé (`flag_serment_constance`). Suite : `ch1_s6`.
- **PNJ** : `npc_constance` (tanneuse, sœur de Madeleine [roman] ; non combattante) ; passants et tanneurs génériques.
- **Déroulé** :
  1. Ambiance de quartier : cuves, peaux étendues, odeur de tan (fonds sonores).
  2. Hugues interpelle Constance devant sa maison.
  3. Hugues annonce la mort de Madeleine ; Constance réagit en retenue (pas de description du corps ni des violences).
  4. Constance demande de retrouver les meurtriers [roman].
  5. Choix **OUI / NON** : promettre justice. NON : Constance répète sa demande, Guilhem se reprend (aucune branche).
  6. Guilhem promet ; le Carnet ajoute `clue_madeleine_tanneuse`.
- **Combat** : aucun.
- **Indices / objets gagnés** : `clue_madeleine_tanneuse`. Flags : `flag_constance_prevenue`, `flag_serment_constance`.
- **Dialogues-ébauche** :
  - **HUGUES** : « Constance. Je viens moi-même. J'ai une triste nouvelle sur ta sœur. »
  - **CONSTANCE** : « Madeleine ? Non... Dis-moi que ce n'est pas vrai. »
  - **HUGUES** : « Elle est morte cette nuit. Je suis désolé. »
  - **CONSTANCE** : « Qui a fait ça ? Je veux les noms. Retrouvez-les. Je ne vous demande rien d'autre. »
  - ▶ **« Je te le promets. » / « Je ne peux rien promettre. »** (le second renvoie vers le premier avec une réplique de Hugues : « Guilhem... »).
  - **GUILHEM** : « Je te le jure, Constance. Ceux qui ont fait ça rendront des comptes. »
  - **CONSTANCE** [invention] : « Alors reviens me dire leurs noms. Je serai ici. »
  - *Système* : « Indice ajouté au Carnet : Madeleine, tanneuse. »
- **Système** : message de quête principale : « Quête : Retrouver les meurtriers de Madeleine. » Pas de sauvegarde.
- **Ambiance sonore** : bruits de cuves, de peaux battues et d'eau ; cloche lointaine ; vent. Silence respectueux quand la nouvelle tombe.
- **Ambiance musicale** [invention] :
  - Thème de Constance : flûte de deuil seule, lente (≈ 55 bpm), sur un bourdon de vielle ; boucle de 30 s qui s'éteint à la fin du dialogue.
  - Au serment : le thème de Guilhem entre en sourdine (vielle), sans fanfare ; mélancolique, pas triomphal.
- **Points ouverts** :
  - Lien exact de parenté Madeleine/Constance (sources divergentes) : à vérifier.
  - Ne pas évoquer l'odeur du lieu comme indice (tan/alun dormant) : les sons seuls suffisent.
  - Constance, après cette scène, n'est plus accessible avant `ch2_s2` (à confirmer par `level`).
