import { SCREEN_H, SCREEN_W } from '../core/constants';
import type { Input } from '../core/input';
import type { Scene } from '../core/scene';
import { MAP_START } from '../state/game-state';
import { isValidPosition, newGameAt } from '../content';
import { loadSave } from '../state/save';
import { Menu } from '../ui/menu';
import { COLORS, drawText, textWidth } from '../ui/text';
import { drawWindow } from '../ui/window';
import { drawSprite, spriteFrame } from '../render/sprites';
import type { GameContext } from './context';
import { GameScene } from './game-scene';

type TitleChoice = 'start' | 'continue';

const HINTS = [
  'Flèches, ZQSD ou WASD : se déplacer',
  'Entrée, Espace ou E : valider',
  'Esc, Retour ou X : annuler',
];

/** Quelques étoiles à positions fixes (générateur congruentiel : même ciel à chaque lancement). */
function makeStars(count: number): { x: number; y: number; bright: boolean }[] {
  let seed = 1198;
  const next = (): number => (seed = (seed * 1103515245 + 12345) & 0x7fffffff);
  return Array.from({ length: count }, () => ({ x: (next() >> 8) % SCREEN_W, y: (next() >> 8) % 130, bright: (next() >> 8) % 4 === 0 }));
}
const STARS = makeStars(48);

export class TitleScene implements Scene {
  private readonly menu: Menu<TitleChoice>;
  private readonly saved;

  constructor(private readonly ctx: GameContext) {
    this.saved = loadSave(ctx.storage, isValidPosition);
    this.menu = new Menu<TitleChoice>([
      { id: 'start', label: 'Lancer le jeu', enabled: true },
      { id: 'continue', label: 'Continuer', enabled: this.saved !== null },
    ]);
  }

  update(input: Input): void {
    if (input.pressed('up')) this.menu.move(-1);
    if (input.pressed('down')) this.menu.move(1);
    if (!input.pressed('confirm')) return;
    const choice = this.menu.selected;
    if (choice?.id === 'start') this.ctx.stack.replace(new GameScene(this.ctx, newGameAt(MAP_START)));
    else if (choice?.id === 'continue' && this.saved) this.ctx.stack.replace(new GameScene(this.ctx, this.saved));
  }

  render(c: CanvasRenderingContext2D): void {
    c.fillStyle = '#0a1030';
    c.fillRect(0, 0, SCREEN_W, SCREEN_H);
    for (const s of STARS) {
      c.fillStyle = s.bright ? '#efe6d0' : '#5a6aa0';
      c.fillRect(s.x, s.y, 1, 1);
    }
    c.fillStyle = '#2b7f86'; // la mer, au loin
    c.fillRect(0, 126, SCREEN_W, 2);

    const title = 'Marseille, 1198';
    const subtitle = 'Le Chant du Troubadour';
    drawText(c, title, Math.floor((SCREEN_W - textWidth(title, 3)) / 2), 26, COLORS.accent, 3);
    drawText(c, subtitle, Math.floor((SCREEN_W - textWidth(subtitle, 2)) / 2), 60, '#efe6d0', 2);

    const hero = this.ctx.assets.sprites.guilhem_d_ussel;
    if (hero) drawSprite(c, hero, spriteFrame('down', 0), SCREEN_W / 2 - 16, 90, 2);

    drawWindow(c, 92, 130, 136, 52);
    this.menu.items.forEach((item, i) => {
      const y = 140 + i * 16;
      if (i === this.menu.index) drawText(c, '▶', 104, y, COLORS.text);
      drawText(c, item.label, 116, y, item.enabled ? COLORS.text : COLORS.disabled);
    });

    HINTS.forEach((line, i) => drawText(c, line, Math.floor((SCREEN_W - textWidth(line)) / 2), 196 + i * 12, COLORS.disabled));
  }
}
