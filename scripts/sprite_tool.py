"""Convertit une description de sprite (JSON grille + palette) en PNG, et inversement (stdlib seule).

Usage :
  python3 -I scripts/sprite_tool.py render assets/src/<id>.json [--scale 8]
  python3 -I scripts/sprite_tool.py import <fichier.png> assets/src/<id>.json

Spec JSON :
  {"id": "guilhem", "kind": "sprite|tile|tileset", "palette": {"a": "#1a1c2c", ...},
   "frames": [["....aa....", ...], ...]}      # "." = transparent, 1 caractère = 1 pixel
`render` écrit assets/sprites/<id>.png (ou assets/tiles/ pour tile/tileset), plus <id>@<N>x.png
avec --scale. Plusieurs frames -> planche horizontale.
`import` relit un PNG (8 bits, non entrelacé, RGB/RGBA/palette) en spec, max 256 couleurs.
"""
import argparse
import json
import struct
import sys
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PNG_SIG = b"\x89PNG\r\n\x1a\n"
SYMBOLS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=?!"
MAX_SIZE = 128


def fail(msg):
    print(f"erreur : {msg}", file=sys.stderr)
    sys.exit(1)


def hex_rgba(value):
    v = value.lstrip("#")
    if len(v) != 6 or any(c not in "0123456789abcdefABCDEF" for c in v):
        fail(f"couleur invalide {value!r} (attendu #rrggbb)")
    return (int(v[0:2], 16), int(v[2:4], 16), int(v[4:6], 16), 255)


def load_spec(path):
    spec = json.loads(Path(path).read_text(encoding="utf-8"))
    for key in ("id", "kind", "palette", "frames"):
        if key not in spec:
            fail(f"champ manquant '{key}'")
    if spec["kind"] not in ("sprite", "tile", "tileset"):
        fail("kind doit valoir sprite, tile ou tileset")
    if not all(len(k) == 1 and k != "." for k in spec["palette"]):
        fail("clés de palette : un caractère, différent de '.'")
    colors = {k: hex_rgba(v) for k, v in spec["palette"].items()}
    frames = spec["frames"]
    if not frames or not all(frames):
        fail("frames vide")
    h, w = len(frames[0]), len(frames[0][0])
    if w > MAX_SIZE or h > MAX_SIZE:
        fail(f"taille {w}x{h} > {MAX_SIZE}x{MAX_SIZE}")
    for i, fr in enumerate(frames):
        if len(fr) != h or any(len(row) != w for row in fr):
            fail(f"frame {i} : lignes de longueur inégale ou taille différente de la frame 0")
        for y, row in enumerate(fr):
            for x, ch in enumerate(row):
                if ch != "." and ch not in colors:
                    fail(f"frame {i} ({x},{y}) : caractère '{ch}' absent de la palette")
    return spec, colors, w, h


def chunk(tag, data):
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)


def write_png(path, width, height, rows):
    raw = b"".join(b"\x00" + bytes(v for px in row for v in px) for row in rows)
    data = PNG_SIG + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0))
    data += chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Path(path).write_bytes(data)


def scaled(rows, n):
    return [[px for px in row for _ in range(n)] for row in rows for _ in range(n)]


def cmd_render(args):
    spec, colors, w, h = load_spec(args.spec)
    clear = (0, 0, 0, 0)
    frames = spec["frames"]
    rows = [[] for _ in range(h)]
    for fr in frames:
        for y in range(h):
            rows[y] += [clear if ch == "." else colors[ch] for ch in fr[y]]
    out_dir = ROOT / "assets" / ("sprites" if spec["kind"] == "sprite" else "tiles")
    out = out_dir / f"{spec['id']}.png"
    write_png(out, w * len(frames), h, rows)
    print(f"{out.relative_to(ROOT)} ({w}x{h}, {len(frames)} frame(s), {len(colors)} couleurs)")
    if args.scale > 1:
        big = out_dir / f"{spec['id']}@{args.scale}x.png"
        write_png(big, w * len(frames) * args.scale, h * args.scale, scaled(rows, args.scale))
        print(big.relative_to(ROOT))


def read_png(path):
    data = Path(path).read_bytes()
    if data[:8] != PNG_SIG:
        fail("pas un PNG")
    pos, idat, plte, trns, hdr = 8, b"", None, None, None
    while pos < len(data):
        length, tag = struct.unpack(">I4s", data[pos:pos + 8])
        body = data[pos + 8:pos + 8 + length]
        pos += 12 + length
        if tag == b"IHDR":
            hdr = struct.unpack(">IIBBBBB", body)
        elif tag == b"PLTE":
            plte = body
        elif tag == b"tRNS":
            trns = body
        elif tag == b"IDAT":
            idat += body
    w, h, depth, ctype, _, _, interlace = hdr
    if depth != 8 or interlace != 0 or ctype not in (2, 3, 6):
        fail("PNG non supporté (attendu 8 bits, non entrelacé, RGB/RGBA/palette)")
    bpp = {2: 3, 3: 1, 6: 4}[ctype]
    raw, stride, prev, rows = zlib.decompress(idat), w * bpp, bytearray(w * bpp), []
    for y in range(h):
        ft = raw[y * (stride + 1)]
        cur = bytearray(raw[y * (stride + 1) + 1:(y + 1) * (stride + 1)])
        for i in range(stride):
            a = cur[i - bpp] if i >= bpp else 0
            b = prev[i]
            c = prev[i - bpp] if i >= bpp else 0
            if ft == 1:
                cur[i] = (cur[i] + a) & 255
            elif ft == 2:
                cur[i] = (cur[i] + b) & 255
            elif ft == 3:
                cur[i] = (cur[i] + (a + b) // 2) & 255
            elif ft == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                pr = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
                cur[i] = (cur[i] + pr) & 255
        prev = cur
        px = []
        for x in range(w):
            if ctype == 6:
                px.append(tuple(cur[x * 4:x * 4 + 4]))
            elif ctype == 2:
                px.append((*cur[x * 3:x * 3 + 3], 255))
            else:
                i = cur[x]
                alpha = trns[i] if trns and i < len(trns) else 255
                px.append((*plte[i * 3:i * 3 + 3], alpha))
        rows.append(px)
    return w, h, rows


def cmd_import(args):
    w, h, rows = read_png(args.png)
    palette, grid = {}, []
    for row in rows:
        line = ""
        for r, g, b, a in row:
            if a < 128:  # même règle que l'éditeur : < 50 % d'opacité = transparent
                line += "."
                continue
            hexv = f"#{r:02x}{g:02x}{b:02x}"
            if hexv not in palette:
                if len(palette) >= len(SYMBOLS):
                    fail(f"plus de {len(SYMBOLS)} couleurs : réduire la palette d'abord")
                palette[hexv] = SYMBOLS[len(palette)]
            line += palette[hexv]
        grid.append(line)
    spec = {"id": Path(args.spec).stem, "kind": "sprite",
            "palette": {sym: hx for hx, sym in palette.items()}, "frames": [grid]}
    Path(args.spec).parent.mkdir(parents=True, exist_ok=True)
    Path(args.spec).write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{args.spec} ({w}x{h}, {len(palette)} couleurs)")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    r = sub.add_parser("render")
    r.add_argument("spec")
    r.add_argument("--scale", type=int, default=1)
    i = sub.add_parser("import")
    i.add_argument("png")
    i.add_argument("spec")
    args = ap.parse_args()
    {"render": cmd_render, "import": cmd_import}[args.cmd](args)


if __name__ == "__main__":
    main()
