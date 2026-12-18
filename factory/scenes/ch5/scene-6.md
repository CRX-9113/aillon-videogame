---
status: approved
chapter: ch5
scene: 6
---

# Scène 6 — La confrontation (`ch5_s6`)

- **Lieu / carte** : `loc_tanneries` (cour, zone ouverte aux cuves ; arène du boss).
- **Compagnons présents** : les sept (4 actifs) ; `npc_constance` présente, non combattante, en retrait.
- **Objectif joueur** : confronter Aurélien aux preuves, entendre ses aveux, vaincre le boss en deux phases.
- **Déclencheur / condition de sortie** : entrée = choix OUI de ch5_s5 (`sv_ch5_avant_tanneries` disponible en cas d'échec). Sortie = `flag_aurelien_vaincu`, `flag_aurelien_demasque` ; Aurélien arrêté, désarmé.
- **PNJ** : `npc_aurelien` (dialogue) / `enemy_aurelien` (combat) ; `npc_constance` ; Hugues (autorité d'arrestation).
- **Déroulé** :
  1. Cour des Tanneries : Aurélien, cordial, calme, accueille Hugues et Guilhem ; Constance entre avec eux. Il propose de « s'expliquer entre gens raisonnables ».
  2. Confrontation (dialogue à preuves) : quittance scellée, registre, lettre, guide. Le joueur présente les preuves dans l'ordre de son choix ; chaque preuve fait vaciller Aurélien.
  3. Aveux : il reconnaît avoir renseigné et financé les Baux (habitudes du vicomte, accès à la maison de rendez-vous, argent de la corporation) mais **nie avoir tué Madeleine ou enlevé Roncelin** : « c'était l'affaire des Baux. »
  4. Son mobile (ambition des métiers dans la commune : siège aux consulats, statut refusé par Roncelin et les consuls) est exposé comme une revendication politique **sans le justifier**. Constance l'interrompt : sa colère nourrit la suite. `clue_metiers_ecartes` et `clue_lettre_promesse_siege` résolus.
  5. Il rompt : « Je ne tomberai pas seul. » Ses hommes entrent. Combat.
  6. **Phase 1** : Aurélien avec 2 `enemy_homme_corporation_aguerri`. À mi-vie, il rappelle ses hommes (cri, cloche d'alarme) : cinématique brève.
  7. **Phase 2** : vagues d'`enemy_homme_corporation_aguerri`, puis Aurélien vulnérable. `mech_boss_deux_phases`.
  8. Victoire : Aurélien est désarmé et arrêté par Hugues. Constance garde le silence, puis demande qu'il soit jugé.
- **Combat** : `enemy_aurelien` (à créer, boss final) + `enemy_homme_corporation_aguerri`. Rôle pédagogique : test de l'équipe complète à 4 actifs, gestion des soins (Averroès), buffs (Chant de vielle), cibles prioritaires entre phases. Pas de défaite définitive (retour à `sv_ch5_avant_tanneries`).
- **Indices / objets gagnés** : introduit `clue_aveux_aurelien` ; résolus `clue_aurelien_informateur`, `clue_metiers_ecartes`, `clue_lettre_promesse_siege`. Butin du boss (deniers) ; aucun objet de trame nouveau.
- **Dialogues-ébauche** [invention] :
  - AURÉLIEN : « Messire viguier. Guilhem d'Ussel. Vous venez chez moi à pareille heure ? »
  - GUILHEM : « Pour une quittance, un registre, une lettre. »
  - AURÉLIEN : « J'ai renseigné les Baux. J'ai payé. Je n'ai tué personne. C'était leur affaire. »
  - CONSTANCE : « Tu l'as laissée entrer dans leur piège. Cela suffit. »
  - AURÉLIEN : « Les métiers font vivre cette ville. Ils n'ont pas un siège. »
  - HUGUES : « Pas un siège, mais une trahison. »
  - AURÉLIEN : « Alors... qu'on me prenne ! »
  - SYSTÈME : « Aurélien est entouré de ses hommes ! » ; « Aurélien rappelle ses hommes ! » ; « Victoire ! Aurélien est arrêté. »
- **Système** : « Boss : Aurélien. » ; message de changement de phase ; « Indice résolu : Aurélien, informateur. » ; « Nouvel indice : Aveux d'Aurélien. » ; pas de sauvegarde pendant la scène ; message d'attention avant le combat.
- **Ambiance sonore** : cour humide, cuves, cloche d'alarme au rappel des hommes ; effets de bois et de couteau (chiptune) ; stinger grave à l'aveu.
- **Points ouverts** :
  - Mobile : [adaptation], le livre prime s'il diffère (à vérifier) ; tout le dénouement repose sur une source faible.
  - Qui a tué Madeleine : décision n°5 (Rostang), en cours de clarification ; Aurélien le nie.
  - Équilibrage des deux phases : `rpg-systems`.
  - Constance ne combat pas : sa protection pendant le boss (hors cible) est à préciser.

## Ambiance musicale [invention]
Titre de travail : « Cuir et fer ». Dialogue : cordes graves (motif d'Aurélien révélé en entier, 8 mesures), tempo lent (♩ ≈ 60). Combat : thème martial urbain (♩ ≈ 140), tambour et cornemuse en carré, basse en ostinato ; phase 1 cordes pincées, phase 2 cuivres de chasse (cors) plus denses (♩ ≈ 152). Émotion : colère contenue, tension. Boucles de 32 mesures par phase, avec pont à la bascule. Transition : le silence brisé du ch5_s5 explose en martial.
