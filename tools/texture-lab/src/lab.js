// Chargement des vraies ressources du jeu, cuisson d'une variante, présentation et statistiques mémoire.
import { loadImage, loadJson } from './palette.js';
import { VARIANTS, bakeTileAtlas, bakeSpriteSheet, pngBytes } from './bake.js';
import { Scene, LOGICAL_W, LOGICAL_H } from './scene.js';

const ROOT = new URL('../../../', import.meta.url).href; // racine du dépôt (le lab vit dans tools/texture-lab/)
const SPRITES = ['guilhem_d_ussel', 'hugues_de_fer'];

export async function loadAssets() {
  const [tileImg, tileSpec, level, ...rest] = await Promise.all([
    loadImage(ROOT + 'assets/tiles/interieurs.png'), loadJson(ROOT + 'assets/src/interieurs.json'), loadJson(ROOT + 'data/levels/sandbox_hotel.json'),
    ...SPRITES.flatMap((id) => [loadImage(ROOT + `assets/sprites/${id}.png`), loadJson(ROOT + `assets/src/${id}.json`)]),
  ]);
  const sprites = {};
  SPRITES.forEach((id, i) => { sprites[id] = { img: rest[i * 2], spec: rest[i * 2 + 1] }; });
  return { tileImg, tileSpec, level, sprites };
}

/** Cuit une variante (atlas tuiles + sprites + calques). `bakeMs` = durée de la cuisson hors ligne dans ce navigateur. */
export function buildVariant(id, assets) {
  const V = VARIANTS[id], t0 = performance.now();
  const atlas = bakeTileAtlas(assets.tileImg, assets.tileSpec, V);
  const sprites = {};
  for (const sid of SPRITES) sprites[sid] = bakeSpriteSheet(assets.sprites[sid].img, assets.sprites[sid].spec, V, sid);
  const scene = new Scene(assets.level, atlas, sprites, V);
  scene.layers = {};
  if (V.overlay) scene.bakeLayers(); else { scene.mapCanvas = document.createElement('canvas'); scene.mapCanvas.width = LOGICAL_W * V.S; scene.mapCanvas.height = LOGICAL_H * V.S; scene.drawTiles(scene.mapCanvas.getContext('2d')); scene.layerInfo = []; }
  return { V, atlas, sprites, scene, bakeMs: performance.now() - t0 };
}

export function renderToCanvas(build, mode = 'atlas') {
  const { V, scene } = build;
  const c = document.createElement('canvas'); c.width = LOGICAL_W * V.S; c.height = LOGICAL_H * V.S;
  const ctx = c.getContext('2d'); mode === 'baked' ? scene.renderBaked(ctx) : scene.render(ctx);
  return c;
}

/** Affiche la scène dans un canvas 960×720 (échelle entière pour V0 ×3 et V3-bis ×1, lissage haute qualité sinon). */
export function present(build, target) {
  const src = renderToCanvas(build), ctx = target.getContext('2d');
  ctx.imageSmoothingEnabled = build.V.S !== 1;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, 0, 0, target.width, target.height);
  return src;
}

/** Gros plan : région logique (x,y,w,h) montrée au zoom entier `zoom` sur les pixels cuits ; pixels nets (pas de lissage). */
export function presentClose(build, target, region = { x: 80, y: 48, w: 112, h: 84 }, zoom = 12) {
  const src = renderToCanvas(build), { S } = build.V, ctx = target.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const k = zoom / S;
  ctx.drawImage(src, region.x * S, region.y * S, region.w * S, region.h * S, 0, 0, region.w * S * k, region.h * S * k);
}

export async function atlasStats(build) {
  const parts = [{ name: 'atlas tuiles', c: build.atlas.canvas }];
  for (const [id, s] of Object.entries(build.sprites)) parts.push({ name: 'sprites ' + id, c: s.canvas });
  for (const [k, c] of Object.entries(build.scene.layers)) parts.push({ name: 'calque ' + k, c });
  const rows = [];
  for (const p of parts) rows.push({ name: p.name, w: p.c.width, h: p.c.height, vram: p.c.width * p.c.height * 4, png: await pngBytes(p.c) });
  const bakedMap = build.scene.mapCanvas;
  return {
    rows,
    totalVram: rows.reduce((a, r) => a + r.vram, 0),
    totalPng: rows.reduce((a, r) => a + r.png, 0),
    bakedMapVram: bakedMap.width * bakedMap.height * 4,
    bakedMapPng: await pngBytes(bakedMap),
    tile: 16 * build.V.S,
  };
}

export const fmtKB = (b) => (b >= 1048576 ? (b / 1048576).toFixed(2) + ' Mo' : (b / 1024).toFixed(0) + ' Ko');
