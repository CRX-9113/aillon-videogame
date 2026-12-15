// Cuisson d'une cellule (tuile ou frame de sprite) : upscale -> matériaux -> hauteur -> fausses normales
// -> lumière directionnelle haut-gauche -> ombrage régional -> contours colorés -> liseré -> ombre de contact.
// Tout se fait hors ligne sur Float32Array ; le résultat est un RGBA qui part dans un atlas PNG.
import { gridFromStrings, upscale } from './upscale.js';
import { MAT_ID, MAT_PROPS, evalTexture } from './materials.js';
import { hex } from './palette.js';

export const LIGHT = (() => { const v = [-0.55, -0.6, 0.58], n = Math.hypot(...v); return v.map((a) => a / n); })();
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smoothstep = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const OUTLINE = hex('#2a1f2d');

/** Flou boîte séparable (r px), optionnel bouclage. `ids` restreint la moyenne aux voisins de même id. */
function boxBlur(a, W, H, r, wrap, ids) {
  if (r < 1) return a;
  const tmp = new Float32Array(a.length), out = new Float32Array(a.length);
  const pass = (src, dst, horizontal) => {
    const len = horizontal ? W : H;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, id = ids ? ids[i] : 0;
      let s = 0, n = 0;
      for (let k = -r; k <= r; k++) {
        let p = (horizontal ? x : y) + k;
        if (p < 0 || p >= len) { if (!wrap) continue; p = ((p % len) + len) % len; }
        const j = horizontal ? y * W + p : p * W + x;
        if (ids && ids[j] !== id) continue;
        s += src[j]; n++;
      }
      dst[i] = n ? s / n : src[i];
    }
  };
  pass(a, tmp, true); pass(tmp, out, false);
  return out;
}

/** Remplace chaque pixel isolé (≤1 voisin identique en 4-connexité) par la lettre majoritaire de ses 8 voisins. */
function despeckle(src) {
  const { w, h, g } = src, out = g.slice(), at = (x, y) => g[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = g[y * w + x];
    if (c === 46 || c === 111) continue;
    let same = 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (at(x + dx, y + dy) === c) same++;
    if (same > 1) continue;
    const votes = new Map();
    for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { if (!j && !k) continue; const n = at(x + k, y + j); if (n !== 46 && n !== 111 && n !== c) votes.set(n, (votes.get(n) ?? 0) + 1); }
    let best = c, bn = 0; for (const [n, v] of votes) if (v > bn) { best = n; bn = v; }
    out[y * w + x] = best;
  }
  return { w, h, g: out };
}

/** Longueur de la série de clés identiques qui précède chaque pixel dans le sens (dx,dy). */
function runLen(key, W, H, dx, dy, wrap, open) {
  const run = new Uint16Array(W * H);
  const passes = wrap ? 2 : 1;
  const xs = dx > 0 ? [...Array(W).keys()] : dx < 0 ? [...Array(W).keys()].reverse() : [...Array(W).keys()];
  const ys = dy > 0 ? [...Array(H).keys()] : dy < 0 ? [...Array(H).keys()].reverse() : [...Array(H).keys()];
  for (let p = 0; p < passes; p++) for (const y of ys) for (const x of xs) {
    let px = x - dx, py = y - dy;
    if (wrap) { px = (px + W) % W; py = (py + H) % H; } else if (px < 0 || py < 0 || px >= W || py >= H) { run[y * W + x] = open ? 900 : 0; continue; }
    const i = y * W + x, j = py * W + px;
    run[i] = key[i] === key[j] ? Math.min(run[j] + 1, 60000) : 0;
  }
  return run;
}

/**
 * o : { S, wrap, cfg, kind, matOf(ch,lx,ly), seed, orient, drape, knot, cracks, noRegion, margin, shadow }
 * Retourne { w, h, rgba:Uint8ClampedArray }.
 */
export function bakeCell(rows, palette, o) {
  const { S, cfg } = o;
  const src = gridFromStrings(rows);
  const grid = upscale(src, S, cfg.up, o.wrap);
  const gridH = o.despeckle ? upscale(despeckle(src), S, cfg.up, o.wrap) : grid; // grille « de relief » : sans pixels isolés (grain)
  const gh = gridH.g;
  const W = grid.w, H = grid.h, N = W * H, gg = grid.g;
  const rgb = Object.fromEntries(Object.entries(palette).map(([k, v]) => [k.charCodeAt(0), hex(v)]));
  const mat = new Uint8Array(N), key = new Uint16Array(N);
  const alphaBin = new Uint8Array(N), isOutline = new Uint8Array(N);
  const alb = new Float32Array(N * 3), h0 = new Float32Array(N), bump = new Float32Array(N), emis = new Float32Array(N);
  const lxy = (x, y) => [(x / S) | 0, (y / S) | 0];

  // 1. classification + albédo d'origine + hauteur de base
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, ch = String.fromCharCode(gg[i]);
    if (ch === '.') continue;
    const [lx, ly] = lxy(x, y);
    const m = MAT_ID[o.matOf(ch, lx, ly)];
    mat[i] = m; alphaBin[i] = 1;
    const c = rgb[gg[i]];
    alb[i * 3] = c[0]; alb[i * 3 + 1] = c[1]; alb[i * 3 + 2] = c[2];
    const ch2 = rgb[gh[i]] ?? c;
    const lum = (0.3 * ch2[0] + 0.59 * ch2[1] + 0.11 * ch2[2]) / 255;
    if (m === MAT_ID.outline) { isOutline[i] = 1; h0[i] = 0.04; }
    else h0[i] = 0.25 + cfg.hs * 0.6 * clamp((lum - 0.12) / 0.8, 0, 1);
    const P = MAT_PROPS[MATERIALS_NAME[m]];
    emis[i] = P.emissive ?? 0;
    const rl = MATERIALS_NAME[m] === 'wood' && (gh[i] === 120) ? 119 : gh[i]; // bois : les veines 'x' font partie de la planche, seul 'y' (joint) la sépare
    key[i] = (P.region === 'letter' ? rl : 0) + 256 * m;
    if (MATERIALS_NAME[m] === 'wood' && gh[i] === 121) h0[i] -= 0.10;
    if (m === MAT_ID.outline) key[i] = 65535;
  }

  // 2. régions : distance au bord, position relative dans la zone (ombrage régional + chanfrein)
  const open = o.kind === 'floor'; // bords de tuile « ouverts » : la tuile voisine prolonge la zone
  const up = runLen(key, W, H, 0, 1, o.wrap, open), dn = runLen(key, W, H, 0, -1, o.wrap, open);
  const lf = runLen(key, W, H, 1, 0, o.wrap, open), rt = runLen(key, W, H, -1, 0, o.wrap, open);
  const gradMul = new Float32Array(N).fill(1);
  const cham = cfg.chamfer * S;
  for (let i = 0; i < N; i++) {
    if (!alphaBin[i] || isOutline[i]) continue;
    const e = Math.min(up[i], dn[i], lf[i], rt[i]);
    if (cham > 0) h0[i] += cfg.chamferAmp * (mat[i] === MAT_ID.wood ? 0.3 : 1) * (smoothstep((e + 0.5) / cham) - 1);
    if (cfg.region > 0 && !o.noRegion) {
      const tv = (up[i] + 0.5) / (up[i] + dn[i] + 1), th = (lf[i] + 0.5) / (lf[i] + rt[i] + 1);
      const reg = ((0.5 - tv) * 0.2 + (0.5 - th) * 0.14) * cfg.region;
      // le centre d'une zone reste neutre, les bords haut-gauche s'éclairent, bas-droite s'assombrissent
      gradMul[i] = 1 + reg;
    }
  }

  // 3. textures : albédo, relief, teinte
  const T = { l: 0, h: 0, hue: 0 };
  const cx = { slab: o.slab, plank: o.plank, S, W, H, seed: o.seed, A: cfg.texA, quant: cfg.quant, paint: cfg.paint, orient: o.orient, drape: o.drape, knot: o.knot, cracks: o.cracks, ch: '', lx: 0, ly: 0 };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (!alphaBin[i] || isOutline[i]) continue;
    cx.ch = String.fromCharCode(gg[i]); cx.lx = (x / S) | 0; cx.ly = (y / S) | 0;
    evalTexture(MATERIALS_NAME[mat[i]], cx, x, y, T);
    const k = 1 + T.l;
    alb[i * 3] = clamp(alb[i * 3] * k * (1 + T.hue), 0, 255);
    alb[i * 3 + 1] = clamp(alb[i * 3 + 1] * k, 0, 255);
    alb[i * 3 + 2] = clamp(alb[i * 3 + 2] * k * (1 - T.hue), 0, 255);
    bump[i] = T.h * cfg.texH;
  }

  // 4. lissage régional de l'albédo (tissus, peau, enduit…) : adoucit les paliers de ton sans traverser les contours
  if (cfg.smooth > 0) {
    const ids = new Uint8Array(N);
    for (let i = 0; i < N; i++) ids[i] = MAT_PROPS[MATERIALS_NAME[mat[i]]].blur && !isOutline[i] ? mat[i] : 200 + (i % 50) + 1; // zones non lissées : id unique
    const r = Math.round(cfg.smooth * S);
    for (let ch = 0; ch < 3; ch++) {
      const plane = new Float32Array(N);
      for (let i = 0; i < N; i++) plane[i] = alb[i * 3 + ch];
      const bl = boxBlur(plane, W, H, r, o.wrap, ids);
      for (let i = 0; i < N; i++) if (ids[i] < 200) alb[i * 3 + ch] = bl[i];
    }
  }

  // 5. hauteur -> normales -> lumière
  let Hh = boxBlur(boxBlur(h0, W, H, Math.max(1, Math.round(cfg.bevel * S)), o.wrap), W, H, Math.max(1, Math.round(cfg.bevel * S * 0.7)), o.wrap);
  const Hf = new Float32Array(N);
  for (let i = 0; i < N; i++) Hf[i] = Hh[i] + bump[i];
  const big = boxBlur(boxBlur(Hf, W, H, Math.round(2.2 * S), o.wrap), W, H, Math.round(1.6 * S), o.wrap);
  const rgba = new Uint8ClampedArray(N * 4);
  const at = (a, x, y) => (o.wrap ? a[((y + H) % H) * W + ((x + W) % W)] : a[clamp(y, 0, H - 1) * W + clamp(x, 0, W - 1)]);
  const [Lx, Ly, Lz] = LIGHT, Hx = Lx, Hy = Ly, Hz = Lz + 1, Hn = Math.hypot(Hx, Hy, Hz);
  const K = cfg.normalK * S;
  const dRim = Math.max(1, Math.round(S * 0.8));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (!alphaBin[i]) continue;
    const m = mat[i], P = MAT_PROPS[MATERIALS_NAME[m]];
    const dx = (at(Hf, x + 1, y) - at(Hf, x - 1, y)) * 0.5 * K, dy = (at(Hf, x, y + 1) - at(Hf, x, y - 1)) * 0.5 * K;
    let nx = -dx, ny = -dy, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
    const shade = (nx * Lx + ny * Ly + nz * Lz) / Lz;
    let lit = 1 + cfg.relief * (shade - 1);
    const cav = Math.max(0, big[i] - Hf[i]);
    lit *= 1 - clamp(cav * cfg.cavity * 3.2, 0, 0.55);
    lit *= gradMul[i];
    // liseré : première zone claire sous un contour/vide situé en haut-gauche
    if (cfg.rim > 0 && !isOutline[i] && (o.kind === 'sprite' || o.kind === 'object')) {
      const a1 = x - dRim >= 0 && y - dRim >= 0 ? alphaBin[(y - dRim) * W + (x - dRim)] && !isOutline[(y - dRim) * W + (x - dRim)] : 0;
      if (!a1) lit += cfg.rim * (m === MAT_ID.metal || m === MAT_ID.gold || m === MAT_ID.mail ? 1.3 : 1);
    }
    if (P.emissive) lit = lit * (1 - P.emissive) + (1.08 + (cfg.glow ?? 0)) * P.emissive;
    const t = clamp((lit - 1) / 0.35, -1, 1), gr = cfg.grade;
    const wr = t > 0 ? 1 + 0.07 * t * gr : 1 - 0.10 * -t * gr, wg = t > 0 ? 1 + 0.015 * t * gr : 1 - 0.04 * -t * gr, wb = t > 0 ? 1 - 0.10 * t * gr : 1 + 0.15 * -t * gr;
    let r = alb[i * 3] * lit * wr, g = alb[i * 3 + 1] * lit * wg, b = alb[i * 3 + 2] * lit * wb;
    if (P.spec && cfg.spec > 0) {
      const hd = Math.max(0, (nx * Hx + ny * Hy + nz * Hz) / Hn);
      const sp = P.spec * cfg.spec * Math.pow(hd, P.pow * 2.2) * 255;
      r += sp; g += sp * 0.96; b += sp * 0.85;
    }
    rgba[i * 4] = r * cfg.exposure; rgba[i * 4 + 1] = g * cfg.exposure; rgba[i * 4 + 2] = b * cfg.exposure; rgba[i * 4 + 3] = 255;
  }

  // 6. contours : teintés par la couleur voisine (au lieu d'un noir uniforme)
  if (cfg.outline !== 'keep') {
    const rr = Math.max(1, Math.round(S * 1.1));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (!isOutline[i]) continue;
      let sr = 0, sg = 0, sb = 0, n = 0;
      for (let j = -rr; j <= rr; j++) for (let k = -rr; k <= rr; k++) {
        const xx = x + k, yy = y + j;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const ii = yy * W + xx;
        if (alphaBin[ii] && !isOutline[ii]) { sr += alb[ii * 3]; sg += alb[ii * 3 + 1]; sb += alb[ii * 3 + 2]; n++; }
      }
      let r = OUTLINE[0], g = OUTLINE[1], b = OUTLINE[2];
      if (n) { const k = cfg.outlineTint; r = r * (1 - k) + (sr / n) * 0.30 * k; g = g * (1 - k) + (sg / n) * 0.26 * k; b = b * (1 - k) + (sb / n) * 0.30 * k; }
      // les contours bas/droite restent plus profonds, ceux haut/gauche un peu plus ouverts (même éclairage que le reste)
      const hl = (x > 0 && !alphaBin[i - 1]) || (y > 0 && !alphaBin[i - W]) ? 1.15 : 1;
      rgba[i * 4] = r * hl; rgba[i * 4 + 1] = g * hl; rgba[i * 4 + 2] = b * hl;
    }
  } else {
    for (let i = 0; i < N; i++) if (isOutline[i]) { rgba[i * 4] = OUTLINE[0]; rgba[i * 4 + 1] = OUTLINE[1]; rgba[i * 4 + 2] = OUTLINE[2]; }
  }

  // 7. bord adouci (alpha) pour les objets : supprime l'escalier résiduel des diagonales
  if (cfg.aa && o.kind !== 'floor') {
    const a = new Float32Array(N);
    for (let i = 0; i < N; i++) a[i] = alphaBin[i];
    const bl = boxBlur(a, W, H, 1, false);
    for (let i = 0; i < N; i++) if (alphaBin[i]) rgba[i * 4 + 3] = 255 * (0.45 + 0.55 * clamp((bl[i] - 0.3) / 0.6, 0, 1));
  }

  // 8. ombre de contact (ellipse floue sous les pieds) composée sous le sprite
  if (o.shadow) {
    const { cx: ex, cy: ey, rx, ry, alpha, dx: sdx } = o.shadow;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const u = (x / S - ex) / rx, v = (y / S - ey) / ry, d = Math.hypot(u, v);
      const sa = alpha * (1 - smoothstep((d - 0.35) / 0.65));
      if (sa <= 0.002) continue;
      const a = rgba[i * 4 + 3] / 255, oa = a + sa * (1 - a);
      const sc = [26, 18, 40];
      for (let c = 0; c < 3; c++) rgba[i * 4 + c] = (rgba[i * 4 + c] * a + sc[c] * sa * (1 - a)) / oa;
      rgba[i * 4 + 3] = oa * 255;
    }
  }
  return { w: W, h: H, rgba };
}

const MATERIALS_NAME = Object.keys(MAT_ID).sort((a, b) => MAT_ID[a] - MAT_ID[b]);
