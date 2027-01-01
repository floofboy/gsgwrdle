import { useState } from 'react';
import { Alert, Button, Snackbar } from '@mui/material';
import type { GameGuess, GameResult } from '../types/Game';
import { MAX_GUESSES, getMatches } from '../helpers/gameHelper';
import { Matches, type Match } from '../constants/enums/Matches';

const MATCHES_TO_EMOJIS: Record<Match, string> = {
  [Matches.Full]: '🟩',
  [Matches.Partial]: '🟨',
  [Matches.None]: '⬛',
};

export function GameShareResults({
  gameNumber,
  answer,
  game,
  guideMode = false,
  nostalgiaMode = false,
}: {
  gameNumber: number;
  answer: GameGuess;
  game: GameResult;
  guideMode?: boolean;
  nostalgiaMode?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const results = [
    `GSGWrdle #${gameNumber}: ${game.failed ? 'X' : game.guesses.length}/${MAX_GUESSES}`,
  ];

  if (guideMode || nostalgiaMode) {
    const modes = [];
    if (guideMode) modes.push('[Guided]');
    if (nostalgiaMode) modes.push('[Nostalgia]');
    results.push(modes.join(' '));
  }

  results.push('---', '📝⚔️🔢🧑‍💼🏢');

  for (const guess of game.guesses) {
    const matches = getMatches(answer, guess);
    let guessDisplay = '';
    for (const [type, match] of Object.entries(matches)) {
      if (!guideMode || type !== 'chapter' || match === Matches.Full) {
        guessDisplay += MATCHES_TO_EMOJIS[match];
        continue;
      }

      guessDisplay += guess.chapter > answer.chapter ? '🔽' : '🔼';
    }
    results.push(guessDisplay);
  }

  let text = `${results.join('\n')}\n`;
  const handleShare = async () => {
    const usesTouchScreen = window.matchMedia('(pointer: coarse)').matches;
    const hasSmallScreen = window.innerWidth <= 800;

    if (navigator.share && usesTouchScreen && hasSmallScreen) {
      try {
        await navigator.share({
          text,
          url: 'https://floofboy.github.io/gsgwrdle/',
        });
        return;
      } catch {
        // Fallback to copying to clipboard
      }
    }

    try {
      text += '\nhttps://floofboy.github.io/gsgwrdle/';
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      window.prompt('Copy these results:', text);
    }
  };

  return (
    <>
      <Button variant="outlined" onClick={handleShare}>
        Share
      </Button>

      <Snackbar
        open={copied}
        autoHideDuration={60000}
        onClose={() => setCopied(false)}
      >
        <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
          Copied to clipboard!
        </Alert>
      </Snackbar>
    </>
  );
}
