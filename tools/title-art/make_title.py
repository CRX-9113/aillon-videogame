#!/usr/bin/env python3
"""Génère l'image d'écran titre (320x240, pixel art) : assets/backgrounds/title.png.

Marseille de nuit vue de la mer : lune, ville fortifiée, abbaye Saint-Victor, nef au mouillage,
silhouette d'un troubadour sur le quai. [adaptation] — décor d'ambiance, pas une reproduction.
Usage : python3 tools/title-art/make_title.py
"""
import random
from pathlib import Path

from PIL import Image, ImageDraw

W, H = 320, 240
OUT = Path(__file__).resolve().parents[2] / "assets" / "backgrounds" / "title.png"

SKY = ["#070b24", "#0a1030", "#0e1a42", "#14285a", "#1c3a72", "#2b5486", "#3f6f95"]
STONE_FAR, STONE_MID, STONE_NEAR = "#1a2548", "#121a38", "#0b1124"
LIT = "#f2c14e"
MOON, MOON_SHADE = "#efe6d0", "#cfc3a0"

random.seed(1198)
img = Image.new("RGB", (W, H), SKY[0])
d = ImageDraw.Draw(img)

# ciel en bandes (dégradé façon palette limitée)
horizon = 118
band = horizon // len(SKY)
for i, color in enumerate(SKY):
    d.rectangle([0, i * band, W, (i + 1) * band + (horizon - band * len(SKY) if i == len(SKY) - 1 else 0)], fill=color)

# étoiles
for _ in range(70):
    x, y = random.randrange(W), random.randrange(0, 85)
    d.point((x, y), fill="#efe6d0" if random.random() < 0.3 else "#5a6aa0")

# lune
mx, my, mr = 252, 38, 13
d.ellipse([mx - mr, my - mr, mx + mr, my + mr], fill=MOON)
d.ellipse([mx - 4, my - mr + 5, mx + mr - 2, my + 6], fill=MOON_SHADE)
d.ellipse([mx - 9, my + 2, mx - 3, my + 8], fill=MOON_SHADE)

# collines lointaines (Provence)
hills = [(0, 104), (40, 96), (90, 102), (140, 94), (200, 100), (260, 92), (320, 98)]
for (x0, y0), (x1, y1) in zip(hills, hills[1:]):
    for x in range(x0, x1):
        y = y0 + (y1 - y0) * (x - x0) // (x1 - x0)
        d.line([(x, y), (x, horizon)], fill=STONE_FAR)


def tower(x, base, w, h, color, battlements=True, roof=False):
    d.rectangle([x, base - h, x + w - 1, base], fill=color)
    if battlements:
        for bx in range(x, x + w, 4):
            d.rectangle([bx, base - h - 3, bx + 1, base - h], fill=color)
    if roof:
        for k in range(w // 2 + 1):
            d.line([(x - 1 + k, base - h - 1 - k), (x + w - k, base - h - 1 - k)], fill=color)


def windows(x, base, w, h, count):
    for _ in range(count):
        wx, wy = random.randrange(x + 2, x + w - 2), random.randrange(base - h + 3, base - 3)
        d.point((wx, wy), fill=LIT)

# ville : remparts + maisons (plan moyen)
d.rectangle([0, 112, W, horizon + 6], fill=STONE_MID)
for x in range(0, W, 4):
    d.rectangle([x, 109, x + 1, 112], fill=STONE_MID)
x = 0
while x < W:
    w = random.choice([10, 12, 14, 16])
    h = random.choice([10, 14, 18, 22])
    tower(x, horizon + 6, w, h, STONE_MID, battlements=random.random() < 0.4, roof=random.random() < 0.5)
    windows(x, horizon + 6, w, h, random.choice([1, 2, 3]))
    x += w + random.choice([0, 2, 3])

# abbaye Saint-Victor (fortifiée) : masse centrale + tours crénelées + clocher
ax = 118
d.rectangle([ax, 76, ax + 84, horizon + 6], fill=STONE_NEAR)
for bx in range(ax, ax + 85, 6):
    d.rectangle([bx, 72, bx + 3, 76], fill=STONE_NEAR)
tower(ax - 8, horizon + 6, 14, 50, STONE_NEAR)
tower(ax + 78, horizon + 6, 14, 50, STONE_NEAR)
tower(ax + 34, horizon + 6, 16, 70, STONE_NEAR, battlements=False, roof=True)  # clocher
d.rectangle([ax + 40, 62, ax + 43, 68], fill=LIT)  # baie du clocher éclairée
for wx in (ax + 8, ax + 22, ax + 60, ax + 74):
    d.rectangle([wx, 90, wx + 2, 98], fill=LIT)
    d.point((wx + 1, 89), fill=LIT)
d.rectangle([ax + 36, 104, ax + 47, horizon + 6], fill="#2a1d12")  # porte
d.point((ax + 41, 108), fill=LIT)

# mer
sea_top = horizon + 6
for y in range(sea_top, 190):
    t = (y - sea_top) / (190 - sea_top)
    r, g, b = int(14 + 10 * t), int(30 + 24 * t), int(66 + 22 * t)
    d.line([(0, y), (W, y)], fill=(r, g, b))
for _ in range(110):
    x, y = random.randrange(W), random.randrange(sea_top + 2, 190)
    d.line([(x, y), (x + random.randint(2, 6), y)], fill="#2b5486")
# reflet de lune
for y in range(sea_top + 2, 186, 3):
    spread = (y - sea_top) // 5 + 2
    d.line([(mx - spread, y), (mx + spread, y)], fill="#6f8fb0" if (y // 3) % 2 else "#4a6a92")
# reflets des lumières de la ville
for _ in range(14):
    x, y = random.randrange(10, 300), random.randrange(sea_top + 4, 150)
    d.line([(x, y), (x + 2, y)], fill="#8a7430")

# nef au mouillage (silhouette)
nx, ny = 52, 150
d.polygon([(nx, ny), (nx + 62, ny), (nx + 54, ny + 12), (nx + 8, ny + 12)], fill=STONE_NEAR)
d.rectangle([nx + 28, ny - 44, nx + 30, ny], fill=STONE_NEAR)  # mât
d.polygon([(nx + 32, ny - 42), (nx + 58, ny - 30), (nx + 32, ny - 8)], fill="#d9ccaa")  # voile latine
d.polygon([(nx + 26, ny - 36), (nx + 8, ny - 24), (nx + 26, ny - 8)], fill="#b8a888")
d.line([(nx + 29, ny - 44), (nx + 29, ny - 50)], fill=STONE_NEAR)
d.rectangle([nx + 30, ny - 52, nx + 36, ny - 49], fill="#a8321f")  # flamme
d.rectangle([nx + 4, ny + 4, nx + 6, ny + 5], fill=LIT)  # lanterne de poupe

# quai au premier plan
d.rectangle([0, 190, W, H], fill=STONE_NEAR)
for y in range(190, H, 8):
    d.line([(0, y), (W, y)], fill="#16203e")
    off = 0 if (y // 8) % 2 == 0 else 8
    for x in range(off, W, 16):
        d.line([(x, y), (x, y + 7)], fill="#16203e")
d.rectangle([0, 188, W, 190], fill="#26335c")
# bittes d'amarrage
for bx in (20, 290):
    d.rectangle([bx, 192, bx + 5, 198], fill="#0b1124")
    d.rectangle([bx - 1, 190, bx + 6, 192], fill="#0b1124")

# troubadour de dos (sur le quai, à gauche du menu) : cape, chapeau, vielle
hx, hy = 40, 190
d.rectangle([hx, hy - 28, hx + 11, hy], fill="#0d1530")  # cape
d.polygon([(hx - 2, hy), (hx + 13, hy), (hx + 11, hy - 22), (hx, hy - 22)], fill="#0d1530")
d.rectangle([hx + 2, hy - 36, hx + 9, hy - 28], fill="#0d1530")  # tête
d.rectangle([hx, hy - 38, hx + 11, hy - 36], fill="#0d1530")  # chapeau
d.rectangle([hx + 3, hy - 42, hx + 8, hy - 38], fill="#0d1530")
d.rectangle([hx + 7, hy - 40, hx + 10, hy - 39], fill="#a8321f")  # plume
d.ellipse([hx + 12, hy - 20, hx + 22, hy - 10], fill="#3a2614")  # corps de la vielle
d.line([(hx + 17, hy - 20), (hx + 17, hy - 30)], fill="#3a2614")
d.point((hx + 17, hy - 15), fill=LIT)
d.line([(hx + 4, hy - 20), (hx + 14, hy - 14)], fill="#0d1530")  # bras

# lanterne sur le quai
d.rectangle([278, 150, 279, 190], fill="#0b1124")
d.rectangle([275, 144, 282, 150], fill="#0b1124")
d.rectangle([277, 145, 280, 149], fill=LIT)

OUT.parent.mkdir(parents=True, exist_ok=True)
img.save(OUT)
print(f"écrit : {OUT} ({W}x{H})")
