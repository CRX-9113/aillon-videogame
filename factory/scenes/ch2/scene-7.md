---
status: approved
chapter: ch2
scene: 7
id: ch2_s7
---

# Scène 7 — L'entrepôt aux caves (annexe facultative)

- **Lieu / carte** : `loc_ville_basse_entrepots` (extérieur), `loc_entrepot_contrebandiers` (intérieur).
- **Compagnons présents** : équipe complète (sept compagnons, quatre actifs selon la décision `rpg`).
- **Objectif joueur** : ouvrir l'accès aux caves de l'entrepôt.
- **Déclencheur / condition de sortie** : entrée : `flag_annexe_caves_debloquee` (rumeur de `ch2_s4`) ; disponible jusqu'à `flag_depart_marseille`, ordre libre avec `ch2_s5`. Sortie : `flag_annexe_entrepot_ouvert` ; `ch2_s8` s'ouvre.
- **PNJ** : aucun (ennemis seulement).
- **Déroulé** :
  1. Avertissement : à l'entrée de la zone, message « Zone facultative : danger accru. Continuer ? » ▶ **OUI / NON** (NON : retour à la Ville Basse).
  2. Entrepôt : caisses frappées de marques génoises, poulies, trappe verrouillée donnant sur l'escalier des caves.
  3. **Énigme d'accès** (`mech_enigme_levier`) : deux solutions équivalentes.
     - **Clé du contremaître** : portée par un contrebandier (combat) ; on la prend sur lui (`item_cle_contremaitre`).
     - **Levier d'Anna** : un levier est hors de portée, au-delà d'une poutre étroite ; Anna passe (`mech_franchissement_anna`) et l'actionne.
  4. Trappe ouverte, escalier vers les caves : `flag_annexe_entrepot_ouvert`.
- **Combat** : 2 × `enemy_contrebandier_genois` (existant ; rencontre facultative si le joueur choisit la clé). Enseignement : énigme à deux solutions.
- **Indices / objets gagnés** : `item_cle_contremaitre` (à créer ; seulement dans la solution de la clé). Aucun indice.
- **Dialogues-ébauche** :
  - **ANNA** : « Une poutre, un levier, et moi qui m'ennuyais. »
  - **BARTOLOMÉO** : « Ou bien on cueille la clé sur le gros. Au choix. »
  - **CONTREBANDIER** : « Qui va là ? Des Génois ne se laissent pas détrousser ! »
  - **GUILHEM** : « Le contremaître a dû perdre sa clé. Je la lui rendrai… plus tard. »
- **Système** : « Zone facultative. » ; « Vous obtenez la Clé du contremaître. » ou « Anna actionne le levier ! » ; « La trappe s'ouvre. »
- **Ambiance sonore** : entrepôt vide, craquements de bois, poulies ; chaînes ; trappe lourde (stinger bref). Transition : de la Ville Basse vers un intérieur sourd.
- **Ambiance musicale** [invention] : tempo ~96 bpm, 4/4, mode phrygien ; pizzicato de luth et flûte basse, basse triangle ; humeur : intrigue discrète, jeu d'infiltration, pas de menace réelle. Boucle ~16 mesures (`bgm_ch2_entrepot`).
- **Points ouverts** :
  - La table des combats du contrat (`chapter.md`) ne liste pas de combat en s7 mais le registre y place `enemy_contrebandier_genois` : arbitrage à confirmer (ici : combat facultatif si clé).
  - Annexe : [invention du dossier d'origine], non attestée dans le roman.
