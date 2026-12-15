// Bruit procédural sans dépendance. Tout est déterministe (graine entière) et PÉRIODIQUE :
// un bruit qui boucle sur la taille de la tuile donne des sols qui se raccordent sans couture.

/** Hash entier 32 bits -> [0,1). */
export function hash2(x, y, seed = 0) {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = h ^ (h >>> 16);
  return (h >>> 0) / 4294967296;
}

const smooth = (t) => t * t * (3 - 2 * t);

/**
 * Bruit de valeur lissé. `cell` = taille d'une maille en pixels, `px`,`py` = période en pixels
 * (multiple de `cell`) pour boucler ; 0 = pas de bouclage. Retourne [0,1).
 */
export function valueNoise(x, y, cell, seed = 0, px = 0, py = 0) {
  const gx = x / cell, gy = y / cell;
  const x0 = Math.floor(gx), y0 = Math.floor(gy);
  const fx = smooth(gx - x0), fy = smooth(gy - y0);
  const nx = px ? Math.max(1, Math.round(px / cell)) : 0;
  const ny = py ? Math.max(1, Math.round(py / cell)) : 0;
  const w = (v, n) => (n ? ((v % n) + n) % n : v);
  const a = hash2(w(x0, nx), w(y0, ny), seed);
  const b = hash2(w(x0 + 1, nx), w(y0, ny), seed);
  const c = hash2(w(x0, nx), w(y0 + 1, ny), seed);
  const d = hash2(w(x0 + 1, nx), w(y0 + 1, ny), seed);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

/** Mouvement brownien fractionnaire (somme d'octaves de bruit de valeur), [0,1). */
export function fbm(x, y, cell, octaves, seed = 0, px = 0, py = 0) {
  let sum = 0, amp = 0.5, norm = 0, c = cell;
  for (let o = 0; o < octaves; o++) {
    sum += amp * valueNoise(x, y, c, seed + o * 101, px, py);
    norm += amp;
    amp *= 0.5;
    c = Math.max(1, c / 2);
  }
  return sum / norm;
}

/** Crête fine (utile pour fissures, fibres) : 1 au centre d'une ligne de passage par 0.5, 0 loin. */
export function ridge(n, width) {
  return Math.max(0, 1 - Math.abs(n - 0.5) / width);
}

/**
 * Bruit fbm périodique sur une cellule W×H : `cx`,`cy` = taille (px) de la maille de base sur chaque axe
 * (anisotrope : bois, cheveux, plis). La grille boucle exactement sur W×H, donc raccord parfait des tuiles voisines.
 */
export function tnoise(x, y, W, H, cx, cy, oct, seed = 0) {
  let nx = Math.max(1, Math.round(W / cx)), ny = Math.max(1, Math.round(H / cy));
  let sum = 0, amp = 0.5, norm = 0;
  for (let o = 0; o < oct; o++) {
    const cw = W / nx, ch = H / ny;
    const gx = x / cw, gy = y / ch;
    const x0 = Math.floor(gx), y0 = Math.floor(gy);
    const fx = smooth(gx - x0), fy = smooth(gy - y0);
    const ax = ((x0 % nx) + nx) % nx, bx = (ax + 1) % nx, ay = ((y0 % ny) + ny) % ny, by = (ay + 1) % ny;
    const s = seed + o * 101;
    const a = hash2(ax, ay, s), b = hash2(bx, ay, s), c = hash2(ax, by, s), d = hash2(bx, by, s);
    sum += amp * (a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy);
    norm += amp;
    amp *= 0.5;
    nx *= 2; ny *= 2;
  }
  return sum / norm;
}
