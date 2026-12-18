---
status: approved
chapter: ch2
scene: 2
id: ch2_s2
---

# Scène 2 — L'Archer d'Angleterre

- **Lieu / carte** : `loc_ville_basse_entrepots` (toits praticables), puis `loc_rue_tanneurs` (extérieur, devant la maison de Constance).
- **Compagnons présents** : `guilhem_d_ussel`, `hugues_de_fer`, `averroes` ; `robert_de_locksley` en renfort pendant le combat, puis recruté.
- **Objectif joueur** : aider l'archer qui tire depuis les toits, interroger l'écuyer, présenter l'archer à Constance et le recruter.
- **Déclencheur / condition de sortie** : entrée : `ch2_s1` achevée (rumeurs entendues, cri aux entrepôts). Sortie : `flag_locksley_recrute` ; la scène `ch2_s3` s'ouvre (la piste des saltimbanques sort de la rue des Tanneurs).
- **PNJ** : `npc_ecuyer_felon` (témoin, sans nom propre [invention]), `npc_constance`. Locksley est jouable : pas de `npc_` (id `robert_de_locksley`).
- **Déroulé** :
  1. Aux abords des entrepôts, trois ruffians ont acculé un écuyer endetté (dettes de jeu [invention]). Des flèches tombent des toits : un guetteur ruffian chute (`mech_tir_exploration`, démonstration non interactive).
  2. Locksley, descendu d'un toit, se présente : dépouillé par son écuyer, il le suit depuis la veille [roman]. Les ruffians se retournent contre le trio.
  3. **Combat** : Locksley combat aux côtés du groupe (renfort temporaire, contrôlable) ; tutoriel de `mech_tir_precis` et de la menace « cibles agiles ».
  4. Interrogatoire de l'écuyer (dialogue à choix d'insistance, sans branche) : il a fui par la **Porte des Tanneurs** la nuit du raid, a vu des cavaliers sortir avant l'aube, et **quelqu'un leur a ouvert**. Il n'a reconnu ni l'homme ni les cavaliers. **Ne pas nommer l'homme à la porte.** Locksley reprend sa bourse ; Hugues fait garder l'écuyer par les gens du viguier (hors-champ).
  5. Déplacement rue des Tanneurs : Guilhem présente Locksley à Hugues et à Constance [roman]. Constance, en deuil, accueille l'archer et rappelle l'atelier de sa sœur : « Venez quand vous pourrez » (graine de `ch2_s5`, sans la clé).
  6. Recrutement : OUI/NON. Fanfare. `flag_locksley_recrute`.
- **Combat** : 3 × `enemy_ruffian_bas_fonds` (existant). Obligatoire. Enseignement : tir à distance de Locksley, cibles agiles (ruffians esquivent les attaques lourdes ; flèches précises).
- **Indices / objets gagnés** : indice `clue_temoin_ecuyer_felon` (dormant : à ne pas expliquer). Butin de combat. Locksley rejoint avec son équipement de départ [à définir par `rpg-systems`, un arc standard].
- **Dialogues-ébauche** :
  - **ÉCUYER** : « Je… j'ai besoin d'argent, messires ! Je dois aux gars du port ! »
  - **LOCKSLEY** : « Il a pris ma bourse, mon cheval et ma patience. Je reprends la bourse. Le reste, on verra. »
  - **GUILHEM** : « Un archer sur les toits. Voilà qui n'était pas prévu à l'enquête. »
  - **ÉCUYER** (interrogé) : « La nuit du raid, j'ai filé par la porte des Tanneurs. Des cavaliers sont sortis avant l'aube. Quelqu'un leur a ouvert, je le jure. Qui ? Je n'ai pas vu son visage. »
  - **CONSTANCE** : « Elle aurait aimé vous voir ainsi réunis, messires. Vous cherchez ceux qui l'ont tuée ? Alors je suis avec vous. »
  - **LOCKSLEY** : « Une cause juste et une bourse récupérée. Je viens. » ▶ **OUI / NON** (NON : Hugues : « Un archer de plus ne peut pas nuire. »)
- **Système** : « 3 Ruffians des bas-fonds apparaissent ! » ; « Robert de Locksley rejoint le combat ! » ; « Nouvel indice dans le Carnet : Témoin : l'écuyer félon. » ; ♪ « Robert de Locksley rejoint l'équipe ! » ; tutoriels : « Tir précis : touche plus fort à distance ».
- **Ambiance sonore** : ruelle de Ville Basse, ressac d'eau du quai, voix lointaines ; flèches (sifflement court), chute de guetteur sur des tuiles ; rue des Tanneurs plus sourde (eau, odeur : note « humide »). Transition : la musique du marché s'interrompt net sur le cri, puis le thème d'alerte.
- **Ambiance musicale** [invention] :
  - Alerte puis action : ~128 bpm, 4/4, mode mixolydien ; flûte vive et cor court (motif de Locksley, d'inspiration anglo-saxonne), tambourin en croche. Humeur : alerte, canaille, un peu héroïque. Combat : thème de combat standard (non défini, à poser).
  - Rue des Tanneurs : ~60 bpm, cordes pincées et note tenue de flûte basse ; émotion : gravité douce (deuil de Constance). Fanfare de recrutement : reprendre celle de ch1_s2 transposée (4 mesures). Boucle `bgm_ch2_locksley` (propositionnel).
- **Points ouverts** :
  - Locksley « renfort temporaire » : à valider par `rpg-systems` (stats du prêt, effet sur l'équilibrage).
  - Nom de l'écuyer et nom du cheval/« bourse » : non attestés ; rôles seulement.
  - Devenir de l'écuyer après la garde : rôle potentiel au ch5_s5 (registre des portes), à garder dormant.
