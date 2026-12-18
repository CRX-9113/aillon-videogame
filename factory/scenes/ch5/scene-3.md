---
status: approved
chapter: ch5
scene: 3
---

# Scène 3 — L'argent et le guide (`ch5_s3`)

- **Lieu / carte** : `loc_ville_basse` (hub), `loc_taverne_sanglier_borgne`, `loc_apothicaire_ville_basse`.
- **Compagnons présents** : les sept (Constance n'accompagne pas).
- **Objectif joueur** : trois pistes obligatoires (changeur, guide, valet) et une facultative (apothicaire) ; ordre libre.
- **Déclencheur / condition de sortie** : entrée = `sv_ch5_abbaye`. Sortie = `flag_provenance_argent_resolue`, `flag_guide_interroge`, `flag_valet_ecarte` posés ; Hugues annonce de relier le tout (`mech_recoupement_carnet` annoncé) et ouvre les Tanneries (`loc_rue_tanneurs`).
- **PNJ** : `npc_changeur_ville_basse` ; `npc_guide_provence` (retrouvé à la taverne) ; `npc_valet_roncelin` ; `npc_apothicaire` ; `npc_tavernier_sanglier` ; Aurélien seulement mentionné (`npc_aurelien`, aucune apparition).
- **Déroulé** :
  1. Ville Basse, plus lasse que dans le ch2 : étals vides, rumeurs sur le retour du vicomte. Le Carnet liste les quatre pistes.
  2. **Changeur** : il examine `item_bourse_deniers_neufs` et reconnaît un lot de deniers de Marseille récemment frappés, déposé par la corporation des tanneurs. `clue_provenance_argent` résolu.
  3. **Taverne** : le tavernier indique que l'ancien guide s'y cache. Le guide d'Aurélien avoue qu'il lui rendait compte « pour la sécurité de la troupe » ; il dit avoir prévenu de l'arrivée aux Baux (`clue_baux_prevenus` résolu s'il a été ouvert). `clue_guide_d_aurelien` résolu. Choix OUI/NON : le laisser partir ou le livrer au viguier (sans effet de fond).
  4. **Valet** : trouvé dans une ruelle ; Averroès, par `mech_analyse_averroes`, constate des signes d'une nuit de sommeil drogué : le valet était hors d'état d'agir la nuit du raid. `clue_valet_vicomte` ouvert puis résolu (suspect écarté).
  5. **Apothicaire** (facultatif) : il n'a vendu aucun opium suspect ; note ajoutée à `clue_fiole_somnifere` (écarte une fausse piste).
  6. Embuscade scriptée (si guide interrogé) : hommes de main d'Aurélien chargés de gêner l'enquête (`enemy_homme_corporation_aguerri`, 2 ennemis, court), affichés « Homme de main » comme au ch2 ; mains tachées de tan.
  7. Hugues : « Tout converge vers les Tanneries. » Annonce du recoupement du Carnet ; sauvegarde libre à la taverne (`sv_ch2_taverne`).
- **Combat** : embuscade éventuelle, 2× `enemy_homme_corporation_aguerri` ; rappel du ch2 (rôles, `Chant de vielle`, `Onguent`) ; fuite autorisée.
- **Indices / objets gagnés** : résolus `clue_provenance_argent`, `clue_guide_d_aurelien`, `clue_baux_prevenus` (conditionnel), `clue_valet_vicomte` ; note sur `clue_fiole_somnifere`. Butin du combat (deniers). Pas d'objet de trame.
- **Dialogues-ébauche** [invention] :
  - CHANGEUR : « Ces deniers sortent à peine de la frappe. Un lot déposé par la corporation des tanneurs. »
  - GUIDE : « Je rendais compte, oui. Pour votre sécurité. C'est ce qu'on m'a dit. »
  - GUILHEM : « À qui ? »
  - GUIDE : « À Aurélien. »
  - VALET : « J'ai dormi comme une pierre. Je jure... »
  - AVERROÈS : « Il dit vrai. Son corps le dit. »
  - APOTHICAIRE : « De l'opium ? Rien de tel ne s'est vendu ici. »
  - HOMME DE MAIN : « Assez fouillé ! Passez votre chemin. »
- **Système** : « Indice résolu : Provenance de l'argent. » ; « Indice résolu : Le guide d'Aurélien. » ; « Suspect écarté : le valet. » ; « Nouvelle piste : relier les indices (Recoupement du Carnet). » ; sauvegarde libre à la taverne.
- **Ambiance sonore** : vacarme du marché en sourdine, chope contre bois, pièces qui tintent chez le changeur ; stinger de corde à la révélation du guide.
- **Points ouverts** :
  - Lieu exact du valet (ruelle) : à décider par `level-designer`.
  - L'embuscade révèle-t-elle prématurément qu'Aurélien est averti ? Choix de dosage à valider.
  - `item_bourse_deniers_neufs` vient du ch3 (« à créer ») ; dépend du travail de `rpg-systems`.

## Ambiance musicale [invention]
Titre de travail : « Ville Basse, lassitude ». Reprise du thème de la Ville Basse du ch2, tempo ralenti (♩ ≈ 88 au lieu d'un allegro), luth, tambourin, vielle en sourdine ; la mélodie « sautillante » est tronquée. Émotion : fatigue, indices qui s'accumulent. Boucle de 16 mesures par lieu ; taverne : version feutrée. Combat : réutilisation du thème de combat standard.
