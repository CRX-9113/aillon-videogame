---
status: approved
chapter: ch4
scene: 8
---

# Scène 8 — La cellule de Roncelin (`ch4_s8`)

- **Lieu / carte** : `loc_chateau_baux_etages`, puis `loc_chateau_baux_donjon` (cellule).
- **Compagnons présents** : `guilhem_d_ussel` seul ; `npc_roncelin` rejoint comme escorté (non combattant).
- **Objectif joueur** : traverser le château en chaos, ouvrir le donjon avec `item_cle_donjon`, libérer Roncelin et l'écouter.
- **Déclencheur / condition de sortie** : entrée : explosions de ch4_s7 (`flag_incendie_declenche`). Sortie : Roncelin libéré, récit partiel ; sauvegarde `sv_ch4_avant_rostang` ; passage au duel (→ ch4_s9). Pose `flag_roncelin_libere`.
- **PNJ** : `npc_roncelin` (vicomte, « homme faible, lâche » [roman]) ; silhouette de `npc_rostang_des_baux` entrevue en cinématique brève (première vue).
- **Déroulé** :
  1. Guilhem sort de sa cachette ; les étages sont envahis de fumée, gardes dispersés (plus faciles à éviter).
  2. Chemin vers le donjon : courte exploration (escalier, pont de bois, porte renforcée) ; `item_cle_donjon` ouvre la porte.
  3. Dans la cellule : Roncelin tremble, croit à une exécution ; Guilhem le rassure. `clue_cellule_roncelin` résolu, `clue_roncelin_prisonnier_baux` résolu.
  4. Récit partiel (voir Dialogues) : Rostang l'a enlevé, on l'a drogué (cohérent avec `clue_fiole_somnifere`). Il évite de parler de la maison et de ceux qui y étaient : **hors-champ strict sur Madeleine**.
  5. Plan court : une silhouette de cavalier armé traverse la porte du donjon (Rostang, première vue, cinématique brève).
  6. Guilhem laisse Roncelin derrière lui et monte ; sauvegarde avant le boss.
- **Combat** : aucun obligatoire (éventuellement 1 garde évitable en chemin).
- **Indices / objets gagnés** : introduit `clue_roncelin_recit_enlevement` ; résout `clue_cellule_roncelin`, `clue_roncelin_prisonnier_baux`, `clue_accusation_vicomte` (la revendication des Baux est démontée par sa présence) ; objet : aucun nouveau.
- **Dialogues-ébauche** :
  - Roncelin : « Pitié ! Ne me tuez pas ! »
  - Guilhem : « Je viens vous chercher, seigneur. Debout. »
  - Roncelin : « C'est... Rostang. Il m'a pris. Ils m'ont fait boire. »
  - Guilhem : « Et la maison ? Qui s'y trouvait ? »
  - Roncelin : « Je ne sais plus. Ne me demandez pas. »
  - Système : « Roncelin vous suit. Il ne combat pas. »
- **Système** : sauvegarde `sv_ch4_avant_rostang` en fin de scène (point de sauvegarde, avertissement : « Un grand danger vous attend. ») ; choix OUI/NON : « Sauvegarder maintenant ? ». Roncelin devient escorté (`npc_roncelin` suit mais n'attaque pas).
- **Ambiance sonore** : crépitement du feu au loin, craquements, cloches d'alarme étouffées ; clé qui tourne, porte qui grince, souffle court de Roncelin ; stinger de révélation à l'apparition de Rostang. Transition : l'urgence de l'incendie retombe, le tempo se calme.
- **Ambiance musicale** *[invention]* : tempo lent (~66 bpm), vièle plaintive et luth, tenues de cordes graves ; émotion : pitié, malaise, gravité. Boucle de 16 mesures ; dans le dernier plan, motif de **cavalcade** (cf. ch1) en sourdine aux timbales, annonçant le boss.
- **Points ouverts** :
  - Hors-champ sur Madeleine : respecté (aucune allusion).
  - Première vue de Rostang ici (registre `npc_rostang_des_baux`) : cohérent avec la fiche.
  - `flag_anna_rejoint_guilhem` est dans le registre en ch4_s8, mais le contrat de chapitre fait arriver Anna **en cours de combat** de ch4_s9 : divergence à arbitrer (proposé : poser le flag en ch4_s9).
