---
status: approved
chapter: ch2
scene: 8
id: ch2_s8
---

# Scène 8 — Les caves des contrebandiers (annexe facultative)

- **Lieu / carte** : `loc_caves_contrebandiers_n1`, `loc_caves_contrebandiers_n2` (donjon à deux niveaux relié au port).
- **Compagnons présents** : équipe complète.
- **Objectif joueur** : explorer les deux niveaux, ouvrir les coffres, descendre jusqu'au quai souterrain.
- **Déclencheur / condition de sortie** : entrée : `flag_annexe_entrepot_ouvert`. Sortie : accès au quai souterrain (`ch2_s9`) ; retour possible à la Ville Basse à tout moment.
- **PNJ** : aucun.
- **Déroulé** :
  1. Niveau 1 : galeries humides, tonneaux, caisses ; combats aléatoires (`mech_combats_aleatoires`, taux à définir par `rpg` / `level`). Un coffre contient l'**Épée longue** (pour Guilhem).
  2. Passage vers le niveau 2 : escalier, puis un couloir étroit où Anna ouvre une grille depuis l'autre côté (`mech_franchissement_anna`, optionnel).
  3. Niveau 2 : galeries inondées par endroits, coffre avec l'**Arc renforcé** (pour Locksley). Chiens de garde.
  4. Fin de niveau : un tunnel éclairé donne sur le quai souterrain. Avertissement : « Un puissant adversaire vous attend. Continuer ? » ▶ **OUI / NON** (NON : retour aux caves).
- **Combat** : combats aléatoires : `enemy_contrebandier_genois`, `enemy_mercenaire_genois`, `enemy_chien_de_garde` (existants). Facultatif. Enseignement : montée de niveau ; aucune conséquence de trame.
- **Indices / objets gagnés** : `item_epee_longue` (existant), `item_arc_renforce` (existant), butin, expérience et deniers (environ +300 deniers pour l'annexe complète, indicatif). Aucun indice dans la scène.
- **Dialogues-ébauche** :
  - **LOCKSLEY** : « Voilà un arc qui ne dit pas non. »
  - **GUILHEM** : « Une épée longue. Ma chanson gagne en portée. »
  - **ANNA** : « Un cadenas. Quel manque d'imagination. »
  - **BARTOLOMÉO** : « Ça sent le sel, la poix et l'argent sale. »
- **Système** : « Zone : Caves des contrebandiers (1/2). » ; « Vous trouvez une Épée longue ! » ; « Vous trouvez un Arc renforcé ! » ; point de repos : aucun (retour à la taverne, `sv_ch2_taverne`) ; « Un puissant adversaire vous attend. »
- **Ambiance sonore** : gouttes, écho, ressac étouffé, cliquetis de chaînes, aboiements lointains ; coffres : stinger de trésor court. Transition : de l'entrepôt vers un souterrain humide.
- **Ambiance musicale** [invention] : ~88 bpm, mode mineur, basse en octaves (triangle), arpèges de luth en écho (délai chiptune), tambour sourd ; humeur : exploration prudente, tension modérée. Boucle ~32 mesures (`bgm_ch2_caves`). Le niveau 2 reprend la même boucle un ton plus bas.
- **Points ouverts** :
  - Taux de rencontres, tables de butin : `rpg-systems` / `level-designer`.
  - Aucun point de sauvegarde majeur ajouté (pas de `sv_` au registre pour l'annexe) : confirmer.
