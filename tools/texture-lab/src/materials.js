// Synthèse de matériaux procéduraux. Chaque pixel est classé dans un matériau (d'après sa lettre de palette,
// la tuile ou le sprite et la zone) ; le matériau ajoute au pixel d'origine :
//   T.l   variation de luminosité (additive, ~±0.1)  -> « albédo » (grain, veines, trame…)
//   T.h   relief (hauteur ajoutée)                    -> « normales » -> lumière cuite
//   T.hue décalage chaud/froid                        -> variation de teinte (peint)
// Tout est guidé par la couleur d'origine : on module, on ne remplace pas.
import { hash2, tnoise, ridge } from './noise.js';

export const MATERIALS = [
  'none', 'outline', 'stone', 'wood', 'wool', 'plaster', 'paper', 'cloth', 'linen', 'leather',
  'gold', 'metal', 'mail', 'skin', 'hair', 'glass', 'fire', 'water',
];
export const MAT_ID = Object.fromEntries(MATERIALS.map((m, i) => [m, i]));

/** Propriétés par matériau : region = découpage des zones d'ombrage ; blur = lissage de l'albédo ; spec = brillance. */
export const MAT_PROPS = {
  none: {}, outline: {},
  stone: { region: 'letter', blur: false, spec: 0.02, pow: 8 },
  wood: { region: 'letter', blur: false, spec: 0.05, pow: 10 },
  wool: { region: 'material', blur: true, spec: 0, pow: 1 },
  plaster: { region: 'material', blur: true, spec: 0, pow: 1 },
  paper: { region: 'material', blur: true, spec: 0, pow: 1 },
  cloth: { region: 'material', blur: true, spec: 0.03, pow: 6 },
  linen: { region: 'material', blur: true, spec: 0, pow: 1 },
  leather: { region: 'material', blur: true, spec: 0.12, pow: 14 },
  gold: { region: 'letter', blur: false, spec: 0.55, pow: 18 },
  metal: { region: 'letter', blur: false, spec: 0.4, pow: 16 },
  mail: { region: 'material', blur: false, spec: 0.35, pow: 14 },
  skin: { region: 'material', blur: true, spec: 0.04, pow: 8 },
  hair: { region: 'material', blur: false, spec: 0.12, pow: 12 },
  glass: { region: 'letter', blur: true, spec: 0.3, pow: 10, emissive: 0.35 },
  fire: { region: 'material', blur: true, spec: 0, pow: 1, emissive: 1 },
  water: { region: 'material', blur: true, spec: 0.3, pow: 12 },
};

const gN = (c, x, y, cellX, cellY, oct, off) => tnoise(x, y, c.W, c.H, cellX * c.S, cellY * c.S, oct, c.seed + off);

/** Tables lettre -> matériau pour les feuilles de tuiles « interieurs ». */
export function tileMaterial(tile, ch) {
  if (ch === '.') return 'none';
  if (ch === 'o') return 'outline';
  if (tile === 'window' && 'bgraec'.includes(ch)) return 'glass';
  if (tile === 'fireplace' && 'gearR'.includes(ch)) return 'fire';
  if (tile === 'shelf' && 'rbRgpq'.includes(ch)) return ch === 'g' ? 'gold' : ch === 'p' || ch === 'q' ? 'paper' : 'leather';
  if (tile === 'desk' && (ch === 'p' || ch === 'q')) return 'paper';
  if ((tile === 'bed_head' || tile === 'bed_foot') && 'pq'.includes(ch)) return 'linen';
  if ((tile === 'candelabra') && 'smdp'.includes(ch)) return 'metal';
  if (tile === 'chest' && ch === 'g') return 'gold';
  if (tile.startsWith('rug') || tile === 'chair' || tile.startsWith('bed')) {
    if (ch === 'g') return 'gold';
    if (ch === 'r' || ch === 'R') return 'wool';
  }
  if ('smd'.includes(ch)) return 'stone';
  if ('wxy'.includes(ch)) return 'wood';
  if ('rR'.includes(ch)) return 'wool';
  if ('pq'.includes(ch)) return 'plaster';
  if (ch === 'g') return 'gold';
  if (ch === 'e') return 'fire';
  if ('ac'.includes(ch)) return 'water';
  if (ch === 'b') return 'cloth';
  return 'stone';
}

/** Tables par sprite ; `row` = ligne logique (0..15) pour distinguer cheveux et mailles chez Hugues. */
export const SPRITE_MATERIAL = {
  guilhem_d_ussel(ch) {
    return { o: 'outline', b: 'cloth', d: 'cloth', l: 'cloth', c: 'linen', t: 'leather', w: 'wood', W: 'wood', m: 'metal', h: 'hair', s: 'skin', S: 'skin' }[ch] ?? 'none';
  },
  hugues_de_fer(ch, row) {
    if (ch === 'o') return 'outline';
    if ('aGL'.includes(ch)) return row <= 6 ? 'hair' : 'mail';
    if (ch === 'g') return 'mail';
    return { r: 'wool', R: 'wool', t: 'leather', y: 'gold', s: 'skin', S: 'skin', f: 'linen' }[ch] ?? 'none';
  },
};

const quantHash = (c, k) => hash2(c.lx, c.ly, c.seed + k);

const TEX = {
  none() {}, outline() {},
  stone(c, x, y, T) {
    const A = c.A;
    const slab = c.slab ? (hash2(Math.floor(c.lx / c.slab), Math.floor(c.ly / c.slab), c.seed + 3) - 0.5) : 0; // chaque dalle a sa propre teinte
    if (c.quant) {
      const n = quantHash(c, 1);
      T.l = ((n - 0.5) * 0.06 + slab * 0.08 + (n > 0.94 ? 0.04 : 0) - (n < 0.05 ? 0.05 : 0)) * A;
      return;
    }
    const n1 = gN(c, x, y, 3, 3, 2, 1), g = gN(c, x, y, 0.5, 0.5, 1, 2);
    let l = (n1 - 0.5) * 0.16 + (g - 0.5) * 0.12, h = (n1 - 0.5) * 0.07 + (g - 0.5) * 0.06;
    const sp = hash2(x, y, c.seed + 7);
    if (sp > 0.99) { l -= 0.15; h -= 0.05; } else if (sp < 0.004) l += 0.08;
    if (c.cracks && c.ch === 's') {
      const m = gN(c, x, y, 8, 8, 2, 5);
      if (m > 0.56) { const r = ridge(gN(c, x, y, 4, 4, 2, 6), 0.02); l -= r * 0.4; h -= r * 0.1; }
    }
    if (c.paint) l += ((gN(c, x, y, 2.5, 0.8, 1, 11) + gN(c, x, y, 0.8, 2.5, 1, 12)) * 0.5 - 0.5) * 0.14 * c.paint;
    T.l = (l + slab * 0.22) * A; T.h = h; T.hue = (gN(c, x, y, 6, 6, 1, 13) - 0.5) * 0.10 * c.paint + slab * 0.05;
  },
  wood(c, x, y, T) {
    const A = c.A, v = c.orient === 'v';
    const pk = c.plank ? hash2(Math.floor((c.lx + 5 * (c.ly >> 2)) / 7), c.ly >> 2, c.seed + 5) - 0.5 : 0; // chaque planche a sa teinte
    if (c.quant) {
      const n = quantHash(c, 2);
      T.l = ((n - 0.5) * 0.07 + pk * 0.1 + (c.orient === 'v' ? (c.lx & 1 ? 0.01 : -0.01) : (c.ly & 1 ? 0.01 : -0.01))) * A;
      return;
    }
    const ax = v ? 0.5 : 12, ay = v ? 12 : 0.5;
    const s = gN(c, x, y, ax, ay, 2, 21), s2 = gN(c, x, y, v ? 0.25 : 6, v ? 6 : 0.25, 1, 22);
    const u = v ? x : y;
    const ring = Math.sin((u / (c.S * 1.3)) * Math.PI + s * 7) * 0.5;
    let l = (s - 0.5) * 0.26 + (s2 - 0.5) * 0.12 + ring * 0.05, h = (s - 0.5) * 0.06 + (s2 - 0.5) * 0.04;
    if (c.knot) { // un nœud elliptique par variante
      const kx = c.knot[0] * c.S, ky = c.knot[1] * c.S;
      const dx = (x - kx) / (v ? 1.2 : 3.2), dy = (y - ky) / (v ? 3.2 : 1.2);
      const d = Math.hypot(dx, dy) / c.S;
      if (d < 1.6) { const r = Math.sin(d * 5.5) * 0.5 + 0.5; l -= (1.6 - d) * 0.18 * (0.5 + r); h -= (1.6 - d) * 0.03; }
    }
    if (c.paint) l += ((gN(c, x, y, v ? 1 : 3, v ? 3 : 1, 1, 23)) - 0.5) * 0.12 * c.paint;
    T.l = (l + pk * 0.2) * A; T.h = h; T.hue = (gN(c, x, y, 5, 5, 1, 24) - 0.5) * 0.10 * c.paint;
  },
  wool(c, x, y, T) {
    const A = c.A;
    if (c.quant) {
      const t = ((c.lx + c.ly) & 1) ? 0.02 : -0.02, n = quantHash(c, 3);
      T.l = (t + (n - 0.5) * 0.04) * A; return;
    }
    const q = Math.max(1, Math.round(c.S / 2));
    const wx = Math.floor(x / q), wy = Math.floor(y / q);
    const weave = ((wx + wy) & 1) ? 1 : -1, twill = (((wx + 2 * wy) % 4) < 2) ? 1 : -1;
    const fuzz = hash2(x, y, c.seed + 31) - 0.5;
    const wear = gN(c, x, y, 5, 5, 2, 32);
    T.l = (weave * 0.012 + twill * 0.01 + fuzz * 0.06 + (wear - 0.5) * 0.12 + (c.paint ? (gN(c, x, y, 2, 0.9, 1, 33) - 0.5) * 0.12 * c.paint : 0)) * A;
    T.h = weave * 0.008 + twill * 0.005 + fuzz * 0.02;
    T.hue = (wear - 0.5) * 0.08 * c.paint;
  },
  plaster(c, x, y, T) {
    const A = c.A;
    if (c.quant) { const n = quantHash(c, 4); T.l = ((n - 0.5) * 0.04 + (n > 0.96 ? -0.05 : 0)) * A; return; }
    const m = gN(c, x, y, 6, 6, 3, 41), g = hash2(x, y, c.seed + 42) - 0.5, g2 = gN(c, x, y, 0.7, 0.7, 1, 43);
    let l = (m - 0.5) * 0.14 + g * 0.06 + (g2 - 0.5) * 0.06, h = (m - 0.5) * 0.06 + g * 0.03;
    if (hash2(x, y, c.seed + 44) > 0.995) { l -= 0.1; h -= 0.04; }
    if (c.paint) l += (gN(c, x, y, 3, 1, 1, 45) - 0.5) * 0.1 * c.paint;
    T.l = l * A; T.h = h; T.hue = (m - 0.5) * 0.08 * c.paint;
  },
  paper(c, x, y, T) {
    const g = gN(c, x, y, 0.6, 0.6, 2, 51) - 0.5;
    T.l = g * 0.1 * c.A; T.h = g * 0.02;
  },
  cloth(c, x, y, T) {
    const A = c.A;
    if (c.quant) { const n = quantHash(c, 6); T.l = (n - 0.5) * 0.05 * A; return; }
    const fold = c.drape ? gN(c, x, y, 2.5, 8, 2, 61) : gN(c, x, y, 4, 4, 2, 61);
    const wv = (((Math.floor(x / (c.S * 0.5)) + Math.floor(y / (c.S * 0.5))) & 1) ? 1 : -1) * 0.006;
    const fz = hash2(x, y, c.seed + 62) - 0.5;
    T.l = ((fold - 0.5) * 0.2 + wv + fz * 0.05 + (c.paint ? (gN(c, x, y, 1.5, 0.8, 1, 63) - 0.5) * 0.12 * c.paint : 0)) * A;
    T.h = (fold - 0.5) * 0.12 + wv * 0.5;
    T.hue = (fold - 0.5) * 0.06 * c.paint;
  },
  linen(c, x, y, T) {
    const f = gN(c, x, y, 0.8, 0.8, 2, 71) - 0.5, w = (((Math.floor(x / c.S) + Math.floor(y / c.S)) & 1) ? 1 : -1) * 0.012;
    T.l = (f * 0.08 + w) * c.A; T.h = f * 0.02;
  },
  leather(c, x, y, T) {
    if (c.quant) { T.l = (quantHash(c, 8) - 0.5) * 0.05 * c.A; return; }
    const p = hash2(x, y, c.seed + 81) - 0.5, s = gN(c, x, y, 1.6, 1.6, 2, 82);
    T.l = (p * 0.08 + (s - 0.5) * 0.14) * c.A; T.h = p * 0.03 + (s - 0.5) * 0.06;
  },
  gold(c, x, y, T) {
    const sh = Math.sin((x + y) / (c.S * 1.6) + gN(c, x, y, 3, 3, 1, 91) * 3) * 0.12;
    T.l = (sh + (hash2(x, y, c.seed + 92) > 0.992 ? 0.25 : 0)) * c.A; T.h = sh * 0.1;
  },
  metal(c, x, y, T) {
    const b = gN(c, x, y, 7, 0.6, 2, 101) - 0.5, sh = Math.sin((x + y) / (c.S * 2)) * 0.08;
    T.l = (b * 0.2 + sh) * c.A; T.h = b * 0.03;
  },
  mail(c, x, y, T) { // anneaux décalés : chaque rangée d'anneaux est décalée d'un demi-anneau
    const P = Math.max(2, c.S), row = Math.floor(y / P), off = row & 1 ? P / 2 : 0;
    const fx = ((x + off) % P) - P / 2 + 0.5, fy = (y % P) - P / 2 + 0.5;
    const r = Math.hypot(fx, fy) / (P / 2);
    const ring = Math.exp(-((r - 0.62) ** 2) / 0.05), hole = Math.exp(-(r * r) / 0.12);
    const lit = (-fx - fy) / P; // arête haut-gauche de l'anneau plus claire
    T.l = (ring * (0.14 + lit * 0.5) - hole * 0.22) * c.A;
    T.h = ring * 0.10 - hole * 0.12;
  },
  skin(c, x, y, T) {
    const f = gN(c, x, y, 3, 3, 2, 111) - 0.5;
    T.l = (f * 0.06 + (c.S >= 3 ? (hash2(x, y, c.seed + 112) - 0.5) * 0.02 : 0)) * c.A; T.h = f * 0.01;
    T.hue = f * 0.05 * c.paint;
  },
  hair(c, x, y, T) {
    const s = gN(c, x, y, 0.7, 3, 2, 121) - 0.5;
    T.l = s * 0.34 * c.A; T.h = s * 0.05;
  },
  glass(c, x, y, T) {
    const g = Math.sin((x - y) / (c.S * 3)) * 0.06 + (gN(c, x, y, 3, 3, 1, 131) - 0.5) * 0.16;
    T.l = 0.10 + g * c.A; T.h = g * 0.02;
  },
  fire(c, x, y, T) {
    const f = gN(c, x, y, 2, 3, 2, 141) - 0.5;
    T.l = f * 0.3 * c.A; T.h = 0;
  },
  water(c, x, y, T) { T.l = (gN(c, x, y, 3, 1.5, 2, 151) - 0.5) * 0.2 * c.A; T.h = T.l * 0.1; },
};

export function evalTexture(mat, c, x, y, T) {
  T.l = 0; T.h = 0; T.hue = 0;
  TEX[mat](c, x, y, T);
}
