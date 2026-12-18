---
status: approved
chapter: ch2
scene: 6
id: ch2_s6
---

# Scène 6 — Le conseil de guerre

- **Lieu / carte** : `loc_hotel_viguier` (salle du conseil).
- **Compagnons présents** : équipe complète (sept compagnons). Invités : `npc_constance`, `npc_aurelien`, `npc_guide_provence`.
- **Objectif joueur** : transformer la piste des Baux en certitude, valider le plan d'infiltration, accepter le guide, clôturer le chapitre.
- **Déclencheur / condition de sortie** : entrée : `flag_tanneries_visitees` + `flag_aurelien_rencontre`. Sortie : `flag_ch2_termine` ; `sv_ch2_conseil` ; le groupe prend la route au ch3_s1.
- **PNJ** : `npc_constance`, `npc_aurelien`, `npc_guide_provence` (jeune, sûr, non combattant).
- **Déroulé** :
  1. Hugues réunit la bande : état des lieux, revue du Carnet (étoffe, piste Ville Basse, saltimbanques, atelier). Il rappelle avoir jugé l'étoffe « trop évidente ».
  2. **Guilhem se souvient** (`flag_cavalcade_vue`) : en plein conseil, il revoit la cavalcade et affirme avoir reconnu **Rostang des Baux** (aperçu à la cour de Toulouse [invention, à vérifier]). Hugues : « Es-tu sûr ? » ▶ **OUI / NON** (NON : Guilhem insiste ; aucune branche). Le témoignage est **exact**.
  3. Bartoloméo confirme (prison aux Baux) ; l'étoffe passe à l'état résolu : `clue_etoffe_des_baux` résolu.
  4. **Plan d'infiltration** : médecin (Averroès, Locksley, Nedjm), saltimbanques (Bartoloméo, Anna), Guilhem sous identité d'emprunt. Hugues ne peut paraître (trop connu) : il suivra « en retrait » (à préciser au ch3). Rôles fins : ch3_s3.
  5. Aurélien et Constance évoquent, comme une doléance ordinaire, le refus des consuls d'admettre les métiers à la commune (`clue_metiers_ecartes`, dormant : aucun lien avec le crime).
  6. Aurélien offre un **guide** et des provisions pour la route (`clue_guide_d_aurelien`, entrée sans commentaire). Constance remercie la troupe et rappelle son serment.
  7. Conclusion : `sv_ch2_conseil`, « Chapitre 2 : Sept contre les Baux — TERMINÉ ».
- **Combat** : aucun.
- **Indices / objets gagnés** : `clue_temoignage_rostang`, `clue_plan_infiltration`, `clue_guide_d_aurelien`, `clue_metiers_ecartes`. Résolu : `clue_etoffe_des_baux`. Objets : provisions de route (message seulement, **objet à créer** si `rpg` le souhaite). Aucun objet de trame.
- **Dialogues-ébauche** :
  - **HUGUES** : « Sept lames contre un rocher. Voilà notre armée. »
  - **GUILHEM** : « Attends. La cavalcade… le troisième cavalier… Je le connais. C'est Rostang des Baux. »
  - **HUGUES** : « Le frère du Sire. Tu en es sûr ? » ▶ **OUI / NON**
  - **GUILHEM** : « Aussi sûr que je chante juste. Et je chante très juste. »
  - **BARTOLOMÉO** : « Et le vicomte est bien là-haut. »
  - **HUGUES** : « L'étoffe disait vrai. Je me suis trompé : elle n'était pas trop évidente, elle était exacte. »
  - **AVERROÈS** : « Un médecin passe où une armée échoue. »
  - **NEDJM** : « Et un bateleur sait détourner l'attention. »
  - **AURÉLIEN** : « Je vous prête un guide, un garçon sûr. Il connaît les routes. Et ces provisions ne sont qu'un début. »
  - **CONSTANCE** : « Ramenez-le, et ramenez-moi ceux qui ont tué ma sœur. »
  - **AURÉLIEN** (doléance) : « Les consuls refusent toujours d'admettre les métiers à la commune. Comme si nous n'étions que des mains, pas des voix. »
- **Système** : « Nouvel indice : Guilhem affirme avoir vu Rostang des Baux. » ; « Nouvel indice : Plan d'infiltration. » ; « Un guide rejoint votre convoi ! » ; « Indice résolu : Étoffe des Baux. » ; « Sauvegarder dans le Carnet d'enquête ? » (`sv_ch2_conseil`) ; « Chapitre 2 — TERMINÉ. »
- **Ambiance sonore** : salle de pierre, feu, voix qui résonnent ; flashback du témoignage (cavalcade : sabots étouffés, stinger bref). Aucune coloration menaçante autour d'Aurélien. Transition : fondu depuis les Tanneries.
- **Ambiance musicale** [invention] :
  - Les motifs des compagnons se **superposent** au fil du conseil : Hugues (cuivres sobres), puis flûte de Locksley, tarentelle des saltimbanques, oud de Nedjm et d'Averroès. Tempo ~80 bpm, 4/4, majeur modal, crescendo de motifs, solennel et déterminé ; Aurélien : cordes pincées neutres, aucune menace. Boucle `bgm_ch2_conseil`.
  - Fin : jingle de sauvegarde (4 mesures), puis thème du serment à la vielle (Guilhem), ~72 bpm, fermant le chapitre.
- **Points ouverts** :
  - Mention de la maladie de Hugues des Baux : **volontairement absente** de cette scène (rumeurs en ch3_s2) ; le médecin est justifié par la simple « porte d'entrée » (à valider avec ch3).
  - Les plans sont énoncés devant Aurélien et le guide, par conception (clé de `clue_guide_d_aurelien`, ch3/ch5) ; validation humaine.
  - Hugues « suit en retrait » : justification narrative à poser au ch3.
  - Provisions : création d'un objet éventuel pour `rpg-systems`.
  - Rostang à la cour de Toulouse : [invention, à vérifier].
