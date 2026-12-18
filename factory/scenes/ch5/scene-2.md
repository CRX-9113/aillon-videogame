---
status: approved
chapter: ch5
scene: 2
---

# Scène 2 — Le récit de Roncelin (`ch5_s2`)

- **Lieu / carte** : `loc_abbaye_saint_victor` (cloître, salle capitulaire ; carte existante `data/levels/sandbox_abbaye.json`).
- **Compagnons présents** : les sept ; `npc_roncelin`.
- **Objectif joueur** : faire parler Roncelin ; noter la liste des personnes qui connaissaient la maison ; informer Constance de la fin de Rostang.
- **Déclencheur / condition de sortie** : entrée = choix OUI de ch5_s1. Sortie = récit complet entendu (`flag_roncelin_a_parle`, `flag_ravisseurs_renseignes`) et Constance informée (`flag_constance_informee_rostang`) ; sauvegarde `sv_ch5_abbaye` ; carte Ville Basse rouverte pour ch5_s3.
- **PNJ** : `npc_roncelin` ; `npc_prieur_saint_victor` (rôle générique, offre la salle ; il figure lui-même sur la liste des suspects) ; `npc_constance` (non combattante, présente dans le cloître).
- **Déroulé** :
  1. Cloître : ambiance de plain-chant. Le prieur accueille la troupe et laisse la salle capitulaire à Roncelin. Exploration libre brève (moines, cellule du vicomte).
  2. Roncelin, assis, accablé, finit par parler : Rostang l'a bien enlevé ; il rappelle le trajet et la peur (récit court, sans détail de la maison de rendez-vous). `clue_roncelin_recit_enlevement` résolu.
  3. Il admet que les ravisseurs savaient l'heure, la porte dérobée et l'absence des gardes : « quelqu'un d'ici » les a renseignés. `clue_raid_bien_renseigne` résolu ; `clue_ravisseurs_renseignes` ouvert.
  4. Guilhem lui demande qui connaissait la maison : Roncelin énumère en désordre son valet, Hugues de Fer (réaction brève de Hugues), un consul, le prieur, **le syndic des tanneurs, protecteur de la famille de Madeleine**, « et d'autres que j'oublie ». Liste ajoutée au Carnet sous forme de suspects ; **Aurélien n'est pas mis en avant** (même poids que les autres).
  5. Constance, qui attendait dans le cloître, demande ce qu'est devenu Rostang. Guilhem l'informe : Rostang est mort à la fin de la cavalcade (récit sobre, hors-champ strict). Pas de jugement possible ; Constance répond que la justice reste à rendre pour ceux qui l'ont aidé.
  6. Choix OUI/NON : « Dire à Constance toute la vérité sur Rostang ? » (OUI = récit complet sobre ; NON = Hugues complète, résultat identique).
  7. Hugues propose de recouper l'enquête en ville ; sauvegarde `sv_ch5_abbaye`.
- **Combat** : aucun.
- **Indices / objets gagnés** : introduit `clue_ravisseurs_renseignes` ; résolus `clue_roncelin_recit_enlevement`, `clue_raid_bien_renseigne`. Aucun objet. Synthèse du Carnet (écran récapitulatif des indices ouverts).
- **Dialogues-ébauche** [invention] :
  - RONCELIN : « Rostang m'a pris. Oui. Mais ils savaient tout. L'heure. La porte. Les gardes... partis. »
  - GUILHEM : « Qui, à Marseille, savait cela ? »
  - RONCELIN : « Mon valet. Hugues. Un consul. Le prieur... Le syndic des tanneurs, il protégeait la famille de Madeleine. D'autres. »
  - HUGUES : « Moi aussi, donc. Écris-le, Guilhem. »
  - CONSTANCE : « Et lui ? Rostang ? »
  - GUILHEM : « Il est mort. Il ne répondra plus de rien. »
  - CONSTANCE : « Alors ceux qui l'ont aidé répondront. »
  - ▶ OUI / NON : « Dire toute la vérité à Constance ? »
- **Système** : « Nouvel indice : Les ravisseurs étaient renseignés. » ; « Indice résolu : Raid bien renseigné. » ; « Sauvegarder dans le Carnet d'enquête ? » (`sv_ch5_abbaye`).
- **Ambiance sonore** : écho de nef, pas feutrés, vent dans le cloître ; stinger sourd lorsque Roncelin prononce « quelqu'un d'ici » ; silence bref à la mort de Rostang.
- **Points ouverts** :
  - Mode de la révélation à Constance (récit de Guilhem, retenu ici ; alternative : lettre de Hugues) à confirmer.
  - Qui a tué Madeleine : Rostang selon la décision n°5, en cours de clarification (ne rien préciser ici).
  - Place du cabinet de Roncelin à Saint-Victor : à décider par `level-designer`.

## Ambiance musicale [invention]
Titre de travail : « Plain-chant de Saint-Victor ». Tempo très lent (♩ ≈ 56), voix d'hommes graves à l'unisson (rendu chiptune : deux canaux carrés en octaves, enveloppe douce), orgue portatif, écho de nef. Émotion : gravité, aveu, deuil retenu. Boucle de 24 mesures. À l'arrivée de Constance, la flûte de deuil du ch1 passe en solo sur un bourdon (reprise du motif). Transition : vient du soupçon de ch5_s1, plus intime et plus calme.
