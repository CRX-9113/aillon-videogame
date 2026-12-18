"""Génère les fonds de combat pixel art (stdlib seule) dans assets/backgrounds/<id>.png.

Usage : python3 -I scripts/gen_battle_backgrounds.py [id ...]

Chaque fond fait 320×96 (zone des ennemis, au-dessus de la fenêtre d'équipe) et reprend les
palettes des tilesets (vieux_port, ruelles_cour, interieurs). Rendu déterministe (graines fixes).
"""
import random
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from sprite_tool import write_png  # noqa: E402

W, H = 320, 96


def rgb(h):
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 255)


class Canvas:
    def __init__(self, seed):
        self.px = [[(0, 0, 0, 255)] * W for _ in range(H)]
        self.rnd = random.Random(seed)

    def rect(self, x, y, w, h, c):
        c = rgb(c)
        for yy in range(max(0, y), min(H, y + h)):
            row = self.px[yy]
            for xx in range(max(0, x), min(W, x + w)):
                row[xx] = c

    def dot(self, x, y, c):
        if 0 <= x < W and 0 <= y < H:
            self.px[y][x] = rgb(c)

    def speckle(self, x, y, w, h, colors, n):
        for _ in range(n):
            self.dot(x + self.rnd.randrange(w), y + self.rnd.randrange(h), self.rnd.choice(colors))

    def bricks(self, x, y, w, h, bw, bh, base, line, tint):
        self.rect(x, y, w, h, base)
        for r, yy in enumerate(range(y, y + h, bh)):
            self.rect(x, yy, w, 1, line)
            off = (bw // 2) * (r % 2)
            for xx in range(x - off, x + w, bw):
                self.rect(xx, yy, 1, bh, line)
                if self.rnd.random() < 0.3:
                    self.rect(xx + 1, yy + 1, bw - 1, bh - 1, tint)

    def disc(self, cx, cy, rx, ry, c):
        for yy in range(cy - ry, cy + ry + 1):
            for xx in range(cx - rx, cx + rx + 1):
                if ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2 <= 1:
                    self.dot(xx, yy, c)

    def vignette(self):
        for y in range(H):
            for x in range(W):
                d = max(abs(x - W / 2) / (W / 2), abs(y - H / 2) / (H / 2))
                if d > 0.85:
                    r, g, b, a = self.px[y][x]
                    k = 0.82 if d < 0.95 else 0.7
                    self.px[y][x] = (int(r * k), int(g * k), int(b * k), a)


def quais():
    c = Canvas(1)
    c.rect(0, 0, W, 18, "#cfe9e4")
    c.rect(0, 18, W, 38, "#3fa7a3")
    for y in range(20, 56, 4):
        for x in range(c.rnd.randrange(8), W, 22):
            c.rect(x, y, 6, 1, "#5fc0b8")
            c.rect(x + 9, y + 2, 4, 1, "#2b7f86")
    for x, w in ((30, 40), (200, 56)):  # voiles lointaines
        c.rect(x, 28, w, 2, "#5e3b20")
        c.rect(x + 6, 12, 3, 16, "#8a5a33")
        c.rect(x + 9, 12, w // 2, 15, "#efe6d0")
    c.rect(0, 54, W, 3, "#8a7f66")
    c.bricks(0, 57, W, 39, 16, 6, "#d8cfb4", "#b5a98a", "#e8dfc4")
    for x in (24, 150, 280):  # bittes d'amarrage
        c.rect(x, 66, 8, 12, "#5e3b20")
        c.rect(x - 2, 64, 12, 3, "#8a5a33")
    for x in (80, 220):  # pontons
        c.rect(x, 54, 14, 42, "#8a5a33")
        c.rect(x, 54, 2, 42, "#5e3b20")
        c.rect(x + 12, 54, 2, 42, "#5e3b20")
    c.vignette()
    return c


def ruelle():
    c = Canvas(2)
    c.rect(0, 0, W, 96, "#9fc4c8")
    for x0, x1 in ((0, 96), (224, 320)):
        c.rect(x0, 0, x1 - x0, 62, "#d8cfb4")
        c.speckle(x0, 0, x1 - x0, 62, ["#b5a98a", "#e8dfc4"], 120)
        c.rect(x0, 0, x1 - x0, 14, "#c2603a")
        for y in range(2, 14, 4):
            c.rect(x0, y, x1 - x0, 1, "#9a4527")
        for x in range(x0 + 6, x1, 20):
            c.rect(x, 18, 10, 14, "#2f4a6b")
            c.rect(x - 1, 17, 12, 1, "#8a5a33")
            c.rect(x - 1, 32, 12, 2, "#8a5a33")
            c.rect(x + 4, 18, 1, 14, "#8a5a33")
    c.rect(96, 0, 128, 48, "#a9d4d6")  # bande de ciel entre les façades
    c.rect(96, 48, 128, 14, "#b5a98a")
    c.bricks(96, 62, 128, 34, 12, 5, "#8d8a85", "#4a4846", "#6b6864")
    c.bricks(0, 62, 96, 34, 12, 5, "#8d8a85", "#4a4846", "#6b6864")
    c.bricks(224, 62, 96, 34, 12, 5, "#8d8a85", "#4a4846", "#6b6864")
    c.rect(60, 62, 20, 2, "#2a1f2d")
    c.rect(246, 55, 22, 7, "#8c2f39")  # linge tendu
    c.rect(126, 52, 14, 10, "#8a5a33")  # tonneau au fond
    c.rect(126, 56, 14, 1, "#5e3b20")
    c.vignette()
    return c


def interieur():
    c = Canvas(3)
    c.rect(0, 0, W, 60, "#a8743f")
    for x in range(0, W, 16):
        c.rect(x, 0, 1, 60, "#8a5a33")
    c.speckle(0, 0, W, 60, ["#8a5a33", "#b98750"], 160)
    c.rect(0, 44, W, 3, "#5e3b20")  # lambris
    c.rect(0, 47, W, 13, "#8a5a33")
    c.rect(134, 8, 52, 30, "#5e3b20")  # fenêtre
    c.rect(137, 11, 46, 24, "#5fc0b8")
    c.rect(158, 11, 4, 24, "#5e3b20")
    c.rect(137, 22, 46, 3, "#5e3b20")
    c.rect(137, 11, 46, 4, "#e8f4ee")
    for x in (24, 260):  # étagères
        c.rect(x, 14, 36, 3, "#5e3b20")
        c.rect(x + 4, 6, 6, 8, "#d9a441")
        c.rect(x + 16, 8, 6, 6, "#8c2f39")
        c.rect(x + 26, 5, 5, 9, "#2f4a6b")
    c.rect(0, 60, W, 36, "#a8743f")
    for y in range(60, 96, 9):
        c.rect(0, y, W, 1, "#5e3b20")
        for x in range((y // 9 % 2) * 24, W, 48):
            c.rect(x, y, 1, 9, "#5e3b20")
    c.speckle(0, 60, W, 36, ["#8a5a33", "#b98750"], 140)
    c.rect(70, 66, 180, 26, "#8c2f39")  # tapis
    c.rect(70, 66, 180, 2, "#d9a441")
    c.rect(70, 90, 180, 2, "#d9a441")
    c.rect(78, 70, 164, 18, "#5e1f28")
    c.vignette()
    return c


def abbaye():
    c = Canvas(4)
    c.bricks(0, 0, W, 62, 20, 8, "#b5a98a", "#8a7f66", "#c9bd9f")
    for cx in (50, 160, 270):  # arcs en plein cintre
        c.rect(cx - 22, 22, 44, 40, "#2a1f2d")
        c.disc(cx, 22, 22, 18, "#2a1f2d")
        c.rect(cx - 22, 20, 3, 42, "#d8cfb4")
        c.rect(cx + 19, 20, 3, 42, "#d8cfb4")
        c.rect(cx - 12, 14, 24, 2, "#2b7f86")  # lueur de vitrail
        c.rect(cx - 8, 10, 16, 3, "#d9a441")
    for x in (0, 105, 215, 312):  # colonnes
        c.rect(x, 0, 8, 62, "#d8cfb4")
        c.rect(x, 0, 2, 62, "#efe6d0")
        c.rect(x + 6, 0, 2, 62, "#8a7f66")
        c.rect(x - 2, 58, 12, 4, "#8a7f66")
    c.rect(0, 62, W, 34, "#8a7f66")
    for y in range(62, 96, 8):
        for x in range(((y - 62) // 8 % 2) * 16, W, 32):
            c.rect(x, y, 16, 8, "#b5a98a")
            c.rect(x, y, 16, 1, "#d8cfb4")
    c.rect(0, 62, W, 2, "#2a1f2d")
    c.vignette()
    return c


def route():
    c = Canvas(5)
    for y in range(0, 52):
        c.rect(0, y, W, 1, "#8fc8d4" if y < 26 else "#b9dde0")
    for x, y, w in ((30, 10, 36), (190, 18, 44), (270, 6, 28)):  # nuages
        c.rect(x, y, w, 4, "#f4efe0")
        c.rect(x + 6, y - 3, w - 14, 3, "#f4efe0")
    c.disc(80, 62, 90, 18, "#7d8a62")  # collines
    c.disc(250, 66, 110, 22, "#7a9a4e")
    c.rect(0, 56, W, 40, "#9bb35e")
    c.speckle(0, 56, W, 40, ["#7a9a4e", "#b3c777", "#56743a"], 260)
    for y in range(56, 96):  # chemin de terre en perspective
        half = 14 + (y - 56) * 2
        c.rect(W // 2 - half, y, half * 2, 1, "#d9b97a")
        c.dot(W // 2 - half, y, "#b8955a")
        c.dot(W // 2 + half - 1, y, "#b8955a")
    c.speckle(110, 60, 100, 36, ["#b8955a", "#e6cd96"], 90)
    for x in (18, 296, 252):  # cyprès
        c.rect(x, 40, 8, 26, "#2f5a38")
        c.rect(x + 1, 32, 6, 10, "#3d7048")
        c.rect(x + 3, 26, 2, 8, "#3d7048")
        c.rect(x + 3, 66, 2, 4, "#5e3b20")
    c.vignette()
    return c


def chateau():
    c = Canvas(6)
    c.bricks(0, 0, W, 64, 24, 10, "#8d8a85", "#4a4846", "#a09d97")
    c.rect(0, 0, W, 6, "#4a4846")
    for x in range(0, W, 20):  # créneaux
        c.rect(x, 0, 10, 6, "#2a1f2d")
    for x in (40, 280):  # bannières
        c.rect(x, 10, 18, 34, "#8c2f39")
        c.rect(x + 6, 18, 6, 14, "#d9a441")
        c.rect(x, 44, 6, 4, "#8c2f39")
        c.rect(x + 12, 44, 6, 4, "#8c2f39")
    for x in (100, 210):  # torches
        c.rect(x, 26, 3, 12, "#5e3b20")
        c.disc(x + 1, 22, 4, 5, "#c2603a")
        c.disc(x + 1, 22, 2, 3, "#d9a441")
    c.rect(140, 14, 40, 50, "#2a1f2d")  # herse
    c.disc(160, 14, 20, 12, "#2a1f2d")
    for x in range(142, 180, 6):
        c.rect(x, 8, 2, 56, "#5a5a60")
    c.rect(0, 64, W, 32, "#4a4846")
    for y in range(64, 96, 8):
        for x in range(((y - 64) // 8 % 2) * 20, W, 40):
            c.rect(x, y, 20, 8, "#6b6864")
            c.rect(x, y, 20, 1, "#8d8a85")
    c.rect(0, 64, W, 2, "#2a1f2d")
    c.vignette()
    return c


def tanneries():
    c = Canvas(7)
    c.rect(0, 0, W, 58, "#8a7f66")
    c.speckle(0, 0, W, 58, ["#6e6550", "#a09478"], 200)
    for x in range(0, W, 40):  # poteaux et traverses
        c.rect(x, 0, 5, 58, "#5e3b20")
    c.rect(0, 10, W, 4, "#5e3b20")
    for x, col in ((12, "#a8743f"), (52, "#c28a4f"), (96, "#8a5a33"), (140, "#d4a063"), (186, "#a8743f"), (232, "#c28a4f"), (276, "#8a5a33")):
        c.rect(x, 14, 24, 30, col)  # peaux tendues
        c.rect(x + 2, 14, 2, 30, "#5e3b20")
        c.rect(x + 20, 14, 2, 30, "#5e3b20")
        c.rect(x + 8, 44, 8, 6, col)
    c.rect(0, 58, W, 38, "#6b5a3e")
    c.speckle(0, 58, W, 38, ["#8a7550", "#4f4230", "#7d6a48"], 260)
    for x in (30, 130, 235):  # cuves de tan
        c.disc(x + 24, 80, 26, 10, "#3a2a1c")
        c.disc(x + 24, 78, 22, 7, "#7a4e22")
        c.speckle(x + 6, 74, 36, 8, ["#8a5a33", "#5e3b20"], 20)
    c.vignette()
    return c


def caves():
    c = Canvas(8)
    c.rect(0, 0, W, 96, "#2a1f2d")
    c.speckle(0, 0, W, 60, ["#3a2e3e", "#4a3f50", "#1a1520"], 400)
    for x in range(10, W, 36):  # voûte
        c.disc(x, 0, 18, 12, "#1a1520")
    c.rect(0, 58, W, 38, "#4a3f40")
    c.speckle(0, 58, W, 38, ["#5e5254", "#362d30", "#6a5d5a"], 240)
    for x, y in ((14, 32), (78, 24), (240, 26), (290, 34)):  # tonneaux et caisses
        c.rect(x, y, 22, 28, "#8a5a33")
        c.rect(x, y + 6, 22, 2, "#2a1f2d")
        c.rect(x, y + 20, 22, 2, "#2a1f2d")
        c.rect(x + 2, y, 2, 28, "#a8743f")
    c.rect(120, 38, 40, 22, "#a8743f")
    c.rect(120, 38, 40, 2, "#5e3b20")
    c.rect(139, 38, 2, 22, "#5e3b20")
    c.rect(168, 46, 26, 14, "#8a5a33")
    for x in (110, 205):  # torches
        c.rect(x, 20, 3, 10, "#5e3b20")
        c.disc(x + 1, 16, 4, 5, "#c2603a")
        c.disc(x + 1, 16, 2, 3, "#d9a441")
    c.vignette()
    return c


BACKGROUNDS = {fn.__name__: fn for fn in (quais, ruelle, interieur, abbaye, route, chateau, tanneries, caves)}


def main():
    wanted = sys.argv[1:] or list(BACKGROUNDS)
    for name in wanted:
        if name not in BACKGROUNDS:
            sys.exit(f"erreur : fond inconnu {name!r} (connus : {', '.join(BACKGROUNDS)})")
        out = ROOT / "assets" / "backgrounds" / f"{name}.png"
        write_png(out, W, H, BACKGROUNDS[name]().px)
        print(out.relative_to(ROOT))


if __name__ == "__main__":
    main()
