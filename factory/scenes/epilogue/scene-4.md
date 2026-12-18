---
status: approved
chapter: epilogue
scene: 4
---

# Scène 4 (`epilogue_s4`) — Les adieux de Constance et de Hugues

- **Lieu / carte** : `loc_taverne_sanglier_borgne`.
- **Compagnons présents** : les sept. Hugues de Fer (adieu en tant que compagnon, il reste à Marseille).
- **Objectif joueur** : parler à Constance puis à Hugues ; recevoir leurs adieux.
- **Déclencheur / condition de sortie** : `flag_chant_epilogue_joue`. Sortie : avoir terminé le dialogue de Constance ET celui de Hugues (ordre libre) ; la scène 5 s'ouvre alors automatiquement.
- **PNJ** : `npc_constance` (non combattante, jamais compagnon). Hugues de Fer est un compagnon (id `hugues_de_fer`), traité ici en dialogue.
- **Déroulé** :
  1. Constance se lève, s'approche de Guilhem. Silence dans la salle.
  2. Elle remercie le groupe ; elle évoque Madeleine en une phrase, sans détail (consigne de ton de `decisions.md`).
  3. Elle annonce qu'elle reprend l'atelier de sa famille ; les métiers « attendent encore leur place à la commune » (écho discret, sans justifier Aurélien).
  4. Elle offre un souvenir : une sangle de cuir pour la vielle de Guilhem (objet symbolique, sans effet de jeu). Choix OUI/NON : accepter ? (NON → Constance insiste doucement, le joueur finit par accepter : pas de branche).
  5. Hugues prend la parole : il reste viguier, serre la main de Guilhem, plaisante sur sa clé ; il quittera l'équipe à la fin de la scène 5 (compagnon retiré du menu de groupe après le départ).
  6. Les deux adieux terminés, un compagnon lève sa chope : transition vers la scène 5.
- **Combat** : aucun.
- **Indices / objets gagnés** : `item_sangle_de_cuir` (Sangle de cuir, souvenir, aucun effet de jeu) : **à créer** [invention, option du contrat] pour `rpg-systems`. Pas d'indice du Carnet.
- **Dialogues-ébauche** :
  - Constance : « Je ne vous ai pas tout dit de ma sœur. Je n'en dirai pas plus. Elle aurait voulu que je vous remercie. »
  - Constance : « Je rouvre l'atelier. Les métiers de Marseille attendent encore leur place... mais on tient bon. »
  - Constance : « Pour la vielle. Du cuir qui sait attendre. »
  - Guilhem : « Elle chantera mieux, avec ça. »
  - Hugues : « Je garde ma place. Je sais maintenant combien elle est fragile. »
  - Hugues : « Si tu repasses, la clé du cabinet est toujours à ta disposition. » [invention, clin d'œil à `item_cle_du_viguier`]
- **Système** :
  - Message : « Constance vous remet : Sangle de cuir. » (puis « Ce souvenir n'a aucun effet. »)
  - Choix OUI/NON : « Accepter la sangle ? »
  - Pas de sauvegarde.
- **Ambiance sonore** : la salle redevient murmure ; feu, tintement d'un gobelet posé, pas de rire. Stinger discret (note de luth seule) quand Constance prononce le nom de sa sœur. Transition : sur la dernière note du chant (scène 3), la salle applaudit doucement puis tout se calme.
- **Ambiance musicale** [invention] :
  - Humeur : deuil apaisé, reconnaissance, sobriété. Tempo très lent (~60 bpm), 4/4, boucle de 12 mesures.
  - Instruments : luth seul (arpèges lents) avec la vielle en bourdon tenu ; petite flûte qui entre pour Hugues ; chiptune : un canal pulse doux, un triangle pour la basse, très peu de percussion.
  - Référence de boucle : thème de Constance (motif de la quête de justice, ch1-ch5) en version « résolue », sans le rythme de marche ; boucle qui bascule en mode majeur quand Hugues parle (touche de chaleur et d'humour).
- **Points ouverts** :
  - Formulation exacte de la mention de Madeleine à valider par `dialogues` (sans détail, cf. `decisions.md`).
  - `item_sangle_de_cuir` : souvenir facultatif ; à confirmer ou supprimer.
  - Hugues : sort de la partie après la scène 5, ou reste jusqu'à l'écran final ? Proposition : il reste visible en cinématique (scène 6, ◐).
