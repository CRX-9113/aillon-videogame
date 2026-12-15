import type { Input } from './input';

export interface Scene {
  update(input: Input): void;
  render(ctx: CanvasRenderingContext2D): void;
  onEnter?(): void;
  onExit?(): void;
}

/**
 * Pile de scènes : seule la scène du dessus est mise à jour, toutes sont dessinées du bas vers le haut
 * (une future scène de combat pourra s'empiler sur l'exploration sans la détruire).
 */
export class SceneStack {
  private scenes: Scene[] = [];

  get top(): Scene | undefined {
    return this.scenes[this.scenes.length - 1];
  }

  get size(): number {
    return this.scenes.length;
  }

  push(scene: Scene): void {
    this.scenes.push(scene);
    scene.onEnter?.();
  }

  pop(): void {
    this.scenes.pop()?.onExit?.();
  }

  replace(scene: Scene): void {
    this.pop();
    this.push(scene);
  }

  update(input: Input): void {
    this.top?.update(input);
  }

  render(ctx: CanvasRenderingContext2D): void {
    for (const scene of this.scenes) scene.render(ctx);
  }
}
