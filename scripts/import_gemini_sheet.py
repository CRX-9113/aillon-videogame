#!/usr/bin/env python3
"""Importe une planche de personnage générée (Gemini…) en planche « HD » du jeu.

Entrée : PNG sur fond blanc, grille 3 colonnes × 4 lignes ; lignes = bas, gauche, droite, haut ; colonnes = marche A, immobile, marche B.
Sortie : assets/sprites-hd/<id>.png, planche de 3 × 4 frames de LARGEUR×HAUTEUR px (24×32 par défaut), fond transparent,
pieds alignés sur la même ligne, palette réduite pour garder un rendu pixel art.

Usage : python3 scripts/import_gemini_sheet.py <planche.png> <id> [--size 24x32] [--colors 28]
"""
import argparse
from collections import deque
from pathlib import Path

from PIL import Image

COLS, ROWS = 3, 4
OUT_DIR = Path(__file__).resolve().parents[1] / "assets" / "sprites-hd"


def remove_background(img: Image.Image, tolerance: int = 28) -> Image.Image:
    """Rend transparent le fond blanc relié aux bords (les blancs internes, comme un reflet, restent)."""
    img = img.convert("RGBA")
    w, h = img.size
    px = img.load()

    def is_bg(x: int, y: int) -> bool:
        r, g, b, a = px[x, y]
        return a < 10 or (r > 255 - tolerance and g > 255 - tolerance and b > 255 - tolerance)

    seen = bytearray(w * h)
    queue: deque[tuple[int, int]] = deque()
    for x in range(w):
        queue.extend([(x, 0), (x, h - 1)])
    for y in range(h):
        queue.extend([(0, y), (w - 1, y)])
    while queue:
        x, y = queue.popleft()
        if x < 0 or y < 0 or x >= w or y >= h or seen[y * w + x] or not is_bg(x, y):
            continue
        seen[y * w + x] = 1
        px[x, y] = (0, 0, 0, 0)
        queue.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])
    return img


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("sheet")
    parser.add_argument("id")
    parser.add_argument("--size", default="24x32")
    parser.add_argument("--colors", type=int, default=28)
    args = parser.parse_args()
    fw, fh = (int(v) for v in args.size.split("x"))

    img = remove_background(Image.open(args.sheet))
    cw, ch = img.width // COLS, img.height // ROWS
    cells = []
    for r in range(ROWS):
        for c in range(COLS):
            cell = img.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))
            bbox = cell.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
            if bbox is None:
                raise SystemExit(f"cellule vide : ligne {r}, colonne {c}")
            cells.append((cell, bbox))

    # Échelle commune : la plus haute silhouette tient dans la frame (marge de 1 px en haut).
    tallest = max(b[3] - b[1] for _, b in cells)
    widest = max(b[2] - b[0] for _, b in cells)
    scale = min((fh - 1) / tallest, fw / widest)

    sheet = Image.new("RGBA", (fw * COLS, fh * ROWS), (0, 0, 0, 0))
    for i, (cell, bbox) in enumerate(cells):
        sprite = cell.crop(bbox)
        size = (max(1, round(sprite.width * scale)), max(1, round(sprite.height * scale)))
        sprite = sprite.resize(size, Image.Resampling.BOX)
        # pieds sur la dernière ligne ; centré sur la frame (le centre de la silhouette suit la pose)
        x = (fw - sprite.width) // 2 + (i % COLS) * fw
        y = (fh - sprite.height) + (i // COLS) * fh
        sheet.alpha_composite(sprite, (x, y))

    # Alpha binaire + palette réduite (rendu pixel art net).
    alpha = sheet.getchannel("A").point(lambda v: 255 if v >= 128 else 0)
    quant = sheet.convert("RGB").quantize(colors=args.colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    out = quant.convert("RGBA")
    out.putalpha(alpha)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f"{args.id}.png"
    out.save(path)
    out.resize((out.width * 8, out.height * 8), Image.Resampling.NEAREST).save(OUT_DIR / f"{args.id}@8x.png")
    print(f"écrit : {path} ({out.width}x{out.height}, frames {fw}x{fh})")


if __name__ == "__main__":
    main()
