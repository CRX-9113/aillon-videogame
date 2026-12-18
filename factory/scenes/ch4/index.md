---
status: approved
chapter: ch4
---

# Index des scènes — Chapitre 4 « Le Château des Baux »

Sources : `factory/story/ch4/chapter.md` (contrat), `factory/story/general/registry.md`. Fiches au gabarit `docs/templates/scene-sheet.md`, plus une ligne « Ambiance musicale » par scène (idées [invention], rien n'est produit).

## Scènes et pistes musicales
| Id | Titre | Lieu | Équipe | Piste musicale [invention] |
|---|---|---|---|---|
| [`ch4_s1`](scene-1.md) | L'entrée | basse-cour | A et B | Thème « Baux » : cors, luth, ~84 bpm, 32 mesures |
| [`ch4_s2`](scene-2.md) | Le Sire malade | appartements | A | Luth, vièle, oud en écho, ~60 bpm, 16 mesures |
| [`ch4_s3`](scene-3.md) | Spectacle dans la grande salle | grande salle | B | Tarentelle diégétique, vielle à roue, tambourin, ~140 bpm |
| [`ch4_s4`](scene-4.md) | Le concours d'archerie | lices | A | Fanfare de trompettes, ~120 bpm ; variante duel +10 bpm |
| [`ch4_s5`](scene-5.md) | La capture de Hugues de Fer | salle d'armes | A (témoin) | Silence puis timbales, thème « Baux » en mineur, ~50 bpm, sans boucle |
| [`ch4_s6`](scene-6.md) | Les étages et les geôles | étages, geôles | Guilhem seul | Infiltration : luth pincé, vielle, ~72 bpm, couche alerte |
| [`ch4_s7`](scene-7.md) | L'incendie | poudrière, geôles | A + Anna | Thème A (oud, daf), tempo 100 → 150 bpm |
| [`ch4_s8`](scene-8.md) | La cellule de Roncelin | étages, donjon | Guilhem seul | Vièle plaintive, ~66 bpm ; cavalcade en sourdine |
| [`ch4_s9`](scene-9.md) | Rostang des Baux | donjon | Guilhem, puis + Anna | Tambour de guerre, ~144 bpm, écho de la cavalcade (ch1), 3 phases |
| [`ch4_s10`](scene-10.md) | La fuite | basse-cour, remparts | les sept + Roncelin | Reprise accélérée de tous les motifs, ~160 bpm |

Note : 10 scènes (et non 5-7) car le contrat de chapitre en prévoit 10, imposées par la bascule scriptée des équipes.

## Ennemis à créer (`rpg-systems`) — aucun n'existe dans `data/`
`enemy_garde_des_baux`, `enemy_archer_des_baux`, `enemy_sergent_des_baux` (élite), `enemy_champion_archer_baux` (duel), `enemy_rostang_des_baux` (boss).

## Objets à créer (`rpg-systems`)
`item_cle_donjon`, `item_meche_lente`, `item_quittance_scellee`. À créer aussi si pas encore faits au ch3 : `item_deguisement_medecin`, `item_deguisement_saltimbanque`, `item_deguisement_menestrel`, `item_insigne_des_baux`, `item_poudre_noire`, `item_feu_persan`, `item_fiole_somnifere`. Non référencés au registre, **à définir** : récompense de concours (flèche spéciale), soin de coffre, butin de boss.

## Lieux à créer (`level-designer`)
Les dix cartes `loc_chateau_baux_*` : basse_cour, appartements, grande_salle, lices, salle_armes, etages, geoles, poudriere, donjon, remparts (aucune n'existe encore dans `factory/levels/ch4/`).

## Indices, drapeaux et sauvegardes
- Indices introduits : s2 `clue_revendication_baralle` ; s3 `clue_plan_geoles` ; s4 `clue_faveur_hugues_baux` ; s5 `clue_accusation_vicomte`, `clue_baux_prevenus` ; s6 `clue_cellule_roncelin` ; s8 `clue_roncelin_recit_enlevement` ; s9 `clue_sceau_corporation`.
- Cinématiques : `cin_ch4_capture_hugues` (s5), `cin_ch4_incendie` (s7), `cin_ch4_fin_rostang` (s9).
- Sauvegardes : `sv_ch4_apres_capture` (s5), `sv_ch4_avant_rostang` (s8), `sv_ch4_fin` (s10).

## Points ouverts
1. **Statut** : `factory/story/ch4/chapter.md` est `proposed` et non `approved` ; les fiches sont produites sur demande explicite, à valider par l'humain.
2. **Divergence** : `flag_anna_rejoint_guilhem` est posé en ch4_s8 au registre, mais le contrat fait arriver Anna en cours de combat en ch4_s9. Proposé : le poser en s9 ; à arbitrer.
3. **Boss en solo ou en duo** (Guilhem + Anna) : duo recommandé ; `rpg-systems`.
4. **Qui a tué Madeleine** : sous réserve de confirmation utilisateur (Rostang) ; seuls ch4_s9, ch5_s2, ch5_s6 à revoir. Hors-champ strict respecté (« violentée et tuée », rien de plus).
5. **Roman à vérifier** : issue du concours, rôle de Baralle, poudre noire en 1198 (« feu persan »), sort de Hugues des Baux et de Baralle.
6. **Diagnostic du Sire** : « mal de langueur » proposé, sans prétention historique.
7. **Mini-jeux** (spectacle, archerie, énigme de dosage) et minuteur indulgent : formes à fixer par `rpg-systems`.
8. **Technique** : bascule d'équipes, état de chaque groupe, IA d'escorte de Roncelin, taille de groupe en combat (sept compagnons) : `rpg-systems`, `level-designer`.
9. **Pistes musicales** : toutes [invention], notées seulement ; les motifs (Baux, A, B, cavalcade) sont à harmoniser avec les chapitres 1-3.
10. **Entrée d'inventaire** : `item_cle_atelier_madeleine` et `item_cle_du_viguier` sont listés dans l'état d'entrée du contrat mais ne servent à aucune scène du ch4.
