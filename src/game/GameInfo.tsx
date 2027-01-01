import { Box, Button, Checkbox, FormControlLabel, Stack } from '@mui/material';
import DownIcon from '@mui/icons-material/KeyboardArrowDown';
import UpIcon from '@mui/icons-material/KeyboardArrowUp';
import InfoIcon from '@mui/icons-material/Info';
import SettingsIcon from '@mui/icons-material/Settings';
import { MAX_GUESSES } from '../helpers/gameHelper';
import React, { useState } from 'react';
import type { GameResult } from '../types/Game';
import './GameInfo.css';

export default function GameInfo({
  game,
  guideMode = false,
  handleGuideModeChange,
  nostalgiaMode,
  handleNostalgiaModeChanged,
}: {
  game: GameResult;
  guideMode?: boolean;
  handleGuideModeChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  nostalgiaMode: boolean;
  handleNostalgiaModeChanged: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;
}) {
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showGameModes, setShowGameModes] = useState(false);
  const handleShowGameModes = () => {
    if (!showGameModes) {
      setShowHowToPlay(false);
    }
    setShowGameModes(!showGameModes);
  };
  const handleShowHowToPlay = () => {
    if (!showHowToPlay) {
      setShowGameModes(false);
    }
    setShowHowToPlay(!showHowToPlay);
  };

  return (
    <Box className="info">
      <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
        <Button
          fullWidth
          onClick={handleShowHowToPlay}
          startIcon={<InfoIcon />}
          sx={{ opacity: showGameModes ? '50%' : '100%' }}
        >
          <p>
            <span>How to play</span>
            {showHowToPlay ? <UpIcon /> : <DownIcon />}
          </p>
        </Button>
        <Button
          fullWidth
          onClick={handleShowGameModes}
          startIcon={<SettingsIcon />}
          sx={{ opacity: showHowToPlay ? '50%' : '100%' }}
        >
          <p>
            <span>Game Modes</span>
            {showGameModes ? <UpIcon /> : <DownIcon />}
          </p>
        </Button>
      </Stack>
      <Box
        className="details"
        sx={{
          maxHeight: showHowToPlay ? '750px' : '0rem',
        }}
      >
        <p>
          You have {MAX_GUESSES} guesses to identify who said this dialogue
          line, and where it was said. After each guess, you'll receive clues to
          lead you closer to escape:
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
      <Box
        className="details"
        sx={{
          maxHeight: showGameModes ? '750px' : '0rem',
        }}
      >
        <p>
          <FormControlLabel
            control={
              <Checkbox
                color="secondary"
                checked={guideMode}
                onChange={handleGuideModeChange}
                disabled={!!game.guesses?.length}
                sx={{
                  color: '#6ebbe3',
                  '&.Mui-checked': {
                    color: '#6ebbe3',
                  },
                }}
              />
            }
            label="Guide Mode"
          />
          <span className="caption">
            *This cannot be modified once a game has begun.
          </span>
          In this mode, arrows are added to your chapter guesses, indicating
          whether the actual chapter comes after or before your guessed chapter.
          For example,{' '}
          <span className="partial">
            Ch. 66 <UpIcon />
          </span>{' '}
          indicates that the actual chapter is after Ch. 66, while{' '}
          <span className="partial">
            Ch. 130 <DownIcon />
          </span>{' '}
          would indicate the actual chapter is before Ch. 130.
        </p>

        <p>
          <FormControlLabel
            control={
              <Checkbox
                color="secondary"
                checked={nostalgiaMode}
                onChange={handleNostalgiaModeChanged}
                sx={{
                  color: '#6ebbe3',
                  '&.Mui-checked': {
                    color: '#6ebbe3',
                  },
                }}
              />
            }
            label="Nostalgia Mode"
          />
          <br />
          This mode allows you play through random past GSGWrdle games.{' '}
          <strong>Your Nostalgia Mode progress will not be saved</strong> on
          refresh, on exiting Nostalgia Mode, or after you start a new game.
          However, exiting Nostalgia Mode will restore your daily game progress.
        </p>
      </Box>
    </Box>
  );
}
