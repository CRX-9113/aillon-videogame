---
status: approved
chapter: ch2
scene: 4
id: ch2_s4
---

# Scène 4 — Le Bateleur persan

- **Lieu / carte** : `loc_place_publique` (place du bateleur ; lieu à vérifier [roman]).
- **Compagnons présents** : `guilhem_d_ussel`, `hugues_de_fer`, `averroes`, `robert_de_locksley`, `bartolomeo`, `anna_maria` ; recrue : `nedjm_arslan` (sept compagnons).
- **Objectif joueur** : empêcher le bûcher, arracher le bateleur à la foule.
- **Déclencheur / condition de sortie** : entrée : `flag_saltimbanques_recrutes` (cris de foule depuis la place). Sortie : `flag_nedjm_recrute`, `flag_annexe_caves_debloquee` ; `ch2_s5` s'ouvre (Constance attend à la rue des Tanneurs).
- **PNJ** : `npc_clerc_accusateur`, `npc_foule_place` (acteur collectif), `npc_habitue_taverne` (rumeur finale).
- **Déroulé** :
  1. **Cinématique `cin_ch2_bucher`** : foule, fagots empilés, cloche d'église ; le clerc accuse Nedjm de sorcellerie (il a « allumé du feu à mains nues » et prédit une pluie). Nedjm, ligoté, reste digne.
  2. Dialogue : Guilhem hésite (OUI/NON « Intervenir ? » ; NON : Anna lui rappelle l'enjeu, sans branche). Hugues s'oppose en tant que viguier mais ne peut commander la foule ; Averroès connaît la langue de Nedjm et plaide.
  3. **Combat court** : 2-3 × `enemy_fanatique_bucher`, non létal en intention. Premier combat à sept : écran de composition de l'équipe (`mech_reserve_equipe`).
  4. Le clerc s'enfuit en criant, sans que l'Église soit engagée comme faction. Nedjm est libéré et remercie ; il montre quelques tours (`mech_tour_de_bateleur`) mais, interrogé sur son feu, évoque une « arme secrète » qu'il ne montrera pas ici.
  5. Recrutement : OUI/NON. Fanfare : sept compagnons.
  6. Un habitué de la taverne arrive en courant (ou rejoint la place) et glisse la rumeur : des contrebandiers entrent dans les caves d'un entrepôt près du port, de nuit. Message : l'annexe est déverrouillée (pas d'obligation).
- **Combat** : 2-3 × `enemy_fanatique_bucher` (**à créer** [adaptation], voir index). Obligatoire. Enseignement : premier combat à sept, rôle de Nedjm (étourdit / égare, sans poudre).
- **Indices / objets gagnés** : `clue_nedjm_bateleur_accuse` (dormant jusqu'à ch3_s4). Récompense : `mech_tour_de_bateleur` au kit de Nedjm. Pas d'objet de trame.
- **Dialogues-ébauche** :
  - **CLERC** : « Il a fait venir le feu sans bois ni silex ! Sorcellerie ! Qu'il brûle ! »
  - **FOULE** : « Au feu ! Au feu ! »
  - **NEDJM** : « Je ne suis qu'un artiste, mes amis. Le feu m'obéit parce que je le connais, pas parce que je le sers. »
  - **AVERROÈS** (en persan, sous-titré) : « Frère, n'ayez crainte. Nous allons vous tirer de là. »
  - **GUILHEM** : « Ce n'est pas une sorcellerie, c'est un spectacle. Et le spectacle est mon domaine. » ▶ **Intervenir ? OUI / NON**
  - **NEDJM** (libéré) : « Vous avez mon ami, messires. Je ne suis pas sorcier, mais je sais payer mes dettes. Quant à mon secret… il attendra le moment propice. »
  - **HABITUÉ** : « Hé, si vous cherchez de l'action : on dit que des Génois descendent dans les caves d'un entrepôt, la nuit. »
  - **NEDJM** : « Je vous suis. » ▶ **OUI / NON** (NON : Anna : « Il ne sait pas dire non à la vie. »)
- **Système** : « 3 Fanatiques du bûcher apparaissent ! » ; « Nedjm Arslan rejoint l'équipe ! L'équipe compte 7 compagnons. » ; « Nouvel indice : Nedjm, bateleur persan, accusé de sorcellerie. » ; « Rumeur : un entrepôt aux caves a été repéré. (Facultatif.) »
- **Ambiance sonore** : foule hurlante, cloche d'église, crépitement de fagots ; rien n'est enflammé à l'écran ; au moment de la libération, silence, puis souffle de la foule. Transition : coupure nette de la tarentelle sur la cloche.
- **Ambiance musicale** [invention] :
  - Bûcher : ~60 bpm, chant liturgique grave en bourdon (cloche en noise/triangle, choral modal à trois voix), menace sourde ; peu de mélodie, pas de percussion. Combat : thème standard, boucle sombre. Boucle `bgm_ch2_bucher`.
  - Libération : bascule sur le thème de Nedjm, ~100 bpm en 7/8, oud (onde pulsée) + tombak et santur ; émotion : dignité et soulagement, puis humour léger. Boucle `bgm_ch2_nedjm` (propositionnelle).
- **Points ouverts** :
  - Lieu et circonstances du bateleur : à vérifier [roman] ; le recrutement de Nedjm est [adaptation].
  - Nature du « feu » montré (tour de bateleur, sans poudre) : à valider avec `rpg-systems` et ch3_s4.
  - Le clerc ne doit pas engager l'Église comme faction ; ton à relire par l'humain.
  - Sous-titrage « persan » : pas de langue inventée, texte entre guillemets seulement.
  - Écart `data/` : `joins` de Nedjm (`tbd` → `ch2_s4`).
