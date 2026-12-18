#!/usr/bin/env python3
"""Génère docs/audio/music.md depuis themes.py (garde doc et audio alignés)."""
from pathlib import Path

from bake import EIGHTHS, TARGET_SEC, THEMES, JINGLES, expected_durations

ROOT = Path(__file__).resolve().parents[2]
WAVES = {"sq": "carré 50 %", "pu25": "pulse 25 %", "pu125": "pulse 12,5 %", "tri": "triangle", "saw": "dent de scie"}
METER = {"44": "4/4", "34": "3/4", "68": "6/8", "78": "7/8", "24": "2/4"}
dur = expected_durations()

HEAD = """---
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
"""

NOTES = """
## Écarts et points à valider par l'humain

- **Non rendus** : le tempo croissant de `ch4_s7` (100 → 150 bpm) est remplacé par deux pistes (`incendie_100`, `incendie_150`) à enchaîner par le jeu ; les ruptures internes (silence, stingers, bascules majeur/mineur, superposition progressive de motifs du conseil ch2_s6, phase de pont des boss) ne sont pas composées ; les cinématiques non bouclées (`ch1_s1` ouverture, `ch4_s5`, épilogue s3) sont fournies en boucle.
- **Mélodie de l'épilogue s6** (clin d'œil à *Paris, 1199*) et **combat standard** de ch2 (« à poser » dans les fiches) : non composés ; `bgm_ch1_combat` ou `bgm_ch3_combat_route` peuvent servir de combat standard.
- **Doublons voulus** : `bgm_ch1_serment` couvre aussi ch2_s6 (fiche à 72 bpm, ici 80) ; `bgm_ch2_nedjm` sert aussi ch3_s4 / ch4_s7 ; la poudre de Nedjm (ch3_s4) et le motif d'Aurélien en 4 notes n'ont pas de stinger dédié.
- **Jingles** : sauvegarde (ch2_s6), repos (ch3_s3), fin de chapitre ch1 et ch3, fanfares de recrutement et de victoire. Pas de jingle de sauvegarde générique pour ch4/ch5 ni d'écran-titre.
- **Instruments** : la vielle, l'oud, la flûte, le luth sont évoqués par des timbres chiptune (pulse/triangle + vibrato/pluck), sans prétention de réalisme.
- Choix de durée courte et de taille (35 Mo) à valider ; les statuts restent `proposed`.
"""

rows = []
for name, t in THEMES.items():
    rows.append(f"| `{name}.wav` | {t['scenes']} | {t['bpm']} / {METER[t['meter']]} | {WAVES[t['wave']]} | {dur[name]:.1f} s | {t['intent']} | [adaptation] tempo/timbre, [invention] mélodie |")
for name, j in JINGLES.items():
    rows.append(f"| `{name}.wav` | {j['scenes']} | {j['bpm']} / 4/4 | {WAVES[j['wave']]} | {dur[name]:.1f} s | {j['intent']} | [adaptation] durée/rôle, [invention] notes |")

(ROOT / "docs" / "audio" / "music.md").write_text(HEAD + "\n".join(rows) + "\n" + NOTES, encoding="utf-8")
print("écrit docs/audio/music.md")
