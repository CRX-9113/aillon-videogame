import { describe, expect, it } from 'vitest';
import { Input } from '../src/core/input';
import { KeyScript } from '../src/core/script';

describe('KeyScript', () => {
  it('rejoue les touches dans l’ordre avec leur durée de maintien', () => {
    const input = new Input();
    const script = new KeyScript('ArrowRight:10,Enter');
    const held: (string | null)[] = [];
    const confirms: number[] = [];
    for (let t = 0; t < 120; t++) {
      script.update(input);
      held.push(input.heldDirection());
      if (input.pressed('confirm')) confirms.push(t);
      input.endTick();
    }
    expect(held.filter((d) => d === 'right')).toHaveLength(10);
    expect(confirms).toHaveLength(1);
    expect(confirms[0]).toBeGreaterThan(held.lastIndexOf('right'));
  });
  it('ignore les éléments vides et supporte wait', () => {
    const input = new Input();
    const script = new KeyScript('wait:100,,Enter');
    let first = -1;
    for (let t = 0; t < 200 && first < 0; t++) {
      script.update(input);
      if (input.pressed('confirm')) first = t;
      input.endTick();
    }
    expect(first).toBeGreaterThanOrEqual(130);
  });
});
