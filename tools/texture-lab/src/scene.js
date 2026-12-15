// Composition de la salle (même règles que app/src/render/world-renderer.ts : calques `feuille:tuile+feuille:tuile`,
// PNJ et héros triés par ordonnée) + calques de lumière cuits (AO, ombres portées, bloom, tilt-shift) pour V2-V5.
import { VARIANT_TILES } from './bake.js';
import { hash2, fbm } from './noise.js';

export const LOGICAL_W = 320, LOGICAL_H = 240, TILE = 16;
const LAYER_RE = /^[a-z_]+:[a-z_0-9]+(\+[a-z_]+:[a-z_0-9]+)*$/;

/** Découpe la légende en { layers:[nomsDeTuiles], flags } (clé `couche[+couche][|flag…]`). */
export function parseLevel(json) {
  const legend = {};
  for (const [k, v] of Object.entries(json.legend)) {
    const parts = v.split('|');
    const layerPart = parts.find((p) => LAYER_RE.test(p));
    legend[k] = { layers: layerPart ? layerPart.split('+').map((l) => l.split(':')[1]) : [], flags: parts.filter((p) => p !== layerPart) };
  }
  const floor = json.floors[0];
  return { legend, rows: floor.tiles, npcs: floor.npcs, chests: floor.chests, w: floor.tiles[0].length, h: floor.tiles.length };
}

const FACING_ROW = { down: 0, up: 1, left: 2, right: 3 };
/** Acteurs de la scène : PNJ du JSON + Guilhem posé à côté pour le gros plan. */
export function sceneActors(level) {
  const actors = level.npcs.map((n) => ({ sprite: n.sprite, frame: FACING_ROW[n.facing] * 2, x: n.at[0] * TILE, y: n.at[1] * TILE }));
  actors.push({ sprite: 'guilhem_d_ussel', frame: FACING_ROW.up * 2, x: 8 * TILE, y: 5 * TILE });
  return actors.sort((a, b) => a.y - b.y);
}

const OCCLUDER_WALL = new Set(['wall_top', 'wall_face', 'window']);
const FLOORISH = /^(floor|rug)/;

function boxBlurPlane(a, W, H, r) {
  if (r < 1) return a;
  const out = new Float32Array(a.length);
  const h = new Float32Array(a.length);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let s = 0; for (let k = -r; k <= r; k++) s += a[y * W + Math.min(Math.max(x + k, 0), W - 1)];
    h[y * W + x] = s / (2 * r + 1);
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let s = 0; for (let k = -r; k <= r; k++) s += h[Math.min(Math.max(y + k, 0), H - 1) * W + x];
    out[y * W + x] = s / (2 * r + 1);
  }
  return out;
}

export class Scene {
  constructor(levelJson, atlas, sprites, V) {
    this.level = parseLevel(levelJson); this.atlas = atlas; this.sprites = sprites; this.V = V;
    this.S = V.S; this.T = TILE * V.S;
    this.actors = sceneActors(this.level);
    this.layers = null; // { ao, tilt, light } canvases
  }

  tileVariant(name, x, y) {
    const n = this.atlas.nVar;
    if (n <= 1 || !VARIANT_TILES.includes(name)) return 0;
    const h = hash2(x, y, 17);
    return h < 0.4 ? 0 : 1 + Math.floor(((h - 0.4) / 0.6) * (n - 1));
  }

  drawTiles(ctx, draw = (img, ...a) => ctx.drawImage(img, ...a)) {
    const { T } = this, img = this.atlas.canvas;
    for (let y = 0; y < this.level.h; y++) for (let x = 0; x < this.level.w; x++) {
      const entry = this.level.legend[this.level.rows[y][x]];
      if (!entry) continue;
      entry.layers.forEach((name, li) => {
        const r = this.atlas.rect(name, li === 0 ? this.tileVariant(name, x, y) : 0);
        draw(img, r.x, r.y, T, T, x * T, y * T, T, T);
      });
    }
  }

  drawActors(ctx) {
    const { S } = this;
    for (const a of this.actors) {
      const sh = this.sprites[a.sprite];
      ctx.drawImage(sh.canvas, a.frame * sh.cell, 0, sh.cell, sh.cell, (a.x - sh.m) * S, (a.y - sh.m) * S, sh.cell, sh.cell);
    }
  }

  /** Une image de jeu en mode « atlas » : tuiles + calques + acteurs. */
  render(ctx) {
    const W = LOGICAL_W * this.S, H = LOGICAL_H * this.S;
    this.drawTiles(ctx);
    if (this.layers?.ao) ctx.drawImage(this.layers.ao, 0, 0, W, H);
    if (this.layers?.tilt) ctx.drawImage(this.layers.tilt, 0, 0, W, H);
    this.drawActors(ctx);
    if (this.layers?.light) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(this.layers.light, 0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  /** Mode « niveau pré-cuit » : une texture pour tout le décor statique, puis les acteurs. */
  renderBaked(ctx) {
    ctx.drawImage(this.mapCanvas, 0, 0);
    this.drawActors(ctx);
    if (this.layers?.light) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(this.layers.light, 0, 0, LOGICAL_W * this.S, LOGICAL_H * this.S);
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  /** Compte les drawImage d'une image de jeu (mode atlas ou pré-cuit). */
  countDraws(mode) {
    const c = document.createElement('canvas'); c.width = LOGICAL_W * this.S; c.height = LOGICAL_H * this.S;
    const ctx = c.getContext('2d'); let n = 0; const orig = ctx.drawImage.bind(ctx);
    ctx.drawImage = (...a) => { n++; return orig(...a); };
    mode === 'baked' ? this.renderBaked(ctx) : this.render(ctx);
    return n;
  }

  /** Cuit les calques statiques (une fois, hors ligne) : AO + ombres portées, puis tilt-shift/vignette, bloom/lueurs. */
  bakeLayers() {
    const V = this.V, ov = V.overlay;
    this.layers = {};
    const full = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
    if (ov) this.layers.ao = this.bakeShadows(ov);
    this.mapCanvas = full(LOGICAL_W * this.S, LOGICAL_H * this.S);
    const mctx = this.mapCanvas.getContext('2d');
    this.drawTiles(mctx);
    if (this.layers.ao) mctx.drawImage(this.layers.ao, 0, 0, this.mapCanvas.width, this.mapCanvas.height);
    if (ov?.tilt) { this.layers.tilt = this.bakeTilt(); mctx.drawImage(this.layers.tilt, 0, 0, this.mapCanvas.width, this.mapCanvas.height); }
    if (ov?.light) this.layers.light = this.bakeLight();
    this.layerInfo = Object.entries(this.layers).map(([k, c]) => ({ name: k, w: c.width, h: c.height }));
    this.layerInfo.push({ name: 'map-precuite (option)', w: this.mapCanvas.width, h: this.mapCanvas.height, optional: true });
  }

  /** Occupation (alpha) des occulteurs à la résolution O, murs d'un côté, meubles de l'autre. */
  occupancy(O) {
    const W = LOGICAL_W * O, H = LOGICAL_H * O, T = TILE * O, S = this.S;
    const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
    const walls = mk(), objs = mk(), cw = walls.getContext('2d'), co = objs.getContext('2d');
    for (const c of [cw, co]) c.imageSmoothingQuality = 'high';
    for (let y = 0; y < this.level.h; y++) for (let x = 0; x < this.level.w; x++) {
      const entry = this.level.legend[this.level.rows[y][x]];
      if (!entry) continue;
      entry.layers.forEach((name, li) => {
        if (FLOORISH.test(name) || name === 'stairs') return;
        const r = this.atlas.rect(name, 0);
        (OCCLUDER_WALL.has(name) ? cw : co).drawImage(this.atlas.canvas, r.x, r.y, TILE * S, TILE * S, x * T, y * T, T, T);
      });
    }
    const plane = (c) => { const d = c.getContext('2d').getImageData(0, 0, W, H).data, a = new Float32Array(W * H); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3] / 255; return a; };
    return { W, H, walls: plane(walls), objs: plane(objs) };
  }

  bakeShadows(ov) {
    const O = ov.O, { W, H, walls, objs } = this.occupancy(O);
    const shift = (a, dx, dy) => { const o = new Float32Array(a.length); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const sx = x - dx, sy = y - dy; if (sx >= 0 && sy >= 0 && sx < W && sy < H) o[y * W + x] = a[sy * W + sx]; } return o; };
    const bl2 = (a, r) => boxBlurPlane(boxBlurPlane(a, W, H, r), W, H, r);
    const hard = ov.hard ? 0.5 : 1; // V4 : ombres plus nettes
    const wShadow = bl2(shift(walls, Math.round(3.4 * O), Math.round(4.4 * O)), Math.max(1, Math.round(1.5 * O * hard)));
    const oShadow = bl2(shift(objs, Math.round(2 * O), Math.round(3 * O)), Math.max(1, Math.round(1.1 * O * hard)));
    const any = new Float32Array(W * H);
    for (let i = 0; i < any.length; i++) any[i] = Math.max(walls[i], objs[i]);
    const ao = ov.ao ? bl2(any, Math.max(1, Math.round(2.2 * O))) : null;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const ctx = c.getContext('2d'), img = ctx.createImageData(W, H);
    const col = ov.paint ? [58, 30, 62] : ov.patina ? [38, 28, 40] : [26, 18, 44];
    for (let i = 0; i < W * H; i++) {
      let s = Math.max(wShadow[i] * 1.0, oShadow[i] * 0.9) * ov.shadow * 1.35;
      if (ov.hard) s = s * s * (3 - 2 * Math.min(1, s / ov.shadow * 1.4)) * 0.9;
      let a = 1 - (1 - Math.min(0.85, s)) * (1 - (ao ? ao[i] * ov.ao * 0.8 : 0));
      if (ov.patina) { // patine : taches basses fréquences cuites une fois, cassent la répétition des tuiles
        const x = i % W, y = (i / W) | 0, n = fbm(x, y, 34 * O, 3, 5);
        const p = Math.max(0, n - 0.42) * ov.patina;
        a = 1 - (1 - a) * (1 - p);
      }
      a *= 1 - any[i] * 0.97; // pas d'ombre sur l'occulteur lui-même (il a son propre ombrage cuit)
      img.data[i * 4] = col[0]; img.data[i * 4 + 1] = col[1]; img.data[i * 4 + 2] = col[2]; img.data[i * 4 + 3] = Math.max(0, a) * 255;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  /** Copie floue basse résolution du décor, opaque en haut et en bas (tilt-shift) + vignette ; sert d'avant-plan flou. */
  bakeTilt() {
    const Wl = LOGICAL_W * this.S / 3 | 0, Hl = LOGICAL_H * this.S / 3 | 0;
    const tmp = document.createElement('canvas'); tmp.width = Wl; tmp.height = Hl;
    const tctx = tmp.getContext('2d'); tctx.imageSmoothingQuality = 'high';
    const m = document.createElement('canvas'); m.width = LOGICAL_W * this.S; m.height = LOGICAL_H * this.S;
    const mctx = m.getContext('2d'); this.drawTiles(mctx); if (this.layers.ao) mctx.drawImage(this.layers.ao, 0, 0, m.width, m.height);
    tctx.drawImage(m, 0, 0, Wl, Hl);
    const id = tctx.getImageData(0, 0, Wl, Hl), px = id.data;
    const chan = (k) => { const a = new Float32Array(Wl * Hl); for (let i = 0; i < a.length; i++) a[i] = px[i * 4 + k]; return boxBlurPlane(boxBlurPlane(a, Wl, Hl, 2), Wl, Hl, 2); };
    const R = chan(0), G = chan(1), B = chan(2);
    for (let y = 0; y < Hl; y++) for (let x = 0; x < Wl; x++) {
      const i = y * Wl + x, v = y / Hl, ux = (x / Wl - 0.5) * 2, uy = (v - 0.5) * 2;
      const dist = Math.abs(v - 0.58);
      const tilt = Math.min(1, Math.max(0, (dist - 0.36) / 0.14)); // bande nette au centre, flou aux bords
      const vig = Math.min(1, Math.max(0, (Math.hypot(ux * 0.9, uy) - 0.55) / 0.75)) * 0.55;
      const k = 1 - vig * 0.7;
      px[i * 4] = R[i] * k; px[i * 4 + 1] = G[i] * k; px[i * 4 + 2] = B[i] * k * 1.0;
      px[i * 4 + 3] = 255 * (1 - (1 - tilt * 0.85) * (1 - vig * 0.8));
    }
    tctx.putImageData(id, 0, 0);
    return tmp;
  }

  /** Calque additif : bloom (zones très claires floutées) + lueurs chaudes de la cheminée et du candélabre. */
  bakeLight() {
    const Wl = LOGICAL_W * this.S / 4 | 0, Hl = LOGICAL_H * this.S / 4 | 0;
    const c = document.createElement('canvas'); c.width = Wl; c.height = Hl;
    const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high';
    const m = document.createElement('canvas'); m.width = LOGICAL_W * this.S; m.height = LOGICAL_H * this.S;
    const mctx = m.getContext('2d'); this.drawTiles(mctx);
    ctx.drawImage(m, 0, 0, Wl, Hl);
    const id = ctx.getImageData(0, 0, Wl, Hl), px = id.data;
    const bright = [0, 1, 2].map((k) => { const a = new Float32Array(Wl * Hl); for (let i = 0; i < a.length; i++) { const l = (0.3 * px[i * 4] + 0.59 * px[i * 4 + 1] + 0.11 * px[i * 4 + 2]); a[i] = Math.max(0, l - 222) * (px[i * 4 + k] / Math.max(1, l)) * 3; } return boxBlurPlane(boxBlurPlane(a, Wl, Hl, 3), Wl, Hl, 3); });
    const lights = [ { x: 4.5 * 16, y: 3 * 16, r: 80, c: [255, 140, 60], k: 0.20 }, { x: 12.5 * 16, y: 3 * 16, r: 50, c: [255, 190, 110], k: 0.13 } ];
    for (let y = 0; y < Hl; y++) for (let x = 0; x < Wl; x++) {
      const i = y * Wl + x, lx = (x + 0.5) / Wl * LOGICAL_W, ly = (y + 0.5) / Hl * LOGICAL_H;
      let r = bright[0][i], g = bright[1][i], b = bright[2][i];
      for (const L of lights) {
        const d = Math.hypot(lx - L.x, (ly - L.y) * 1.1) / L.r, f = Math.max(0, 1 - d) ** 2 * L.k;
        r += L.c[0] * f; g += L.c[1] * f; b += L.c[2] * f;
      }
      px[i * 4] = Math.min(255, r * 0.9); px[i * 4 + 1] = Math.min(255, g * 0.9); px[i * 4 + 2] = Math.min(255, b * 0.9); px[i * 4 + 3] = 255;
    }
    ctx.putImageData(id, 0, 0);
    return c;
  }
}
