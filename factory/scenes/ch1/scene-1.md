---
status: approved
chapter: ch1
scene: 1
id: ch1_s1
---

# Scène 1 — L'arrivée du troubadour

- **Lieu / carte** : `loc_quais_vieux_port` (existant au registre ; carte à produire par `level-designer`).
- **Compagnons présents** : Guilhem seul (niveau 1, 20 deniers, 2 `item_potion_d_herbes`).
- **Objectif joueur** : prendre en main le déplacement et le dialogue, recueillir les rumeurs du port, être orienté vers le viguier Hugues de Fer.
- **Déclencheur / condition de sortie** : début de partie (après titre). Sortie : la sortie vers l'Hôtel du Viguier est bloquée tant que `npc_garde_port` n'a pas parlé ; les deux autres PNJ restent facultatifs (ordre libre). Suite : `ch1_s2`.
- **PNJ** : `npc_marchand_genois`, `npc_vieux_pecheur`, `npc_garde_port` (dialogues canon), `npc_badaud_quais` (rumeurs génériques, sans nom).
- **Déroulé** :
  1. `cin_ch1_ouverture` : écran noir, texte défilant lettre par lettre (« An de grâce 1198… », canon). Mention : Guilhem est envoyé par le comte de Toulouse [roman] (une phrase, sans détail).
  2. `cin_ch1_cavalcade` [invention] : nuit, depuis la nef, Guilhem voit passer des cavaliers pressés, une silhouette chargée en travers d'une selle. Un visage est éclairé une seconde par une torche. Rien n'identifie Rostang à l'écran. Pose `flag_cavalcade_vue`.
  3. Aube : Guilhem pose le pied sur le quai, contrôle rendu au joueur. Message système d'aide (déplacement, touche d'action).
  4. Exploration libre : marchand génois, vieux pêcheur, badauds. Coffre/bonus mineur : rumeurs seulement (pas d'objet obligatoire).
  5. Le garde du port oriente vers le viguier ; la sortie s'ouvre ; transition vers l'Hôtel.
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun indice du Carnet (le Carnet s'ouvre en `ch1_s4`). Drapeau : `flag_cavalcade_vue`.
- **Dialogues-ébauche** (canon de `chapitres.md` §7, repris tel quel ; ajouts courts marqués [invention]) :
  - *Texte défilant* : « An de grâce 1198. Depuis la première croisade, Marseille s'est formidablement enrichie. Mais l'or attire les convoitises. »
  - **GUILHEM** : « Ah, Marseille... L'odeur du sel, du poisson et des intrigues. Voyons un peu ce qui se raconte sur les quais. »
  - **MARCHAND GÉNOIS** : « Bienvenue à Marseille, étranger ! Ici, tout s'achète et tout se vend... même le silence. »
  - **VIEUX PÊCHEUR** : « Méfie-toi de la nuit, jeune homme. Entre les écorcheurs hors des murs et les querelles entre le vicomte Roncelin et les consuls, la ville est une poudrière ! »
  - **GARDE DU PORT** : « Tu cherches du travail avec cette épée ? Passe donc voir le viguier Hugues de Fer, à son hôtel. Il a toujours besoin de bras fiables. »
  - **BADAUD** [invention] : « Des cavaliers ont filé cette nuit, tu les as vus ? Moi, je n'ai rien vu. Je n'ai jamais rien vu. »
  - **GUILHEM** (si le joueur reparle au garde avant les autres) [invention] : « Le viguier, hein ? Je finirai bien par le trouver. »
- **Système** : « Guilhem arrive à Marseille ! » ; aide de contrôle ; message de sortie bloquée : « Un garde du port te fait signe. Écoute-le d'abord. » Pas de sauvegarde (point sûr = `sv_ch1_serment`, ch1_s6) [adaptation : à confirmer, voir points ouverts].
- **Ambiance sonore** : mer, cordages, mouettes, cris de marché, cloches lointaines. Cinématique de cavalcade : sabots étouffés, une torche qui crépite, coupure nette au retour au jour.
- **Ambiance musicale** [invention] :
  - *Ouverture* : vielle à roue seule, thème de Guilhem (motif court, mélancolique), lent (≈ 60 bpm), non bouclé, fondu sur le texte défilant.
  - *Cavalcade* : tambourin sourd et bourdon grave, ≈ 100 bpm, tension sans mélodie, stinger sec à la vue du visage.
  - *Quais* (boucle ~1 min) : tempo vif ≈ 120 bpm, flûte, luth, tambourin, couleur provençale/méditerranéenne en chiptune 4 voix façon thème de ville Dragon Quest ; emprunte au thème de Guilhem sans le citer en entier.
- **Points ouverts** :
  - Le canon met « enlèvement » dans la bouche des PNJ (« querelles vicomte/consuls ») ; ici rien ne contredit l'attaque de la maison de rendez-vous.
  - Nombre exact de badauds et rumeurs : à décider avec `level-designer`.
