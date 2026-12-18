#!/usr/bin/env python3
"""Synthèse de la musique 8-bit (BGM) — stdlib seule, déterministe.

Usage : python3 tools/music-lab/bake.py [fichier ...]   (ex. bgm_ch1_guilhem)
        python3 tools/music-lab/bake.py --check          (contrôle de tous les WAV)
Écrit assets/audio/music/*.wav (mono, 16 bits, 22,05 kHz, crête -3 dBFS).
Graine de chaque piste = crc32 de son nom : deux exécutions = octets identiques.
Les mélodies sont des inventions du projet ; aucun air existant n'est cité.
"""
import math
import random
import struct
import sys
import wave
import zlib
from pathlib import Path

from themes import JINGLES, MOTIFS, SCALES, THEMES

SR = 22050
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "assets" / "audio" / "music"
PEAK = 10 ** (-3 / 20)
TARGET_SEC = 13.0

EIGHTHS = {"44": 8, "34": 6, "68": 6, "78": 7, "24": 4}
RHYTHMS = {
    8: [[2, 2, 2, 2], [3, 1, 2, 2], [2, 1, 1, 2, 2], [1, 1, 2, 2, 2], [4, 2, 2], [2, 2, 4], [3, 1, 3, 1]],
    6: [[2, 2, 2], [3, 3], [2, 1, 1, 2], [4, 2], [1, 1, 2, 2], [2, 4]],
    7: [[2, 2, 3], [3, 2, 2], [2, 3, 2]],
    4: [[2, 2], [1, 1, 2], [3, 1]],
}
PROG = {"minor": [0, 5, 3, 4], "major": [0, 3, 4, 0], "modal": [0, 6, 3, 0]}
DRUMS = {  # (kicks, snares, ticks) en croches, par mesure
    ("march", 8): ([0, 4], [2, 6], []),
    ("war", 8): ([0, 2, 4, 6], [3, 7], []),
    ("tamb", 8): ([0], [], [1, 2, 3, 4, 5, 6, 7]),
    ("soft", 8): ([0], [], [4]),
    ("march", 6): ([0], [4], []),
    ("war", 6): ([0, 3], [4], []),
    ("tamb", 6): ([0], [], [1, 2, 3, 4, 5]),
    ("soft", 6): ([0], [], [3]),
    ("march", 7): ([0, 4], [2, 5], []),
    ("war", 7): ([0, 2, 4], [3, 5], []),
    ("tamb", 7): ([0], [], [1, 2, 3, 4, 5, 6]),
    ("soft", 7): ([0], [], [4]),
    ("march", 4): ([0], [2], []),
    ("war", 4): ([0, 2], [3], []),
    ("tamb", 4): ([0], [], [1, 2, 3]),
    ("soft", 4): ([0], [], [2]),
}
WAVES = {"sq": 0.5, "pu25": 0.25, "pu125": 0.125, "tri": None, "saw": "saw"}


def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def degree_midi(key, mode, d):
    sc = SCALES[mode]
    return key + 12 * (d // 7) + sc[d % 7]


def osc(kind, ph):
    x = ph % 1.0
    duty = WAVES[kind]
    if kind == "tri":
        return 4 * abs(x - 0.5) - 1
    if duty == "saw":
        return 2 * x - 1
    return 1.0 if x < duty else -1.0


def add_note(buf, start, dur, midi, kind, vol, pluck=0.0, vib=0.0):
    n = int(dur * SR)
    s0 = int(start * SR)
    f = midi_hz(midi)
    att = int(0.004 * SR)
    rel = int(0.012 * SR)
    ph = 0.0
    for i in range(n):
        j = s0 + i
        if j >= len(buf):
            break
        fr = f * (1 + vib * math.sin(6.0 * 6.2832 * i / SR)) if vib else f
        ph += fr / SR
        a = min(1.0, i / att) if att else 1.0
        if i > n - rel:
            a *= max(0.0, (n - i) / rel)
        if pluck:
            a *= math.exp(-i / SR / pluck)
        buf[j] += osc(kind, ph) * vol * a


def add_noise(buf, start, dur, vol, rng, lp=0.5):
    s0 = int(start * SR)
    n = int(dur * SR)
    y = 0.0
    for i in range(n):
        j = s0 + i
        if j >= len(buf):
            break
        y += lp * (rng.uniform(-1, 1) - y)
        buf[j] += y * vol * math.exp(-5.0 * i / n)


def add_kick(buf, start, vol):
    s0 = int(start * SR)
    n = int(0.12 * SR)
    ph = 0.0
    for i in range(n):
        j = s0 + i
        if j >= len(buf):
            break
        ph += (50 + 90 * math.exp(-i / SR / 0.025)) / SR
        buf[j] += math.sin(6.2832 * ph) * vol * math.exp(-4.0 * i / n)


def make_phrase(rng, eighths, degs_start, motif):
    """Retourne une phrase de 2 mesures : liste (croche_debut, longueur, degre)."""
    out = []
    if motif:
        for (d, ln) in motif:
            out.append([d, ln])
    else:
        d = degs_start
        for _ in range(2):
            for ln in rng.choice(RHYTHMS[eighths]):
                d += rng.choice([-2, -1, -1, 0, 1, 1, 2, 3 if rng.random() < 0.15 else 1])
                d = max(-3, min(9, d))
                out.append([d, ln])
    return out


def phrase_bars(phrase, eighths):
    """Découpe une phrase en 2 mesures d'événements (début absolu en croches, longueur, degré)."""
    ev, t = [], 0
    for d, ln in phrase:
        ev.append((t, ln, d))
        t += ln
    return ev, t


def build_melody(t, rng, eighths, bars):
    motif = MOTIFS.get(f"{t['motif']}{'34' if t['meter'] in ('34', '68') else t['meter']}") if t.get("motif") else None
    m1 = make_phrase(rng, eighths, 2, motif)
    m2 = make_phrase(rng, eighths, 3, None)

    def variant(ph, last):
        v = [list(x) for x in ph]
        v[-1][0] = last
        return v

    m1v, m1e, m2e = variant(m1, 2), variant(m1, 0), variant(m2, 0)
    n_blocks = bars // 2
    order = {2: [m1, m2e], 3: [m1, m2, m1e], 4: [m1, m1v, m2, m1e]}[n_blocks]
    events, t0 = [], 0
    for ph in order:
        ev, length = phrase_bars(ph, eighths)
        for (s, ln, d) in ev:
            events.append((t0 + s, ln, d))
        t0 += 2 * eighths
    total = bars * eighths
    fixed = []
    for (s, ln, d) in events:
        if s >= total:
            continue
        fixed.append((s, min(ln, total - s), d))
    # la dernière note remplit la fin de boucle (retour propre sur la tonique)
    s, ln, d = fixed[-1]
    fixed[-1] = (s, total - s, 0)
    return fixed


def render_theme(name, t):
    rng = random.Random(zlib.crc32(name.encode()))
    eighths = EIGHTHS[t["meter"]]
    ec = 20.0 / t["bpm"] if t["meter"] == "68" else 30.0 / t["bpm"]
    bar_sec = eighths * ec
    bars = max(4, min(8, round(TARGET_SEC / bar_sec / 2) * 2))
    mode, key = t["mode"], t["key"]
    prog_kind = "minor" if SCALES[mode][2] == 3 else "major"
    if mode in ("phrygian", "harmonic"):
        prog_kind = "minor"
    prog = PROG["modal"] if t.get("modal") else PROG[prog_kind]
    total = bars * bar_sec
    buf = [0.0] * int(total * SR)
    mel = build_melody(t, rng, eighths, bars)
    lead_vol = 0.30
    for (s, ln, d) in mel:
        add_note(buf, s * ec, ln * ec * 0.96, degree_midi(key + 12, mode, d), t["wave"], lead_vol,
                 vib=0.004 if t.get("vib") else 0.0)
    for b in range(bars):
        root = 0 if b == bars - 1 else prog[b % 4]
        t0 = b * bar_sec
        bass = t.get("bass", "pulse")
        r_m = degree_midi(key - 12, mode, root)
        f_m = degree_midi(key - 12, mode, root + 4)
        if bass == "drone":
            add_note(buf, t0, bar_sec * 0.98, r_m, "tri", 0.22)
            add_note(buf, t0, bar_sec * 0.98, f_m, "tri", 0.12)
        elif bass == "pulse":
            for e in range(0, eighths, 2):
                m = r_m if (e // 2) % 2 == 0 else f_m
                add_note(buf, t0 + e * ec, ec * 1.7, m, "tri", 0.26)
        if t.get("arp"):
            tones = [root, root + 2, root + 4, root + 2]
            for e in range(eighths):
                m = degree_midi(key, mode, tones[e % 4])
                add_note(buf, t0 + e * ec, ec * 1.9, m, "pu125", 0.09, pluck=0.16)
        if t.get("drone"):
            add_note(buf, t0, bar_sec * 0.98, degree_midi(key - 12, mode, 0), "saw", 0.05)
        style = t.get("drums", "none")
        if style != "none":
            kicks, snares, ticks = DRUMS[(style, eighths)]
            for e in kicks:
                add_kick(buf, t0 + e * ec, 0.30)
            for e in snares:
                add_noise(buf, t0 + e * ec, 0.09, 0.28, rng, 0.8)
            for e in ticks:
                add_noise(buf, t0 + e * ec, 0.035, 0.10, rng, 0.9)
    return buf, total


def render_jingle(name, j):
    spb = 60.0 / j["bpm"]
    total = j["beats"] * spb
    buf = [0.0] * int(total * SR)
    for (b, ln, m) in j["lead"]:
        add_note(buf, b * spb, ln * spb * 0.97, m, j["wave"], 0.30)
    for (b, ln, m) in j.get("bass", []):
        add_note(buf, b * spb, ln * spb * 0.97, m, "tri", 0.26)
    for (b, ln, m) in j.get("harm", []):
        add_note(buf, b * spb, ln * spb * 0.97, m, "pu25", 0.14)
    return buf, total


def write_wav(path, buf):
    peak = max(abs(x) for x in buf) or 1.0
    g = PEAK / peak
    fade = int(0.003 * SR)
    n = len(buf)
    frames = bytearray()
    for i, x in enumerate(buf):
        a = min(1.0, i / fade, (n - 1 - i) / fade) if fade else 1.0
        frames += struct.pack("<h", int(max(-1, min(1, x * g * a)) * 32767))
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(bytes(frames))


def check(expected):
    ok = True
    for name, exp in expected.items():
        p = OUT / f"{name}.wav"
        if not p.exists():
            print(f"MANQUANT {name}")
            ok = False
            continue
        with wave.open(str(p), "rb") as w:
            dur = w.getnframes() / w.getframerate()
            raw = w.readframes(w.getnframes())
            fmt = (w.getnchannels(), w.getsampwidth(), w.getframerate())
        smp = struct.unpack(f"<{len(raw) // 2}h", raw)
        pk = max(abs(s) for s in smp) / 32767
        rms = math.sqrt(sum(s * s for s in smp) / len(smp)) / 32767
        good = fmt == (1, 2, SR) and abs(dur - exp) < 0.05 and 0.6 < pk < 0.8 and rms > 0.03
        ok &= good
        print(f"{'OK ' if good else 'KO '} {name:34s} {dur:6.2f}s (attendu {exp:5.2f}) crête {pk:.2f} rms {rms:.2f} {p.stat().st_size // 1024} Ko")
    return ok


def expected_durations():
    exp = {}
    for name, t in THEMES.items():
        eighths = EIGHTHS[t["meter"]]
        ec = 20.0 / t["bpm"] if t["meter"] == "68" else 30.0 / t["bpm"]
        bars = max(4, min(8, round(TARGET_SEC / (eighths * ec) / 2) * 2))
        exp[name] = int(bars * eighths * ec * SR) / SR
    for name, j in JINGLES.items():
        exp[name] = int(j["beats"] * 60.0 / j["bpm"] * SR) / SR
    return exp


def main():
    args = sys.argv[1:]
    if args == ["--check"]:
        sys.exit(0 if check(expected_durations()) else 1)
    OUT.mkdir(parents=True, exist_ok=True)
    names = args or list(THEMES) + list(JINGLES)
    for name in names:
        if name in THEMES:
            buf, _ = render_theme(name, THEMES[name])
        else:
            buf, _ = render_jingle(name, JINGLES[name])
        write_wav(OUT / f"{name}.wav", buf)
        print("écrit", name)


if __name__ == "__main__":
    main()
