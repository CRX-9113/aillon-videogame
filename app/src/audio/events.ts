import type { SoundId } from './sound-ids';

/** Matériau du sol où le héros pose le pied. */
export type StepMaterial = 'stone' | 'wood' | 'rug';

/**
 * Matériau d'une tuile de sol d'après son nom de légende :
 * `floor_wood*` -> bois, `rug_*` -> tapis, `floor_stone_*` / `floor_abbey` -> pierre, sinon (inconnu) pierre.
 */
export function materialFromTileName(name: string | undefined): StepMaterial {
  if (name === undefined) return 'stone';
  if (name.startsWith('floor_wood')) return 'wood';
  if (name.startsWith('rug_')) return 'rug';
  return 'stone'; // floor_stone_*, floor_abbey et tout le reste
}

/** Matériau d'une case : la première couche (le sol) donne le matériau, les objets posés dessus n'y changent rien. */
export function materialOfLayers<T>(layers: readonly T[], nameOf: (layer: T) => string | undefined): StepMaterial {
  const ground = layers[0];
  return materialFromTileName(ground === undefined ? undefined : nameOf(ground));
}

/** Ce qui se passe dans le jeu et mérite un son. Le reste du code n'émet que ces événements, jamais des ids de sons. */
export type SfxEvent =
  | { kind: 'step'; material: StepMaterial }
  | { kind: 'bump' }
  | { kind: 'doorUnlock' }
  | { kind: 'doorLocked' }
  | { kind: 'doorClose' }
  | { kind: 'chestOpen' }
  | { kind: 'chestClose' }
  | { kind: 'menuMove' }
  | { kind: 'menuConfirm' }
  | { kind: 'menuCancel' }
  | { kind: 'menuOpen' }
  | { kind: 'menuClose' }
  | { kind: 'textBlip' }
  | { kind: 'textAdvance' }
  | { kind: 'itemGet' }
  | { kind: 'potionUse' }
  | { kind: 'stairs' }
  | { kind: 'saveOk' }
  | { kind: 'error' };

/** Un son à jouer, éventuellement après un délai (secondes) pour l'enchaîner au précédent. */
export interface Cue {
  id: SoundId;
  delay?: number;
}

/** Délais d'enchaînement (secondes). */
export const CHAIN_DELAYS = { doorOpenAfterUnlock: 0.25, itemAfterChest: 0.4, fadeAfterStairs: 0.12 } as const;

const SIMPLE: Readonly<Record<'bump' | 'doorLocked' | 'doorClose' | 'chestClose' | 'menuMove' | 'menuConfirm' | 'menuCancel' | 'menuOpen' | 'menuClose' | 'textBlip' | 'textAdvance' | 'itemGet' | 'potionUse' | 'saveOk' | 'error', SoundId>> = {
  bump: 'bump',
  doorLocked: 'door_locked',
  doorClose: 'door_close',
  chestClose: 'chest_close',
  menuMove: 'menu_move',
  menuConfirm: 'menu_confirm',
  menuCancel: 'menu_cancel',
  menuOpen: 'menu_open',
  menuClose: 'menu_close',
  textBlip: 'text_blip',
  textAdvance: 'text_advance',
  itemGet: 'item_get',
  potionUse: 'potion_use',
  saveOk: 'save_ok',
  error: 'error',
};

const STEP_SOUND: Readonly<Record<StepMaterial, SoundId>> = { stone: 'step_stone', wood: 'step_wood', rug: 'step_rug' };

/** Table événement -> sons (fonction pure : aucun accès audio). */
export function cuesFor(event: SfxEvent): Cue[] {
  switch (event.kind) {
    case 'step':
      return [{ id: STEP_SOUND[event.material] }];
    case 'doorUnlock':
      return [{ id: 'door_unlock' }, { id: 'door_open', delay: CHAIN_DELAYS.doorOpenAfterUnlock }];
    case 'chestOpen':
      return [{ id: 'chest_open' }, { id: 'item_get', delay: CHAIN_DELAYS.itemAfterChest }];
    case 'stairs':
      return [{ id: 'stairs_step' }, { id: 'transition_fade', delay: CHAIN_DELAYS.fadeAfterStairs }];
    default:
      return [{ id: SIMPLE[event.kind] }];
  }
}

/** Ce que fait la touche A d'après la case visée (voir `world/interactions.ts`) : l'événement sonore, s'il y en a un. */
export function interactionEvent(kind: 'npc' | 'chest' | 'door' | 'readable' | 'none', hasKey: boolean): SfxEvent | undefined {
  if (kind === 'chest') return { kind: 'chestOpen' };
  if (kind === 'door') return { kind: hasKey ? 'doorUnlock' : 'doorLocked' };
  return undefined; // dialogue et décor : le son vient des lettres (text_blip)
}

/**
 * Compte les `text_blip` d'un dialogue : un toutes les 2 lettres visibles, jamais sur un espace.
 * `feed` reçoit les caractères nouvellement révélés et renvoie le nombre de blips à jouer.
 */
export class BlipCounter {
  private letters = 0;

  constructor(private readonly every = 2) {}

  feed(revealed: string): number {
    let blips = 0;
    for (const ch of revealed) {
      if (ch.trim() === '') continue;
      this.letters++;
      if (this.letters % this.every === 0) blips++;
    }
    return blips;
  }

  reset(): void {
    this.letters = 0;
  }
}
