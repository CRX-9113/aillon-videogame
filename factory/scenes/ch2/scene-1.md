---
status: approved
chapter: ch2
scene: 1
id: ch2_s1
---

# Scène 1 — Le Marché et les Tavernes

- **Lieu / carte** : `loc_ville_basse` (hub), `loc_armurerie_ville_basse`, `loc_apothicaire_ville_basse`, `loc_taverne_sanglier_borgne`.
- **Compagnons présents** : `guilhem_d_ussel`, `hugues_de_fer`, `averroes` (trio). Niveau 3, environ 150 deniers (bourse du viguier incluse).
- **Objectif joueur** : s'équiper, se reposer, écouter les rumeurs de la Ville Basse ; trouver la piste des saltimbanques demandée par Hugues.
- **Déclencheur / condition de sortie** : entrée : `flag_ch1_termine` + `flag_ville_basse_ouverte` (la Ville Basse s'ouvre à la fin de ch1_s6). Sortie : avoir parlé à l'habitué de la taverne (rumeurs), ce qui déverrouille `ch2_s2` (une dispute éclate vers les abords des entrepôts). Les boutiques restent accessibles ensuite.
- **PNJ** : `npc_armurier`, `npc_apothicaire`, `npc_tavernier_sanglier`, `npc_habitue_taverne` (plusieurs habitués, rôle générique). Pas de noms propres [invention : rôles seulement].
- **Déroulé** :
  1. Écran de titre « Chapitre 2 : Sept contre les Baux ». Guilhem, Hugues et Averroès débouchent dans la Ville Basse (marché, étals, bruit de marteaux). Hugues rappelle sa consigne : demander après les saltimbanques romains (ch1_s6).
  2. Exploration libre du marché : PNJ de rue (marchande d'olives, gamin, portefaix) donnent des échos de ville ; les consuls s'agitent, on parle du vicomte « parti en voyage » [rumeur ; le vrai sort est connu des joueurs].
  3. Armurerie : l'armurier présente la boutique (`mech_boutique_repos`) ; équipement de base pour le trio.
  4. Apothicaire : potions d'herbes et nouvel **Antidote d'herbes** ; Averroès commente les prix et la qualité des simples. Pas de lien avec l'opium (le fil de l'apothicaire est dormant, ch5_s3).
  5. Taverne *Le Sanglier Borgne* : le tavernier propose le repos (OUI/NON) ; les habitués parlent d'un bateleur étranger « qui fait cracher le feu » (c'est Nedjm, sans le nommer) et d'un duo de saltimbanques romains « qui ne restent jamais deux nuits au même endroit ».
  6. Sauvegarde libre `sv_ch2_taverne`. À la sortie, un cri et un bruit de chute montent des abords des entrepôts : début de `ch2_s2`.
- **Combat** : aucun (scène de respiration après le tutoriel de ch1). Pas de combats aléatoires en Ville Basse [adaptation].
- **Indices / objets gagnés** : aucun indice. Achats : `item_potion_d_herbes`, `item_antidote_herbes` (à créer), `item_eq_*` (à créer, ids laissés à `rpg-systems`). Le Carnet est rappelé (menu) : il liste les six indices de ch1.
- **Dialogues-ébauche** :
  - **HUGUES** : « Ouvre l'œil, Guilhem. La Ville Basse parle beaucoup, et ne dit jamais tout. »
  - **ARMURIER** : « Un chevalier sans bonne lame, c'est un troubadour sans voix ! Regarde donc. »
  - **AVERROÈS** (à l'apothicaire) : « Ce simple est desséché. Je m'en méfierais, mais l'antidote, lui, est honnête. »
  - **TAVERNIER** : « Une chambre, un bon feu et un lit sans punaises (ou presque) : 10 deniers. [indicatif] » ▶ **OUI / NON** (NON : « Reviens quand tu tomberas de fatigue. »)
  - **HABITUÉ** : « Un bateleur du bout du monde crache du feu sur la place. Le clergé fronce le nez. Et deux Romains, un homme, une femme, volent… pardon, *amusent* le monde près de l'ancienne place. »
  - **GUILHEM** : « Des saltimbanques romains. Ça tombe bien, c'est justement ce que cherche le viguier. »
- **Système** : « Bienvenue à la boutique. » ; « Guilhem se repose. PV et PM restaurés ! » ; « Sauvegarder dans le Carnet d'enquête ? » (`sv_ch2_taverne`). Message à l'achat : « Averroès s'équipe de… » selon items. Prix et soldes de repos : [indicatifs], à calibrer par `rpg-systems`.
- **Ambiance sonore** : foule du marché, coups de marteau de l'armurier, cris de colporteurs, mouettes lointaines ; intérieur taverne : chopes, rires, feu qui crépite. Jingle court d'achat et jingle de repos (type « nuit à l'auberge »). Transition : fondu depuis la fin de ch1_s6 (hôtel du viguier) vers la rue animée.
- **Ambiance musicale** [invention] :
  - Marché : boucle ~108 bpm, 4/4, mode dorien ; luth (onde carrée) et flûte (onde pulsée) en dialogue, tambourin en bruit blanc court, basse triangle. Humeur : curieuse, vivante, un soupçon de soleil provençal. Boucle ~32 mesures (`bgm_ch2_ville_basse`).
  - Taverne : ~92 bpm, 6/8 balancé, vielle et luth, légère à la Dragon Quest village (sans citer de thème existant). Boucle ~16 mesures (`bgm_ch2_taverne`). Les noms de boucles sont des propositions, non présents au registre.
- **Points ouverts** :
  - Prix, stocks et listes `item_eq_*` : à définir par `rpg-systems`.
  - La phrase du vicomte « parti en voyage » : vérifier si le public de la ville connaît la disparition (cohérence avec ch1_s6 / `overview.md`).
