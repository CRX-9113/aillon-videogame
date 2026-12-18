---
status: approved
chapter: ch3
scene: 6
---

# Scène 6 — Village-étape (`ch3_s6`)

- **Lieu / carte** : `loc_village_etape` (extérieur : place, chapelle, boutiques, costumier ; repos et sauvegarde). [adaptation]
- **Compagnons présents** : les sept + `npc_guide_provence` (jusqu'à son départ).
- **Objectif joueur** : s'équiper, acheter les trois déguisements, recueillir des rumeurs, sauvegarder ; le guide prend congé.
- **Déclencheur / condition de sortie** : entrée : zone ouverte après le camp (s4) ; s5 facultatif. Sortie : les trois déguisements achetés → `flag_deguisements_obtenus` ; départ du guide → `flag_guide_parti` ; `sv_ch3_village` ; la zone du pied des Baux s'ouvre.
- **PNJ** : `npc_costumier_etape` (vend les costumes, boutique d'équipement `item_eq_*`) ; `npc_villageois_etape` (rumeurs, plan du château) ; `npc_guide_provence` (adieux).
- **Déroulé** :
  1. Arrivée : la cloche de la chapelle sonne, la route est paisible.
  2. Exploration : boutiques (armes, armures, potions), repos à l'auberge du village ou sur le banc (`mech_boutique_repos`).
  3. Costumier : trois objets de quête, à prix fixe (env. 120 deniers) :
     - `item_deguisement_medecin` (Averroès, Locksley, Nedjm) ;
     - `item_deguisement_saltimbanque` (Bartoloméo, Anna Maria) ;
     - `item_deguisement_menestrel` (Guilhem).
     Si l'or est insuffisant, Hugues avance la somme (pas de blocage).
  4. Villageois : parle du château du Sire (bien défendu), de la route et des gens qui se rendent aux Baux ; sa rumeur est prolongée en s7. Si `flag_camp_ecorcheurs_nettoye`, il remercie le groupe (récompense mineure).
  5. Scène d'adieu du guide : il annonce qu'il rentre à Marseille (« mission accomplie »), souhaite bonne chance, part avec les mules → `flag_guide_parti`. En coulisse, sans que cela soit dit : il va rapporter à Aurélien (`clue_guide_d_aurelien` reste ouvert, non montré).
  6. Essayage des costumes (petite scène comique), puis sauvegarde proposée.
- **Combat** : aucun.
- **Indices / objets gagnés** :
  - Objets : `item_deguisement_medecin`, `item_deguisement_saltimbanque`, `item_deguisement_menestrel` (à créer) ; équipement `item_eq_*` (à créer par `rpg-systems`).
  - Aucun indice nouveau (la rumeur sur le château est consolidée en s7 : `clue_plan_chateau_rumeurs`).
  - `mech_deguisement` : costumes acquis, détermine qui est admis où au ch4.
- **Dialogues-ébauche** :
  - **COSTUMIER** : « Médecin, saltimbanques, ménestrel ? J'ai tout, du velours au grelot. »
  - **BARTOLOMÉO** : « Des grelots ! Anna, nous sommes sauvés. »
  - **ANNA MARIA** : « Je garde le rouge. »
  - **AVERROÈS** : « La robe d'un médecin de cour. Je l'ai portée à Damas, autrefois. » *(à vérifier : détail de biographie non dans le canon)*
  - **HUGUES** (si manque d'or) : « Je règle la note. Allez, ne discutez pas. »
  - **VILLAGEOIS** : « Le château ? Haut, froid et bien gardé. »
  - **GUIDE** : « Ma tâche s'arrête ici. Je rentre à Marseille. Bon vent à la troupe ! »
  - **GUILHEM** : « Merci, ami. Dis à Marseille que nous tenons la route. »
  - ▶ **OUI / NON** : « Acheter les tenues (120 deniers) ? »
- **Système** :
  - « Le guide quitte le groupe. »
  - « Tenues obtenues ! » (message pour chaque costume).
  - « Sauvegarder dans le Carnet ? » (`sv_ch3_village`). Repos : PV/PM restaurés.
  - Pas de blocage possible : prix garanti abordable, avance de Hugues.
- **Ambiance sonore** : cloche de chapelle, poules, marteau de forgeron, enfants au loin ; flûte pastorale. Stinger discret « achat réussi ». Transition avec s4/s5 : la tension du camp retombe, le tambour s'efface au profit du pastoral.
- **Ambiance musicale** *[invention]* :
  - Piste « Village-étape » : tempo tranquille (≈ 92 bpm), 6/8 en balancement.
  - Instrumentation chiptune : flûte pastorale en carré, galoubet et tambourin provençal (canal bruit court), luth en arpèges, cloche en onde triangle.
  - Émotion : paix, humour léger, mélancolie douce à l'adieu du guide (la même mélodie ralentie). Boucle de ~32 mesures ; reprise « adieu » de 8 mesures.
- **Points ouverts** :
  - 120 deniers par costume ou pour l'ensemble ? Contrat ambigu (« environ 120 deniers » par objet ou au total) : à trancher par `rpg-systems`.
  - Récompense de village liée à `flag_camp_ecorcheurs_nettoye` : à définir.
  - Biographie d'Averroès (robe de cour) : à vérifier, sinon retirer la réplique.
  - Ordre des rôles : la réplique de Guilhem ne doit pas laisser entendre le soupçon sur le guide.
