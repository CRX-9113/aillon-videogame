---
status: approved
chapter: ch3
scene: 1
---

# Scène 1 — Sortie des remparts (`ch3_s1`)

- **Lieu / carte** : `loc_porte_marseille` (petite carte extérieure), puis bascule sur `loc_carte_monde_provence` (zone de départ). [adaptation]
- **Compagnons présents** : les sept (`guilhem_d_ussel`, `hugues_de_fer`, `averroes`, `robert_de_locksley`, `bartolomeo`, `anna_maria`, `nedjm_arslan`) + `npc_guide_provence` (suiveur non combattant, jamais ciblé).
- **Objectif joueur** : franchir la porte de Marseille, rencontrer le guide, découvrir la carte du monde. Niveau d'entrée : 5 (6 si annexe de ch2 faite) ; or env. 250 (+300 avec annexe).
- **Déclencheur / condition de sortie** : entrée : `flag_ch2_termine`, `flag_plan_infiltration_valide`, `flag_guide_aurelien_accepte`. Sortie : le joueur passe le panneau de la carte du monde → `flag_depart_marseille`, `flag_carte_monde_ouverte` ; enchaîne sur `ch3_s2`.
- **PNJ** : `npc_guide_provence` (jeune homme aimable et sûr de lui, **nom jamais donné**, s'occupe des vivres et des chevaux) ; garde de la porte (figurant, sans id de registre à créer : utiliser un PNJ générique) ; Constance en figurant d'adieu (optionnel, à valider).
- **Déroulé** :
  1. Fondu : aube devant la porte, le convoi (une charrette, deux mules) attend.
  2. Dialogue de départ : Hugues rappelle le plan (arriver aux Baux, entrer par la porte des gens de bien) ; le guide se présente (envoyé par le syndic Aurélien, qui « veut voir la justice rendue »).
  3. Mini-exploration de la petite carte : le joueur peut parler au garde, aux compagnons, fouiller la charrette (potion d'herbes).
  4. Le guide propose de montrer la route ; **choix OUI / NON** : « Quitter Marseille maintenant ? » (NON = retour libre en ville pour achats, une dernière fois ; aucune pénalité).
  5. Franchissement de la porte : fondu, la carte du monde s'ouvre ; tutoriel `mech_carte_monde` (déplacement, repères d'auberge, de camp, de village).
  6. Le guide reste dans la file derrière Guilhem (suiveur visuel).
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun indice. Objet : 1-2 `item_potion_d_herbes` dans la charrette (existant `data/items/potion_d_herbes.json`). Mécanique introduite : `mech_carte_monde`.
- **Dialogues-ébauche** :
  - **GUIDE** : « Bien le bonjour, la troupe ! Je connais chaque ornière d'ici aux Baux. »
  - **HUGUES** : « Reste près des chevaux. Et ouvre l'œil : la route n'est pas sûre. »
  - **ANNA MARIA** : « Une route, un ciel, une bonne troupe. Que demander de plus ? »
  - **LOCKSLEY** : « Un guide qui sourit trop, c'est suspect… ou bien payé. » *(trait d'humour, sans accuser ; aucun dialogue ne nomme Aurélien comme suspect.)*
  - **GUILHEM** : « Allons, la Provence nous attend. »
  - ▶ **OUI / NON** : « Quitter Marseille ? »
- **Système** :
  - « Le guide rejoint le groupe. Il ne combat pas. »
  - « La carte du monde est ouverte ! »
  - Pas de sauvegarde ici (la dernière est celle de ch2 ; sauvegarde libre possible au Carnet si `mech_sauvegarde_carnet` l'autorise hors point `sv_*` : à valider).
- **Ambiance sonore** : bruits de porte et de herse, sabots sur pavés puis sur terre battue, cloches lointaines de Saint-Victor qui s'éloignent, mouettes qui s'effacent au profit du vent. Stinger doux à l'ouverture de la carte. Transition avec ch2 : coupure de la musique de conseil de guerre, silence bref, puis entrée du thème de route.
- **Ambiance musicale** *[invention]* :
  - Piste « Départ de Marseille » : tempo moyen-vif (≈ 108 bpm), marche à 2/4.
  - Instrumentation chiptune : mélodie principale en onde carrée imitant la flûte à bec, bourdon de vielle à roue en onde triangle, tambourin sur canal bruit.
  - Émotion : élan, légèreté, un peu de nostalgie du port. Boucle de ~32 mesures ; ré-utilisée comme base du thème de la carte du monde (s2), variante plus ample.
- **Points ouverts** :
  - Figuration de Constance à la porte : à valider (non prévue au contrat).
  - Sauvegarde libre hors point `sv_*` : à confirmer avec `rpg-systems`.
  - Taille de la petite carte : `level-designer`.
