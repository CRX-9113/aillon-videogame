---
status: approved
chapter: epilogue
title: Le Chant du Troubadour — découpage en scènes
source: factory/story/epilogue/chapter.md ; factory/story/general/registry.md ; docs/bible/decisions.md ; docs/bible/chapitres.md
---

# Épilogue — index des scènes

## Scènes
| Id | Fiche | Titre | Lieu | Type | Drapeaux / sauvegarde |
|---|---|---|---|---|---|
| `epilogue_s1` | [scene-1](scene-1.md) | Le lendemain sur les quais | `loc_quais_vieux_port` | exploration / dialogue | — |
| `epilogue_s2` | [scene-2](scene-2.md) | La taverne | `loc_taverne_sanglier_borgne` | dialogue | — |
| `epilogue_s3` | [scene-3](scene-3.md) | Le Chant du Troubadour | `loc_taverne_sanglier_borgne` | cinématique `cin_epilogue_chant` + mini-jeu facultatif | `flag_chant_epilogue_joue` |
| `epilogue_s4` | [scene-4](scene-4.md) | Les adieux de Constance et de Hugues | `loc_taverne_sanglier_borgne` | dialogue | — |
| `epilogue_s5` | [scene-5](scene-5.md) | Chacun sa route | `loc_taverne_sanglier_borgne` | dialogue | `flag_adieux_faits` |
| `epilogue_s6` | [scene-6](scene-6.md) | Vers Toulouse | `loc_quais_vieux_port` | cinématique `cin_epilogue_depart` | `flag_depart_toulouse`, `flag_jeu_termine`, `sv_epilogue_fin` |

Pas de combat. Pas d'indice introduit ni résolu ; `clue_mission_saltimbanques` reste ouvert (allusion en s5).

## Pistes musicales [invention] (notées seulement, rien n'est produit)
| Scène | Piste | Humeur | Tempo | Instruments | Boucle |
|---|---|---|---|---|---|
| s1 | Quais au matin | mélancolie douce, soulagement | ~70 bpm, 4/4 | flûte, bourdon de vielle, luth | oui (16 mesures) |
| s2 | Taverne apaisée | chaleur sobre | ~92 bpm, 6/8 | luth, flûte, tambourin | oui (8 mesures) |
| s3 | Chant du Troubadour | recueillement puis chœur | ~66 → 80 bpm, 3/4 | vielle, voix, chœur | non (cinématique ~2 min) |
| s4 | Adieux (thème de Constance) | deuil apaisé | ~60 bpm, 4/4 | luth, vielle, flûte | oui (12 mesures) |
| s5 | Chacun sa route | tendresse, séparation | ~72 bpm, 4/4 | leitmotivs des compagnons | oui (16 mesures) |
| s6 | Thème de route / FIN | départ doux-amer | ~100 bpm, 4/4 | flûte, luth, tambourin | 8 mesures puis coda |

Fil rouge : le refrain du chant (s3) revient en s5 et s6 ; la timbrique chiptune est celle des thèmes du ch1 (2 pulse + triangle + bruit).

## À créer
- **Ennemis** : aucun.
- **Objets** (pour `rpg-systems`) : `item_sangle_de_cuir` (souvenir de Constance, sans effet de jeu ; option, [invention]).
- **Lieux** (pour `level-designer`) : aucun nouveau. `loc_ville_basse` sert d'écran de transition entre s1 et s2 ; aucune carte à créer.
- **Ids à demander au registre** : un id de sauvegarde pour la taverne en épilogue (`sv_ch2_taverne` ne couvre que ch2), si on veut une sauvegarde libre en s2.
- **Mini-jeu** : variante rythme de `mech_spectacle` (facultatif, s3), à définir par `rpg-systems`.

## Points ouverts
1. **Contrat aligné** sur la décision canon du 2026-12-15 (`docs/bible/decisions.md`) : Bartoloméo écuyer de Guilhem ; Anna Maria part avec Locksley vers l'Angleterre. Vérifié dans `factory/story/epilogue/chapter.md`.
2. **Itinéraire Locksley / Anna** : Toulouse puis Angleterre ? À trancher par l'utilisateur.
3. **Devenir d'Averroès et de Nedjm** : « à définir » dans le contrat ; laissé ouvert dans les dialogues.
4. **Lettre cachetée d'Anna** (s5) : ajout ambigu pour entretenir le doute « espions d'Innocent III » [adaptation, à valider]. `clue_mission_saltimbanques` reste sans résolution.
5. **Mini-jeu de rythme** (s3) : facultatif, à valider.
6. **Roncelin** : ton exact (faible et reconnaissant) ; la durée de son siège jusqu'en 1209 [histoire, à vérifier] n'est volontairement pas citée dans le jeu.
7. **Clin d'œil à *Paris, 1199*** : allusion seule, nom du titre à l'écran à valider [roman, à vérifier].
8. **Madeleine** : une phrase maximum, sans détail, conformément à la consigne de ton de `decisions.md`.
9. **Réplique cosmétique** de `flag_choix_conscience_vu` (s1) : formulation à valider par `dialogues`.
10. **Sauvegarde** : seul `sv_epilogue_fin` existe ; confirmer s'il faut une sauvegarde plus tôt.
11. **Sources** : « Guilhem et Locksley à Toulouse » reste [roman, à vérifier] (non confirmé par le livre).
12. Rappel : `state.json` n'est pas modifié ; statut `proposed` sur toutes les fiches.
