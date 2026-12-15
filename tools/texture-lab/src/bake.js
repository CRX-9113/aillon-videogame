// Configuration des 5 variantes + cuisson des atlas (tuiles et sprites). Rien de ceci ne tourne au runtime du jeu :
// c'est l'outil qui produirait les PNG finaux (ici on garde les atlas en canvas pour les mesurer et les afficher).
import { readLetters } from './palette.js';
import { hash2 } from './noise.js';
import { bakeCell } from './shade.js';
import { tileMaterial, SPRITE_MATERIAL } from './materials.js';

const BASE = {
  up: 'epx', quant: false, texA: 0, texH: 0, paint: 0, smooth: 0, region: 0, chamfer: 0, chamferAmp: 0.4, bevel: 0.5,
  normalK: 1, exposure: 0.99, hs: 0.4, relief: 0, cavity: 0, rim: 0, grade: 0, spec: 0, outline: 'keep', outlineTint: 0.5, aa: false, glow: 0,
  cracks: false, knots: false, variants: 1,
  overlay: null, // { O: échelle du calque d'ombres, ao, shadow, light, tilt }
};

export const VARIANTS = {
  0: { ...BASE, id: 0, S: 1, label: 'Actuel 16 px', short: 'v0-actuel', raw: true },
  1: { ...BASE, id: 1, S: 2, label: 'V1 ×2 net', short: 'v1-x2-net', up: 'epx', hs: 0.3, quant: true, texA: 0.9, relief: 0.4, bevel: 0.45, normalK: 1.4, chamfer: 0.8, chamferAmp: 0.35, cavity: 0.3, rim: 0.2, grade: 0.4, outline: 'tint', outlineTint: 0.3, variants: 1 },
  2: { ...BASE, id: 2, S: 3, label: 'V2 ×3 ombré lisse', short: 'v2-x3-ombre', up: 'epx', exposure: 0.97, hs: 0.2, texA: 0.3, texH: 0.4, smooth: 0.7, region: 1, chamfer: 0.7, chamferAmp: 0.25, bevel: 0.7, normalK: 1.6, relief: 0.9, cavity: 0.6, rim: 0.5, grade: 0.9, spec: 0.5, outline: 'tint', outlineTint: 0.55, aa: true, variants: 2, overlay: { O: 1, ao: 0.5, shadow: 0.45 } },
  3: { ...BASE, id: 3, S: 4, label: 'V3 ×4 peint', short: 'v3-x4-peint', up: 'epx', exposure: 0.94, hs: 0.3, texA: 1.3, texH: 0.9, paint: 1, smooth: 0.5, region: 0.6, chamfer: 0.8, chamferAmp: 0.3, bevel: 0.6, normalK: 1.3, relief: 0.75, cavity: 0.5, rim: 0.7, grade: 1.3, spec: 0.6, outline: 'tint', outlineTint: 0.75, aa: true, cracks: true, knots: true, variants: 4, overlay: { O: 2, ao: 0.6, shadow: 0.5, paint: true, patina: 0.9 } },
  4: { ...BASE, id: 4, S: 2, label: 'V4 ×2 relief cuit', short: 'v4-x2-relief', up: 'epx', hs: 0.4, texA: 0.15, texH: 1.2, relief: 1.0, chamfer: 1.0, chamferAmp: 0.4, bevel: 0.6, normalK: 1.4, cavity: 0.9, rim: 0.15, spec: 0.3, outline: 'keep', cracks: true, variants: 3, overlay: { O: 2, ao: 0, shadow: 0.6, hard: true } },
  5: { ...BASE, id: 5, S: 3, label: 'V5 ×3 HD-2D hybride', short: 'v5-x3-hd2d', up: 'epx', exposure: 0.94, hs: 0.3, texA: 1, texH: 1.1, smooth: 0.35, region: 0.55, chamfer: 0.8, chamferAmp: 0.3, bevel: 0.65, normalK: 1.7, relief: 1, cavity: 0.8, rim: 0.7, grade: 1, spec: 0.8, outline: 'tint', outlineTint: 0.6, aa: true, cracks: true, knots: true, variants: 4, overlay: { O: 2, ao: 0.8, shadow: 0.55, light: true, tilt: true, patina: 0.7 } },
};

/** Tuiles pleine case (sol, mur, tapis) vs objets à fond transparent. */
const isFloorLike = (n) => /^(floor|rug|wall)/.test(n);
const WRAP_TILES = new Set(['floor_stone_a', 'floor_stone_b', 'floor_wood', 'rug_center']);
/** Tuiles dont on cuit plusieurs variantes pour casser la répétition du motif. */
export const VARIANT_TILES = ['floor_stone_a', 'floor_stone_b', 'floor_wood', 'wall_top', 'wall_face', 'rug_center'];

function putImageData(ctx, cell, x, y) {
  ctx.putImageData(new ImageData(cell.rgba, cell.w, cell.h), x, y);
}

const strHash = (s) => { let h = 7; for (const c of s) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0; return h; };

/** Atlas de tuiles : feuille d'origine (8×4 tuiles) + rangées de variantes. Retourne { canvas, S, rect(name, v) }. */
export function bakeTileAtlas(img, spec, V) {
  const names = spec.tiles.flat();
  const nVar = V.variants;
  const S = V.S, T = 16 * S;
  const canvas = document.createElement('canvas');
  canvas.width = 128 * S; canvas.height = (64 + 16 * (nVar - 1)) * S;
  const ctx = canvas.getContext('2d');
  const rect = (name, v = 0) => {
    const i = names.indexOf(name);
    if (v === 0 || !VARIANT_TILES.includes(name)) return { x: (i % 8) * T, y: Math.floor(i / 8) * T };
    return { x: VARIANT_TILES.indexOf(name) * T, y: (4 + v - 1) * T };
  };
  if (V.raw) { ctx.drawImage(img, 0, 0); return { canvas, S, rect, nVar: 1, names }; }
  const bake = (name, v) => {
    const i = names.indexOf(name);
    const rows = readLetters(img, spec.palette, (i % 8) * 16, Math.floor(i / 8) * 16, 16, 16);
    const wood = name === 'floor_wood';
    const seed = strHash(name) + v * 7919;
    const o = {
      S, cfg: V, kind: isFloorLike(name) ? 'floor' : 'object', wrap: WRAP_TILES.has(name), seed,
      matOf: (ch) => tileMaterial(name, ch), orient: name === 'door' ? 'v' : 'h',
      noRegion: !/^floor_(stone|wood)/.test(name), despeckle: /^(floor|rug|wall)/.test(name), slab: name.startsWith('floor_stone') ? 8 : 0, plank: wood, cracks: V.cracks && v % 2 === 1 && name.startsWith('floor_stone'),
      knot: V.knots && wood && v > 0 ? [hash2(v, 1, 3) * 16, 1 + 4 * Math.floor(hash2(v, 2, 3) * 4)] : null,
    };
    return bakeCell(rows, spec.palette, o);
  };
  names.forEach((n, i) => putImageData(ctx, bake(n, 0), (i % 8) * T, Math.floor(i / 8) * T));
  for (let v = 1; v < nVar; v++) VARIANT_TILES.forEach((n, k) => putImageData(ctx, bake(n, v), k * T, (4 + v - 1) * T));
  return { canvas, S, rect, nVar, names };
}

const MARGIN = 2; // marge logique autour du sprite : liseré, ombre de contact

/** Planche de sprites : 8 frames de (16+2·marge)² logiques. Retourne { canvas, S, m, cell }. */
export function bakeSpriteSheet(img, spec, V, id) {
  const S = V.S, m = V.raw ? 0 : MARGIN, cellL = 16 + 2 * m, cell = cellL * S;
  const canvas = document.createElement('canvas');
  canvas.width = 8 * cell; canvas.height = cell;
  const ctx = canvas.getContext('2d');
  if (V.raw) { ctx.drawImage(img, 0, 0); return { canvas, S, m, cell }; }
  const pad = '.'.repeat(cellL);
  for (let f = 0; f < 8; f++) {
    const rows = readLetters(img, spec.palette, f * 16, 0, 16, 16);
    const padded = [...Array(m).fill(pad), ...rows.map((r) => '.'.repeat(m) + r + '.'.repeat(m)), ...Array(m).fill(pad)];
    const mat = SPRITE_MATERIAL[id];
    const cell_ = bakeCell(padded, spec.palette, {
      S, cfg: V, kind: 'sprite', wrap: false, seed: strHash(id), noRegion: false, drape: true,
      matOf: (ch, lx, ly) => mat(ch, ly - m),
      shadow: { cx: m + 8.6, cy: m + 15.5, rx: 6.4, ry: 1.9, alpha: V.id === 4 ? 0.32 : 0.42 },
    });
    putImageData(ctx, cell_, f * cell, 0);
  }
  return { canvas, S, m, cell };
}

export const pngBytes = (canvas) => new Promise((res) => canvas.toBlob((b) => res(b.size), 'image/png'));
