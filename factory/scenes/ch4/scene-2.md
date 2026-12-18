---
status: approved
chapter: ch4
scene: 2
---

# Scène 2 — Le Sire malade (`ch4_s2`)

- **Lieu / carte** : `loc_chateau_baux_appartements` (intérieur).
- **Compagnons présents** : équipe A : `averroes` (en vedette), `robert_de_locksley`, `nedjm_arslan`. Équipe B hors carte.
- **Objectif joueur** : examiner Hugues des Baux, fouiller son coffre à remèdes, rencontrer Baralle.
- **Déclencheur / condition de sortie** : entrée : fin de ch4_s1, bascule sur A. Sortie : consultation et rencontre de Baralle faites ; Averroès a identifié le mélange ; bascule vers B (→ ch4_s3). Pose `flag_hugues_baux_consulte`, `flag_baralle_rencontree`.
- **PNJ** : `npc_hugues_des_baux` (Sire, malade, non combattant, rancunier, non caricatural) ; `npc_baralle` (épouse, froide, légitimiste [roman, à vérifier]) ; `npc_serviteur_baux` (valet de chambre, rumeurs).
- **Déroulé** :
  1. Un serviteur conduit A dans la chambre : rideaux tirés, braises, odeur de cire.
  2. Consultation : mini-séquence à choix (questions à poser à Hugues : sommeil, fièvre, appétit). Diagnostic d'Averroès : **« mal de langueur »** avec fièvre et faiblesse [invention, sans prétention historique].
  3. Baralle entre ; échange tendu. Elle parle sans détour de « la vicomté qui revient aux Baux » : `clue_revendication_baralle` introduit.
  4. Exploration de la chambre : coffre à remèdes (Averroès seul peut le lire). Il reconnaît **jusquiame mêlée d'opium** : même mélange que `item_fiole_somnifere` → `clue_fiole_somnifere` résolu. Locksley monte la garde à la porte, Nedjm note les ingrédients.
  5. Averroès prescrit un repos et des tisanes ; Hugues invite « le médecin » à rester au château. Fin : A sort ; le serviteur évoque le concours d'archerie.
- **Combat** : aucun.
- **Indices / objets gagnés** : introduit `clue_revendication_baralle` ; résout `clue_fiole_somnifere` et `clue_hugues_baux_malade`. Objet : aucun ; option de coffre : `item_potion_soin` ou équivalent (**à créer**, ids de `rpg-systems`).
- **Dialogues-ébauche** :
  - Hugues : « Un Maure ? Peu m'importe, pourvu que vous guérissiez. »
  - Averroès : « Un mal de langueur, Sire. Le corps s'épuise. »
  - Baralle : « Marseille nous appartient. Mon époux le sait. »
  - Averroès (à Nedjm) : « Jusquiame et opium. La même fiole... Ceci vient d'ici. »
  - Système : « Carnet mis à jour : indice résolu. »
- **Système** : choix OUI/NON : « Dire la vérité sur le mal du Sire ? » — OUI/NON, effet cosmétique (le ton de Hugues). Pas de sauvegarde. Aucune pathologie présentée comme fait historique.
- **Ambiance sonore** : silence presque total, toux, bougie qui crépite, craquement du bois ; stinger discret (tintement de fiole) à la reconnaissance du mélange. Transition : on quitte le vent et les sabots de la basse-cour, la musique « Baux » s'efface en sourdine.
- **Ambiance musicale** *[invention]* : tempo lent (~60 bpm), luth seul et vièle à l'archet, quelques notes d'oud en écho (motif A), carillon chiptune très ténu ; émotion : intimité pesante, menace sous la politesse. Boucle courte de 16 mesures, très calme, pensée pour tolérer les longues lectures de dialogues.
- **Points ouverts** :
  - Diagnostic final du Sire (« mal de langueur » proposé) : à valider.
  - Rôle exact de Baralle dans le roman : à vérifier ; ton conservé « froide, légitimiste ».
  - Qui empoisonne ou drogue Roncelin avec ce mélange reste non dit (lié à ch4_s8).
