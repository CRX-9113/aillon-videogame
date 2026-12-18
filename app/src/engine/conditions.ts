import { countItem, hasFlag, type GameState } from '../state/game-state';
import type { Condition } from './types';

function atom(state: GameState, text: string): boolean {
  if (text.startsWith('!')) return !atom(state, text.slice(1));
  if (text.startsWith('item:')) return countItem(state, text.slice(5)) > 0;
  if (text.startsWith('clue:')) return state.clues.includes(text.slice(5));
  if (text.startsWith('gold:')) return state.hero.gold >= Number(text.slice(5));
  if (text.startsWith('party:')) {
    const id = text.slice(6);
    return state.companions.some((c) => c.id === id);
  }
  return hasFlag(state, text);
}

/** Évalue une condition ; absente = vraie. */
export function evaluate(state: GameState, cond: Condition | undefined): boolean {
  if (cond === undefined) return true;
  if (typeof cond === 'string') return atom(state, cond);
  if (Array.isArray(cond)) return cond.every((c) => evaluate(state, c));
  if ('or' in cond) return cond.or.some((c) => evaluate(state, c));
  if ('not' in cond) return !evaluate(state, cond.not);
  return false;
}

/** Atomes (drapeaux, objets, indices, compagnons) cités par une condition, pour la validation. */
export function atoms(cond: Condition | undefined): string[] {
  if (cond === undefined) return [];
  if (typeof cond === 'string') return [cond.replace(/^!/, '')];
  if (Array.isArray(cond)) return cond.flatMap((c) => atoms(c));
  if ('or' in cond) return cond.or.flatMap((c) => atoms(c));
  if ('not' in cond) return atoms(cond.not);
  return [];
}
