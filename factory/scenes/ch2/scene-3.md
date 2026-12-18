---
status: approved
chapter: ch2
scene: 3
id: ch2_s3
---

# Scène 3 — Les Saltimbanques romains

- **Lieu / carte** : `loc_place_saltimbanques` (zone de Ville Basse, canon).
- **Compagnons présents** : `guilhem_d_ussel`, `hugues_de_fer`, `averroes`, `robert_de_locksley` ; recrues : `bartolomeo`, `anna_maria` (six compagnons en fin de scène).
- **Objectif joueur** : retrouver le duo de saltimbanques, les sauver, apprendre où se trouve Roncelin.
- **Déclencheur / condition de sortie** : entrée : `flag_locksley_recrute`. Sortie : `flag_saltimbanques_recrutes`, `flag_roncelin_aux_baux_connu` ; `ch2_s4` s'ouvre (cris de foule venant de la place publique).
- **PNJ** : aucun PNJ nommé. Figurants : badauds, enfants de la place. Les ruffians sont des ennemis.
- **Déroulé** :
  1. Arrivée sur la place : tréteaux, tambourins, un homme jongle, une femme danse sur une corde basse. Trois ruffians les encerclent (« on ne vous a pas dit de parler »).
  2. Dialogue d'entrée, puis combat : Bartoloméo et Anna combattent d'emblée comme alliés temporaires.
  3. **Tutoriel de `mech_vol_a_la_tire`** : message de Bartoloméo invitant à dérober un objet à un ruffian (cible : ruffian porteur d'une bourse).
  4. Après combat : les saltimbanques se présentent. Leur numéro est clairement rodé. Ils disent savoir « qui est dans la prison de qui » : **Roncelin est prisonnier de Hugues des Baux** [roman]. Le corps porté vers la Ville Basse (docker, ch1) était le vicomte drogué ; la barque et la route vers les Baux ont suivi.
  5. Un détail ambigu : une lettre cachetée glisse de la manche d'Anna, qu'elle récupère vite ; Averroès entrevoit une formule en latin d'église (« Deo gratias ») [invention]. Anna parle d'« une lettre d'amour pour un cousin ». Le joueur peut ne pas relever.
  6. Recrutement : OUI/NON. Fanfare. Message : six compagnons (réserve d'équipe, `mech_reserve_equipe`). Première démonstration de `mech_franchissement_anna` : Anna se faufile par la lucarne du chariot de la troupe, ouvre la porte et rend à Bartoloméo leur coffre (pas d'objet de trame).
- **Combat** : 3 × `enemy_ruffian_bas_fonds` (existant). Obligatoire. Enseignement : `mech_vol_a_la_tire` ; premier arbitrage de réserve d'équipe si le moteur limite à 4 combattants (décision `rpg`).
- **Indices / objets gagnés** : `clue_roncelin_prisonnier_baux`, `clue_mission_saltimbanques` (secret, sans résolution). Résolu : `clue_piste_ville_basse`. Butin : un objet dérobé (ex. `item_potion_d_herbes`, ou deniers).
- **Dialogues-ébauche** :
  - **RUFFIAN** : « Les Romains ! On vous avait dit de fermer vos bouches. »
  - **BARTOLOMÉO** : « Messire, un coup de main ? Je vous le revaudrai, avec intérêts… »
  - **ANNA** : « Et sans toucher à vos bourses. (*Elle touche déjà celle d'un ruffian.*) »
  - **BARTOLOMÉO** (système, tutoriel) : « Regarde : une bourse à portée. Prends-la, voilà l'astuce. »
  - **BARTOLOMÉO** : « Votre vicomte ? Il vit. Hugues des Baux le tient, dans son rocher, là-haut. »
  - **HUGUES** : « Les Baux… L'étoffe disait donc vrai. »
  - **GUILHEM** : « Le corps du docker, c'était Roncelin. Drogué, porté, caché. »
  - **ANNA** : « (*pli en main*) Une lettre d'amour pour un cousin. » **AVERROÈS** (à part) : « Un amour bien latin, en effet… »
  - **GUILHEM** : « Deux saltimbanques qui en savent trop. Ça me plaît. Avec nous ? » ▶ **OUI / NON** (NON : « On ne dit pas non à un chevalier qui chante. »)
- **Système** : « 3 Ruffians des bas-fonds apparaissent ! » ; « Compétence : Vol à la tire. » ; « Nouvel indice : Roncelin est prisonnier de Hugues des Baux. » ; « Indice résolu : Piste de la Ville Basse. » ; ♪ « Bartoloméo et Anna Maria rejoignent l'équipe ! » ; « L'équipe compte 6 compagnons. Seuls 4 combattent : gérez la réserve dans le menu. » (nombre à confirmer).
- **Ambiance sonore** : place animée (cris, sonnailles de tambourin, cordes de scène), cliquetis de bourses ; sons de vol (petit « chic » de coup de couteau sur cordon). Transition : le thème de Locksley s'estompe vers la tarentelle.
- **Ambiance musicale** [invention] :
  - Tarentelle : ~150 bpm, 6/8, mandoline (onde pulsée 25 %) et tambourin, en mode mineur harmonique ; humeur : espiègle, fiévreuse, légèrement trouble. Boucle ~16 mesures (`bgm_ch2_saltimbanques`).
  - Au moment de la lettre : le thème ralentit à ~90 bpm avec un accord sourd (ambiguïté) avant de reprendre à plein tempo. Leitmotiv Bartoloméo/Anna : réutilisable par ch3 et ch4.
- **Points ouverts** :
  - Mission d'espions d'Innocent III [roman, à vérifier] : le jeu laisse le doute (la lettre est volontairement non concluante).
  - Comment Bartoloméo et Anna savent que Roncelin est aux Baux : laissé flou [roman, à vérifier] ; à ne pas expliquer au ch2.
  - Limite de combattants actifs (4 ?) : décision `rpg-systems`.
  - Écart `data/` : `joins` de Bartoloméo/Anna (`ch2.s2` → `ch2_s3`), `learned_at` de `vol_a_la_tire` (`ch2.s2` → `ch2_s3`).
