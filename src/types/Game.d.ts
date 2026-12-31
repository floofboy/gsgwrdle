import type { Character } from '../constants/enums/Characters';

export interface GameGuess {
  chapter: number;
  character: Character;
}

export interface GameResult {
  date: string;
  complete: boolean;
  failed?: boolean;
  guesses: GameGuess[];
}
