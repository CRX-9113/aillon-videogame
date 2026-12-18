---
status: approved
chapter: epilogue
scene: 5
---

# Scène 5 (`epilogue_s5`) — Chacun sa route

- **Lieu / carte** : `loc_taverne_sanglier_borgne`.
- **Compagnons présents** : les sept.
- **Objectif joueur** : parler à chaque compagnon pour apprendre ce qu'il va faire ; clore les adieux.
- **Déclencheur / condition de sortie** : fin de la scène 4. Sortie : avoir parlé aux sept compagnons (compteur discret 0/7, non affiché) puis, au dernier, un choix OUI/NON « Quitter la taverne ? ». OUI pose `flag_adieux_faits` et ouvre la scène 6.
- **PNJ** : le tavernier (rappel de fermeture à la fin) ; aucun autre PNJ nommé.
- **Déroulé** (devenir des compagnons, conforme à la décision du 2026-12-15 dans `docs/bible/decisions.md`) :
  1. Guilhem : il part pour Toulouse rendre compte au comte [roman, à vérifier] ; Bartoloméo l'accompagne comme écuyer [décision 2026-12-15].
  2. Locksley : part avec Guilhem à Toulouse [roman, à vérifier] ; Anna Maria voyage avec lui, puis vers l'Angleterre (itinéraire exact à régler, voir points ouverts) [décision 2026-12-15].
  3. Hugues : reste viguier (voir scène 4) ; Averroès : reste à Marseille auprès d'Hugues, « pour un temps », puis reprendra sa route (à définir) [adaptation].
  4. Nedjm : reste un temps à Marseille, ses « tours » désormais respectés (à définir) [adaptation].
  5. Bartoloméo et Anna Maria : un détail ambigu relance le doute sans conclure : Anna glisse une lettre cachetée dans sa manche, Bartoloméo la voit et se tait ; Carnet : message sans résolution (voir système). `clue_mission_saltimbanques` reste ouvert.
  6. Fin du tour de table : le tavernier annonce la fermeture ; tous se lèvent ; OUI à « Quitter la taverne ? » (NON → le joueur peut reparler à qui il veut).
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun. `clue_mission_saltimbanques` : **allusion seulement, sans résolution** (le sceau de la lettre n'est pas montré, son destinataire non plus).
- **Dialogues-ébauche** :
  - Guilhem : « Toulouse m'attend. Le comte veut un récit, pas un chant. »
  - Bartoloméo : « Moi, écuyer de Guilhem ? Il faudra m'apprendre à tenir un cheval. »
  - Locksley : « Je vais jusqu'à Toulouse. Après... l'Angleterre a de bons arcs et de mauvaises routes. »
  - Anna : « Je pars avec lui. Quelqu'un doit surveiller ses flèches. »
  - Averroès : « Je reste auprès d'Hugues. Une ville a besoin de médecins autant que de gardes. »
  - Nedjm : « Mes tours ne font plus peur, ils font rire. C'est un bon début. »
  - Anna (à part, à Bartoloméo) : « Rien. Une lettre pour une amie. » Bartoloméo : « Oui. Une amie. » (ambigu volontairement)
- **Système** :
  - Message Carnet (sans résolution) : « Le Carnet note : une question reste ouverte. »
  - Choix OUI/NON : « Quitter la taverne ? »
  - Pose de `flag_adieux_faits` après le OUI. Pas de sauvegarde (elle est à la fin de la scène 6).
  - Menu de groupe : désactivé/grisé (la composition ne compte plus).
- **Ambiance sonore** : salle en fin de soirée, murmures qui s'éteignent, quelques chaises qui raclent, braises. Transition : la musique de la scène 4 se prolonge sans coupure, puis on glisse vers les motifs individuels.
- **Ambiance musicale** [invention] :
  - Humeur : tendresse, séparation, petit sourire ; chaque compagnon a quelques mesures de son leitmotiv. Tempo lent à médium (~72 bpm), 4/4, boucle de 16 mesures qui se « déplie » d'un thème à l'autre.
  - Instruments : vielle, luth, flûte, tambourin ; chiptune pulse 12,5 % pour Nedjm (oriental), triangle chaud pour Hugues, lignes plus vives et pizzicato pour Bartoloméo/Anna ; sur la lettre d'Anna, un accord suspendu (sans résolution).
  - Référence de boucle : thèmes de chaque compagnon enchaînés (ch1-ch2) ; le thème d'adieu du chant (scène 3) en fil rouge ; boucle jusqu'à la sortie de la taverne.
- **Points ouverts** :
  - **Contrat aligné** sur la décision canon (2026-12-15) : `factory/story/epilogue/chapter.md` ne prévoit plus de retour à Rome.
  - Itinéraire exact Locksley/Anna (Toulouse puis Angleterre ?) : à régler par l'utilisateur.
  - Compatibilité avec le doute « espions d'Innocent III » : la lettre cachetée est un ajout ambigu [adaptation, à valider].
  - Averroès et Nedjm : devenir « à définir » dans le contrat ; formulation volontairement ouverte.
