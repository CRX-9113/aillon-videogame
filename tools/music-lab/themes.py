"""Table des thèmes de la BGM (données uniquement). Mélodies = inventions du projet."""

SCALES = {
    "major": [0, 2, 4, 5, 7, 9, 11],
    "minor": [0, 2, 3, 5, 7, 8, 10],
    "dorian": [0, 2, 3, 5, 7, 9, 10],
    "mixolydian": [0, 2, 4, 5, 7, 9, 10],
    "phrygian": [0, 1, 3, 5, 7, 8, 10],
    "harmonic": [0, 2, 3, 5, 7, 8, 11],
}

# Motifs courts : (degré de gamme, durée en croches) ; 2 mesures. Clé = nom + "44" ou "34".
MOTIFS = {
    "guilhem44": [(0, 2), (2, 1), (4, 1), (3, 2), (2, 1), (1, 1), (0, 2), (-3, 2), (0, 4)],
    "guilhem34": [(0, 2), (2, 1), (4, 1), (3, 2), (2, 1), (1, 1), (0, 2), (-3, 2)],
    "constance44": [(4, 3), (3, 1), (2, 2), (1, 2), (0, 4), (1, 2), (0, 2)],
    "aurelien44": [(0, 2), (1, 2), (-1, 2), (0, 2), (-3, 4), (-1, 2), (0, 2)],
    "hugues44": [(0, 3), (4, 1), (3, 2), (2, 2), (0, 2), (-3, 2), (0, 4)],
    "oud44": [(0, 1), (1, 1), (0, 1), (-1, 1), (0, 4), (2, 2), (1, 2), (0, 4)],
}

THEMES = {}


def T(name, scenes, bpm, meter, wave, key, mode, intent, **kw):
    THEMES[name] = dict(scenes=scenes, bpm=bpm, meter=meter, wave=wave, key=key, mode=mode, intent=intent, **kw)


# ---- ch1 ----
T("bgm_ch1_guilhem", "ch1_s1 (ouverture), reprises ch1-ch5", 60, "44", "pu25", 45, "minor",
  "Thème de Guilhem : vielle chiptune (pulse 25 % + vibrato), bourdon grave ; motif court et mélancolique.",
  motif="guilhem", vib=True, bass="drone", drone=True)
T("bgm_ch1_hugues", "ch1_s2, ch2_s6, ch3_s7", 76, "44", "pu125", 38, "dorian",
  "Thème de Hugues : cuivres graves sobres (pulse étroit), pas lent et droit.",
  motif="hugues", bass="pulse", drone=True, drums="soft")
T("bgm_ch1_averroes", "ch1_s2", 84, "44", "pu125", 50, "phrygian",
  "Thème d'Averroès : oud léger (pluck pulse 12,5 %), mode phrygien, arpèges discrets.",
  motif="oud", arp=True, bass="drone")
T("bgm_ch1_constance", "ch1_s5, ch5_s2, épilogue", 55, "44", "tri", 45, "minor",
  "Thème de Constance : flûte de deuil seule (triangle + vibrato) sur bourdon ; phrase descendante.",
  motif="constance", vib=True, bass="drone", drone=True)
T("bgm_ch1_cavalcade", "ch1_s1 (cavalcade), ch4_s8, ch4_s9", 100, "44", "saw", 40, "minor",
  "Tension sans mélodie chantable : tambour sourd, bourdon, ligne rugueuse ; motif réutilisé en mineur au ch4.",
  bass="pulse", drums="march")
T("bgm_ch1_quais", "ch1_s1 (quais), base de ch5 et épilogue", 120, "44", "sq", 50, "dorian",
  "Thème de ville méditerranéen : flûte (carré), luth (arpèges), tambourin vif.",
  arp=True, bass="pulse", drums="tamb")
T("bgm_ch1_interieur", "ch1_s2", 90, "44", "sq", 43, "dorian",
  "Boucle d'intérieur calme : luth et flûte douce, tambourin à peine.",
  arp=True, bass="drone", drums="soft")
T("bgm_ch1_urgence", "ch1_s2 (annonce du garde)", 130, "44", "pu25", 45, "minor",
  "Thème d'urgence : roulement de tambourin, basse martelée.",
  bass="pulse", drums="war")
T("bgm_ch1_combat", "ch1_s3 (tutoriel)", 150, "44", "sq", 40, "minor",
  "Bataille vive : percussions en avant, ostinato de vielle en arpèges ; urgence sans lourdeur.",
  arp=True, bass="pulse", drums="war")
T("bgm_ch1_tueries", "ch1_s4", 50, "44", "tri", 38, "minor",
  "Bourdon grave quasi sans percussion, très discret ; pas de mélodie légère.",
  vib=True, bass="drone", drone=True)
T("bgm_ch1_serment", "ch1_s5 (serment), ch1_s6, ch2_s6", 80, "44", "pu25", 50, "dorian",
  "Reprise du thème de Guilhem en solidarité : plusieurs voix (vielle, luth), sans triomphe.",
  motif="guilhem", vib=True, arp=True, bass="pulse", drone=True, drums="soft")

# ---- ch2 ----
T("bgm_ch2_ville_basse", "ch2_s1 (marché)", 108, "44", "sq", 50, "dorian",
  "Marché vivant : luth et flûte en dialogue, tambourin court, soleil provençal.",
  arp=True, bass="pulse", drums="tamb")
T("bgm_ch2_taverne", "ch2_s1 (taverne), base ch5_s3", 92, "68", "pu25", 43, "major",
  "Taverne légère en 6/8 balancé : vielle et luth.",
  arp=True, bass="pulse", drums="soft")
T("bgm_ch2_locksley", "ch2_s2", 128, "44", "sq", 45, "mixolydian",
  "Motif de Locksley : flûte vive et cor court, canaille et un peu héroïque.",
  bass="pulse", drums="tamb")
T("bgm_ch2_saltimbanques", "ch2_s3", 150, "68", "pu25", 45, "harmonic",
  "Tarentelle espiègle et fiévreuse : mandoline (pulse 25 %) et tambourin ; leitmotiv Bartoloméo/Anna.",
  arp=True, bass="pulse", drums="tamb")
T("bgm_ch2_bucher", "ch2_s4 (bûcher)", 60, "44", "tri", 38, "minor",
  "Menace sourde : bourdon liturgique et cloche, pas de percussion.",
  vib=True, bass="drone", drone=True)
T("bgm_ch2_nedjm", "ch2_s4 (libération), ch3_s4, ch4_s7", 100, "78", "pu125", 50, "phrygian",
  "Thème de Nedjm en 7/8 : oud (pulse étroit), tombak en bruit filtré ; dignité puis humour.",
  arp=True, bass="pulse", drums="tamb")
T("bgm_ch2_tanneries", "ch2_s5", 70, "44", "tri", 40, "minor",
  "Enquête humide : cordes pincées sourdes, bourdon de souffle, calme inquiétude.",
  arp=True, bass="drone", drone=True)
T("bgm_ch2_conseil", "ch2_s6", 80, "44", "sq", 43, "mixolydian",
  "Conseil de guerre : motif de Hugues porté par la troupe, solennel et déterminé.",
  motif="hugues", arp=True, bass="pulse", drums="march")
T("bgm_ch2_entrepot", "ch2_s7", 96, "44", "tri", 45, "phrygian",
  "Intrigue discrète : pizzicato de luth, basse triangle, pas de menace réelle.",
  arp=True, bass="pulse", drums="soft")
T("bgm_ch2_caves", "ch2_s8", 88, "44", "tri", 38, "minor",
  "Exploration prudente : basse en octaves, écho de luth, tambour sourd.",
  arp=True, bass="pulse", drums="soft")
T("bgm_ch2_mini_boss", "ch2_s9", 140, "44", "sq", 48, "minor",
  "Mini-boss : basse rapide, lead pulse 50 %, tambour martelé ; défi et danger.",
  bass="pulse", drums="war")

# ---- ch3 ----
T("bgm_ch3_depart", "ch3_s1, base carte du monde", 108, "24", "sq", 48, "major",
  "Départ de Marseille : marche à 2/4, flûte à bec en carré, élan léger et nostalgie du port.",
  arp=True, bass="pulse", drums="march")
T("bgm_ch3_routes", "ch3_s2", 120, "44", "pu25", 50, "mixolydian",
  "Routes de Provence : vielle (pulse 25 %), flûte, luth, tambourin ; aventure ouverte.",
  arp=True, bass="pulse", drums="tamb")
T("bgm_ch3_combat_route", "ch3_s2 (combat de route)", 150, "44", "sq", 40, "minor",
  "Combat de route plus nerveux que la marche.",
  bass="pulse", drums="war")
T("bgm_ch3_auberge", "ch3_s3", 84, "34", "pu125", 43, "major",
  "Auberge : danse paisible à 3/4, luth, flûte douce, bourdon grave ; chaleur et repos.",
  arp=True, bass="drone", drums="soft")
T("bgm_ch3_village", "ch3_s6", 92, "68", "sq", 48, "major",
  "Village-étape en 6/8 : flûte pastorale, galoubet, tambourin provençal ; paix et humour léger.",
  arp=True, bass="pulse", drums="tamb")
T("bgm_ch3_ecorcheurs", "ch3_s4 (camp)", 96, "44", "saw", 38, "minor",
  "Camp des écorcheurs : cuivres rugueux, tambours sourds, drone ; menace.",
  bass="pulse", drone=True, drums="march")
T("bgm_ch3_combat_ecorcheurs", "ch3_s4 (combat)", 140, "44", "saw", 38, "harmonic",
  "Combat du camp : même couleur, tempo vif.",
  bass="pulse", drums="war")
T("bgm_ch3_maitre_route", "ch3_s5 (boss)", 156, "44", "saw", 45, "minor",
  "Maître de la route : cuivres en dent de scie, basse pulsante, caisse claire ; défi et bravade.",
  bass="pulse", drums="war")
T("bgm_ch3_rocher_baux", "ch3_s7", 66, "44", "pu125", 38, "minor",
  "Rocher des Baux : cors graves, bourdon, timbale espacée ; gravité et appréhension.",
  motif="hugues", bass="drone", drone=True, drums="soft")

# ---- ch4 ----
T("bgm_ch4_baux", "ch4_s1", 84, "44", "pu25", 38, "dorian",
  "Thème A « Baux » : cors graves, luth en ostinato ; prudence sous la cordialité.",
  arp=True, bass="pulse", drone=True, drums="soft")
T("bgm_ch4_sire", "ch4_s2", 60, "44", "tri", 40, "phrygian",
  "Le Sire malade : luth, vièle, oud en écho ; intimité pesante.",
  motif="oud", vib=True, arp=True, bass="drone")
T("bgm_ch4_tarentelle", "ch4_s3", 140, "68", "pu25", 50, "harmonic",
  "Tarentelle de la grande salle : fête factice, tension contenue.",
  arp=True, bass="pulse", drums="tamb")
T("bgm_ch4_concours", "ch4_s4", 120, "44", "sq", 48, "major",
  "Concours d'archerie : trompettes, tambours militaires, marche ; fierté sportive.",
  bass="pulse", drums="march")
T("bgm_ch4_concours_duel", "ch4_s4 (duel)", 130, "44", "sq", 48, "minor",
  "Duel : même thème, plus tendu (+10 bpm, basse en croches).",
  bass="pulse", drums="war")
T("bgm_ch4_capture", "ch4_s5 (cinématique, non bouclée à l'origine)", 50, "44", "saw", 40, "minor",
  "Capture de Hugues : timbales lentes, cors en tenue, thème Baux en mineur.",
  bass="drone", drone=True, drums="soft")
T("bgm_ch4_infiltration", "ch4_s6", 72, "44", "pu125", 45, "minor",
  "Infiltration : luth pincé, pizzicato, caisse étouffée ; solitude et vigilance.",
  arp=True, bass="pulse", drums="soft")
T("bgm_ch4_incendie_100", "ch4_s7 (début du minuteur)", 100, "44", "pu125", 50, "phrygian",
  "Incendie, départ : oud, daf, tambours persans.",
  arp=True, bass="pulse", drums="war")
T("bgm_ch4_incendie_150", "ch4_s7 (fin du minuteur)", 150, "44", "pu125", 50, "phrygian",
  "Incendie, pressé : même thème, tempo final.",
  arp=True, bass="pulse", drums="war")
T("bgm_ch4_cellule", "ch4_s8", 66, "44", "tri", 40, "minor",
  "Cellule de Roncelin : vièle plaintive, luth, cordes graves ; pitié et malaise.",
  vib=True, arp=True, bass="drone", drone=True)
T("bgm_ch4_rostang", "ch4_s9 (boss)", 144, "44", "saw", 45, "minor",
  "Rostang : tambour de guerre, cors, basse martelée ; colère froide.",
  bass="pulse", drums="war")
T("bgm_ch4_fuite", "ch4_s10", 160, "44", "sq", 50, "minor",
  "Fuite : reprise accélérée des motifs, adrénaline.",
  arp=True, bass="pulse", drums="war")

# ---- ch5 ----
T("bgm_ch5_retour", "ch5_s1", 72, "44", "pu25", 45, "minor",
  "« Retour sans gloire » : thème de Guilhem en mineur, vielle, luth tendu ; fausse paix.",
  motif="guilhem", vib=True, arp=True, bass="pulse", drone=True, drums="soft")
T("bgm_ch5_saint_victor", "ch5_s2", 56, "44", "sq", 38, "dorian",
  "« Plain-chant de Saint-Victor » : voix graves (carrés en octaves), orgue ; gravité et aveu.",
  vib=True, bass="drone", drone=True)
T("bgm_ch5_ville_basse", "ch5_s3", 88, "44", "sq", 50, "dorian",
  "« Ville Basse, lassitude » : thème du marché ralenti et tronqué.",
  arp=True, bass="pulse", drums="tamb")
T("bgm_ch5_cuves", "ch5_s4", 80, "44", "tri", 40, "minor",
  "« Cuves de nuit » : ostinato tendu, tambour étouffé comme un pouls.",
  arp=True, bass="pulse", drums="soft")
T("bgm_ch5_carnet", "ch5_s5", 68, "44", "pu125", 45, "minor",
  "« Le fil du Carnet » : luth puis psaltérion ; lucidité froide.",
  arp=True, bass="drone", drone=True)
T("bgm_ch5_aurelien", "ch5_s5 (fin), ch5_s6 (dialogue)", 60, "44", "tri", 40, "harmonic",
  "Motif d'Aurélien : cordes graves, 4 notes puis révélation complète.",
  motif="aurelien", vib=True, bass="drone", drone=True)
T("bgm_ch5_cuir_et_fer_1", "ch5_s6 (boss, phase 1)", 140, "44", "sq", 45, "harmonic",
  "« Cuir et fer », phase 1 : thème martial urbain, cordes pincées, basse en ostinato.",
  motif="aurelien", arp=True, bass="pulse", drums="war")
T("bgm_ch5_cuir_et_fer_2", "ch5_s6 (boss, phase 2)", 152, "44", "saw", 45, "harmonic",
  "« Cuir et fer », phase 2 : cuivres de chasse, plus dense.",
  motif="aurelien", bass="pulse", drums="war")
T("bgm_ch5_cloche", "ch5_s7", 50, "44", "tri", 38, "minor",
  "« Cloche sur le port » : flûte de deuil (motif de Constance), bourdon ; justice sans joie.",
  motif="constance", vib=True, bass="drone", drone=True)

# ---- épilogue ----
T("bgm_epilogue_aube", "epilogue_s1", 70, "44", "pu25", 50, "minor",
  "Aube calme : thème des quais ralenti en mineur doux ; flûte, luth clairsemé.",
  arp=True, bass="drone", drone=True, drums="soft")
T("bgm_epilogue_fete", "epilogue_s2", 92, "68", "pu25", 43, "major",
  "Fête retenue : variation apaisée de la taverne, 6/8 de danse tranquille.",
  arp=True, bass="pulse", drums="soft")
T("bgm_epilogue_chant", "epilogue_s3 (couplet)", 66, "34", "pu25", 45, "minor",
  "Chant de vielle : 3/4 balancé, vibrato ; recueillement.",
  motif="guilhem", vib=True, bass="pulse", drone=True)
T("bgm_epilogue_refrain", "epilogue_s3 (refrain), thème d'adieu", 80, "34", "pu25", 45, "major",
  "Refrain du chant, version majeure plus chaleureuse (thème d'adieu).",
  motif="guilhem", vib=True, arp=True, bass="pulse", drums="soft")
T("bgm_epilogue_recueillement", "epilogue_s4", 60, "44", "tri", 48, "minor",
  "Deuil apaisé : luth seul, motif de Constance « résolu ».",
  motif="constance", arp=True, bass="drone", drone=True)
T("bgm_epilogue_adieux", "epilogue_s5", 72, "44", "pu125", 43, "major",
  "Adieux : leitmotivs des compagnons en fil, tendresse.",
  motif="guilhem", arp=True, bass="pulse", drums="soft")
T("bgm_epilogue_route", "epilogue_s6", 100, "44", "sq", 48, "major",
  "Marche de route doux-amère : flûte, luth, tambourin de marche.",
  arp=True, bass="pulse", drums="march")

JINGLES = {
    "bgm_ch1_jingle_recrutement": dict(
        scenes="ch1_s2 (recrutement), repris transposé ch2_s2", bpm=160, beats=8, wave="sq",
        intent="Fanfare courte de 3 s « le compagnon rejoint le groupe » : arpège ascendant tenu.",
        lead=[(0, .5, 67), (.5, .5, 72), (1, .5, 76), (1.5, .5, 79), (2, 1.5, 84), (3.5, 4.5, 84)],
        bass=[(0, 2, 48), (2, 2, 52), (4, 4, 55)], harm=[(2, 2, 76), (4, 4, 79)]),
    "bgm_ch1_jingle_victoire": dict(
        scenes="ch1_s3 (victoire), réutilisable ensuite", bpm=150, beats=10, wave="sq",
        intent="Fanfare de victoire de 4 s : triolet de tête puis note tenue.",
        lead=[(0, .5, 72), (.5, .5, 72), (1, .5, 72), (1.5, 1.5, 79), (3, .5, 77), (3.5, .5, 79), (4, 6, 84)],
        bass=[(0, 3, 48), (3, 1, 53), (4, 6, 48)], harm=[(4, 6, 76)]),
    "bgm_ch1_jingle_fin": dict(
        scenes="ch1_s6 (fin de chapitre)", bpm=80, beats=8, wave="pu25",
        intent="Jingle de 6 s : motif de Guilhem en mineur puis ouverture vers le majeur (promesse de la suite).",
        lead=[(0, 1, 69), (1, .5, 72), (1.5, .5, 76), (2, 1, 74), (3, .5, 72), (3.5, .5, 71), (4, 1, 69), (5, 1, 73), (6, 2, 76)],
        bass=[(0, 4, 45), (4, 2, 45), (6, 2, 40)], harm=[(4, 2, 64), (6, 2, 68)]),
    "bgm_ch2_jingle_sauvegarde": dict(
        scenes="ch2_s6 (sauvegarde)", bpm=100, beats=8, wave="tri",
        intent="Jingle de sauvegarde : carillon sol-si-ré-sol, résolution douce.",
        lead=[(0, 1, 67), (1, 1, 71), (2, 1, 74), (3, 1, 79), (4, 4, 74)],
        bass=[(0, 4, 43), (4, 4, 43)], harm=[(4, 4, 79)]),
    "bgm_ch3_jingle_repos": dict(
        scenes="ch3_s3 (repos à la nuit)", bpm=84, beats=8, wave="tri",
        intent="Jingle de repos : cloche de chapelle en triangle, 4 mesures.",
        lead=[(0, 1, 76), (1, 1, 72), (2, 2, 67), (4, 1, 69), (5, 1, 72), (6, 2, 76)],
        bass=[(0, 4, 48), (4, 4, 53)], harm=[]),
    "bgm_ch3_jingle_fin": dict(
        scenes="ch3_s7 (fin de chapitre)", bpm=66, beats=12, wave="pu125",
        intent="Jingle de fin de chapitre : motif d'amitié (Hugues) qui se resserre puis s'ouvre.",
        lead=[(0, 2, 62), (2, 1, 69), (3, 1, 67), (4, 2, 65), (6, 2, 62), (8, 4, 69)],
        bass=[(0, 4, 38), (4, 4, 43), (8, 4, 38)], harm=[(8, 4, 74)]),
}
