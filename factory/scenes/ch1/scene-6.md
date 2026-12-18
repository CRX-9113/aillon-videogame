---
status: approved
chapter: ch1
scene: 6
id: ch1_s6
---

# Scène 6 — Le serment des compagnons

- **Lieu / carte** : `loc_hotel_viguier` (même carte que `ch1_s2`, de nuit).
- **Compagnons présents** : trio.
- **Objectif joueur** : conseil du soir, témoignage du docker, réception de la bourse et de la clé, sauvegarde, ouverture de la Ville Basse.
- **Déclencheur / condition de sortie** : retour à l'Hôtel après `ch1_s5`. Sortie : sauvegarde proposée, fin de chapitre (`flag_ch1_termine`). Suite : `ch2_s1`.
- **PNJ** : `npc_docker` (amené par la garde), `npc_garde_viguier`.
- **Déroulé** :
  1. Salle du conseil, de nuit. Hugues fait amener un docker par la garde.
  2. Le docker témoigne : trois hommes en capes sombres portaient un corps vers la Ville Basse ; mention des écorcheurs près des remparts : `clue_piste_ville_basse`.
  3. Hugues remarque que peu de gens connaissaient la maison et ses habitudes (la porte dérobée n'a pas été forcée) : `clue_raid_bien_renseigne` (dormant).
  4. Hugues remet la **Bourse du Viguier** (100 deniers) et la **clé du viguier** (cabinet).
  5. Option : ouvrir le cabinet (2 `item_potion_d_herbes` ; un registre de portes que Guilhem ne lit pas : ne pas l'expliquer).
  6. Hugues indique la Ville Basse et les saltimbanques romains.
  7. Serment des compagnons ; message de fin de chapitre ; proposition de sauvegarde.
- **Combat** : aucun.
- **Indices / objets gagnés** : `clue_piste_ville_basse`, `clue_raid_bien_renseigne` ; `item_bourse_du_viguier` (100 deniers), `item_cle_du_viguier` (existants) ; 2 `item_potion_d_herbes` (cabinet). Flags : `flag_bourse_recue`, `flag_ville_basse_ouverte`, `flag_ch1_termine`. Sauvegarde : `sv_ch1_serment`.
- **Dialogues-ébauche** :
  - **DOCKER** : « J'ai vu trois hommes en capes sombres qui portaient un corps vers la Ville Basse ! Et des écorcheurs rôdent près des remparts... »
  - **HUGUES** : « Peu de gens savaient où le vicomte passait ses nuits. Et la porte dérobée n'a pas été forcée. Réfléchissez à cela. » [invention, dormant]
  - **AVERROÈS** [invention] : « Quelqu'un connaissait la maison. Gardons-le en mémoire. »
  - **HUGUES** (fin de chapitre, canon) : « Guilhem, prends cette bourse et équipe-toi. Va dans les tavernes de la Ville Basse et demande après un duo de saltimbanques romains... Ils savent tout ce qui se murmure dans les bas-fonds. »
  - **HUGUES** [invention] : « Cette clé ouvre mon cabinet. Sers-toi, il y a de quoi te soigner. »
  - **GUILHEM** [invention] : « Pour Madeleine. Pour Constance. Pour Marseille. »
  - ▶ **OUI / NON** : « Sauvegarder dans le Carnet d'enquête ? » (NON : rappel qu'un point sûr est ici, retour au menu).
- **Système** : « Guilhem reçoit la Bourse du Viguier (100 deniers) ! » ; « Guilhem reçoit la clé du viguier. » ; « Indice ajouté au Carnet : Piste de la Ville Basse / Raid bien renseigné. » ; « Chapitre 1 : L'Ombre sur le Port — TERMINÉ. Sauvegarder dans le Carnet d'enquête ? » ; « La Ville Basse est désormais accessible. » Bilan attendu : niveau 3, environ 150 deniers.
- **Ambiance sonore** : feu de cheminée, nuit (chouette, cloche de veille), pas sur dalles ; stinger de sauvegarde (cloche brève).
- **Ambiance musicale** [invention] :
  - Reprise du thème de Guilhem à plusieurs instruments (vielle, luth, flûte, oud, cuivres graves), ≈ 80 bpm : émotion de solidarité, sans triomphe.
  - Témoignage : retour du bourdon grave en arrière-plan.
  - Fin de chapitre : jingle de 6 s en chiptune, boucle d'« écran de sauvegarde » reprenant le motif de Guilhem en mineur puis ouverture vers le majeur (promesse de la suite).
- **Points ouverts** :
  - Le cabinet : le registre des portes (`item_registre_portes_ville`, utilisé en `ch5_s5`) n'est pas lisible ici ; il ne doit pas être pris par le joueur.
  - Le docker n'a pas de nom ; son rôle est de pur témoin.
  - `item_cle_du_viguier` : décrit « objet de sandbox » dans `data/` ; `rpg` doit le requalifier en objet de trame.
  - Dernier point sûr du chapitre : seule sauvegarde majeure ; reste à décider si d'autres sauvegardes libres existent plus tôt.
