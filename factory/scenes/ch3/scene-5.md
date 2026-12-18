---
status: approved
chapter: ch3
scene: 5
---

# Scène 5 — Le chef des écorcheurs (facultatif) (`ch3_s5`)

- **Lieu / carte** : `loc_camp_ecorcheurs` (fond du camp, enclos du chef, derrière la tente de commandement). [adaptation]
- **Compagnons présents** : les sept (le guide reste au bivouac).
- **Objectif joueur** : vaincre le mini-boss facultatif pour de l'expérience et du butin, et tester l'équipe avant les Baux.
- **Déclencheur / condition de sortie** : entrée : `flag_palissade_detruite` et passage choisi par le joueur au fond du camp (avertissement). Sortie : victoire → `flag_camp_ecorcheurs_nettoye` ; défaite ou refus : retour à la carte sans perte de trame.
- **PNJ** : aucun (le chef est un ennemi, `enemy_chef_ecorcheurs`).
- **Déroulé** :
  1. Le joueur s'approche de l'enclos ; message d'avertissement (OUI / NON).
  2. Le chef interpelle la troupe (menace courte, sans indice de trame).
  3. Combat : le chef + 2 `enemy_ecorcheur`.
  4. Victoire : butin, expérience, point d'étape sur la carte ; niveau 7 atteint, 8-9 avec ce combat (avec le butin).
  5. Retour libre vers la carte du monde ; la zone du village-étape est accessible.
- **Combat** : `enemy_chef_ecorcheurs` (**à créer**, [invention]) + 2 × `enemy_ecorcheur`. Mini-boss **facultatif** ; enseignement : test avant les Baux (gestion des soins, protection de Hugues, usage mesuré du `item_feu_persan`). Aucun indice de trame.
- **Indices / objets gagnés** : aucun indice. Butin (deniers, équipement `item_eq_*` rare, à définir), expérience ; `flag_camp_ecorcheurs_nettoye`. Récompense du village associée (cf. registry : lecture en s6).
- **Dialogues-ébauche** :
  - **CHEF** : « Vous avez brisé ma palissade. Vous paierez en sang. »
  - **HUGUES** : « Les routes ne t'appartiennent pas. »
  - **LOCKSLEY** : « Je prends celui du fond. »
  - **SYSTÈME** : « Le chef des écorcheurs apparaît ! »
  - **SYSTÈME** (victoire) : « Victoire ! Le camp est nettoyé. Chaque compagnon gagne N EXP. »
- **Système** :
  - Avertissement : « Un adversaire redoutable vous attend. Continuer ? » OUI / NON.
  - Pas de défaite définitive : en cas de « game over », reprise à l'entrée du camp (à confirmer).
  - Sauvegarde conseillée avant le combat (sauvegarde libre).
- **Ambiance sonore** : tambours qui s'accélèrent, cuivres graves, cris de la bande ; stinger d'entrée du mini-boss ; fanfare de victoire courte. Transition avec s4 : le thème du camp bascule en piste de mini-boss dès l'apparition du chef.
- **Ambiance musicale** *[invention]* :
  - Piste « Le Maître de la route » : tempo rapide (≈ 156 bpm), 4/4 martelé.
  - Instrumentation chiptune : cuivres en dent de scie, basse pulsante en carré, caisse claire sur canal bruit, contre-mélodie de flûte stridente.
  - Émotion : défi, bravade. Boucle de ~16 mesures avec relance ; reprise de la phrase du motif de la poudre en fin de boucle si Nedjm joue.
- **Points ouverts** :
  - Statistiques et butin du chef : `rpg-systems`.
  - Camp 100 % facultatif ou mixte : à valider (voir s4).
  - Récompense de village pour `flag_camp_ecorcheurs_nettoye` : nature à décider.
  - Si le joueur passe son chemin, rien n'est perdu (conforme au contrat).
