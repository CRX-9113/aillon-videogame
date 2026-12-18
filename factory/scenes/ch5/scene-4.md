---
status: approved
chapter: ch5
scene: 4
---

# Scène 4 — Les Tanneries, de nuit (`ch5_s4`)

- **Lieu / carte** : `loc_rue_tanneurs` (accès, Constance reste à l'extérieur) puis `loc_tanneries` (atelier familial, cuves, cour, **magasin de la corporation**, **bureau du syndic**) ; second passage du mini-donjon du ch2.
- **Compagnons présents** : les sept ; 4 actifs en combat (`mech_reserve_equipe`).
- **Objectif joueur** : franchir le barrage, atteindre le magasin puis le bureau, recueillir les preuves.
- **Déclencheur / condition de sortie** : entrée = pistes de ch5_s3 réunies. Sortie = `item_registre_corporation` et `item_lettre_promesse_siege` obtenus, `flag_magasin_corporation_fouille` ; retour à l'hôtel du viguier.
- **PNJ** : `npc_constance` (rue, hors donjon, brève scène d'entrée et de sortie) ; aucun Aurélien (bureau vide cette nuit). Les hommes rencontrés sont les mêmes qu'au ch2, désormais « Hommes de la corporation » (`enemy_homme_corporation_aguerri`).
- **Déroulé** :
  1. Rue des Tanneurs, nuit : un barrage de la porte intérieure. Hugues le lève par son autorité (`mech_acces_officiel`). Constance remet sa clé et reste dehors (« Ce n'est pas ma place cette nuit. »).
  2. Atelier familial (ch2) : la porte de communication vers le magasin, fermée au premier passage, s'ouvre avec `item_cle_atelier_madeleine`. Message système : `flag_cle_atelier_obtenue` rappelée.
  3. Première vague (2 à 3 vagues au total) : Hommes de la corporation dans la cour, mains tachées de tan.
  4. Magasin de la corporation : étoffes stockées à l'odeur de tan et d'alun. Averroès (`mech_analyse_averroes`) compare avec `item_etoffe_des_baux` : même tissu, mêmes teintes. `clue_odeur_tan_alun` résolu (la fausse lecture « Madeleine était tanneuse » tombe).
  5. Matrice de sceau de la corporation : correspond à `item_quittance_scellee` (couteau à écharner + peau tendue). `clue_sceau_corporation` résolu.
  6. `item_registre_corporation` : retrait de deniers neufs avant le raid. `clue_registre_corporation` ouvert.
  7. Bureau du syndic : `item_lettre_promesse_siege`, lettre des Baux promettant un siège aux consulats si Marseille bascule. `clue_lettre_promesse_siege` ouvert. Hugues : la lettre porte le nom d'une corporation, pas encore celui d'un homme.
  8. Sortie : Constance les attend ; Guilhem ne dit pas encore tout.
- **Combat** : `enemy_homme_corporation_aguerri`, 2 à 3 vagues, obligatoire. Enseignement : gestion de ressources (PV, PM, objets) avant le boss ; sauvegarde à l'extérieur non disponible dans le donjon.
- **Indices / objets gagnés** : résolus `clue_odeur_tan_alun`, `clue_sceau_corporation` ; introduits `clue_registre_corporation`, `clue_lettre_promesse_siege` ; objets `item_registre_corporation`, `item_lettre_promesse_siege` ; butin de combat (deniers). Pas de montée de niveau garantie (niveau cible 12 avec camp).
- **Dialogues-ébauche** [invention] :
  - HUGUES : « Au nom du viguier : levez ce barrage. » (`mech_acces_officiel`)
  - CONSTANCE : « Ma clé ouvre l'atelier. Le reste, je ne l'ai jamais vu. »
  - HOMME DE LA CORPORATION : « Personne ne passe ! Le syndic... »
  - AVERROÈS : « Même tan, même alun. Ce tissu a dormi ici avant de partir aux Baux. »
  - GUILHEM : « Le sceau de la quittance... c'est celui-ci. »
  - HUGUES : « Un siège aux consulats, promis par les Baux. »
- **Système** : « Hugues ouvre le passage ! » ; « La clé de l'atelier ouvre la porte de communication. » ; « Indice résolu : Odeur de tan et d'alun. » ; « Indice résolu : Sceau de corporation. » ; « Nouvel indice : Registre de la corporation. » ; « Nouvel indice : Lettre des Baux. » ; pas de sauvegarde dans le donjon ; message d'alerte avant le magasin.
- **Ambiance sonore** : clapotis d'eau dans les cuves, gouttes, odeur évoquée par le texte, pas feutrés, grincement de portes ; stinger sourd à la découverte de chaque preuve.
- **Points ouverts** :
  - Contradiction éventuelle : si le ch2 montrait les hommes comme « sans allégeance », le changement d'affichage doit être clair (même id, nom affiché différent).
  - Le syndic est absent la nuit : à justifier (il est « au port » ?) ; à valider par `scene-designer` du ch2.
  - Nombre de vagues (2 ou 3) : à calibrer par `rpg-systems`.

## Ambiance musicale [invention]
Titre de travail : « Cuves de nuit ». Tempo moyen-lent (♩ ≈ 80), cordes pincées (luth, psaltérion) en ostinato tendu, tambour étouffé comme un pouls ; deux notes d'eau en canal triangle. Émotion : tension furtive, découverte froide. Boucle de 32 mesures, légère montée à l'entrée du magasin. Transition : cordes de ch5_s3 resserrées, thème d'Aurélien pas encore audible (seulement une trace de quelques notes graves au bureau du syndic).
