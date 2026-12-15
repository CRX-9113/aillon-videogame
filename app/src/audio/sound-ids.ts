/** Identifiants des sons du contrat `assets/audio/sfx/manifest.json`. */
export const SOUND_IDS = [
  'step_stone',
  'step_wood',
  'step_rug',
  'bump',
  'door_open',
  'door_close',
  'door_locked',
  'door_unlock',
  'chest_open',
  'chest_close',
  'menu_move',
  'menu_confirm',
  'menu_cancel',
  'menu_open',
  'menu_close',
  'text_blip',
  'text_advance',
  'item_get',
  'potion_use',
  'stairs_step',
  'transition_fade',
  'save_ok',
  'error',
] as const;

export type SoundId = (typeof SOUND_IDS)[number];
