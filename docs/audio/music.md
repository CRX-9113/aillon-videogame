---
status: proposed
---
# Musique de fond (BGM)

Toutes les pistes sont **synthétisées par code** (Python stdlib : `wave`, `struct`, `math`, `random`), sur le modèle de `docs/audio/sfx.md` : aucun échantillon tiers, aucune licence à gérer.
Sortie : `assets/audio/music/bgm_<chapitre>_<theme>.wav` — WAV mono, 16 bits, 22 050 Hz, crête -3 dBFS. Total ~35 Mo pour 65 fichiers (boucles de ~13-16 s ; à convertir en OGG si le budget d'assets l'exige).
Rien n'est branché dans le jeu (`app/` inchangé).

## Pourquoi pas le serveur MCP `8-bits-music`

Essai fait en premier (thème de Guilhem). `export_audio_composition` répond « succès » avec `fileSize: 1048576` **sans écrire de fichier** : `WAVExporter.export` du paquet `@zwitterkaneda/8bits-music-audio-engine` attend 1 s puis renvoie cette taille en dur (constaté dans `dist/exporters/WAVExporter.js`). Le dossier de sortie est resté vide. D'où le repli sur la synthèse maison.

## Limite importante

**Ces pistes n'ont jamais été écoutées par un humain.** Contrôle objectif seulement (`--check` : format, durée, crête, RMS non nul). La qualité mélodique et l'intention d'ambiance sont **à valider à l'oreille**. Les mélodies sont générées par un motif déterministe (graine = crc32 du nom) : elles ne citent aucun air existant.

## Régénérer / vérifier

```
python3 tools/music-lab/bake.py                    # tout (ou : bake.py bgm_ch1_guilhem)
python3 tools/music-lab/bake.py --check            # contrôle des 65 WAV (code retour 1 si échec)
python3 tools/music-lab/gen_doc.py                 # régénère ce fichier
```

## Étiquettes

- **[adaptation]** : tempo, métrique, timbre et rôle choisis d'après la ligne « Ambiance musicale » de la fiche de scène (les fiches elles-mêmes sont [invention]).
- **[invention]** : les notes (motifs, harmonie, rythmes). Seuls les motifs de Guilhem, Constance, Hugues, Averroès (oud) et Aurélien sont fixés à la main ; le reste est généré dans la gamme du thème.
- Boucle = fin sur la tonique pour reboucler ; ~13 s par piste (le jeu peut répéter). Les durées des fiches (30 s, 1 min, 64 mesures…) ne sont **pas** respectées.
- bpm = noire, sauf 6/8 (noire pointée).

## Pistes

| fichier | scène(s) | bpm / métrique | timbre lead | durée | intention | étiquette |
|---|---|---|---|---|---|---|
| `bgm_ch1_guilhem.wav` | ch1_s1 (ouverture), reprises ch1-ch5 | 60 / 4/4 | pulse 25 % | 16.0 s | Thème de Guilhem : vielle chiptune (pulse 25 % + vibrato), bourdon grave ; motif court et mélancolique. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_hugues.wav` | ch1_s2, ch2_s6, ch3_s7 | 76 / 4/4 | pulse 12,5 % | 12.6 s | Thème de Hugues : cuivres graves sobres (pulse étroit), pas lent et droit. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_averroes.wav` | ch1_s2 | 84 / 4/4 | pulse 12,5 % | 11.4 s | Thème d'Averroès : oud léger (pluck pulse 12,5 %), mode phrygien, arpèges discrets. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_constance.wav` | ch1_s5, ch5_s2, épilogue | 55 / 4/4 | triangle | 17.5 s | Thème de Constance : flûte de deuil seule (triangle + vibrato) sur bourdon ; phrase descendante. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_cavalcade.wav` | ch1_s1 (cavalcade), ch4_s8, ch4_s9 | 100 / 4/4 | dent de scie | 14.4 s | Tension sans mélodie chantable : tambour sourd, bourdon, ligne rugueuse ; motif réutilisé en mineur au ch4. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_quais.wav` | ch1_s1 (quais), base de ch5 et épilogue | 120 / 4/4 | carré 50 % | 12.0 s | Thème de ville méditerranéen : flûte (carré), luth (arpèges), tambourin vif. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_interieur.wav` | ch1_s2 | 90 / 4/4 | carré 50 % | 10.7 s | Boucle d'intérieur calme : luth et flûte douce, tambourin à peine. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_urgence.wav` | ch1_s2 (annonce du garde) | 130 / 4/4 | pulse 25 % | 14.8 s | Thème d'urgence : roulement de tambourin, basse martelée. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_combat.wav` | ch1_s3 (tutoriel) | 150 / 4/4 | carré 50 % | 12.8 s | Bataille vive : percussions en avant, ostinato de vielle en arpèges ; urgence sans lourdeur. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_tueries.wav` | ch1_s4 | 50 / 4/4 | triangle | 19.2 s | Bourdon grave quasi sans percussion, très discret ; pas de mélodie légère. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_serment.wav` | ch1_s5 (serment), ch1_s6, ch2_s6 | 80 / 4/4 | pulse 25 % | 12.0 s | Reprise du thème de Guilhem en solidarité : plusieurs voix (vielle, luth), sans triomphe. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_ville_basse.wav` | ch2_s1 (marché) | 108 / 4/4 | carré 50 % | 13.3 s | Marché vivant : luth et flûte en dialogue, tambourin court, soleil provençal. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_taverne.wav` | ch2_s1 (taverne), base ch5_s3 | 92 / 6/8 | pulse 25 % | 10.4 s | Taverne légère en 6/8 balancé : vielle et luth. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_locksley.wav` | ch2_s2 | 128 / 4/4 | carré 50 % | 11.2 s | Motif de Locksley : flûte vive et cor court, canaille et un peu héroïque. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_saltimbanques.wav` | ch2_s3 | 150 / 6/8 | pulse 25 % | 6.4 s | Tarentelle espiègle et fiévreuse : mandoline (pulse 25 %) et tambourin ; leitmotiv Bartoloméo/Anna. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_bucher.wav` | ch2_s4 (bûcher) | 60 / 4/4 | triangle | 16.0 s | Menace sourde : bourdon liturgique et cloche, pas de percussion. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_nedjm.wav` | ch2_s4 (libération), ch3_s4, ch4_s7 | 100 / 7/8 | pulse 12,5 % | 12.6 s | Thème de Nedjm en 7/8 : oud (pulse étroit), tombak en bruit filtré ; dignité puis humour. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_tanneries.wav` | ch2_s5 | 70 / 4/4 | triangle | 13.7 s | Enquête humide : cordes pincées sourdes, bourdon de souffle, calme inquiétude. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_conseil.wav` | ch2_s6 | 80 / 4/4 | carré 50 % | 12.0 s | Conseil de guerre : motif de Hugues porté par la troupe, solennel et déterminé. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_entrepot.wav` | ch2_s7 | 96 / 4/4 | triangle | 15.0 s | Intrigue discrète : pizzicato de luth, basse triangle, pas de menace réelle. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_caves.wav` | ch2_s8 | 88 / 4/4 | triangle | 10.9 s | Exploration prudente : basse en octaves, écho de luth, tambour sourd. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch2_mini_boss.wav` | ch2_s9 | 140 / 4/4 | carré 50 % | 13.7 s | Mini-boss : basse rapide, lead pulse 50 %, tambour martelé ; défi et danger. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_depart.wav` | ch3_s1, base carte du monde | 108 / 2/4 | carré 50 % | 8.9 s | Départ de Marseille : marche à 2/4, flûte à bec en carré, élan léger et nostalgie du port. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_routes.wav` | ch3_s2 | 120 / 4/4 | pulse 25 % | 12.0 s | Routes de Provence : vielle (pulse 25 %), flûte, luth, tambourin ; aventure ouverte. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_combat_route.wav` | ch3_s2 (combat de route) | 150 / 4/4 | carré 50 % | 12.8 s | Combat de route plus nerveux que la marche. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_auberge.wav` | ch3_s3 | 84 / 3/4 | pulse 12,5 % | 12.9 s | Auberge : danse paisible à 3/4, luth, flûte douce, bourdon grave ; chaleur et repos. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_village.wav` | ch3_s6 | 92 / 6/8 | carré 50 % | 10.4 s | Village-étape en 6/8 : flûte pastorale, galoubet, tambourin provençal ; paix et humour léger. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_ecorcheurs.wav` | ch3_s4 (camp) | 96 / 4/4 | dent de scie | 15.0 s | Camp des écorcheurs : cuivres rugueux, tambours sourds, drone ; menace. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_combat_ecorcheurs.wav` | ch3_s4 (combat) | 140 / 4/4 | dent de scie | 13.7 s | Combat du camp : même couleur, tempo vif. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_maitre_route.wav` | ch3_s5 (boss) | 156 / 4/4 | dent de scie | 12.3 s | Maître de la route : cuivres en dent de scie, basse pulsante, caisse claire ; défi et bravade. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch3_rocher_baux.wav` | ch3_s7 | 66 / 4/4 | pulse 12,5 % | 14.5 s | Rocher des Baux : cors graves, bourdon, timbale espacée ; gravité et appréhension. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_baux.wav` | ch4_s1 | 84 / 4/4 | pulse 25 % | 11.4 s | Thème A « Baux » : cors graves, luth en ostinato ; prudence sous la cordialité. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_sire.wav` | ch4_s2 | 60 / 4/4 | triangle | 16.0 s | Le Sire malade : luth, vièle, oud en écho ; intimité pesante. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_tarentelle.wav` | ch4_s3 | 140 / 6/8 | pulse 25 % | 6.9 s | Tarentelle de la grande salle : fête factice, tension contenue. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_concours.wav` | ch4_s4 | 120 / 4/4 | carré 50 % | 12.0 s | Concours d'archerie : trompettes, tambours militaires, marche ; fierté sportive. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_concours_duel.wav` | ch4_s4 (duel) | 130 / 4/4 | carré 50 % | 14.8 s | Duel : même thème, plus tendu (+10 bpm, basse en croches). | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_capture.wav` | ch4_s5 (cinématique, non bouclée à l'origine) | 50 / 4/4 | dent de scie | 19.2 s | Capture de Hugues : timbales lentes, cors en tenue, thème Baux en mineur. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_infiltration.wav` | ch4_s6 | 72 / 4/4 | pulse 12,5 % | 13.3 s | Infiltration : luth pincé, pizzicato, caisse étouffée ; solitude et vigilance. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_incendie_100.wav` | ch4_s7 (début du minuteur) | 100 / 4/4 | pulse 12,5 % | 14.4 s | Incendie, départ : oud, daf, tambours persans. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_incendie_150.wav` | ch4_s7 (fin du minuteur) | 150 / 4/4 | pulse 12,5 % | 12.8 s | Incendie, pressé : même thème, tempo final. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_cellule.wav` | ch4_s8 | 66 / 4/4 | triangle | 14.5 s | Cellule de Roncelin : vièle plaintive, luth, cordes graves ; pitié et malaise. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_rostang.wav` | ch4_s9 (boss) | 144 / 4/4 | dent de scie | 13.3 s | Rostang : tambour de guerre, cors, basse martelée ; colère froide. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch4_fuite.wav` | ch4_s10 | 160 / 4/4 | carré 50 % | 12.0 s | Fuite : reprise accélérée des motifs, adrénaline. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_retour.wav` | ch5_s1 | 72 / 4/4 | pulse 25 % | 13.3 s | « Retour sans gloire » : thème de Guilhem en mineur, vielle, luth tendu ; fausse paix. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_saint_victor.wav` | ch5_s2 | 56 / 4/4 | carré 50 % | 17.1 s | « Plain-chant de Saint-Victor » : voix graves (carrés en octaves), orgue ; gravité et aveu. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_ville_basse.wav` | ch5_s3 | 88 / 4/4 | carré 50 % | 10.9 s | « Ville Basse, lassitude » : thème du marché ralenti et tronqué. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_cuves.wav` | ch5_s4 | 80 / 4/4 | triangle | 12.0 s | « Cuves de nuit » : ostinato tendu, tambour étouffé comme un pouls. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_carnet.wav` | ch5_s5 | 68 / 4/4 | pulse 12,5 % | 14.1 s | « Le fil du Carnet » : luth puis psaltérion ; lucidité froide. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_aurelien.wav` | ch5_s5 (fin), ch5_s6 (dialogue) | 60 / 4/4 | triangle | 16.0 s | Motif d'Aurélien : cordes graves, 4 notes puis révélation complète. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_cuir_et_fer_1.wav` | ch5_s6 (boss, phase 1) | 140 / 4/4 | carré 50 % | 13.7 s | « Cuir et fer », phase 1 : thème martial urbain, cordes pincées, basse en ostinato. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_cuir_et_fer_2.wav` | ch5_s6 (boss, phase 2) | 152 / 4/4 | dent de scie | 12.6 s | « Cuir et fer », phase 2 : cuivres de chasse, plus dense. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch5_cloche.wav` | ch5_s7 | 50 / 4/4 | triangle | 19.2 s | « Cloche sur le port » : flûte de deuil (motif de Constance), bourdon ; justice sans joie. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_epilogue_aube.wav` | epilogue_s1 | 70 / 4/4 | pulse 25 % | 13.7 s | Aube calme : thème des quais ralenti en mineur doux ; flûte, luth clairsemé. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_epilogue_fete.wav` | epilogue_s2 | 92 / 6/8 | pulse 25 % | 10.4 s | Fête retenue : variation apaisée de la taverne, 6/8 de danse tranquille. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_epilogue_chant.wav` | epilogue_s3 (couplet) | 66 / 3/4 | pulse 25 % | 10.9 s | Chant de vielle : 3/4 balancé, vibrato ; recueillement. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_epilogue_refrain.wav` | epilogue_s3 (refrain), thème d'adieu | 80 / 3/4 | pulse 25 % | 13.5 s | Refrain du chant, version majeure plus chaleureuse (thème d'adieu). | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_epilogue_recueillement.wav` | epilogue_s4 | 60 / 4/4 | triangle | 16.0 s | Deuil apaisé : luth seul, motif de Constance « résolu ». | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_epilogue_adieux.wav` | epilogue_s5 | 72 / 4/4 | pulse 12,5 % | 13.3 s | Adieux : leitmotivs des compagnons en fil, tendresse. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_epilogue_route.wav` | epilogue_s6 | 100 / 4/4 | carré 50 % | 14.4 s | Marche de route doux-amère : flûte, luth, tambourin de marche. | [adaptation] tempo/timbre, [invention] mélodie |
| `bgm_ch1_jingle_recrutement.wav` | ch1_s2 (recrutement), repris transposé ch2_s2 | 160 / 4/4 | carré 50 % | 3.0 s | Fanfare courte de 3 s « le compagnon rejoint le groupe » : arpège ascendant tenu. | [adaptation] durée/rôle, [invention] notes |
| `bgm_ch1_jingle_victoire.wav` | ch1_s3 (victoire), réutilisable ensuite | 150 / 4/4 | carré 50 % | 4.0 s | Fanfare de victoire de 4 s : triolet de tête puis note tenue. | [adaptation] durée/rôle, [invention] notes |
| `bgm_ch1_jingle_fin.wav` | ch1_s6 (fin de chapitre) | 80 / 4/4 | pulse 25 % | 6.0 s | Jingle de 6 s : motif de Guilhem en mineur puis ouverture vers le majeur (promesse de la suite). | [adaptation] durée/rôle, [invention] notes |
| `bgm_ch2_jingle_sauvegarde.wav` | ch2_s6 (sauvegarde) | 100 / 4/4 | triangle | 4.8 s | Jingle de sauvegarde : carillon sol-si-ré-sol, résolution douce. | [adaptation] durée/rôle, [invention] notes |
| `bgm_ch3_jingle_repos.wav` | ch3_s3 (repos à la nuit) | 84 / 4/4 | triangle | 5.7 s | Jingle de repos : cloche de chapelle en triangle, 4 mesures. | [adaptation] durée/rôle, [invention] notes |
| `bgm_ch3_jingle_fin.wav` | ch3_s7 (fin de chapitre) | 66 / 4/4 | pulse 12,5 % | 10.9 s | Jingle de fin de chapitre : motif d'amitié (Hugues) qui se resserre puis s'ouvre. | [adaptation] durée/rôle, [invention] notes |

## Écarts et points à valider par l'humain

- **Non rendus** : le tempo croissant de `ch4_s7` (100 → 150 bpm) est remplacé par deux pistes (`incendie_100`, `incendie_150`) à enchaîner par le jeu ; les ruptures internes (silence, stingers, bascules majeur/mineur, superposition progressive de motifs du conseil ch2_s6, phase de pont des boss) ne sont pas composées ; les cinématiques non bouclées (`ch1_s1` ouverture, `ch4_s5`, épilogue s3) sont fournies en boucle.
- **Mélodie de l'épilogue s6** (clin d'œil à *Paris, 1199*) et **combat standard** de ch2 (« à poser » dans les fiches) : non composés ; `bgm_ch1_combat` ou `bgm_ch3_combat_route` peuvent servir de combat standard.
- **Doublons voulus** : `bgm_ch1_serment` couvre aussi ch2_s6 (fiche à 72 bpm, ici 80) ; `bgm_ch2_nedjm` sert aussi ch3_s4 / ch4_s7 ; la poudre de Nedjm (ch3_s4) et le motif d'Aurélien en 4 notes n'ont pas de stinger dédié.
- **Jingles** : sauvegarde (ch2_s6), repos (ch3_s3), fin de chapitre ch1 et ch3, fanfares de recrutement et de victoire. Pas de jingle de sauvegarde générique pour ch4/ch5 ni d'écran-titre.
- **Instruments** : la vielle, l'oud, la flûte, le luth sont évoqués par des timbres chiptune (pulse/triangle + vibrato/pluck), sans prétention de réalisme.
- Choix de durée courte et de taille (35 Mo) à valider ; les statuts restent `proposed`.
