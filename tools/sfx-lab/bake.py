#!/usr/bin/env python3
"""Synthèse des effets sonores (SFX) — stdlib seule, déterministe.

Usage : python3 tools/sfx-lab/bake.py [id ...]
Écrit assets/audio/sfx/*.wav (mono, 16 bits, 44,1 kHz) et manifest.json.
Chaque son a une graine fixe (crc32 de son nom) : deux exécutions = octets identiques.
"""
import json
import math
import random
import struct
import sys
import wave
import zlib
from pathlib import Path

SR = 44100
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "assets" / "audio" / "sfx"
PEAK = 10 ** (-3 / 20)  # -3 dBFS
TAU = 2 * math.pi


# ---------- briques DSP ----------
def n_of(sec):
    return int(round(sec * SR))


def silence(sec):
    return [0.0] * n_of(sec)


def noise(n, rng):
    return [rng.uniform(-1, 1) for _ in range(n)]


def lp(x, fc):
    a = 1 - math.exp(-TAU * fc / SR)
    y, out = 0.0, []
    for s in x:
        y += a * (s - y)
        out.append(y)
    return out


def lpv(x, fcs):
    """Passe-bas un pôle à fréquence de coupure variable (fcs : liste par échantillon)."""
    y, out = 0.0, []
    for s, fc in zip(x, fcs):
        y += (1 - math.exp(-TAU * fc / SR)) * (s - y)
        out.append(y)
    return out


def hp(x, fc):
    l = lp(x, fc)
    return [s - b for s, b in zip(x, l)]


def bp(x, f, q):
    w0 = TAU * f / SR
    al = math.sin(w0) / (2 * q)
    a0 = 1 + al
    b0, b2 = al / a0, -al / a0
    a1, a2 = -2 * math.cos(w0) / a0, (1 - al) / a0
    x1 = x2 = y1 = y2 = 0.0
    out = []
    for s in x:
        y = b0 * s + b2 * x2 - a1 * y1 - a2 * y2
        x2, x1, y2, y1 = x1, s, y1, y
        out.append(y)
    return out


def sweep(f0, f1, n, curve=1.0):
    return [f0 + (f1 - f0) * ((i / max(1, n - 1)) ** curve) for i in range(n)]


def osc(kind, freqs, phase=0.0):
    out = []
    for f in freqs:
        phase = (phase + f / SR) % 1.0
        if kind == "sine":
            v = math.sin(TAU * phase)
        elif kind == "square":
            v = 1.0 if phase < 0.5 else -1.0
        elif kind == "pulse":
            v = 1.0 if phase < 0.25 else -1.0
        elif kind == "tri":
            v = 4 * abs(phase - 0.5) - 1
        else:  # saw
            v = 2 * phase - 1
        out.append(v)
    return out


def const(f, n):
    return [f] * n


def env_exp(n, attack, tau):
    a = max(1, n_of(attack))
    return [(i / a) if i < a else math.exp(-(i - a) / SR / tau) for i in range(n)]


def env_adsr(n, a, d, s, r):
    na, nd, nr = n_of(a), n_of(d), n_of(r)
    out = []
    for i in range(n):
        if i < na:
            v = i / max(1, na)
        elif i < na + nd:
            v = 1 - (1 - s) * (i - na) / max(1, nd)
        elif i < n - nr:
            v = s
        else:
            v = s * max(0.0, (n - i) / max(1, nr))
        out.append(v)
    return out


def mul(a, b):
    return [x * y for x, y in zip(a, b)]


def scale(x, g):
    return [s * g for s in x]


def place(dst, src, t, gain=1.0):
    start = n_of(t)
    if len(dst) < start + len(src):
        dst.extend([0.0] * (start + len(src) - len(dst)))
    for i, s in enumerate(src):
        dst[start + i] += s * gain
    return dst


def slow_noise(n, rng, fc):
    """Bruit lent normalisé, sert de modulation aléatoire douce."""
    x = lp(noise(n, rng), fc)
    m = max(abs(s) for s in x) or 1
    return [s / m for s in x]


# ---------- éléments de foley réutilisables ----------
def thud(rng, f0=110, f1=45, dur=0.22, tau=0.05, body=0.5):
    n = n_of(dur)
    tone = mul(osc("sine", sweep(f0, f1, n, 0.4)), env_exp(n, 0.001, tau))
    nz = mul(lp(noise(n, rng), 500), env_exp(n, 0.0005, tau * 0.6))
    return [a + body * b for a, b in zip(tone, nz)]


def metal_click(rng, f=2500, tau=0.012, amp=1.0):
    n = n_of(0.09)
    nz = mul(bp(noise(n, rng), f, 4), env_exp(n, 0.0003, 0.002))
    ring = [0.0] * n
    for k, (m, g) in enumerate(((1.0, 1.0), (1.51, 0.6), (2.33, 0.35))):
        ph = rng.random()
        part = mul(osc("sine", const(f * m * rng.uniform(0.98, 1.02), n), ph), env_exp(n, 0.0003, tau / (1 + k * 0.6)))
        ring = [a + g * b for a, b in zip(ring, part)]
    return scale([a * 3 + b * 0.6 for a, b in zip(nz, ring)], amp * 0.5)


def wood_tick(rng, f=1100, tau=0.01):
    n = n_of(0.06)
    return mul(bp(noise(n, rng), f, 6), env_exp(n, 0.0004, tau))


def creak(rng, dur, f0, f1, formant=900, wob=0.12, pulse=38):
    n = n_of(dur)
    w = slow_noise(n, rng, 14)
    fl = [f * (1 + wob * m) for f, m in zip(sweep(f0, f1, n, 0.8), w)]
    src = osc("saw", fl)
    am = [0.55 + 0.45 * (0.5 + 0.5 * math.sin(TAU * pulse * i / SR + 2 * w[i])) for i in range(n)]
    y = bp(mul(src, am), formant * rng.uniform(0.9, 1.1), 2.5)
    return mul(y, env_adsr(n, 0.04, 0.05, 0.8, dur * 0.4))


def bell(f, dur, tau, amp=1.0, rng=None):
    n = n_of(dur)
    a = mul(osc("sine", const(f, n)), env_exp(n, 0.002, tau))
    b = mul(osc("sine", const(f * 2.0, n)), env_exp(n, 0.002, tau * 0.5))
    c = mul(osc("sine", const(f * 2.76, n)), env_exp(n, 0.002, tau * 0.25))
    return [amp * (x + 0.3 * y + 0.12 * z) for x, y, z in zip(a, b, c)]


def chip(kind, f, dur, vol=1.0, tau=None, f_end=None):
    n = n_of(dur)
    fl = sweep(f, f_end if f_end else f, n)
    e = env_adsr(n, 0.002, 0.01, 0.8, min(0.02, dur * 0.4)) if tau is None else env_exp(n, 0.002, tau)
    return scale(mul(osc(kind, fl), e), vol)


# ---------- les sons ----------
def step_stone(rng, v):
    n = n_of(0.14)
    f = rng.uniform(1000, 1700) * (1 + 0.12 * (v - 1))
    nz = mul(bp(noise(n, rng), f, 1.6), env_exp(n, 0.0008, rng.uniform(0.014, 0.022)))
    tap = mul(osc("sine", sweep(180, 110, n)), env_exp(n, 0.0005, 0.02))
    return [a + 0.45 * b for a, b in zip(nz, tap)]


def step_wood(rng, v):
    n = n_of(0.17)
    exc = mul(noise(n, rng), env_exp(n, 0.0005, 0.004))
    f = rng.uniform(210, 290) * (1 + 0.08 * (v - 1))
    hollow = bp(exc, f, 9)
    knock = mul(bp(noise(n, rng), rng.uniform(650, 850), 3), env_exp(n, 0.0005, 0.012))
    return [3.0 * a + 0.5 * b for a, b in zip(hollow, knock)]


def step_rug(rng, v):
    n = n_of(0.13)
    nz = lp(noise(n, rng), rng.uniform(380, 560))
    return mul(nz, env_adsr(n, 0.012, 0.02, 0.5, 0.07))


def bump(rng, v):
    return thud(rng, 95, 42, 0.28, 0.07, body=0.9)


def door_open(rng, v):
    y = place([], metal_click(rng, 2200, amp=0.8), 0.0)
    place(y, wood_tick(rng, 700), 0.01, 0.4)
    place(y, creak(rng, 0.62, 150, 260, 850), 0.10, 0.9)
    place(y, metal_click(rng, 3100, amp=0.4), 0.78, 0.5)
    return y


def door_close(rng, v):
    y = place([], creak(rng, 0.22, 260, 170, 850), 0.0, 0.5)
    place(y, thud(rng, 130, 55, 0.3, 0.06, body=1.0), 0.20, 1.0)
    place(y, wood_tick(rng, 900), 0.20, 0.6)
    place(y, metal_click(rng, 2300, amp=0.8), 0.29)
    return y


def door_locked(rng, v):
    y = []
    for t, amp in ((0.0, 1.0), (0.13, 0.8)):
        place(y, metal_click(rng, 2000, tau=0.006, amp=amp), t)
        place(y, wood_tick(rng, 1500, 0.006), t + 0.005, 0.5 * amp)
        place(y, metal_click(rng, 3400, tau=0.004, amp=0.4 * amp), t + 0.018)
    return y


def door_unlock(rng, v):
    y = place([], metal_click(rng, 2700, amp=1.0), 0.0)
    place(y, metal_click(rng, 3300, amp=0.9), 0.13)
    n = n_of(0.5)
    res = [0.0] * n
    for f, g in ((2350, 1.0), (3560, 0.6)):
        res = [a + g * b for a, b in zip(res, mul(osc("sine", const(f, n)), env_exp(n, 0.003, 0.13)))]
    place(y, res, 0.13, 0.22)
    return y


def chest_open(rng, v):
    y = place([], creak(rng, 0.42, 280, 480, 1100, pulse=30), 0.0, 0.85)
    place(y, thud(rng, 150, 70, 0.3, 0.05, body=0.8), 0.40, 0.9)
    place(y, wood_tick(rng, 800), 0.40, 0.5)
    for i, f in enumerate((2637, 3322, 3951, 5274)):
        place(y, bell(f, 0.35, 0.07), 0.52 + 0.06 * i, 0.12)
    return y


def chest_close(rng, v):
    y = place([], thud(rng, 140, 60, 0.3, 0.06, body=1.0), 0.0)
    place(y, wood_tick(rng, 750), 0.0, 0.6)
    place(y, metal_click(rng, 2400, amp=0.3), 0.05)
    return y


def menu_move(rng, v):
    return chip("square", 880, 0.04, 0.6, tau=0.02)


def menu_confirm(rng, v):
    y = place([], chip("square", 660, 0.07, 0.6), 0.0)
    place(y, chip("square", 990, 0.12, 0.6, tau=0.07), 0.07)
    return y


def menu_cancel(rng, v):
    y = place([], chip("square", 587, 0.07, 0.6), 0.0)
    place(y, chip("square", 392, 0.12, 0.6, tau=0.07), 0.07)
    return y


def menu_open(rng, v):
    n = n_of(0.14)
    fl = sweep(500, 2400, n, 1.4)
    # souffle à bande montante : bruit coloré par un passe-bas variable
    sw = mul(lpv(noise(n, rng), fl), env_adsr(n, 0.03, 0.04, 0.4, 0.06))
    pop = mul(osc("sine", sweep(300, 700, n)), env_exp(n, 0.002, 0.03))
    return [1.6 * a + 0.6 * b for a, b in zip(sw, pop)]


def menu_close(rng, v):
    n = n_of(0.12)
    sw = mul(lpv(noise(n, rng), sweep(2200, 450, n, 0.7)), env_adsr(n, 0.02, 0.04, 0.4, 0.05))
    pop = mul(osc("sine", sweep(650, 280, n)), env_exp(n, 0.002, 0.03))
    return [1.6 * a + 0.5 * b for a, b in zip(sw, pop)]


def text_blip(rng, v):
    f = (440, 494, 523)[v - 1] * rng.uniform(0.99, 1.01)
    n = n_of(0.02)
    sh = [math.sin(math.pi * i / n) ** 2 for i in range(n)]  # fenêtre de Hann : très doux
    return mul(osc("tri", const(f, n)), sh)


def text_advance(rng, v):
    y = place([], text_blip_f(660), 0.0)
    place(y, text_blip_f(880), 0.06)
    return y


def text_blip_f(f):
    n = n_of(0.022)
    return mul(osc("tri", const(f, n)), [math.sin(math.pi * i / n) ** 2 for i in range(n)])


def item_get(rng, v):
    y = []
    for i, f in enumerate((523, 659, 784, 1047)):
        last = i == 3
        d = 0.24 if last else 0.09
        place(y, chip("square", f, d, 0.45, tau=0.15 if last else None), 0.09 * i)
        place(y, chip("tri", f * 2, d, 0.3, tau=0.15 if last else None), 0.09 * i)
    return y


def potion_use(rng, v):
    y = []
    for i, t in enumerate((0.0, 0.11, 0.22)):
        n = n_of(0.09)
        g = mul(osc("sine", sweep(180, 330 + 40 * i, n, 0.7)), [math.sin(math.pi * k / n) for k in range(n)])
        g2 = mul(bp(noise(n, rng), 500, 3), [math.sin(math.pi * k / n) for k in range(n)])
        place(y, [a + 0.4 * b for a, b in zip(g, g2)], t, 0.8)
    for i, f in enumerate((1319, 1760, 2093)):
        place(y, bell(f, 0.6, 0.18), 0.40 + 0.09 * i, 0.4)
    return y


def stairs_step(rng, v):
    y = []
    for i in range(4):
        place(y, step_stone(rng, 1 + (i % 3)), 0.095 * i, 0.9 + 0.1 * (i % 2))
    return y


def transition_fade(rng, v):
    n = n_of(0.8)
    base = noise(n, rng)
    fcs = [350 + 1400 * math.sin(math.pi * i / n) for i in range(n)]
    y = lpv(lpv(base, fcs), fcs)
    return mul(y, [math.sin(math.pi * i / n) ** 1.5 for i in range(n)])


def save_ok(rng, v):
    y = []
    for i, f in enumerate((784, 988, 1175)):
        place(y, bell(f, 0.55 if i == 2 else 0.4, 0.22 if i == 2 else 0.12), 0.13 * i, 0.7)
        place(y, chip("tri", f, 0.1, 0.25, tau=0.07), 0.13 * i)
    return y


def error(rng, v):
    n = n_of(0.22)
    a = osc("square", const(98, n))
    b = osc("square", const(104, n))
    y = lp([x + z for x, z in zip(a, b)], 900)
    return mul(y, env_adsr(n, 0.005, 0.02, 0.8, 0.06))


# id -> (fonction, nb variantes, volume, pitchJitter)
SOUNDS = {
    "step_stone": (step_stone, 3, 0.5, 0.06),
    "step_wood": (step_wood, 3, 0.55, 0.06),
    "step_rug": (step_rug, 3, 0.5, 0.05),
    "bump": (bump, 1, 0.7, 0.04),
    "door_open": (door_open, 1, 0.65, 0.03),
    "door_close": (door_close, 1, 0.7, 0.03),
    "door_locked": (door_locked, 1, 0.6, 0.03),
    "door_unlock": (door_unlock, 1, 0.6, 0.02),
    "chest_open": (chest_open, 1, 0.65, 0.02),
    "chest_close": (chest_close, 1, 0.65, 0.03),
    "menu_move": (menu_move, 1, 0.35, 0.0),
    "menu_confirm": (menu_confirm, 1, 0.4, 0.0),
    "menu_cancel": (menu_cancel, 1, 0.4, 0.0),
    "menu_open": (menu_open, 1, 0.4, 0.02),
    "menu_close": (menu_close, 1, 0.4, 0.02),
    "text_blip": (text_blip, 3, 0.25, 0.08),
    "text_advance": (text_advance, 1, 0.3, 0.0),
    "item_get": (item_get, 1, 0.5, 0.0),
    "potion_use": (potion_use, 1, 0.55, 0.0),
    "stairs_step": (stairs_step, 1, 0.5, 0.04),
    "transition_fade": (transition_fade, 1, 0.45, 0.0),
    "save_ok": (save_ok, 1, 0.5, 0.0),
    "error": (error, 1, 0.4, 0.0),
}


# ---------- finalisation / écriture ----------
def finalize(x, fade_in=0.002, fade_out=0.012, tail=0.025):
    x = hp(x, 20)  # retire le décalage DC
    x = x + [0.0] * n_of(tail)
    fi, fo = n_of(fade_in), n_of(fade_out)
    n = len(x)
    for i in range(min(fi, n)):
        x[i] *= i / fi
    # fondu de sortie sur la fin de la partie utile, puis silence strict
    end = n - n_of(tail)
    for i in range(min(fo, end)):
        x[end - 1 - i] *= i / fo
    for i in range(end, n):
        x[i] = 0.0
    pk = max(abs(s) for s in x) or 1.0
    g = PEAK / pk
    return [s * g for s in x]


def write_wav(path, x):
    data = b"".join(struct.pack("<h", max(-32767, min(32767, int(round(s * 32767))))) for s in x)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data)


def bake(only=None):
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = {"version": 1, "sounds": {}}
    for sid, (fn, nvar, vol, jit) in SOUNDS.items():
        files = []
        for v in range(1, nvar + 1):
            name = f"{sid}_{v}.wav" if nvar > 1 else f"{sid}.wav"
            files.append(name)
            if only and sid not in only:
                continue
            rng = random.Random(zlib.crc32(f"{sid}:{v}".encode()))
            write_wav(OUT / name, finalize(fn(rng, v)))
            print("écrit", name)
        manifest["sounds"][sid] = {"files": files, "volume": vol, "pitchJitter": jit}
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")


if __name__ == "__main__":
    bake(set(sys.argv[1:]) or None)
