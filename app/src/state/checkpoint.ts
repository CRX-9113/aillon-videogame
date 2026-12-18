import type { GameState } from './game-state';

/** Copie profonde de la progression, pour revenir en arrière après une défaite (jamais écrite dans une sauvegarde). */
export interface Checkpoint {
  state: GameState;
}

export function takeCheckpoint(state: GameState): Checkpoint {
  return {
    state: {
      ...state,
      hero: { ...state.hero },
      inventory: state.inventory.map((e) => ({ ...e })),
      openedChests: new Set(state.openedChests),
      openedDoors: new Set(state.openedDoors),
      flags: new Set(state.flags),
      clues: [...state.clues],
      companions: state.companions.map((c) => ({ ...c })),
      ...(state.team ? { team: [...state.team] } : {}),
    },
  };
}

/** Remet `state` (même objet) dans l'état du point de reprise, équipe soignée. Le temps de jeu continue de courir. */
export function restoreCheckpoint(state: GameState, point: Checkpoint): void {
  const copy = takeCheckpoint(point.state).state;
  Object.assign(state, { ...copy, playTicks: state.playTicks });
  for (const m of [state.hero, ...state.companions]) {
    m.hp = m.maxHp;
    m.mp = m.maxMp;
  }
}
