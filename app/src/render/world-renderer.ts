import type { Assets } from '../assets';
import { SCREEN_H, SCREEN_W, TILE } from '../core/constants';
import { cameraOffset } from '../world/camera';
import { pixelPosition, type Walker } from '../world/movement';
import type { World } from '../world/world';
import { drawHdSprite, drawSprite, drawTile, spriteFrame } from './sprites';

const HERO_SPRITE = 'guilhem_d_ussel';

/** Dessine la carte (tuiles puis personnages triés par ordonnée) avec la caméra centrée sur le héros. */
export function drawWorld(ctx: CanvasRenderingContext2D, assets: Assets, world: World, hero: Walker, leader = HERO_SPRITE): void {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  const { px, py } = pixelPosition(hero);
  const { cx, cy } = cameraOffset(px, py, world.level.width, world.level.height);
  ctx.save();
  ctx.translate(-cx, -cy);

  const x0 = Math.max(0, Math.floor(cx / TILE));
  const y0 = Math.max(0, Math.floor(cy / TILE));
  const x1 = Math.min(world.level.width - 1, Math.floor((cx + SCREEN_W - 1) / TILE));
  const y1 = Math.min(world.level.height - 1, Math.floor((cy + SCREEN_H - 1) / TILE));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      for (const layer of world.layersAt(x, y)) {
        const sheet = assets.sheets[layer.sheet];
        if (sheet) drawTile(ctx, sheet, layer.index, x * TILE, y * TILE);
      }
    }
  }

  const actors = [
    ...world.npcs.map((n) => ({ sprite: n.sprite, facing: n.facing, walking: false, walkFrame: 0 as const, x: n.x * TILE, y: n.y * TILE })),
    { sprite: leader, facing: hero.facing, walking: hero.moving, walkFrame: hero.walkFrame, x: px, y: py },
  ].sort((a, b) => a.y - b.y);
  for (const actor of actors) {
    const hd = assets.hdSprites?.[actor.sprite];
    const sheet = assets.sprites[actor.sprite];
    if (hd) drawHdSprite(ctx, hd, actor.facing, actor.walking, actor.walkFrame, actor.x, actor.y);
    else if (sheet) drawSprite(ctx, sheet, spriteFrame(actor.facing, actor.walking ? actor.walkFrame : 0), actor.x, actor.y);
    else drawPlaceholder(ctx, actor.sprite, actor.x, actor.y);
  }
  ctx.restore();
}

/** Silhouette provisoire (corps + tête, couleur dérivée de l'id) pour un PNJ dont le sprite n'existe pas encore. */
export function drawPlaceholder(ctx: CanvasRenderingContext2D, id: string, x: number, y: number): void {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 360;
  ctx.fillStyle = `hsl(${h} 45% 40%)`;
  ctx.fillRect(x + 3, y + 6, TILE - 6, TILE - 7);
  ctx.fillStyle = '#e8c8a0';
  ctx.fillRect(x + 4, y + 1, TILE - 8, 6);
}
