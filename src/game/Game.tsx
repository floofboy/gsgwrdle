import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { DIALOGUES, type Dialogue } from '../constants/dialogue';
import { BASE_DATE, CHAPTERS, LATEST_CHAPTER } from '../constants/chapters';
import './Game.css';
import type { GameResult } from '../types/Game';
import { useLocalStorageWithDefault } from '../helpers/storageHelper';
import {
  GAME_CONTEXT_KEY,
  getDefaultGameContext,
} from './contexts/GameContext';
import GameGuessForm from './GameGuessForm';
import { TableFooter } from '@mui/material';
import CharacterAffiliations from './CharacterAffiliations';
import { useState } from 'react';
import { Characters, type Character } from '../constants/enums/Characters';
import { CHARACTER_AFFILIATIONS } from '../constants/character-affiliations';
import { Matches, type Match } from '../constants/enums/Matches';
import DownIcon from '@mui/icons-material/KeyboardArrowDown';
import UpIcon from '@mui/icons-material/KeyboardArrowUp';
import InfoIcon from '@mui/icons-material/Info';
import { GameShareResults } from './GameShareResults';
import { MAX_GUESSES } from '../helpers/gameHelper';
import { DateTime } from 'luxon';
import GameCountdown from './GameCountdown';

const QUOTES = {
  kr: {
    open: '“',
    close: '”',
  },
  eng: {
    open: '“',
    close: '”',
  },
};

const formatQuote = (
  dialogue: Dialogue,
  key: 'kr' | 'eng',
): string | React.ReactElement => {
  const quote = dialogue[key];
  if (
    typeof quote !== 'string' ||
    quote.startsWith('[') ||
    quote.startsWith('-')
  ) {
    return quote;
  }

  return `${QUOTES[key].open}${quote}${QUOTES[key].close}`;
};

export default function Game() {
  const gameHookValue = useLocalStorageWithDefault<GameResult>(
    GAME_CONTEXT_KEY,
    getDefaultGameContext(),
  );
  const [game, setGame] = gameHookValue;

  const calculateDateDifferences = (date?: string) => {
    const currentDate = DateTime.utc();
    const storedDate = date
      ? DateTime.fromISO(date, { zone: 'utc', setZone: true })
      : currentDate;
    const daysSinceStored = currentDate.diff(storedDate, 'days').days;
    if (daysSinceStored < 0 || daysSinceStored > 1) {
      setGame({ ...game, ...getDefaultGameContext() });
    }

    const daysSinceBase = currentDate.diff(BASE_DATE, 'days').days;
    return Math.floor(daysSinceBase);
  };

  const today = calculateDateDifferences(game.date);
  const todaysDialogue = DIALOGUES[today % DIALOGUES.length];
  const todaysChapter = CHAPTERS[todaysDialogue.chapter];
  const todaysAffiliations = new Set(
    CHARACTER_AFFILIATIONS[todaysDialogue.character],
  );

  const [errorsByField, setErrorsByField] = useState<Record<string, string>>(
    {},
  );
  const [chapter, setChapter] = useState<number | ''>();
  const chapterNumberIsInvalid = (chapter: unknown) =>
    !chapter ||
    typeof chapter !== 'number' ||
    isNaN(chapter) ||
    chapter < 1 ||
    chapter > LATEST_CHAPTER;

  const handleChapterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.value) {
      setChapter('');
      setErrorsByField({ ...errorsByField, chapter: '' });
      return;
    }

    const newChapter = parseInt(event.target.value, 10);
    if (chapterNumberIsInvalid(newChapter)) {
      setErrorsByField({
        ...errorsByField,
        chapter: `Chapter must be in between 1-${LATEST_CHAPTER}`,
      });
      return;
    }

    setErrorsByField({ ...errorsByField, chapter: '' });
    setChapter(newChapter);
  };

  const [character, setCharacter] = useState<Character | ''>('');
  const handleCharacterChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const newCharacter = event.target.value as Character;
    setCharacter(newCharacter);
    setErrorsByField({ ...errorsByField, character: '' });
  };

  const handleEnter = () => {
    const errors: Record<string, string> = {};
    if (!Object.values(Characters).includes(character as Character)) {
      errors.character = 'Invalid character';
    }

    if (chapterNumberIsInvalid(chapter)) {
      errors.chapter = `Chapter must be in between 1-${LATEST_CHAPTER}`;
    }

    if (
      game.guesses?.some(
        (guess) => guess.chapter === chapter && guess.character === character,
      )
    ) {
      errors.chapter = 'You\'ve already made this guess.';
      errors.character = ' ';
    }

    if (Object.values(errors).length) {
      setErrorsByField(errors);
      return;
    }

    const newGame = {
      ...game,
      guesses: [
        ...game.guesses,
        { chapter: chapter as number, character: character as Character },
      ],
    };

    const guessed =
      chapter === todaysDialogue.chapter &&
      character === todaysDialogue.character;
    const maxGuessesReached = newGame.guesses.length === MAX_GUESSES;
    newGame.complete = guessed || maxGuessesReached;
    newGame.failed = maxGuessesReached && !guessed;

    setErrorsByField({});
    setGame(newGame);
  };

  const getSimpleMatch = (todaysValue: unknown, guessValue: unknown): Match =>
    todaysValue === guessValue ? Matches.Full : Matches.None;
  const getAffiliationsMatch = (guessCharacter: Character): Match => {
    if (guessCharacter === todaysDialogue.character) {
      return Matches.Full;
    }

    const sharedAffiliations = CHARACTER_AFFILIATIONS[guessCharacter].filter(
      (affiliation) => todaysAffiliations.has(affiliation),
    );

    if (sharedAffiliations.length <= 0) {
      return Matches.None;
    }

    if (
      sharedAffiliations.length !== todaysAffiliations.size ||
      sharedAffiliations.length !==
        CHARACTER_AFFILIATIONS[guessCharacter].length
    ) {
      return Matches.Partial;
    }

    return Matches.Full;
  };

  const [showInfo, setShowInfo] = useState(false);
  const handleShowInfo = () => setShowInfo(!showInfo);

  let completionMessage: string = '';
  if (game.complete) {
    switch (game.guesses?.length) {
      case 1:
        completionMessage =
          '☀️ This Darkness didn\'t stand a chance! Is this the second coming of the Destruction King Rookie?';
        break;
      case 2:
        completionMessage = '🌤️ Just two tries? You really wanted to escape...';
        break;
      case 3:
        completionMessage =
          '⛅ A manual-perfect escape. How long have you been working at this company?';
        break;
      case 4:
        completionMessage = '🌦️ A solid showing that no one can berate.';
        break;
      case 5:
        completionMessage =
          '🌧️ You made it through, but these words may haunt your mind...';
        break;
      case 6:
        completionMessage = game.failed
          ? `🌀 You couldn't get it in ${MAX_GUESSES} guesses... you'll wander this Darkness until tomorrow.`
          : '⛈️ As long as you survive, it\'s all okay... right?';
        break;
    }
  }

  return (
    <Box className="game">
      <img
        src="./kse.png"
        alt="An image of KSE peeking out from behind the quotes"
      />
      <Box className="quotes">
        <h4>
          Game #{today + 1}: {new Date().toLocaleDateString('en-ca')}
        </h4>
        <h2>{formatQuote(todaysDialogue, 'eng')}</h2>
        <h3>{formatQuote(todaysDialogue, 'kr')}</h3>
      </Box>

      <Box className="info">
        <Button onClick={handleShowInfo} startIcon={<InfoIcon />}>
          <p>
            <span>How to play</span>
            {showInfo ? <UpIcon /> : <DownIcon />}
          </p>
        </Button>
        <Box
          className="info-details"
          sx={{
            maxHeight: showInfo ? '750px' : '0rem',
          }}
        >
          <p>
            You have {MAX_GUESSES} guesses to identify who said this dialogue
            line, and where it was said. After each guess, you'll receive clues
            to lead you closer to escape:
          </p>

          <p>
            <span className="full">Green boxes</span> indicate the answer is
            identical to your guess.
          </p>

          <p>
            <span className="partial">Yellow boxes</span> indicate the answer is
            similar to your guess. For chapters, its part or arc may match. For
            characters or affiliations, the character who said it may share some
            affiliations with the character you guessed.
          </p>

          <p>
            <span className="none">Gray boxes</span> indicate the answer has no
            similarities to your guess.
          </p>
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ tableLayout: 'fixed', width: '100%' }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '50%' }}>Chapter</TableCell>
              <TableCell sx={{ width: '50%' }}>Character</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {game.guesses.map(
              ({ chapter: guessChapter, character: guessCharacter }) => {
                const guessPart = CHAPTERS[guessChapter]?.part;
                const guessArc = CHAPTERS[guessChapter]?.arc;
                const matches = {
                  part: getSimpleMatch(todaysChapter.part, guessPart),
                  chapter: getSimpleMatch(todaysDialogue.chapter, guessChapter),
                  arc: getSimpleMatch(todaysChapter.arc, guessArc),
                  character: getSimpleMatch(
                    todaysDialogue.character,
                    guessCharacter,
                  ),
                  affiliations: getAffiliationsMatch(guessCharacter),
                };

                if (
                  matches.chapter !== Matches.Full &&
                  (matches.part === Matches.Full ||
                    matches.arc === Matches.Full)
                ) {
                  matches.chapter = Matches.Partial;
                }

                if (
                  matches.character !== Matches.Full &&
                  matches.affiliations !== Matches.None
                ) {
                  matches.character = Matches.Partial;
                }

                return (
                  <TableRow
                    className="guess"
                    key={`${guessCharacter}-${guessChapter}`}
                  >
                    <TableCell style={{ verticalAlign: 'top' }}>
                      <p className={matches.part}>
                        Part {guessPart ?? 'Not Found'}
                      </p>
                      <p className={matches.chapter}>Ch. {guessChapter}</p>
                      <p className={matches.arc}>{guessArc ?? 'Not Found'}</p>
                    </TableCell>
                    <TableCell style={{ verticalAlign: 'top' }}>
                      <p className={matches.character}>{guessCharacter}</p>
                      <p className={matches.affiliations}>
                        <CharacterAffiliations character={guessCharacter} />
                      </p>
                    </TableCell>
                  </TableRow>
                );
              },
            )}
            {!game.complete && game.guesses?.length !== MAX_GUESSES && (
              <GameGuessForm
                chapter={chapter}
                handleChapterChange={handleChapterChange}
                character={character}
                handleCharacterChange={handleCharacterChange}
                errorsByField={errorsByField}
              />
            )}
            {game.failed && (
              <TableRow className="guess failed">
                <TableCell style={{ verticalAlign: 'top' }}>
                  <p>Part {todaysChapter.part}</p>
                  <p>Ch. {todaysDialogue.chapter}</p>
                  <p>{todaysChapter.arc}</p>
                </TableCell>
                <TableCell style={{ verticalAlign: 'top' }}>
                  <p>{todaysDialogue.character}</p>
                  <p>
                    <CharacterAffiliations
                      character={todaysDialogue.character}
                    />
                  </p>
                </TableCell>
              </TableRow>
            )}
            {game.complete && (
              <>
                <TableRow className="guess">
                  <TableCell colSpan={2}>
                    <Box className="results">
                      <Box>{completionMessage}</Box>
                      <Box>
                        <GameShareResults
                          days={today}
                          answer={todaysDialogue}
                          game={game}
                        />
                      </Box>
                    </Box>
                  </TableCell>
                </TableRow>
                <TableRow className="guess">
                  <TableCell colSpan={2}>
                    <GameCountdown
                      today={today}
                      game={game}
                      setGame={setGame}
                    />
                  </TableCell>
                </TableRow>
              </>
            )}
          </TableBody>
          {!game.failed && !game.complete && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2} align="right">
                  <Button
                    onClick={handleEnter}
                    disabled={game.failed || game.complete}
                  >
                    Enter
                  </Button>
                </TableCell>
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </TableContainer>
    </Box>
  );
}
