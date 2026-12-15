// Lecture des feuilles PNG réelles + classification des pixels par clé de palette.
// La palette vient des specs `assets/src/*.json` : chaque pixel RGBA est ramené à sa lettre (ou '.' = transparent).

export const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

export function loadImage(url) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => rej(new Error('image introuvable : ' + url));
    img.src = url;
  });
}

export async function loadJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('json introuvable : ' + url);
  return r.json();
}

/** Découpe une image en grille de lettres (tableau de chaînes) pour la zone (sx,sy,w,h). */
export function readLetters(img, palette, sx, sy, w, h) {
  const c = document.createElement('canvas');
  c.width = img.width; c.height = img.height;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(sx, sy, w, h).data;
  const byRgb = new Map(Object.entries(palette).map(([k, v]) => [hex(v).join(','), k]));
  const out = [];
  for (let y = 0; y < h; y++) {
    let row = '';
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (data[i + 3] < 128) { row += '.'; continue; }
      const k = byRgb.get(data[i] + ',' + data[i + 1] + ',' + data[i + 2]);
      row += k ?? '?';
    }
    out.push(row);
  }
  return out;
}
