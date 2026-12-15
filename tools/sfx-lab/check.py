#!/usr/bin/env python3
"""Contrôle objectif des SFX + planche visuelle.

Usage : python3 tools/sfx-lab/check.py [--png docs/audio/sfx-overview.png]
Code de sortie 1 si un contrôle échoue.
"""
import array
import importlib.util
import json
import math
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SFX = ROOT / "assets" / "audio" / "sfx"
SR = 44100


def load(path):
    with wave.open(str(path), "rb") as w:
        assert (w.getnchannels(), w.getsampwidth(), w.getframerate()) == (1, 2, SR), "format"
        a = array.array("h")
        a.frombytes(w.readframes(w.getnframes()))
    return [s / 32768 for s in a], list(a)


def db(v):
    return 20 * math.log10(v) if v > 1e-9 else -99.0


def rms(x):
    return math.sqrt(sum(s * s for s in x) / len(x)) if x else 0.0


def analyse(path):
    x, raw = load(path)
    n5, n10 = int(0.005 * SR), int(0.010 * SR)
    st = {
        "dur": len(x) / SR,
        "peak": db(max(abs(s) for s in x)),
        "rms": db(rms(x)),
        "dc": sum(x) / len(x),
        "first": abs(x[0]),
        "last": abs(x[-1]),
        "head_jump": max(abs(s) for s in x[:22]),  # 0,5 ms : doit être dans le fondu d'entrée
        "tail_rms": db(rms(x[-n10:])),
        "clips": sum(1 for s in raw if abs(s) >= 32767),
        "size": path.stat().st_size,
    }
    problems = []
    if st["clips"]:
        problems.append("écrêtage")
    if st["peak"] > -2.0 or st["peak"] < -4.0:
        problems.append("pic hors -3 dBFS")
    if abs(st["dc"]) > 0.005:
        problems.append("DC")
    if st["first"] > 0.002 or st["last"] > 0.002:
        problems.append("clic aux bords")
    if st["head_jump"] > 0.25:
        problems.append("saut d'attaque")
    if st["tail_rms"] > -60:
        problems.append("pas de silence final")
    if not 0.01 < st["dur"] < 1.6:
        problems.append("durée")
    return x, st, problems


# ---------- planche PNG ----------
FONT = {
    "A": "010101111101101", "B": "110101110101110", "C": "011100100100011", "D": "110101101101110",
    "E": "111100110100111", "F": "111100110100100", "G": "011100101101011", "H": "101101111101101",
    "I": "111010010010111", "J": "001001001101010", "K": "101101110101101", "L": "100100100100111",
    "M": "101111111101101", "N": "110101101101101", "O": "010101101101010", "P": "110101110100100",
    "Q": "010101101111011", "R": "110101110101101", "S": "011100010001110", "T": "111010010010010",
    "U": "101101101101111", "V": "101101101101010", "W": "101101111111101", "X": "101101010101101",
    "Y": "101101010010010", "Z": "111001010100111", "0": "111101101101111", "1": "010110010010111",
    "2": "110001010100111", "3": "110001010001110", "4": "101101111001001", "5": "111100110001110",
    "6": "011100111101111", "7": "111001010010010", "8": "111101111101111", "9": "111101111001110",
    "_": "000000000000111", " ": "0" * 15,
}


def text(img, x0, y0, s, col, k=2):
    for ci, ch in enumerate(s.upper()):
        g = FONT.get(ch, FONT[" "])
        for i, bit in enumerate(g):
            if bit == "1":
                px, py = x0 + ci * 4 * k + (i % 3) * k, y0 + (i // 3) * k
                for dy in range(k):
                    for dx in range(k):
                        img[py + dy][px + dx] = col


def band_env(x, f, q, cols, spc):
    import_bp = bake_mod.bp
    y = import_bp(x, f, q)
    return [math.sqrt(sum(s * s for s in y[c * spc:(c + 1) * spc]) / spc) if y[c * spc:(c + 1) * spc] else 0 for c in range(cols)]


def make_png(items, out):
    spec = importlib.util.spec_from_file_location("sprite_tool", ROOT / "scripts" / "sprite_tool.py")
    st = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(st)
    pps = 300  # pixels par seconde
    spc = SR // pps
    lab_w, wave_h, band_h, nb = 128, 22, 4, 5
    row_h = wave_h + band_h * nb + 6
    per_col = (len(items) + 1) // 2
    col_w = lab_w + 400
    W, H = col_w * 2 + 8, per_col * row_h + 8
    bg, grid = (22, 20, 28, 255), (48, 44, 60, 255)
    img = [[bg] * W for _ in range(H)]
    freqs = (120, 350, 900, 2400, 6500)
    for idx, (name, x, stt, bad) in enumerate(items):
        cx, ry = 4 + (idx // per_col) * col_w, 4 + (idx % per_col) * row_h
        text(img, cx, ry + 2, name, (255, 120, 120, 255) if bad else (235, 225, 190, 255))
        text(img, cx, ry + 14, f"{stt['dur']:.2f}S {stt['peak']:.0f}DB", (150, 145, 170, 255), 1)
        x0 = cx + lab_w
        for px in range(int(1.3 * pps)):
            for y in range(wave_h):
                img[ry + y][x0 + px] = grid if y == wave_h // 2 else img[ry + y][x0 + px]
        cols = len(x) // spc
        for c in range(cols):
            seg = x[c * spc:(c + 1) * spc]
            lo, hi = min(seg), max(seg)
            y1 = int(wave_h / 2 - hi * (wave_h / 2 - 1))
            y2 = int(wave_h / 2 - lo * (wave_h / 2 - 1))
            for y in range(y1, y2 + 1):
                img[ry + y][x0 + c] = (120, 200, 255, 255)
        envs = [band_env(x, f, 2.0, cols, spc) for f in freqs]
        ref = max(max(e) for e in envs) or 1
        for b, e in enumerate(reversed(envs)):
            for c, v in enumerate(e):
                t = max(0.0, min(1.0, (db(v / ref) + 45) / 45))
                col = (int(30 + 225 * t), int(20 + 170 * t * t), int(40 + 20 * t), 255)
                for y in range(band_h):
                    img[ry + wave_h + 2 + b * band_h + y][x0 + c] = col
    st.write_png(out, W, H, img)
    print("planche", out, f"{W}x{H}")


bake_mod = None


def main():
    global bake_mod
    spec = importlib.util.spec_from_file_location("bake", Path(__file__).with_name("bake.py"))
    bake_mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(bake_mod)
    manifest = json.loads((SFX / "manifest.json").read_text())
    items, fails, total = [], 0, 0
    print(f"{'fichier':22} {'durée':>6} {'pic':>6} {'rms':>6} {'dc':>8} {'fin':>6}  ok")
    for sid, m in manifest["sounds"].items():
        assert 0 <= m["volume"] <= 1 and 0 <= m["pitchJitter"] <= 0.15, sid
        if sid in ("step_stone", "step_wood", "step_rug", "text_blip"):
            assert len(m["files"]) >= 3, sid
        for f in m["files"]:
            x, s, bad = analyse(SFX / f)
            total += s["size"]
            fails += bool(bad)
            items.append((f[:-4], x, s, bad))
            print(f"{f:22} {s['dur']:6.3f} {s['peak']:6.1f} {s['rms']:6.1f} {s['dc']:8.5f} {s['tail_rms']:6.0f}  {'OK' if not bad else ','.join(bad)}")
    extra = {p.name for p in SFX.glob("*.wav")} - {f for m in manifest["sounds"].values() for f in m["files"]}
    print(f"total {total / 1024:.0f} Kio ; fichiers hors manifest : {sorted(extra) or 'aucun'}")
    if total > 3 * 1024 * 1024:
        fails += 1
    if "--png" in sys.argv:
        make_png(items, sys.argv[sys.argv.index("--png") + 1])
    sys.exit(1 if fails or extra else 0)


if __name__ == "__main__":
    main()
