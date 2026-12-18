---
status: approved
chapter: ch2
scene: 9
id: ch2_s9
---

# Scène 9 — Le Borgne de Gênes (annexe facultative)

- **Lieu / carte** : `loc_quai_souterrain` (arène).
- **Compagnons présents** : équipe complète.
- **Objectif joueur** : vaincre le chef des mercenaires.
- **Déclencheur / condition de sortie** : entrée : sortie des caves (`ch2_s8`). Sortie : `flag_borgne_vaincu`, `flag_annexe_caves_terminee` ; retour à la Ville Basse.
- **PNJ** : aucun (le Borgne est un ennemi, id `enemy_borgne_de_genes`).
- **Déroulé** :
  1. Quai souterrain : barques amarrées, caisses ; le Borgne et deux mercenaires attendent.
  2. Dialogue : le Borgne dit travailler pour « un intermédiaire dont il ne connaît pas le nom » ; il ne sait rien de Roncelin (aucun lien à la trame).
  3. **Combat de mini-boss**.
  4. Vaincu, le Borgne se rend (plus de fuite à la nage : comportement actuel de `data/` à réécrire) ; il est remis aux hommes du viguier (hors-champ). Un reçu est trouvé sur lui : il porte le **sceau d'une corporation** (sans l'identifier).
  5. Récompenses, remontée vers le port ; `flag_annexe_caves_terminee`.
- **Combat** : `enemy_borgne_de_genes` (existant, mini-boss) + 2 × `enemy_mercenaire_genois`. Facultatif. Enseignement : premier mini-boss (phases simples, cible prioritaire).
- **Indices / objets gagnés** : `clue_annexe_sceau_borgne` (bonus, lien à valider) ; `item_parchemin_scelle` (existant, réemploi comme support du reçu ; effet « pointe vers la Ville Haute » caduc, à réécrire). Expérience (niveau 6 en cumulé) et environ +300 deniers.
- **Dialogues-ébauche** :
  - **BORGNE** : « Des curieux ? Les curieux finissent à la mer. »
  - **GUILHEM** : « Qui vous paie, borgne ? »
  - **BORGNE** : « Un intermédiaire. Pas de nom. L'or suffit à mon silence. »
  - **BORGNE** (vaincu) : « Prenez ce reçu, ça m'est égal. Il est signé, mais je ne lis pas les sceaux. »
  - **LOCKSLEY** : « Un sceau. Une corporation, sans plus. »
- **Système** : « Le Borgne de Gênes et 2 mercenaires apparaissent ! » ; « Nouvel indice (facultatif) : Le reçu du Borgne porte le sceau d'une corporation. » ; « Vous obtenez le Parchemin scellé. » ; « Annexe terminée. » ; victoire : fanfare standard.
- **Ambiance sonore** : eau, grincement de barques, écho ; coups d'épée plus nets. Transition : de la grille des caves vers un espace ouvert, silence avant le combat.
- **Ambiance musicale** [invention] : combat de mini-boss ~140 bpm, 4/4, mineur, basse rapide (triangle), lead de pulse 50 %, tambour martelé ; humeur : défi, danger. Boucle ~16 mesures (`bgm_ch2_mini_boss`). Victoire : fanfare plus longue que le combat ordinaire.
- **Points ouverts** :
  - Lien optionnel annexe / corporation (`clue_annexe_sceau_borgne`) : à valider par l'humain ; sinon sans indice.
  - Sort du Borgne : capturé (cette fiche) ; à confirmer pour `flag_borgne_vaincu` lu au ch5_s5.
  - Écart `data/enemies/borgne_de_genes.json` (`behavior`, `chapters`) : à réécrire par `rpg-systems`.
