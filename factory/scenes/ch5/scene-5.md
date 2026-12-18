---
status: approved
chapter: ch5
scene: 5
---

# Scène 5 — Le recoupement (`ch5_s5`)

- **Lieu / carte** : `loc_hotel_viguier` (cabinet, verrouillé jusqu'ici).
- **Compagnons présents** : les sept ; `npc_constance` peut assister (non combattante).
- **Objectif joueur** : ouvrir le cabinet, lire le registre des portes, puis relier les indices pour désigner l'informateur et le financeur.
- **Déclencheur / condition de sortie** : entrée = preuves de ch5_s4. Sortie = `flag_recoupement_termine`, `clue_aurelien_informateur` ouvert ; choix de se rendre aux Tanneries ; sauvegarde `sv_ch5_avant_tanneries` (avant la confrontation).
- **PNJ** : `npc_constance` (peut assister) ; Hugues et Averroès parlent (compagnons) ; aucun autre PNJ.
- **Déroulé** :
  1. Salle du conseil : Guilhem étale le Carnet. Hugues évoque `item_cle_du_viguier` (obtenue au ch1) pour ouvrir le cabinet.
  2. Cabinet : `item_registre_portes_ville` (registre des clés des portes) ; la clé de la **Porte des Tanneurs** est confiée au syndic. `clue_temoin_ecuyer_felon` résolu (quelqu'un a ouvert aux cavaliers) ; `flag_registre_portes_lu`.
  3. `mech_recoupement_carnet` : le joueur relie les indices (argent, guide, odeur, sceau, registre, porte, lettre) aux suspects ; mini-interface de fils sur un tableau.
  4. Fausses pistes écartées à l'écran : consuls (`clue_ambition_consuls` résolu : ils profitent du vide mais aucun lien avec l'argent ni le sceau) ; valet (drogué) ; Baux seuls (ne suffit pas à ouvrir la porte) ; apothicaire. `clue_annexe_sceau_borgne` éventuel ajoute une confirmation (jamais requis).
  5. Aucune erreur définitive : une mauvaise association est corrigée par une réplique de Hugues ou d'Averroès, puis nouvelle tentative.
  6. Résultat : `clue_aurelien_informateur` — « Aurélien, syndic des tanneurs : informateur et financeur des Baux. » `clue_ravisseurs_renseignes` et `clue_registre_corporation` résolus. Constance réagit : ce protecteur l'avait aidée.
  7. Choix OUI/NON : se rendre aux Tanneries (confrontation). NON : repos, boutique ; sauvegarde `sv_ch5_avant_tanneries`.
- **Combat** : aucun.
- **Indices / objets gagnés** : objet `item_registre_portes_ville` ; indice introduit `clue_aurelien_informateur` ; résolus `clue_temoin_ecuyer_felon`, `clue_ravisseurs_renseignes`, `clue_registre_corporation`, `clue_ambition_consuls`, `clue_annexe_sceau_borgne` (bonus).
- **Dialogues-ébauche** [invention] :
  - HUGUES : « La clé de la Porte des Tanneurs. Confiée au syndic. »
  - AVERROÈS : « Le tan sur l'étoffe, le sceau sur la quittance, l'argent dans les comptes. »
  - GUILHEM : « Tous les fils tiennent au même nœud. »
  - (erreur) HUGUES : « Les consuls ? Ils veulent le pouvoir, soit. Ont-ils ce sceau ? Non. »
  - CONSTANCE : « Aurélien m'a tendu la main quand Madeleine est morte. »
  - GUILHEM : « Oui. Et sa main tenait la porte des assassins. »
  - ▶ OUI / NON : « Se rendre aux Tanneries et confronter Aurélien ? »
- **Système** : « Indice résolu : Témoin : l'écuyer félon. » ; « Recoupement terminé. » ; « Nouvel indice : Aurélien, informateur. » ; « Sauvegarder dans le Carnet d'enquête ? » (`sv_ch5_avant_tanneries`). Avertissement : « La suite est une confrontation. Prépare ton équipe. »
- **Ambiance sonore** : crépitement de bougie, parchemin, pas sur parquet ; stinger descendant à la désignation d'Aurélien ; silence bref.
- **Points ouverts** :
  - Interface exacte de `mech_recoupement_carnet` : à préciser par `rpg-systems`.
  - Constance présente ou non : par défaut oui, mais cela contredit « Constance reste dehors » de ch5_s4 uniquement pour les Tanneries (pas de contradiction).
  - Le terme « syndic » en 1198 est peut-être anachronique [histoire, à vérifier].

## Ambiance musicale [invention]
Titre de travail : « Le fil du Carnet ». Tempo lent (♩ ≈ 68), luth seul puis psaltérion en arpèges, vielle discrète ; la montée se fait à chaque lien correct (note ajoutée). Émotion : lucidité, froideur, soulagement mêlé de tristesse. Boucle de 16 mesures qui se transforme à la désignation d'Aurélien : première apparition du motif d'Aurélien (cordes graves, 4 notes) en fin de scène, sans résolution. Transition : plus calme que ch5_s4.
