import Game from './game/Game';
import './App.css';
import { ThemeProvider } from '@mui/material';
import { theme } from './constants/theme';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <header>
        <h1>GSGWrdle</h1>
      </header>
      <main>
        <Game />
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
        paid asset pack. The Kim Soleum graphic was commissioned from{' '}
        <a href="https://x.com/fizzyjacuzzi">@fizzyjacuzzi</a> and used for this
        website with permission. All included dialogue as well as image assets
        belong to their respective owners, and are not included under the MIT
        license of the project code. Dialogue is used under fair use provisions.
        No part of this project is for profit.
      </footer>
    </ThemeProvider>
  );
}
