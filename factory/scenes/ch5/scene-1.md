---
status: approved
chapter: ch5
scene: 1
---

# Scène 1 — Les comptes de Marseille (`ch5_s1`)

- **Lieu / carte** : `loc_hotel_viguier` (salle du conseil ; carte existante `data/levels/sandbox_hotel.json`). Arrivée par les portes de la ville, cinématique `cin_ch5_retour_roncelin`.
- **Compagnons présents** : les sept (Hugues de Fer réintégré, `flag_hugues_reintegre`) ; `npc_roncelin` escorté, non combattant.
- **Objectif joueur** : laisser Hugues répondre aux délégués, observer Roncelin, et obtenir qu'il soit entendu à Saint-Victor.
- **Déclencheur / condition de sortie** : entrée = `flag_ch4_termine`, `flag_roncelin_libere`. Sortie = dialogue avec les deux délégués terminé (`flag_consuls_rencontres`) puis choix OUI de conduire Roncelin à l'abbaye ; la carte de l'abbaye s'ouvre (`flag_retour_marseille`).
- **PNJ** : `npc_roncelin` (faible, lâche, évasif [roman] ; il craint d'avoir à avouer) ; `npc_consul_delegue` ; `npc_eveque_delegue` ; `npc_garde_viguier` (figurant). Pas de noms propres pour les délégués (rôle seulement, [invention]).
- **Déroulé** :
  1. Cinématique `cin_ch5_retour_roncelin` : la troupe franchit les remparts à l'aube, Roncelin enveloppé d'un manteau, le Vieux-Port au loin ; Guilhem ne chante pas.
  2. Hôtel du Viguier : Hugues reprend ses prérogatives de viguier ; tour de salle libre (gardes, rumeurs de la ville sur le retour du vicomte).
  3. Les délégués des consuls et de l'évêque exigent des comptes sur la disparition [roman, rôle détaillé non trouvé]. Hugues répond ; Roncelin répond par des phrases vagues (« Je ne me souviens pas bien... »).
  4. Le délégué des consuls laisse entendre que la cité « aurait su se gouverner seule » : `clue_ambition_consuls` revient (relecture du Carnet), sans aucune preuve contre eux.
  5. Averroès fait remarquer que Roncelin tremble et évite de regarder Guilhem : il en sait plus qu'il ne dit. Guilhem propose le calme de l'abbaye d'origine du vicomte.
  6. Choix OUI/NON : conduire Roncelin à Saint-Victor. NON : Hugues insiste (« Il parlera mieux entre ses murs. »).
  7. Message système : l'annexe de ch2 (caves + Borgne) est rouverte, si elle n'a pas été faite, jusqu'à ch5_s4. Une indication du Carnet pointe vers l'abbaye.
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun nouvel indice. Relecture de `clue_ambition_consuls` (reste ouvert, résolu en ch5_s5) et de `clue_roncelin_recit_enlevement` (« Il ne dit pas tout »). Aucun objet. Inventaire d'entrée inchangé.
- **Dialogues-ébauche** [invention] :
  - DÉLÉGUÉ DES CONSULS : « Le vicomte revient. Soit. Mais la ville a veillé sans lui. Qui répond de la nuit du raid ? »
  - DÉLÉGUÉ DE L'ÉVÊQUE : « Le Ciel exige la vérité, messire Hugues. »
  - HUGUES : « Vous l'aurez. Quand il sera en état de la dire. »
  - RONCELIN : « Ils m'ont... Je ne sais plus. La nuit. Les chevaux. Laissez-moi. »
  - AVERROÈS : « Sa peur n'est pas celle d'un homme qui a tout oublié. »
  - GUILHEM : « Conduisons-le à Saint-Victor. Les murs de pierre font parler les hommes. »
  - ▶ OUI / NON : « Conduire Roncelin à l'abbaye Saint-Victor ? »
- **Système** : « Chapitre 5 : La Vérité de Marseille. » ; « Le Carnet d'enquête s'est mis à jour. » ; « L'annexe des caves est de nouveau accessible. » (conditionnel). Pas de sauvegarde ici (repos libre à l'hôtel, `mech_sauvegarde_carnet`).
- **Ambiance sonore** : cloches lointaines, cris de mouettes, murmures de couloir, pas de bottes sur dalles ; stinger bref (corde pincée) à la première esquive de Roncelin.
- **Points ouverts** :
  - Disposition de l'annexe de ch2 (accès depuis l'hôtel ou la Ville Basse) : à décider par `level-designer`.
  - Le roman ne détaille pas le rôle des délégués : tout est [adaptation].

## Ambiance musicale [invention]
Titre de travail : « Retour sans gloire ». Tempo lent (♩ ≈ 72), mesure à 4 temps. Thème de Guilhem du ch1 repris en mode mineur à la vielle, sur bourdon de cornemuse sourde et cordes pincées (luth) tendues ; percussion de tambourin étouffé. Émotion : retour amer, fausse paix. Boucle de 16 mesures, sans résolution finale ; fondu vers le silence quand Roncelin parle. Transition : venant de la fuite des Baux (ch4), le ton passe de l'urgence au soupçon.
