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
import { Alert, Link, TableFooter } from '@mui/material';
import CharacterAffiliations from './CharacterAffiliations';
import { useState } from 'react';
import { Characters, type Character } from '../constants/enums/Characters';
import { GameShareResults } from './GameShareResults';
import { MAX_GUESSES, getMatches } from '../helpers/gameHelper';
import { DateTime } from 'luxon';
import GameCountdown from './GameCountdown';
import GameInfo from './GameInfo';
import DownIcon from '@mui/icons-material/KeyboardArrowDown';
import UpIcon from '@mui/icons-material/KeyboardArrowUp';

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
    quote.startsWith('-') ||
    quote.startsWith('–')
  ) {
    return quote;
  }

  return `${QUOTES[key].open}${quote}${QUOTES[key].close}`;
};

const chapterNumberIsInvalid = (chapter: unknown) =>
  !chapter ||
  typeof chapter !== 'number' ||
  isNaN(chapter) ||
  chapter < 1 ||
  chapter > LATEST_CHAPTER;

const getCompletionMessage = (game: GameResult) => {
  if (!game.complete) return '';
  switch (game.guesses?.length) {
    case 1:
      return '☀️ This Darkness didn\'t stand a chance! Is this the second coming of the Destruction King Rookie?';
    case 2:
      return '🌤️ Just two tries? You really wanted to escape...';
    case 3:
      return '⛅ A manual-perfect escape. How long have you been working at this company?';
    case 4:
      return '🌦️ A solid showing that no one can berate.';
    case 5:
      return '🌧️ You made it through, but these words may haunt your mind...';
    case 6:
      if (game.failed) {
        return `🌀 You couldn't get it in ${MAX_GUESSES} guesses... you'll wander this Darkness until tomorrow.`;
      }
      return '⛈️ As long as you survive, it\'s all okay... right?';
  }
};

const getDateFromGameNumber = (gameNumber: number) =>
  BASE_DATE.plus({ days: gameNumber - 1 }).toISODate();

export default function Game() {
  const gameHookValue = useLocalStorageWithDefault<GameResult>(
    GAME_CONTEXT_KEY,
    getDefaultGameContext(),
  );
  const [dailyGame, setDailyGame] = gameHookValue;
  const [nostalgiaGame, setNostalgiaGame] = useState<GameResult>({
    ...getDefaultGameContext(),
    guideMode: dailyGame.guideMode,
  });
  const [nostalgiaMode, setNostalgiaMode] = useState(false);
  const game = nostalgiaMode ? nostalgiaGame : dailyGame;
  const setGame = nostalgiaMode ? setNostalgiaGame : setDailyGame;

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
  const todaysAnswer = DIALOGUES[today % DIALOGUES.length];

  const [gameNumber, setGameNumber] = useState(today + 1);
  const [answer, setAnswer] = useState(todaysAnswer);
  const [errorsByField, setErrorsByField] = useState<Record<string, string>>(
    {},
  );
  const [chapter, setChapter] = useState<number | ''>();
  const [character, setCharacter] = useState<Character | ''>('');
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
      chapter === answer.chapter && character === answer.character;
    const maxGuessesReached = newGame.guesses.length === MAX_GUESSES;
    newGame.complete = guessed || maxGuessesReached;
    newGame.failed = maxGuessesReached && !guessed;

    setErrorsByField({});
    setGame(newGame);
  };

  const handleGuideModeChange = (event: React.ChangeEvent<HTMLInputElement>) =>
    setGame({ ...game, guideMode: event.target.checked });
  const handleNostalgiaModeChanged = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setNostalgiaMode(event.target.checked);
    setErrorsByField({});
    setChapter('');
    setCharacter('');

    if (event.target.checked) {
      rerollAnswer();
    } else {
      setAnswer(todaysAnswer);
      setGameNumber(today + 1);
    }
  };

  const rerollAnswer = () => {
    const randomGameIndex = Math.floor(Math.random() * today);
    setAnswer(DIALOGUES[randomGameIndex]);
    setGameNumber(randomGameIndex + 1);
    setNostalgiaGame({ ...nostalgiaGame, ...getDefaultGameContext() });
    setErrorsByField({});
    setChapter('');
    setCharacter('');
  };

  return (
    <Box className="game">
      <img
        src="./kse.png"
        alt="An image of KSE peeking out from behind the quotes"
      />
      <Box className="quotes">
        <h4>
          Game #{gameNumber}: {getDateFromGameNumber(gameNumber)}
        </h4>
        <h2>{formatQuote(answer, 'eng')}</h2>
        <h3>{formatQuote(answer, 'kr')}</h3>
      </Box>

      <GameInfo
        game={game}
        guideMode={game.guideMode}
        handleGuideModeChange={handleGuideModeChange}
        nostalgiaMode={nostalgiaMode}
        handleNostalgiaModeChanged={handleNostalgiaModeChanged}
      />

      <TableContainer component={Paper}>
        <Table sx={{ tableLayout: 'fixed', width: '100%' }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '50%' }}>Chapter</TableCell>
              <TableCell sx={{ width: '50%' }}>Character</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {game.guesses.map((guess) => {
              const matches = getMatches(answer, guess);
              return (
                <TableRow
                  className="guess"
                  key={`${guess.character}-${guess.chapter}`}
                >
                  <TableCell style={{ verticalAlign: 'top' }}>
                    <p className={matches.part}>
                      Part {CHAPTERS[guess.chapter]?.part ?? 'Not Found'}
                    </p>
                    <p className={matches.chapter}>
                      <span>Ch. {guess.chapter}</span>
                      {guess.chapter > answer.chapter && game.guideMode && (
                        <DownIcon />
                      )}
                      {guess.chapter < answer.chapter && game.guideMode && (
                        <UpIcon />
                      )}
                    </p>
                    <p className={matches.arc}>
                      {CHAPTERS[guess.chapter]?.arc ?? 'Not Found'}
                    </p>
                  </TableCell>
                  <TableCell style={{ verticalAlign: 'top' }}>
                    <p className={matches.character}>{guess.character}</p>
                    <p className={matches.affiliations}>
                      <CharacterAffiliations character={guess.character} />
                    </p>
                  </TableCell>
                </TableRow>
              );
            })}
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
              <>
                <TableRow>
                  <TableCell colSpan={2} align="center">
                    The Answer
                  </TableCell>
                </TableRow>
                <TableRow className="guess failed">
                  <TableCell style={{ verticalAlign: 'top' }}>
                    <p>Part {CHAPTERS[answer.chapter]?.part}</p>
                    <p>Ch. {answer.chapter}</p>
                    <p>{CHAPTERS[answer.chapter]?.arc}</p>
                  </TableCell>
                  <TableCell style={{ verticalAlign: 'top' }}>
                    <p>{answer.character}</p>
                    <p>
                      <CharacterAffiliations character={answer.character} />
                    </p>
                  </TableCell>
                </TableRow>
              </>
            )}
            {game.complete && (
              <>
                <TableRow className="guess">
                  <TableCell colSpan={2}>
                    <Box className="results">
                      <Box>{getCompletionMessage(game)}</Box>
                      <Box>
                        <GameShareResults
                          gameNumber={gameNumber}
                          answer={answer}
                          game={game}
                          guideMode={game.guideMode}
                          nostalgiaMode={nostalgiaMode}
                        />
                      </Box>
                    </Box>
                  </TableCell>
                </TableRow>
                {nostalgiaMode && (
                  <TableRow className="guess">
                    <TableCell colSpan={2}>
                      <Button
                        onClick={rerollAnswer}
                        variant="contained"
                        color="secondary"
                        fullWidth
                      >
                        Try again?
                      </Button>
                    </TableCell>
                  </TableRow>
                )}
                {!nostalgiaMode && (
                  <TableRow className="guess">
                    <TableCell colSpan={2}>
                      <GameCountdown
                        today={today}
                        game={game}
                        setGame={setGame}
                      />
                    </TableCell>
                  </TableRow>
                )}
              </>
            )}
          </TableBody>
          {!game.failed && !game.complete && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2} align="right">
                  <Button
                    onClick={handleEnter}
                    variant="contained"
                    color="secondary"
                    fullWidth
                  >
                    Enter
                  </Button>
                </TableCell>
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </TableContainer>
      <Alert variant="filled" severity="info" icon={false}>
        <img src="./kse.png" />
        <span>
          Have a favourite piece of dialogue you want to see? Add it to the{' '}
          <Link href="https://drive.proton.me/urls/30AMAWENQW#suigbBVICb2u">
            spreadsheet here
          </Link>
          !
        </span>
      </Alert>
    </Box>
  );
}
