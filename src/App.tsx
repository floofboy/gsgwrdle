import Game from './game/Game';
import './App.css';
import { ThemeProvider } from '@mui/material';
import { theme, choiTheme } from './constants/theme';
import { useState } from 'react';
import { DateTime } from 'luxon';
import Box from '@mui/material/Box';
import { type Character, Characters } from './constants/enums/Characters';
import { getGameTitle } from './helpers/gameHelper';

export default function App() {
  const searchParams = new URLSearchParams(window.location.search);
  const choiModeEnabledByDefault =
    DateTime.utc().toISODate() === '2027-04-01' || searchParams.has('choiMode');
  const [characterMode, setCharacterMode] = useState<Character | undefined>(
    choiModeEnabledByDefault ? Characters.Choi : undefined,
  );

  return (
    <ThemeProvider
      theme={characterMode === Characters.Choi ? choiTheme : theme}
    >
      <Box
        className="background"
        sx={{
          backgroundImage:
            characterMode === Characters.Choi
              ? 'url("./background-choi.png")'
              : '',
        }}
      ></Box>
      <header>
        <h1>{getGameTitle(characterMode)}</h1>
      </header>
      <main>
        <Game
          characterMode={characterMode}
          setCharacterMode={setCharacterMode}
        />
      </main>
      <footer>
        <a
          href="https://github.com/floofboy/gsgwrdle"
          target="_blank"
          rel="noreferrer"
        >
          Source code
        </a>{' '}
        made available under the MIT License. The background asset was modified
        from the{' '}
        <a href="https://edermunizz.itch.io/pixel-art-city-backgrounds">
          Pixel Art City Backgrounds
        </a>{' '}
        paid asset pack. The GSGW graphics were commissioned from{' '}
        <a href="https://x.com/fizzyjacuzzi">@fizzyjacuzzi</a> and used for this
        website with permission. All included dialogue as well as image assets
        belong to their respective owners, and are not included under the MIT
        license of the project code. Dialogue is used under fair use provisions.
        No part of this project is for profit.
      </footer>
    </ThemeProvider>
  );
}
