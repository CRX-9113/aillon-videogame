import type { SfxEvent } from '../../audio/events';
import type { BattleEvent } from './types';

/** Son d'un événement de combat, avec les sons existants (aucun son de combat dédié n'est encore livré). */
export function sfxForBattleEvent(event: BattleEvent): SfxEvent | undefined {
  switch (event.type) {
    case 'damage':
      return { kind: 'bump' };
    case 'heal':
      return { kind: 'potionUse' };
    case 'buff':
      return { kind: 'menuConfirm' };
    case 'status':
      return event.applied ? { kind: 'error' } : undefined;
    case 'flee':
      return event.success ? { kind: 'stairs' } : { kind: 'error' };
    case 'victory':
      return { kind: 'itemGet' };
    case 'defeat':
      return { kind: 'error' };
    default:
      return undefined;
  }
}
