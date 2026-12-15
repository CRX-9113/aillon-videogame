# Effets sonores (SFX)

Tous les SFX sont **synthétisés par code** (Python stdlib : `wave`, `struct`, `math`, `random`) : aucun échantillon tiers, aucune licence à gérer.
Sortie : `assets/audio/sfx/` — WAV mono, 16 bits, 44 100 Hz, crête normalisée à -3 dBFS, fondu d'entrée 2 ms, fondu de sortie 12 ms puis 25 ms de silence strict. Total ~0,9 Mo (budget 3 Mo).

## Limite importante

**Ces sons n'ont jamais été écoutés par un humain.** Ils ont été contrôlés objectivement (durée, crête, RMS, DC, bords, écrêtage, silence final, planche forme d'onde + bandes de fréquences : `docs/audio/sfx-overview.png`), ce qui garantit l'absence de clics et d'écrêtage, pas la qualité esthétique. **À valider à l'oreille**, en particulier : grincements (`door_open`, `chest_open`), pas de bois (`step_wood`), souffle (`transition_fade`).

## Régénérer / vérifier

```
python3 tools/sfx-lab/bake.py              # tout (ou : bake.py door_open bump)
python3 tools/sfx-lab/check.py --png docs/audio/sfx-overview.png
```

Déterministe : la graine de chaque fichier est le crc32 de `<id>:<variante>`, deux exécutions donnent les mêmes octets. `check.py` retourne 1 si un contrôle échoue.

## Contrat `manifest.json`

`{"version":1,"sounds":{"<id>":{"files":[...],"volume":0-1,"pitchJitter":0-0.15}}}`. Les ids marqués (v) ont 3 variantes `<id>_1..3.wav`. `volume` est un gain relatif (tous les fichiers ont la même crête, la hiérarchie sonore est donc portée par le manifest).

## Sons

| id | fichiers | durée | intention | vol / jitter |
|---|---|---|---|---|
| step_stone (v) | step_stone_1..3 | 0,17 s | bruit passe-bande 1-1,7 kHz + tap grave ; dalles | 0,5 / 0,06 |
| step_wood (v) | step_wood_1..3 | 0,20 s | résonateur 210-290 Hz (planche creuse) + toc | 0,55 / 0,06 |
| step_rug (v) | step_rug_1..3 | 0,16 s | bruit passe-bas 400-550 Hz, attaque douce ; tapis | 0,5 / 0,05 |
| bump | bump | 0,31 s | choc sourd 95→42 Hz | 0,7 / 0,04 |
| door_open | door_open | 0,90 s | déclic de loquet, grincement (scie + formant), second clic | 0,65 / 0,03 |
| door_close | door_close | 0,53 s | court grincement, claquement, loquet | 0,7 / 0,03 |
| door_locked | door_locked | 0,26 s | 2 cliquetis secs de poignée | 0,6 / 0,03 |
| door_unlock | door_unlock | 0,66 s | clé : 2 clics métalliques + résonance 2,3/3,6 kHz | 0,6 / 0,02 |
| chest_open | chest_open | 1,08 s | charnière, couvercle, 4 scintillements aigus discrets | 0,65 / 0,02 |
| chest_close | chest_close | 0,33 s | couvercle sourd + tic de bois | 0,65 / 0,03 |
| menu_move | menu_move | 0,07 s | bip carré 880 Hz | 0,35 / 0 |
| menu_confirm | menu_confirm | 0,22 s | carré 660 Hz puis 990 Hz | 0,4 / 0 |
| menu_cancel | menu_cancel | 0,22 s | carré 587 Hz puis 392 Hz (descendant) | 0,4 / 0 |
| menu_open | menu_open | 0,17 s | souffle montant + pop | 0,4 / 0,02 |
| menu_close | menu_close | 0,15 s | souffle descendant + pop | 0,4 / 0,02 |
| text_blip (v) | text_blip_1..3 | 0,045 s (20 ms utiles) | triangle 440 / 494 / 523 Hz, fenêtre de Hann très douce | 0,25 / 0,08 |
| text_advance | text_advance | 0,11 s | double tic 660 / 880 Hz | 0,3 / 0 |
| item_get | item_get | 0,54 s | arpège carré do-mi-sol-do (+ triangle octave) | 0,5 / 0 |
| potion_use | potion_use | 1,21 s | 3 gorgées + carillon de soin 1,3/1,8/2,1 kHz | 0,55 / 0 |
| stairs_step | stairs_step | 0,45 s | 4 pas de pierre à 95 ms | 0,5 / 0,04 |
| transition_fade | transition_fade | 0,83 s | souffle passe-bas à cutoff 350→1750→350 Hz | 0,45 / 0 |
| save_ok | save_ok | 0,84 s | carillon sol-si-ré (784/988/1175 Hz) | 0,5 / 0 |
| error | error | 0,25 s | buzz carré grave 98+104 Hz (battement) | 0,4 / 0 |

Aucun id ajouté au contrat.

## Réglages si un son est jugé inadapté

Tout est dans `tools/sfx-lab/bake.py` (table `SOUNDS` en bas pour volume/jitter ; fonction du même nom que l'id pour le timbre).
- Trop fort : baisser `volume` dans `SOUNDS` (les menus carrés à 0,35-0,4 sont déjà bas ; `error` et `item_get` sont les plus denses, RMS ~ -10 dBFS).
- Trop aigu / strident : `menu_*` et `text_blip` (fréquences dans les fonctions, ou ajouter un `lp(...)` à 3-4 kHz sur le carré) ; clics métalliques de portes (`metal_click(rng, f=...)`, descendre vers 1800-2200 Hz) ; scintillement de `chest_open` (valeurs 2637-5274 Hz et gain 0,12).
- Grincement trop présent : gain (`0.9`) de `creak` dans `door_open` / `chest_open`, ou `wob` / `pulse`.
- Pas trop répétitifs : monter `pitchJitter` (max 0,15) ; trop vifs : durées dans `step_*`.
