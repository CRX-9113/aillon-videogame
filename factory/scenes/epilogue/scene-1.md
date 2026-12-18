---
status: approved
chapter: epilogue
scene: 1
---

# Scène 1 (`epilogue_s1`) — Le lendemain sur les quais

- **Lieu / carte** : `loc_quais_vieux_port` (carte canon, `lieux.md`). Zone `loc_place_du_port` visible mais sans événement : on n'y retourne pas (lieu de la pendaison, hors-champ).
- **Compagnons présents** : les sept (Guilhem mène ; les six autres suivent en file). Niveau 13-14, aucun combat.
- **Objectif joueur** : reprendre pied à Marseille, écouter la ville, puis aller à la taverne.
- **Déclencheur / condition de sortie** : entrée automatique après `flag_ch5_termine` (fin ch5_s7). Sortie : parler à au moins un badaud, puis franchir la sortie « Ville Basse » (transition vers la scène 2 via `loc_ville_basse`, simple écran de passage). Pas de combat aléatoire.
- **PNJ** : `npc_badaud_quais` (3-4 modèles génériques : pêcheur, marchande de poisson, mousse, garde du port). Roles génériques de ch1_s1, ici apaisés.
- **Déroulé** :
  1. Fondu depuis la fin du ch5 ; texte d'ouverture : « Le lendemain. Marseille respire. » [adaptation]
  2. Le groupe marche librement sur les quais (mêmes décors qu'au ch1, mais sans les rumeurs inquiètes : nefs amarrées, filets, mouettes).
  3. Conversations libres avec les badauds : rumeurs apaisées, la pendaison évoquée à mi-mot (jamais de détail), les consuls « font leurs comptes », Roncelin est « de retour, c'est déjà ça ».
  4. Une réplique cosmétique d'un badaud selon `flag_choix_conscience_vu` (voir dialogues) : aucun effet sur la suite.
  5. Un compagnon propose de « boire un coup » : OUI → transition vers la taverne ; NON → le joueur continue à discuter.
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun. (Le Carnet ne s'enrichit pas ; `clue_mission_saltimbanques` reste ouvert.)
- **Dialogues-ébauche** :
  - Pêcheur : « Vous êtes ceux du vicomte ? Marseille vous doit bien une tournée. »
  - Marchande : « On a pendu un homme hier. Ça n'a rendu personne à sa famille... mais le port dort mieux. »
  - Mousse : « Guilhem ! Le ménestrel ! Tu chantes ce soir ? » (amorce de la scène 3)
  - Badaud, si `flag_choix_conscience_vu` = vrai : « Il paraît que tu as hésité, devant la potence. Moi, je n'aurais pas su non plus. »
  - Badaud, si faux (variante) : « Tu n'as pas flanché, toi. Ça se voit à ta façon de marcher. » [invention, ton]
  - Guilhem : « Allons à la taverne. J'ai la gorge sèche. »
- **Système** :
  - Message : « Le groupe se remet en route. » Pas de menu de combat actif ; menu Objets/Équipement libre.
  - Choix OUI/NON : « Aller au Sanglier Borgne ? » (OUI / NON).
  - Pas de sauvegarde obligatoire ici (rappel : la dernière sauvegarde `sv_epilogue_fin` est en scène 6).
- **Ambiance sonore** : mer, mouettes, cordages, voix de marché lointaines ; pas de stinger. Transition : le thème grave de la pendaison (ch5_s7) s'éteint, la mer reprend seule avant la musique.
- **Ambiance musicale** [invention] :
  - Humeur : aube calme, mélancolie douce, un peu de soulagement. Tempo lent (~70 bpm), 4/4, boucle de 16 mesures.
  - Instruments : flûte à bec solo sur bourdon de vielle à roue, luth en arpèges clairsemés, tambourin très doux ; timbre chiptune carré 2 canaux + triangle pour la basse (façon Dragon Quest, thème de ville au matin).
  - Référence de boucle : reprise du thème des quais du ch1, mais ralenti et passé en mode mineur doux ; boucle sans coupure tant que le joueur reste sur la carte.
- **Points ouverts** :
  - Réplique cosmétique selon `flag_choix_conscience_vu` : formulation exacte à valider par `dialogues`.
  - Faut-il montrer la potence au loin ? Proposition : non (hors-champ, cohérent avec ch5_s7).
