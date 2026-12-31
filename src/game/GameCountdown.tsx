import { Box } from '@mui/material';
import { DateTime, Duration } from 'luxon';
import { BASE_DATE } from '../constants/chapters';
import type { GameResult } from '../types/Game';
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { getDefaultGameContext } from './contexts/GameContext';

const getCleanDuration = (tomorrow: DateTime) =>
  tomorrow
    .diff(DateTime.utc(), ['hours', 'minutes', 'seconds'])
    .shiftTo('seconds')
    .mapUnits((unit) => Math.round(unit))
    .rescale();

export default function GameCountdown({
  today,
  game,
  setGame,
}: {
  today: number;
  game: GameResult;
  setGame: Dispatch<SetStateAction<GameResult>>;
}) {
  const tomorrow = BASE_DATE.plus({ days: today + 1 });
  const [duration, setDuration] = useState<Duration>(
    getCleanDuration(tomorrow),
  );

  useEffect(() => {
    const countdown = setInterval(() => {
      const currentDuration = getCleanDuration(tomorrow);
      setDuration(currentDuration);

      if (currentDuration.seconds < 0) {
        setGame({ ...game, ...getDefaultGameContext() });
        clearInterval(countdown);
      }
    }, 1000);

    return () => clearInterval(countdown);
  }, [tomorrow, game, setGame]);

  return (
    <Box>
      <span>
        Time until next game: <strong>{duration.toHuman()}</strong>
      </span>
    </Box>
  );
}
