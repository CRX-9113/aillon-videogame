---
status: approved
chapter: ch1
scene: 3
id: ch1_s3
---

# Scène 3 — Embuscade dans la ruelle

- **Lieu / carte** : `loc_ruelle_embuscade` (petite carte extérieure, à produire par `level-designer`).
- **Compagnons présents** : trio (Guilhem, Hugues, Averroès).
- **Objectif joueur** : apprendre le combat au tour par tour : Attaquer, Compétences, Objets, Fuir.
- **Déclencheur / condition de sortie** : déclenchement scripté en milieu de ruelle. Sortie : victoire (la défaite renvoie au début du combat ; pas de game over en tutoriel). Suite : `ch1_s4`.
- **PNJ** : aucun (les 2 ennemis parlent).
- **Déroulé** :
  1. Trajet court dans la ruelle (échos, eau qui goutte).
  2. Deux coupe-jarrets barrent la route ; ils reconnaissent Hugues.
  3. Combat tutoriel guidé par messages : Attaquer ; apprentissage du **Chant de vielle** (Guilhem) ; **Onguent d'Ibn Rushd** (Averroès) ; **garde du viguier** (Hugues protège un allié).
  4. Victoire : EXP, deniers. Les compagnons commentent (« payés pour que personne ne fourre son nez » : on a voulu empêcher l'enquête).
  5. Sortie vers la maison de rendez-vous.
- **Combat** : 2 × `enemy_coupe_jarret_port` (existant, stats `null` : à chiffrer par `rpg`). Combat obligatoire, facile. Enseignement : menu complet, buff d'équipe, soin, rôle de tank, option Fuir (désactivée ici : « On ne fuit pas devant le viguier ! »). Récompense indicative : 12 EXP et 18 deniers par compagnon [canon].
- **Indices / objets gagnés** : compétences `chant_de_vielle` et `onguent_d_ibn_rushd` ; rôle `mech_garde_hugues`. Flag : `flag_tutoriel_combat_termine`. Butin : deniers uniquement.
- **Dialogues-ébauche** :
  - **COUPE-JARRET** : « Halte-là, messire le viguier ! On nous a payés pour que personne ne fourre son nez dans cette affaire... »
  - **HUGUES** : « Payés ? Par qui ? » — **COUPE-JARRET** [invention] : « Ça, mon bon seigneur, on ne le dit pas. »
  - *Système* : « 2 Coupe-jarrets du port apparaissent ! »
  - *Système* [tutoriel] : « Choisis une action : Attaquer, Compétences, Objets, Fuir. »
  - *Système* : « Guilhem joue un air entraînant ! L'attaque de toute l'équipe augmente ! »
  - *Système* : « Averroès applique un Onguent d'Ibn Rushd ! Guilhem récupère 15 PV ! »
  - *Système* : « Victoire ! Chaque compagnon gagne 12 EXP et 18 deniers ! »
  - **HUGUES** [invention] : « Des mercenaires de quai. Quelqu'un a de l'argent et peu de scrupules. »
- **Système** : messages ci-dessus ; tutoriel pas à pas à ne pas répéter ; pas de sauvegarde ; soins hors combat conseillés avant la scène suivante.
- **Ambiance sonore** : échos de ruelle, goutte d'eau, pas qui s'arrêtent ; tintement de lames ; stinger de victoire.
- **Ambiance musicale** [invention] :
  - Approche : silence relatif, goutte d'eau, bourdon grave, tension basse.
  - Combat : boucle de bataille vive (≈ 150 bpm), tambourin et percussions en avant, vielle qui martèle un ostinato en chiptune ; couleur d'urgence, pas de dramatisation lourde (tutoriel).
  - Victoire : fanfare de 4 s, retour ensuite à une boucle de marche calme.
- **Points ouverts** :
  - Stats et valeurs de soins/buffs (15 PV du canon) : `rpg`.
  - Niveau 3 en sortie du chapitre : le gain d'EXP de ce seul combat ne suffit sans doute pas, `rpg` doit ajuster la courbe ou ajouter des EXP de quête.
  - Nom de la compétence de garde de Hugues : à définir par `rpg`.
