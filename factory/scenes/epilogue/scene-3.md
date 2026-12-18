---
status: approved
chapter: epilogue
scene: 3
---

# Scène 3 (`epilogue_s3`) — Le Chant du Troubadour

- **Lieu / carte** : `loc_taverne_sanglier_borgne`.
- **Compagnons présents** : les sept ; Constance et Roncelin ne sont plus à la table (Roncelin est parti en scène 2 ; Constance écoute depuis son coin).
- **Objectif joueur** : écouter Guilhem ; option : accompagner au rythme (mini-jeu facultatif, sans échec).
- **Déclencheur / condition de sortie** : choix OUI de la scène 2. Déclenche `cin_epilogue_chant`. Sortie : fin du chant, flag `flag_chant_epilogue_joue` posé, retour au contrôle du joueur dans la salle (scène 4).
- **PNJ** : `npc_tavernier_sanglier` (essuie un verre, silencieux) ; clients de fond (chœur sur le refrain). Aucun autre PNJ nommé.
- **Déroulé** :
  1. La salle se tait ; Guilhem prend la vielle (compétence `chant_de_vielle`, apprise ch1_s3, à titre de clin d'œil). Il accorde l'instrument.
  2. Choix OUI/NON : « Accompagner au rythme ? » (mini-jeu de rythme facultatif, reprise de `mech_spectacle`). NON → cinématique pure, identique.
  3. Premier couplet, voix seule à la vielle : Marseille, le port, ceux qu'on a perdus (Madeleine nommée en un mot, sans détail ; voir dialogues).
  4. Deuxième couplet : la bande, ligne par ligne, chacun son clin d'œil (Hugues et la clé, Averroès et ses onguents, Nedjm et sa poudre, etc.).
  5. Refrain repris par le chœur de la taverne ; plan large sur la salle, la bande aux visages apaisés ; fondu.
  6. Si le mini-jeu a été joué : message de résultat sans échec (« Belle mesure ! » / « La salle chante avec vous. »), aucune pénalité, aucun gain.
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun. `flag_chant_epilogue_joue` posé à la fin.
- **Dialogues-ébauche** (paroles courtes, textes originaux, pas d'extrait du roman) :
  - Guilhem (parlé) : « Une dernière, pour ceux qui ne sont plus là. »
  - Chant, couplet 1 : « Sur le port, le vent s'est tu / Le vicomte est revenu / Une rose est tombée / Que personne n'a oubliée. » [invention]
  - Chant, refrain : « Ô Marseille, garde-nous / L'aube après la nuit si dure. » [invention]
  - Constance (en murmure, hors chant) : « Merci. » (une seule ligne ; la vraie scène est la 4)
- **Système** :
  - Message : « Guilhem joue du *Chant du Troubadour*. »
  - Mini-jeu (optionnel) : 3 à 4 pistes de rythme (A / B), pas de jauge d'échec, pas de Game Over ; durée ~1 min 30.
  - Sauvegarde : non. Pas d'effet sur les stats (le groupe est déjà au niveau final).
- **Ambiance sonore** : la salle se tait, puis seulement la vielle et le crépitement du feu ; sur le refrain, voix de la salle en chœur approximatif, chopes qui tapent la table. Transition : la musique de taverne (scène 2) s'arrête net quand Guilhem pose la main sur la vielle.
- **Ambiance musicale** [invention] :
  - Humeur : recueillement, puis chaleur collective ; mélancolie douce, émotion contenue. Tempo lent (~66 bpm) sur le premier couplet, 3/4 doucement balancé, puis ~80 bpm au refrain.
  - Instruments : vielle à roue en voix principale (bourdon + mélodie), chant masculin simple (Guilhem), puis luth, flûte, tambourin ; version chiptune en pulse/triangle avec un canal « vibrato » imitant la vielle, chœur en 3 canaux à l'unisson pour la reprise (esprit « thème de fin » Dragon Quest).
  - Référence de boucle : non bouclée (cinématique d'une durée fixe, ~2 min) ; le motif du refrain devient le thème d'adieu repris en scènes 4 à 6. Si mini-jeu : la grille se cale sur le même tempo.
- **Points ouverts** :
  - Option mini-jeu de rythme : à valider ; la version « cinématique seule » reste la référence.
  - Textes du chant : ébauches à confier à `dialogues` ; aucune reprise du roman.
  - Nom exact du chant : « Chant du Troubadour » (titre de l'épilogue) ; à confirmer.
