---
status: approved
chapter: ch3
scene: 2
---

# Scène 2 — La route de Provence (`ch3_s2`)

- **Lieu / carte** : `loc_carte_monde_provence` (collines, garrigue, chemins ; zones : sortie des remparts, auberge, camp, village, pied des Baux). [adaptation]
- **Compagnons présents** : les sept + `npc_guide_provence` (non combattant).
- **Objectif joueur** : explorer librement, livrer des combats aléatoires, monter de niveau (5 → 6-7) et gagner des deniers ; découvrir le rôle de chaque classe. Rejoindre ensuite l'auberge.
- **Déclencheur / condition de sortie** : entrée : `flag_carte_monde_ouverte`. Sortie : atteindre la zone de `loc_auberge_grand_chemin` (zone suivante ouverte à un seuil de progression ou de niveau, à fixer par `level-designer`). Les zones camp / village / Baux restent verrouillées dans l'ordre de l'histoire (pas de saut direct aux Baux).
- **PNJ** : aucun PNJ de trame. Rencontres de route facultatives (colporteur, pèlerin) : figurants, à décider par `level-designer`.
- **Déroulé** :
  1. Premier pas sur la carte ; le guide commente le paysage et les distances (« deux jours à l'auberge »).
  2. Premier combat aléatoire déclenché (message de présentation de `mech_combats_aleatoires`).
  3. Exploration libre : chemins, bosquets, coffres cachés (potions, `item_eq_*` simples).
  4. Dialogues de marche facultatifs entre compagnons (touche de camaraderie, ton léger).
  5. Atteinte d'un seuil (niveau 6 ou distance) : le guide indique l'auberge, la zone s'ouvre.
  6. Arrivée à l'auberge → `ch3_s3`.
- **Combat** : rencontres aléatoires.
  - `enemy_ecorcheur` (existant ; `chapters` à corriger de `ch4` en `ch3`, voir registry §« corrections de données »).
  - `enemy_loup_garrigue` (**à créer**, `rpg-systems`) : bêtes en meute, attaque rapide, faible défense.
  - `enemy_sanglier_garrigue` (**à créer**) : une seule bête robuste, charge forte.
  - Enseignement : rôle des classes (Hugues protège, Averroès soigne, Locksley frappe à distance, Nedjm étourdit par `mech_tour_de_bateleur`, Guilhem soutient avec `chant_de_vielle`, Anna Maria `vol_a_la_tire`). Le guide n'est jamais ciblé.
- **Indices / objets gagnés** : aucun indice. Butin de combat, deniers ; niveau 7 visé avant le camp. Mécanique : `mech_combats_aleatoires`.
- **Dialogues-ébauche** :
  - **SYSTÈME** : « Des ennemis surgissent ! »
  - **GUIDE** : « Restez groupés, je tiens les chevaux ! »
  - **LOCKSLEY** (après un loup) : « Les loups de Provence ont meilleure mâchoire que ceux de Sherwood. » *(trait d'humour)*
  - **BARTOLOMÉO** : « Une garrigue, un peu de thym, et des loups : un décor de théâtre. »
  - **HUGUES** : « On ne perd pas de temps. L'auberge avant la nuit. »
- **Système** :
  - Menu de combat : Attaquer / Compétences / Objets / Fuir.
  - Messages type : « 2 Loups de la garrigue apparaissent ! », « Victoire ! Chaque compagnon gagne N EXP et N deniers ! », « Niveau supérieur ! ».
  - Pas de point de sauvegarde ; sauvegarde libre selon règle générale.
  - Taux de rencontres et tables de zones : **à définir** par `rpg-systems` / `level-designer`.
- **Ambiance sonore** : vent dans la garrigue, cigales, sabots et grincement de charrette, craquement de branches ; stinger court de « rencontre » (cuivre bref) et fanfare de victoire. Transition avec s1 : le thème de départ se fond dans le thème de route.
- **Ambiance musicale** *[invention]* :
  - Piste « Routes de Provence » : tempo allant (≈ 120 bpm), 4/4 rythmé comme une marche.
  - Instrumentation chiptune : vielle à roue (onde pulse 25 %), flûte à bec en carrée en contre-chant, luth pincé en arpèges, tambourin sur canal bruit.
  - Émotion : aventure ouverte, liberté, soleil. Boucle de ~64 mesures, deux sections A/B pour limiter la lassitude des combats répétés. Piste de combat de route séparée, plus nerveuse (≈ 150 bpm), à noter dans l'index.
- **Points ouverts** :
  - Loups et sangliers à créer ; `enemy_ecorcheur` à corriger (chapitre).
  - Nombre de zones et verrouillage progressif : `level-designer`.
  - Piste de combat aléatoire (hors thème de zone) à prévoir.
