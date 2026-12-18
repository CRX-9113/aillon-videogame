---
status: approved
chapter: ch2
scene: 5
id: ch2_s5
---

# Scène 5 — Les Tanneries

- **Lieu / carte** : `loc_rue_tanneurs` (accès, maison de Constance), `loc_tanneries` (mini-donjon d'enquête, premier passage) : cour, atelier familial, cuves ; magasin de la corporation et bureau du syndic **inaccessibles** à ce passage.
- **Compagnons présents** : équipe complète (sept compagnons, quatre actifs selon la décision `rpg`). `npc_constance` accompagne.
- **Objectif joueur** : suivre la piste de Madeleine, repousser les hommes de main, fouiller l'atelier familial.
- **Déclencheur / condition de sortie** : entrée : `flag_nedjm_recrute` ; Constance attend dans la rue des Tanneurs (marqueur de carte). Sortie : `flag_tanneries_visitees`, `flag_cle_atelier_obtenue`, `flag_aurelien_rencontre` ; `ch2_s6` s'ouvre (Hugues convoque le conseil de guerre à l'hôtel du viguier).
- **PNJ** : `npc_constance`, `npc_ouvrier_tanneur` (apprenti, témoin passif), `npc_aurelien` (arrive en fin de scène).
- **Déroulé** (`mech_donjon_enquete` : points d'inspection + combats) :
  1. Rue des Tanneurs : Constance retrouve la troupe. Portail d'entrée des Tanneries : le **portail est forcé** ; des silhouettes rôdent dans la cour (première vague).
  2. **Vague 1** dans la cour. Constance reste en retrait. Décor : cuves fumantes, peaux tendues, tonneaux ; l'**emblème de la corporation** (couteau à écharner sur peau tendue) est peint sur le portail, un tonneau et l'enseigne, **sans interaction, sans mention au Carnet** (fair-play pour ch4_s9 / ch5_s4).
  3. À la porte de l'atelier, Constance remet `item_cle_atelier_madeleine` (la clé a la forme d'une petite clé de cuivre, trace de tan). **Vague 2** devant les cuves.
  4. Atelier familial : inspection (établi de Madeleine, couteaux, chants fredonnés sur un air de la campagne, une peau d'agneau achevée). Constance évoque sa sœur avec pudeur, sans détails sur sa mort. Indice : `clue_odeur_tan_alun`. **Averroès** (`mech_analyse_averroes`) en propose l'explication évidente : Madeleine était tanneuse, l'odeur de l'étoffe est donc « naturelle ».
  5. Une **porte intérieure verrouillée** (la serrure s'ouvre avec la clé de Madeleine) donne sur le magasin de la corporation : **barrée de l'autre côté** (« on la condamne depuis des années », dit Constance). Le joueur ne peut pas la franchir ; message système neutre.
  6. **Vagues 3 et 4** avant la sortie. Aurélien arrive, indigné : il chasse les derniers hommes de main (« Dehors ! Chez la famille d'une des nôtres ! »), s'incline devant Constance et se déclare protecteur. Il remercie la troupe, propose son aide. Hugues arrive peu après et convoque le conseil de guerre.
- **Combat** : 3 à 4 vagues d'`enemy_homme_corporation` (**à créer**, nom affiché « Homme de main », sans allégeance ; mains et tabliers tachés de tan) ; éventuellement 1 × `enemy_ruffian_bas_fonds` (existant) en vague 3. Obligatoire. Enseignement : enchaînement exploration / combat, entretien de PV/PM entre vagues.
- **Indices / objets gagnés** : `clue_odeur_tan_alun` (dormant : ne pas expliquer). `item_cle_atelier_madeleine` (à créer ; réutilisée ch5_s4). Butin de combat. Aucun autre indice : **ne rien laisser entendre sur Aurélien**.
- **Dialogues-ébauche** :
  - **CONSTANCE** : « Ma sœur travaillait ici. Ils ont forcé la porte, depuis hier. Je ne sais pas ce qu'ils cherchent. »
  - **HOMME DE MAIN** : « Passez votre chemin, messires. On ne vous a rien demandé. »
  - **GUILHEM** : « Vous forcez la maison d'une morte. Ce n'est pas un métier, c'est une lâcheté. »
  - **CONSTANCE** (clé en main) : « Madeleine me l'avait confiée. Prenez-la. C'est la seule chose qu'elle n'ait pas emportée. »
  - **AVERROÈS** (inspection) : « Tan et alun, des écorces et des sels. L'étoffe des Baux en gardait la trace : normal chez une tanneuse. »
  - **CONSTANCE** (porte intérieure) : « Elle donne sur le magasin de la corporation. On la condamne depuis des années. Elle est barrée de l'autre côté. »
  - **AURÉLIEN** : « Dehors, vous autres ! Ici, on est chez les nôtres ! Constance, ma fille, tu n'es pas seule : c'est moi, le syndic des tanneurs, qui te le promets. »
  - **GUILHEM** : « Syndic, nous cherchons les meurtriers de Madeleine. Vous ne nous gênerez pas. » **AURÉLIEN** : « Je vous aiderai, au contraire. »
- **Système** : « Zone : Les Tanneries. » ; « Vague 1/4. » ; « Constance vous remet la Clé de l'atelier de Madeleine ! » ; « Nouvel indice dans le Carnet : Odeur de tan et d'alun. » ; « Cette porte est verrouillée de l'autre côté. » ; PV/PM : « Voulez-vous vous reposer près de la cuve ? » ▶ **OUI / NON** (repos limité, sans sauvegarde majeure).
- **Ambiance sonore** : égouttement, éclaboussures, craquement de peaux tendues, grincement de portes ; voix étouffées par l'humidité. Arrivée d'Aurélien : pas lourds, voix chaleureuse, **aucun stinger menaçant**. Transition : fondu depuis la musique de Nedjm (ch2_s4) vers un fond sourd et humide.
- **Ambiance musicale** [invention] :
  - Exploration : ~70 bpm, cordes pincées sourdes (onde triangle), pizzicato lent, bourdon de souffle, gouttes en bruit blanc ; humeur : enquête, humide, calme inquiétude (pas d'horreur). Boucle ~24 mesures (`bgm_ch2_tanneries`). Combat : thème standard.
  - Entrée d'Aurélien : cordes pincées **neutres et chaleureuses**, majeur doux, sans dissonance (fair-play, cf. direction sonore du chapitre).
- **Points ouverts** :
  - Origine des hommes de main : à ne pas expliquer au ch2 (ils sont à la solde d'un même commanditaire, voir ch5_s4) ; l'humain valide que le joueur n'a aucun moyen de faire le lien avec Aurélien.
  - Pourquoi les hommes de main saccagent l'atelier : justifié seulement par le fil dormant (ils cherchaient peut-être des affaires de Madeleine) ; à relire en ch5.
  - Interaction d'Averroès (`mech_analyse_averroes`) : mécanique non listée au registre §8 au ch2 ; à confirmer avec `rpg-systems`.
  - L'« emblème en décor » (couteau à écharner sur peau tendue) : à noter pour `level-designer` (portail, tonneaux, enseigne).
