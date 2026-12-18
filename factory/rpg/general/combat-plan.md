---
status: approved
chapter: general
title: Plan du système de combat et des ennemis
source: docs/bible ; factory/story/general/overview.md (§4 courbe de niveau) ; data/enemies ; data/characters
---

# Plan — système de combat et ennemis

Étiquettes : **[adaptation]** = choix du jeu, **[invention]** = proposition à valider. Aucun fait du roman n'est affirmé ici.

## 1. Principes
- Combat au tour par tour façon Dragon Quest, menu **Attaquer / Compétences / Objets / Fuir** [adaptation].
- Jeu orienté enquête : combats courts (3-6 tours pour les communs, 8-12 pour les boss), peu de grind [adaptation].
- **4 combattants actifs maximum** (1 à 4 selon le moment), le reste en réserve ; la composition est imposée ou laissée au joueur selon la scène (§3) [invention].

## 2. Règles de base
Termes affichés en français ; les clés techniques des JSON restent en anglais (`hp`, `atk`, `def`, `agi`, `mp`), conformément aux conventions du dépôt.

| Terme affiché | Clé JSON | Rôle |
|---|---|---|
| **PV** (points de vie) | `hp` | Mort à 0 |
| **PM** (points de magie / de verve) | `mp` | Coût des compétences |
| **Attaque** | `atk` | Dégâts infligés |
| **Défense** | `def` | Dégâts encaissés en moins |
| **Agilité** | `agi` | Ordre des tours, esquive, fuite |
| **Niveau**, **EXP**, **Deniers** | `level`, `exp`, `deniers` | Progression et économie |

| Sujet | Proposition |
|---|---|
| Ordre des tours | Saisie des ordres, puis résolution triée par Agilité (+ aléa léger) [invention] |
| Dégâts | `max(1, Attaque x k - Défense)`, variation ±10 %, coup critique 1/16 (x1,5) [invention] |
| Pas de magie | Les compétences utilisent l'Attaque ou une valeur propre |
| Fuite | Chance selon l'Agilité de l'équipe contre celle des ennemis ; impossible contre les boss et les mini-boss (décision 8) |
| Défaite | Retour au dernier point de sauvegarde (`sv_*`), deniers conservés [adaptation] |
| Statuts | Étourdi, Saignement, Poison, Sommeil (lien avec le somnifère), Brûlure (ch4), Courage (buff) |

## 3. Équipe adaptative selon le chapitre et le moment
Source : tableau de présence de `factory/story/general/overview.md`. Principe : **l'équipe jouable est dictée par le scénario**, et le jeu s'adapte à ce qui est présent.

### 3.1 Règles d'adaptation
1. **Seuls les personnages ● (jouables) entrent en combat** ; ◐ ne combat pas, ○ est absent. Le menu ne propose que des membres présents.
2. **Composition** : ≤ 4 actifs. S'il y a plus de présents, le joueur compose son équipe dans le menu Équipe (Guilhem toujours présent) ; sinon l'équipe est automatique.
3. **Niveau de rattrapage** : un compagnon recruté rejoint au niveau moyen de l'équipe - 1 ; un compagnon absent ne gagne pas d'EXP, mais l'EXP du combat est partagée aussi avec la réserve à 50 % pour éviter les écarts [invention].
4. **Mise à l'échelle des rencontres** : le nombre d'ennemis suit la taille de l'équipe présente (1 à 2 ennemis si Guilhem est seul, 2 à 4 avec 3-4 actifs) ; les stats suivent la courbe du chapitre, pas le nombre de membres.
5. **Compétences dépendantes de la présence** : si le soigneur (Averroès) est absent, l'ennemi ne reçoit pas de bonus, mais les objets de soin sont plus abondants et le chapitre fournit une alternative (ex. potions de départ) [adaptation].
6. **Départs temporaires** (captif, en retrait) : l'équipement reste dans l'inventaire et le membre retrouve son niveau au retour avec un rattrapage.
7. **Combat imposé** (tutoriel, boss) : composition fixe, annoncée dans la fiche de scène.

### 3.2 Évolution de l'équipe
| Chapitre / moment | Jouables | Combattants actifs | Particularités |
|---|---|---|---|
| ch1_s1 | Guilhem | 1 | Pas de combat |
| ch1_s2 | + Hugues, Averroès | 1 → 3 | Recrutement |
| ch1_s3 à s6 | Guilhem, Hugues, Averroès | 3 | Tutoriel : Chant de vielle, Onguent, garde de Hugues |
| ch2_s2 | + Locksley | 4 | Archer à distance |
| ch2_s3 à s4 | + Bartolomeo, + Anna | 4 sur 6 | Début de la réserve : choix du joueur |
| ch2_s5 à s9 | + Nedjm : 7 compagnons | 4 sur 7 | Équipe complète, gestion de la réserve |
| ch3_s1 à s6 | 7 + guide (suiveur, ne combat pas) | 4 sur 7 | Combats aléatoires ; poudre de Nedjm |
| ch3_s7 | Hugues en retrait | 4 sur 6 | Hugues quitte l'équipe |
| ch4_s1 | Équipes A (Averroès, Locksley, Nedjm) et B (Guilhem, saltimbanques) | 3 par groupe | **Deux groupes séparés**, pas de combat fort |
| ch4_s4 | Équipe A | 3 | Locksley mis en avant ; duel contre le champion en mini-jeu d'archerie (décision 7) |
| ch4_s6 | Guilhem seul | 1 | Hugues captif, Anna s'esquive |
| ch4_s7 | Averroès, Locksley, Nedjm, Anna (+ Hugues et Bartolomeo libérés en fin) | 4 | Incendie minuté |
| ch4_s8 | Guilhem seul | 1 | Pas de combat |
| ch4_s9 | Guilhem puis duo avec Anna | 1 → 2 | Boss Rostang : combat imposé |
| ch4_s10 | Les 7 réunis | 4 sur 7 | |
| ch5 | 7 compagnons | 4 sur 7 | Constance et Roncelin PNJ ; boss Aurélien |
| épilogue | 7 (sauf départs) | aucun | Pas de combat |

### 3.3 Rôles de combat
| Personnage | Rôle proposé | Compétence existante / piste |
|---|---|---|
| Guilhem | Polyvalent, soutien d'équipe | `chant_de_vielle` (augmente l'Attaque de l'équipe) |
| Hugues de Fer | Tank, garde (`mech_garde_hugues`) | Provocation, parade |
| Averroès | Soigneur, statuts | `onguent_d_ibn_rushd` |
| Robert de Locksley | Archer à distance, gros dégâts | Tir précis, tir multiple |
| Bartolomeo | Soutien agile, distraction | Esquive, vol |
| Anna Maria | Agile, voleuse | `vol_a_la_tire`, franchissement |
| Nedjm Arslan | Poudre et illusions (`joins: tbd`) | Feu persan, étourdissement |

### 3.4 Synergies (pour guider la composition)
Tank + soigneur (Hugues + Averroès) ; archer + soutien (Locksley + Guilhem) ; agiles (Anna + Bartolomeo) pour les voleurs et la fuite ; Nedjm pour les groupes d'ennemis [invention].

## 4. Ennemis
Le détail (stats en français, IA, faiblesses, récompenses) est dans `factory/rpg/general/bestiaire.md` et `factory/rpg/enemies/<id>.md`. Tiers du schéma : `base`, `dungeon`, `mini_boss`, `boss`.

## 5. Boss
- **Chef des écorcheurs** (ch3, facultatif) : combat d'appel, 2 phases simples, récompense d'équipement.
- **Rostang** (ch4, sommet du jeu) : duo Guilhem + Anna recommandé par la story, incendie minuté (compteur de tours visible). **3 phases** (décision 2) : « Chevauchée » (100-66 %), « Duel au corps à corps » (66-33 %), « Rage dans les flammes » (< 33 %, incendie minuté). Fuite impossible. Détail dans `bestiaire.md` §3.
- **Aurélien / commanditaire final** (ch5) : 2 phases. Phase 1 : escorte ; phase 2 : seul, enragé. Un peu plus facile que Rostang, comme prévu dans l'`overview`. L'identité est fixée côté story (Aurélien) ; `commanditaire_final.json` doit en tenir compte.

## 6. Courbe cible (reprise de l'`overview`, à calibrer)
| Chapitre | Niveau héros entrée → sortie | Combat clé |
|---|---|---|
| ch1 | 1 → 3 | Embuscade (tutoriel) |
| ch2 | 3 → 5 (6) | Tanneries ; Borgne facultatif niveau 6 |
| ch3 | 5 → 7 (9) | Camp d'écorcheurs niveau 7 |
| ch4 | 7 → 11 (12) | Rostang niveau 11-12 |
| ch5 | 11 → 13 (14) | Aurélien niveau 13 |

Formules proposées [invention] : PV max `~ base + niveau * croissance`, XP requise quadratique douce ; les compagnons rejoignent à (niveau moyen - 1).

## 7. Implémentation (`app/`)
1. Scène `battle-scene.ts` dans `app/src/scenes/` + état de combat pur (testable, comme la table son).
2. Module `core/battle/` : résolution des tours, dégâts, statuts, IA ennemie (tables de comportement dans les JSON).
3. Brancher les événements sonores existants (attaque, soin, victoire).
4. Rencontres : fixes (boss, scènes) d'abord, aléatoires dans les donjons ensuite.
5. Étendre `schemas/enemy.schema.json` (comportement structuré, résistances, phases) puis `python3 -I scripts/validate.py`.

## Points ouverts
- Décisions validées par l'humain (2026-12-18) : 4 actifs max, réserve à 50 % de l'EXP (décision 4) ; fuite interdite contre les mini-boss (décision 8) ; Rostang en 3 phases (décision 2).
- Rôle de combat de Nedjm Arslan et moment de son arrivée.
- Les stats des JSON sont toutes `null` : à remplir via un `balance.md` par chapitre (gabarit `rpg-balance-sheet.md`).
