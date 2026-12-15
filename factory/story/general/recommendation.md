---
status: proposed
chapter: general
variant: A|B|C
---

# Recommandation

## Comparatif
| Critère | A fidèle | B hybride | C fausses pistes |
|---|---|---|---|
| Fidélité au roman | Maximale | Moyenne (Ville Haute, Borgne, assassinat) | Haute (annexes à part) |
| Conservation du canon | Faible (caves, Borgne, ch3 supprimés) | Forte | Moyenne |
| Chapitres | 5 + épilogue | 5 + épilogue étendu | 6 + épilogue |
| Donjons classiques | château, camp, maison, tanneries | caves, camp, château, tanneries | idem + caves facultatives |
| Part d'invention | Faible mais non nulle (Tanneries, indices dormants) | Moyenne-haute | Moyenne |
| Coût de réécriture | Moyen (ch1-2 retouchés) | Faible | Moyen-haut (mécanique) |
| Pilier dominant | Carnet | Combats | Carnet |

## Variante retenue : **C, avec le noyau de A**
Justification : l'utilisateur veut se rapprocher le plus possible du roman, donc A (ossature du livre, pas de commanditaire inventé, dénouement à Marseille). Mais A seul prive le jeu de donjons « à la Dragon Quest » avant le château, et ch3 est mince. C conserve l'ossature de A **et** réintègre les caves/Borgne en annexes facultatives sans les faire peser sur la trame ; le système d'accusation transforme la « fin à tiroirs » du roman en mécanique de Carnet, le pilier distinctif du jeu. Si le budget est limité ou si l'équipe veut éviter une mécanique nouvelle, retenir A pur et reporter les annexes ; B n'est pertinent que si l'on tient à conserver le canon ch1-ch3 à tout prix, au détriment de la fidélité.

Avertissement de fiabilité : tout le dénouement (Aurélien, Rostang, Baralle, concours d'archerie, poudre noire) repose sur une source principale (Wikipédia, résumé de wikipédien) et sur le blog ; **à vérifier avec le livre** avant `approved`. La section spoilers du lore a été utilisée comme demandé.

## Décisions à trancher par l'humain
1. **Variante** : A, B ou C (ou A + annexes sélectionnées de C).
2. **Borgne de Gênes et caves** : supprimer (A), conserver reframé (B) ou annexe facultative (C) ?
3. **Ville Haute et assassinat nocturne** : supprimer (A), fausse piste complète (B), version courte (C) ?
4. **Révéler Aurélien comme coupable** (spoiler du roman à vérifier) : oui comme dénouement ? Dans quelle mesure Guilhem/joueur peut-il le deviner avant (indices dormants) ?
5. **Lien Aurélien / Baux : TRANCHÉ par l'utilisateur le 2026-12-15.** Aurélien est complice des Baux (il les renseigne et les finance) ; Rostang des Baux, frère du Sire malade, a mené le raid, enlevé Roncelin et tué Madeleine. Les hypothèses (a), (b), (c) sont caduques. Diverge de la source Wikipédia (Aurélien meurtrier) ; à confronter au livre. Mobile d'Aurélien : **tranché** (ambition des métiers [adaptation], 2026-12-15). Voir `docs/bible/decisions.md`.
6. **Statut de Constance** (PNJ quêteuse, tanneuse) : à ajouter à la bible comme PNJ ? Jamais compagnon (hors des sept).
7. **Rostang, Baralle, Célestin, Ordre du Saint-Esprit** : intégrer (Rostang = boss/mini-boss, Baralle = PNJ) ou omettre ?
8. **Nombre de chapitres** : 5 + épilogue (A/B), ou 6 (C) ? Si 6, modifier `chapitres.md`.
9. **Épilogue** : conserver le « retour triomphal » canon ou le départ Guilhem/Locksley pour Toulouse ? Étendre l'épilogue ou créer `ch6` ?
10. **Hugues de Fer** : accepter qu'il quitte l'équipe pendant ch4/ch5 (capture) ; équipes séparées = effort `rpg`/`level` supplémentaire.
11. **Bartoloméo/Anna espions d'Innocent III** : en faire une tension d'équipe (loyauté douteuse) ou garder le secret pour un moment précis ?
12. **Nedjm** : moment de recrutement (ch2 sur place publique ou ch3 devant la cathédrale), anachronisme de la poudre noire (« feu persan »).
13. **Contradictions de lore** à arbitrer : qui a libéré qui à Damas (Ibn Rushd / Hugues / Guilhem), Madeleine « sœur de Constance » vs « Mont Laurier », Locksley gallois ou anglais.
14. **Mise à jour de la bible** : la bible (`canon`) ne doit être modifiée que sur demande explicite ; cette étape reste à faire, ainsi que `factory/state.json` (ch1-ch2 `story: canon` à repasser en `proposed` si A/C).
