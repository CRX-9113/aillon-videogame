// Upscale « intelligent » de grilles de lettres (palette indexée) : EPX/Scale2x, Scale3x (AdvMAME) et Scale4x = 2×2x.
// On travaille sur des indices (égalité exacte), jamais sur des couleurs : aucune couleur nouvelle n'apparaît,
// seules les diagonales sont lissées. `wrap` = les bords de la tuile se répondent (sols qui se raccordent).

export function gridFromStrings(rows) {
  const h = rows.length, w = rows[0].length;
  const g = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) g[y * w + x] = rows[y].charCodeAt(x);
  return { w, h, g };
}

function sampler(src, wrap) {
  const { w, h, g } = src;
  return (x, y) => {
    if (wrap) { x = (x + w) % w; y = (y + h) % h; } else { x = Math.min(w - 1, Math.max(0, x)); y = Math.min(h - 1, Math.max(0, y)); }
    return g[y * w + x];
  };
}

export function nearest(src, k) {
  const { w, h, g } = src, W = w * k, H = h * k, out = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) out[y * W + x] = g[((y / k) | 0) * w + ((x / k) | 0)];
  return { w: W, h: H, g: out };
}

export function scale2x(src, wrap = false) {
  const { w, h } = src, at = sampler(src, wrap), W = w * 2, out = new Uint8Array(W * h * 2);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const P = at(x, y), A = at(x, y - 1), B = at(x + 1, y), C = at(x - 1, y), D = at(x, y + 1);
    let p1 = P, p2 = P, p3 = P, p4 = P;
    if (C === A && C !== D && A !== B) p1 = A;
    if (A === B && A !== C && B !== D) p2 = B;
    if (D === C && D !== B && C !== A) p3 = C;
    if (B === D && B !== A && D !== C) p4 = D;
    const o = y * 2 * W + x * 2;
    out[o] = p1; out[o + 1] = p2; out[o + W] = p3; out[o + W + 1] = p4;
  }
  return { w: W, h: h * 2, g: out };
}

export function scale3x(src, wrap = false) {
  const { w, h } = src, at = sampler(src, wrap), W = w * 3, out = new Uint8Array(W * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const A = at(x - 1, y - 1), B = at(x, y - 1), C = at(x + 1, y - 1);
    const D = at(x - 1, y), E = at(x, y), F = at(x + 1, y);
    const G = at(x - 1, y + 1), H = at(x, y + 1), I = at(x + 1, y + 1);
    let e = [E, E, E, E, E, E, E, E, E];
    if (B !== H && D !== F) {
      e[0] = D === B ? D : E;
      e[1] = (D === B && E !== C) || (B === F && E !== A) ? B : E;
      e[2] = B === F ? F : E;
      e[3] = (D === B && E !== G) || (D === H && E !== A) ? D : E;
      e[5] = (B === F && E !== I) || (H === F && E !== C) ? F : E;
      e[6] = D === H ? D : E;
      e[7] = (D === H && E !== I) || (H === F && E !== G) ? H : E;
      e[8] = H === F ? F : E;
    }
    const o = y * 3 * W + x * 3;
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) out[o + j * W + i] = e[j * 3 + i];
  }
  return { w: W, h: h * 3, g: out };
}

/** k ∈ {1,2,3,4} ; mode 'nearest' = pixels carrés (référence). */
export function upscale(src, k, mode, wrap) {
  if (k === 1) return src;
  if (mode === 'nearest') return nearest(src, k);
  if (k === 2) return scale2x(src, wrap);
  if (k === 3) return scale3x(src, wrap);
  if (k === 4) return scale2x(scale2x(src, wrap), wrap);
  throw new Error('facteur non géré : ' + k);
}
