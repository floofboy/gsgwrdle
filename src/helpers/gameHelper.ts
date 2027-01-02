import { CHAPTERS } from '../constants/chapters';
import { CHARACTER_AFFILIATIONS } from '../constants/character-affiliations';
import type { Character } from '../constants/enums/Characters';
import { Matches, type Match } from '../constants/enums/Matches';
import type { GameGuess } from '../types/Game';

export const MAX_GUESSES = 6;

export const getGameTitle = (character: Character | undefined) => {
  if (!character) return 'GSGWrdle';
  const normalizedCharacterName = character
    ?.replace('Agent', '')
    ?.replace(' ', '');
  return `${normalizedCharacterName.charAt(0)?.toUpperCase()}${normalizedCharacterName.slice(1)?.toLowerCase()}rdle`;
};

/**
 * Does a simple comparison of the answer and guess values to return
 * the correct match.
 * @param answer Today's answer.
 * @param guess The user's guess.
 * @returns Full if they match, else None.
 */
const getSimpleMatch = (answer: unknown, guess: unknown): Match =>
  answer === guess ? Matches.Full : Matches.None;

/**
 * Compares today's character affiliations to the guess affiliations
 * to determine the correct match.
 * @param answer Today's answer.
 * @param guess The user's guess.
 * @returns Full if the affiliations are identical, Partial if some match, else None.
 */
const getAffiliationsMatch = (answer: Character, guess: Character): Match => {
  if (guess === answer) {
    return Matches.Full;
  }

  const answerAffiliations = new Set(CHARACTER_AFFILIATIONS[answer]);
  const sharedAffiliations = CHARACTER_AFFILIATIONS[guess].filter(
    (affiliation) => answerAffiliations.has(affiliation),
  );

  if (sharedAffiliations.length <= 0) {
    return Matches.None;
  }

  if (
    sharedAffiliations.length !== answerAffiliations.size ||
    sharedAffiliations.length !== CHARACTER_AFFILIATIONS[guess].length
  ) {
    return Matches.Partial;
  }

  return Matches.Full;
};

/**
 * Gets the match information for all guesses.
 * @param answer Today's answer.
 * @param guess The user's guess.
 * @returns All matches.
 */
export const getMatches = (
  answer: GameGuess,
  guess: GameGuess,
): Record<string, Match> => {
  const answerChapter = CHAPTERS[answer.chapter] ?? {};
  const guessChapter = CHAPTERS[guess.chapter] ?? {};

  const matches = {
    part: getSimpleMatch(answerChapter.part, guessChapter.part),
    arc: getSimpleMatch(answerChapter.arc, guessChapter.arc),
    chapter: getSimpleMatch(answer.chapter, guess.chapter),
    character: getSimpleMatch(answer.character, guess.character),
    affiliations: getAffiliationsMatch(answer.character, guess.character),
  };

  if (
    matches.chapter !== Matches.Full &&
    (matches.part === Matches.Full || matches.arc === Matches.Full)
  ) {
    matches.chapter = Matches.Partial;
  }

  if (
    matches.character !== Matches.Full &&
    matches.affiliations !== Matches.None
  ) {
    matches.character = Matches.Partial;
  }

  return matches;
};
