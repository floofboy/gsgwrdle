import { createContext } from 'react';
import type { HookContextValue } from '../../helpers/storageHelper';
import type { GameResult } from '../../types/Game';

export const GAME_CONTEXT_KEY = 'gsgwrdle-game';

export const GameContext = createContext<
  HookContextValue<GameResult> | undefined
>(undefined);

export const getDefaultGameContext = () => ({
  date: new Date().toISOString(),
  complete: false,
  guesses: [],
});
