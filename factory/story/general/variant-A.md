---
status: approved
chapter: general
variant: A
---

# Variante A — « Fidèle au roman » : Marseille, les Baux, Marseille

> **Note du 2026-12-15** : approuvée par l'utilisateur, avec annexes facultatives (Borgne de Gênes, caves des contrebandiers, reprises de la variante C) et épilogue du roman (départ de Guilhem et Locksley pour Toulouse) ; lien Aurélien/Baux tranché (voir la révision ci-dessous). Le corps du document est inchangé.
>
> **Révision du 2026-12-15 (décision utilisateur n°5, point ouvert tranché)** : Aurélien est complice des Baux (il les renseigne et les finance) ; **Rostang des Baux**, frère du Sire malade, a mené le raid, enlevé Roncelin et tué Madeleine. Rostang = boss du château (ch4) ; l'étoffe des Baux est une piste vraie ; le témoignage de Guilhem est exact ; Aurélien, traître de Marseille et non meurtrier, est démasqué en ch5 puis pendu. Mobile d'Aurélien : **ambition des métiers [adaptation, décision du 2026-12-15]**. **Cette décision diverge de la source Wikipédia (« Aurélien a tué Madeleine et enlevé Roncelin ») ; à confronter au livre.** Les violences subies par Madeleine restent hors-champ (voir `docs/bible/decisions.md`). Les hypothèses H1-H3 sont caduques. Le tableau des beats ci-dessous est révisé en conséquence ; le statut reste `approved`.

Légende : **[roman]** fait du livre (sources : [Wikipédia FR](https://fr.wikipedia.org/wiki/Les_Aventures_de_Guilhem_d'Ussel,_chevalier_troubadour), [blog](https://appuyezsurlatouchelecture.blogspot.com/2013/07/sept-contre-les-baux.html), cf. `factory/lore/general/`) · **[histoire]** · **[adaptation]** choix de jeu · **[invention]** comblement minimal, explicitement étiqueté. « à vérifier » = repose sur une source unique ou non confirmée (surtout toute la section spoilers du lore : Aurélien, Rostang, Baralle, Nedjm = poudre, concours d'archerie).

## Intention (ton, rythme)
Reproduire l'arc du livre : un crime à Marseille, la réunion des sept, la piste vers les Baux, une infiltration à identités multiples, un incendie, puis un dénouement « à tiroirs » de retour à Marseille où le vrai coupable n'est pas celui qu'on croyait. Ton cape et d'épée (Dumas/Scott), ruses et fausses pistes **[roman]**. Rythme Dragon Quest : un temps urbain d'enquête (ch. 1-2), un temps d'exploration (ch. 3), un grand donjon scénarisé en équipes séparées (ch. 4), un finale d'enquête + boss (ch. 5), un épilogue court.

## Structure : 5 chapitres + épilogue (identifiants `ch1`…`ch5`, `epilogue` conservés)

| Chapitre | Titre proposé | Acte du roman |
|---|---|---|
| ch1 | L'Ombre sur le Port | Marseille : arrivée, crime de la maison de plaisir, mort de Madeleine |
| ch2 | Sept contre les Baux | Marseille : réunion des sept, piste Rostang / Baux |
| ch3 | Sur les routes de Provence | Voyage vers les Baux (**détail du voyage non trouvé** : entièrement [adaptation]) |
| ch4 | Le Château des Baux | Infiltration, concours d'archerie, capture de Hugues de Fer, incendie, libération |
| ch5 | La Vérité de Marseille | Dénouement : Aurélien |
| epilogue | Le Chant du Troubadour | Départ de Guilhem et Locksley pour Toulouse |

## Beats ordonnés

### Ch. 1 — L'Ombre sur le Port
| # | Beat | Lieu | Type | Indice du Carnet | Compagnon |
|---|---|---|---|---|---|
| 1.1 | Arrivée du troubadour, rumeurs (marchand génois, pêcheur, garde). Guilhem envoyé par le comte de Toulouse **[roman]** (mention seulement) | Quais du Vieux-Port | exploration / dialogue | — | Guilhem |
| 1.2 | Retrouvailles Hugues / Averroès ; un garde annonce l'attaque de la maison de rendez-vous de Roncelin, des cadavres, le vicomte introuvable **[roman]**. **Recrutement : Hugues de Fer, Averroès** | Hôtel du Viguier | dialogue | — | Hugues, Averroès |
| 1.3 | Embuscade de coupe-jarrets, combat tutoriel (épée, Chant de vielle, Onguent) **[conservé canon]** | Ruelle | combat | — | Guilhem |
| 1.4 | Inspection de la maison de plaisir : cadavres, dont Madeleine, une étoffe aux armes des Baux serrée dans sa main **[roman]** ; dans le roman l'indice est jugé « trop évident », ici c'est une **piste vraie** (Rostang, décision du 2026-12-15). Violences subies : hors-champ. Lieu : maison de rendez-vous du vicomte (la « tour » dans la décision de l'utilisateur ; identité exacte à confirmer) | Maison de rendez-vous (petite carte) | enquête | *Étoffe des Baux* ; *Fiole de somnifère* (jusquiame + opium, **[invention]** conservée du canon) ; *Ambition des Consuls* (canon) | Averroès |
| 1.5 | Hugues annonce la mort de Madeleine à sa sœur Constance, tanneuse **[roman]** ; elle demande aux héros de retrouver les meurtriers **[roman]** ; Bourse du Viguier, serment, sauvegarde | Quartier des tanneurs, puis maison de Hugues | dialogue | *Madeleine, tanneuse* ; *Piste de la Ville Basse* (docker) ; *Raid bien renseigné* (indice dormant sur l'informateur interne, **[invention]**) | Hugues |

### Ch. 2 — Sept contre les Baux
| # | Beat | Lieu | Type | Indice | Compagnon |
|---|---|---|---|---|---|
| 2.1 | Marché, armurerie, apothicaire, taverne *Le Sanglier Borgne* ; les habitués parlent du bateleur et des saltimbanques **[conservé canon]** | Ville Basse | exploration | — | Guilhem |
| 2.2 | Locksley, dépouillé par son écuyer à Marseille **[roman]**, aide Guilhem contre des ruffians depuis les toits ; Guilhem le présente à Hugues et Constance **[roman]**. **Recrutement : Locksley** | Ville Basse, abords des entrepôts | combat / dialogue | *Témoin : l'écuyer félon* | Locksley |
| 2.3 | Bartoloméo et Anna Maria, saltimbanques d'Italie, sauvés de trois ruffians ; ils disent à Hugues que Roncelin est prisonnier de Hugues des Baux **[roman]** ; ils sont en réalité espions d'Innocent III **[roman, à vérifier]** : le jeu laisse planer le doute (« motivations cachées » **[roman]**). **Recrutement : Bartoloméo, Anna Maria** | Place des Saltimbanques | combat / dialogue | *Roncelin prisonnier des Baux* ; *Mission des saltimbanques (secret)* | Bartoloméo, Anna |
| 2.4 | Un bateleur persan est pris pour un sorcier ; l'autorité religieuse menace du bûcher **[roman, lieu à vérifier]**. La troupe l'arrache à la foule. **Recrutement : Nedjm Arslan** ; il évoque son « arme secrète » sans la montrer | Place publique | dialogue / combat court | *Nedjm, bateleur accusé* | Nedjm |
| 2.5 | Mini-donjon « Les Tanneries » : sur la piste de Madeleine, hommes de main à repousser, atelier familial fouillé. Premier passage (ré-utilisé ch. 5) **[adaptation]** | Tanneries (nouvelle carte) | exploration / combat / enquête | *Odeur de tan et d'alun* (indice dormant, **[invention]**) | Averroès |
| 2.6 | Guilhem affirme avoir vu Rostang des Baux enlever Roncelin **[roman, à vérifier]** ; le témoignage est **exact** ; conseil de guerre, plan d'infiltration à identités multiples ; Aurélien, syndic des tanneurs, aide Constance et fournit un guide (fair-play, **[invention]**) ; il est en réalité complice des Baux, rôle caché jusqu'en ch5 ; mobile : ambition des métiers [adaptation] | Maison de Hugues | dialogue | *Témoignage de Guilhem : Rostang* ; *Plan d'infiltration* | Tous |

### Ch. 3 — Sur les routes de Provence (carte du monde)
Tout le chapitre est **[adaptation]** : le roman ne détaille pas le trajet. Les écorcheurs sont attestés comme présence dans le livre **[roman]** (rôle exact non trouvé).
| # | Beat | Lieu | Type | Indice | Compagnon |
|---|---|---|---|---|---|
| 3.1 | Sortie des remparts, ouverture de la carte, combats aléatoires | Carte du monde | exploration / combat | — | Locksley |
| 3.2 | Auberge de grand chemin : rumeurs sur les Baux, la maladie de Hugues des Baux **[roman]**, attribution des rôles (médecin, saltimbanques, serviteurs) | Auberge | dialogue / exploration | *Hugues des Baux est malade* | Averroès |
| 3.3 | Camp d'écorcheurs (mini-donjon facultatif mais conseillé, montée de niveau) ; première démonstration de **Nedjm : poudre noire** hors combat (ouvrir une palissade) | Camp d'écorcheurs | combat / exploration | *Insigne des Baux sur un écorcheur* (confirme la piste des Baux) **[invention]** | Nedjm |
| 3.4 | Village-étape : équipement, déguisements | Village-étape | exploration | — | Bartoloméo, Anna |
| 3.5 | Vue sur le rocher des Baux ; Hugues de Fer s'engage à suivre « en retrait » **[roman]** | Pied des Baux | dialogue | *Plan du château (rumeurs)* | Hugues |

### Ch. 4 — Le Château des Baux (équipes séparées)
Grand donjon en séquences ; le joueur bascule d'une équipe à l'autre **[adaptation]**. Identités : médecin (Ibn Rushd + Locksley + Nedjm), saltimbanques (Bartoloméo + Anna), Guilhem déguisé **[roman]**.
| # | Beat | Lieu | Type | Indice | Compagnon |
|---|---|---|---|---|---|
| 4.1 | Entrée : l'équipe du médecin et les saltimbanques sont admis sans peine **[roman, blog]** | Porte, basse-cour | dialogue | — | Ibn Rushd |
| 4.2 | Consultation de Hugues des Baux malade ; rencontre de Baralle, son épouse **[roman, à vérifier]** ; Averroès diagnostique | Appartements | enquête / dialogue | *Maladie de Hugues des Baux* ; *Revendication de Baralle* | Averroès |
| 4.3 | Spectacle des saltimbanques dans la salle (mini-jeu de rythme / choix de dialogue), repérage des geôles | Grande salle | dialogue / mini-jeu | *Plan des geôles* | Anna, Bartoloméo |
| 4.4 | **Concours d'archerie** de Locksley contre un proche de Hugues des Baux, décisif **[roman, issue à vérifier]** : épreuve mini-jeu puis duel tour par tour | Lices | mini-jeu / combat | *Faveur de Hugues des Baux* | Locksley |
| 4.5 | Hugues de Fer est capturé ; Hugues des Baux l'accuse d'avoir « volé » la vicomté à sa femme Baralle et a percé les complicités **[roman]**. **Hugues quitte le groupe** (verrou de scénario) | Salle d'armes | cinématique / dialogue | *Accusation : la vicomté* | Hugues |
| 4.6 | Bartoloméo capturé à son tour **[roman]** ; Guilhem seul explore à la recherche de Roncelin : étages, gardes, clés | Étages et geôles du château | exploration / combat | *Cellule de Roncelin* | Guilhem |
| 4.7 | **Incendie** : Nedjm et Ibn Rushd sabotent à la poudre noire pour provoquer le chaos et libérer Fer et Bartoloméo **[roman]** ; énigme de dosage / mèche, minuteur | Poudrière, geôles | exploration / énigme / combat | *Secret de Nedjm : la poudre* | Nedjm, Ibn Rushd |
| 4.8 | Guilhem libère Roncelin **[roman]** ; **boss : Rostang des Baux**, auteur du raid, de l'enlèvement et du meurtre de Madeleine (décision du 2026-12-15 ; combat **[adaptation]**) ; fin de sa cavalcade, sort exact à définir par `scenes` | Donjon | boss | *Roncelin : récit de l'enlèvement* | Guilhem |
| 4.9 | Fuite collective, retrouvailles, **Hugues réintègre l'équipe** | Cour, remparts | exploration / combat | — | Tous |

### Ch. 5 — La Vérité de Marseille
| # | Beat | Lieu | Type | Indice | Compagnon |
|---|---|---|---|---|---|
| 5.1 | Retour, Roncelin sain et sauf mais évasif ; consuls et évêque exigent des comptes **[roman, rôle détaillé non trouvé]** | Hôtel du Viguier, Saint-Victor | dialogue | — | Hugues |
| 5.2 | Récit de Roncelin ; il confirme l'enlèvement par Rostang mais révèle que les ravisseurs étaient renseignés de l'intérieur (« la solution est bien moins évidente qu'anticipée » **[roman]**) ; synthèse du Carnet ; Constance apprend la fin de Rostang (récit ou lettre) | Saint-Victor | enquête | *Ravisseurs renseignés de l'intérieur* | Guilhem |
| 5.3 | Recoupement : qui a renseigné et financé les Baux ? Provenance de l'argent, tan et alun, sceau de corporation, renseignements internes : tout mène à Aurélien | Ville Basse, Tanneries | enquête | *Aurélien, syndic des tanneurs* (**[roman, à vérifier]**) | Averroès |
| 5.4 | Confrontation dans les Tanneries : Aurélien, complice et financeur des Baux, traître de Marseille (pas l'auteur du meurtre ; **[roman, à vérifier]** : Wikipédia le dit meurtrier, décision utilisateur contraire), avoue ses plans (dénouement « à James Bond » **[roman, avis de lecteur]**) ; boss en deux phases (Aurélien, puis ses hommes de la corporation) **[adaptation]** | Tanneries | boss | *Aveux d'Aurélien* | Constance (PNJ), Guilhem |
| 5.5 | Cas de conscience de Guilhem lié à son passé violent **[roman, blog]** (choix de dialogue sans effet sur la fin) ; Aurélien est pendu **[roman]** ; Constance assiste à la conclusion (payoff de sa quête de justice) | Place du port | dialogue | — | Guilhem |

### Épilogue — Le Chant du Troubadour
Taverne : chant de Guilhem, adieux ; **Guilhem et Locksley partent pour Toulouse** **[roman]** ; clin d'œil à la suite *Paris, 1199* **[roman]**. Nedjm, les saltimbanques, Ibn Rushd, Hugues restent ou repartent selon leurs motivations (à vérifier).

## Recrutements des sept compagnons
| Compagnon | Moment | Réf. |
|---|---|---|
| Guilhem d'Ussel | Départ | [roman] |
| Hugues de Fer | 1.2 (quitte l'équipe 4.5-4.8, capturé) | [conservé canon] / [roman] |
| Averroès | 1.2 | [conservé canon] |
| Robert de Locksley | 2.2 | [roman], ordre modifié vs canon |
| Bartoloméo / Anna Maria | 2.3 | [conservé canon], motifs [roman] |
| Nedjm Arslan | 2.4 | [adaptation] (moment non trouvé dans le roman) |

## Nedjm / poudre noire comme mécanique
- Combat : compétence *Feu persan* à effet de zone, stock limité (objet consommable fabriqué), risque de dégâts sur alliés **[adaptation]**.
- Exploration : fait sauter palissades et portes, détruit des obstacles ; interdit d'usage dans les lieux inflammables.
- Moment fort : l'incendie du château (4.7) **[roman]**.
- Réserve : la poudre noire en 1198 est un anachronisme ; le blog la dit « entre fiction et possibilité historique » **[roman]**. À présenter comme « feu persan ». **[histoire : à vérifier]**

## Cartes / donjons
| Carte | Origine | Rôle |
|---|---|---|
| Quais du Vieux-Port | `lieux.md` (réutilisée) | ch1, épilogue |
| Hôtel du Viguier / Abbaye Saint-Victor | `lieux.md` (réutilisée) | ch1, ch5 |
| Maison de rendez-vous | **[adaptation]** nouvelle, petite | scène de crime |
| Ville Basse (hub) | `lieux.md` (réutilisée) | ch2 |
| Tanneries | **[adaptation]** nouvelle (2 passages) | ch2, ch5 |
| Carte du monde, auberge, village-étape, camp d'écorcheurs | `lieux.md` (réutilisée, camp en mini-donjon) | ch3 |
| Château des Baux | **[adaptation]** remplace le « bastion fortifié » (le lore le suggère) | ch4 |
| Ville Haute | non utilisée (réduite à une place publique pour 2.4) | — |
| Caves des contrebandiers | **supprimées** | — |

## Antagonistes et factions
- **Aurélien, syndic des tanneurs** : traître de Marseille, complice des Baux (il les renseigne et les finance), boss de ch5, pendu ; **n'est pas l'auteur du meurtre** (décision du 2026-12-15, diverge de Wikipédia ; à confronter au livre). **Mobile : ambition des métiers [adaptation, décision du 2026-12-15].**
- **Hugues des Baux** (le Sire, malade) et **Baralle** : détenteurs de Roncelin, revendication de la vicomté **[roman, histoire à vérifier]**.
- **Rostang des Baux** : frère de Hugues des Baux ; auteur du raid, de l'enlèvement de Roncelin et du meurtre de Madeleine ; boss du château (ch4) (décision du 2026-12-15).
- **Madeleine** : victime tuée par Rostang ; **Constance**, sa sœur, moteur émotionnel de la quête de justice, présente à la conclusion (ch5).
- **Innocent III** : espions dans la bande (Bartoloméo, Anna) **[roman]** ; ordre du Saint-Esprit non exploité (rôle non trouvé).
- **Consuls, évêque, comte de Toulouse** : pression politique de fond ; rôle détaillé **non trouvé** **[roman]**.
- **Écorcheurs** : combats de route ; coupe-jarrets / ruffians de base (canon).
- Supprimés : Borgne de Gênes, mercenaires génois, commanditaire inconnu.

## Équilibre des 3 piliers (estimation du temps de jeu)
| Pilier | ch1 | ch2 | ch3 | ch4 | ch5 | Total |
|---|---|---|---|---|---|---|
| Exploration | 35 % | 30 % | 50 % | 30 % | 15 % | ~33 % |
| Combats tour par tour | 20 % | 30 % | 35 % | 35 % | 30 % | ~30 % |
| Carnet d'enquête / dialogues | 45 % | 40 % | 15 % | 35 % | 55 % | ~37 % |
Mini-jeux (archerie, spectacle) comptés dans l'exploration. Pic de combats : ch3-ch4 ; le jeu reste plus « enquête-narratif » que Dragon Quest classique.

## Indices du Carnet d'enquête
Chaîne : *Étoffe des Baux* (piste vraie) → *Raid bien renseigné* (dormant) → *Roncelin prisonnier des Baux* → *Témoignage de Guilhem : Rostang* (exact) → sur place : *Maladie de Hugues*, *Accusation de la vicomté*, *Cellule de Roncelin*, boss Rostang → retour : *Ravisseurs renseignés de l'intérieur* → *Provenance de l'argent* + *Tan et alun* + *sceau de corporation* → *Aurélien, informateur et financeur des Baux*. Les indices « Aurélien » sont distribués dès ch1-2 **[invention]**, pour un dénouement juste.

## Changements vs dossier (canon)
| Élément | Statut | Justification |
|---|---|---|
| Ch. 1 (arrivée, Hugues/Averroès, tutoriel, indices) | Conservé, modifié (enlèvement → attaque de maison de plaisir, mort de Madeleine, Constance) | [roman] |
| Ch. 2 : marché, saltimbanques, Locksley | Conservé / ordre modifié | Locksley rencontre Guilhem tôt **[roman]** |
| Nedjm Arslan | Ajouté (2.4) | [roman], validé par l'utilisateur |
| Cachette « près du port » | Modifié → Baux | Bartoloméo et Anna révèlent le prisonnier aux Baux **[roman]** |
| Caves des contrebandiers, Borgne de Gênes, Parchemin scellé, mercenaires génois | Supprimés | Non attestés dans le roman |
| Ch. 3 Ville Haute, parchemin, tentative d'assassinat nocturne | Supprimé | Non attesté ; Ville Haute servait un coupable absent du roman |
| Ch. 3 → ch. 4 Routes de Provence, écorcheurs | Conservé (devient ch3) | Écorcheurs attestés **[roman]** |
| Ch. 5 Bastion fortifié, commanditaire inconnu, boss en 2 phases | Modifié : château des Baux (ch4) + dénouement Marseille (ch5) | Dénouement à Marseille **[roman]** |
| Épilogue (retour triomphal) | Modifié : départ pour Toulouse | [roman] |
| Tanneries, Constance, Aurélien, Rostang, Baralle | Ajoutés | [roman] (à vérifier), non présents dans la bible |
| Boss | Passage du Borgne / commanditaire à Rostang (ch4) / Aurélien (ch5) | [adaptation] |
| Lien Aurélien / Baux et auteur du meurtre (révision du 2026-12-15) | Aurélien complice et financeur ; Rostang auteur du raid, de l'enlèvement et du meurtre ; étoffe des Baux = piste vraie (au lieu de fausse piste) ; témoignage « Rostang » exact | Décision utilisateur ; diverge de Wikipédia ; à confronter au livre |

## Forces / risques
- Forces : fidélité maximale ; structure en miroir Marseille-Baux-Marseille ; les 7 compagnons ont tous un rôle scénaristique ; finale d'enquête satisfaisant ; réutilise la majorité des cartes.
- Risques : ch1-2 canon à remanier ; lacunes du roman (voyage, évasion, concours, motifs d'Aurélien) comblées par inventions ; source unique sur le dénouement (fiabilité faible) ; peu de donjons « classiques » (le château dépend de bonnes cartes à équipes séparées) ; ch3 mince ; mécanique d'équipes séparées complexe pour `rpg`/`level`.

## Cohérence canon (écarts)
Contredit : chap. 2 (caves, Borgne, six compagnons), chap. 3 (Ville Haute, assassinat), chap. 5 (commanditaire inconnu), épilogue (retour triomphal), `antagonistes.md` (Borgne, commanditaire), `lieux.md` (Ville Haute, caves, bastion). Tous les écarts sont listés ci-dessus. `docs/bible/` n'est pas modifiée.

## Points ouverts
Voir `recommendation.md` et `docs/bible/decisions.md` : sort de Rostang à la fin de ch4.
