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
        made available under the MIT License. All included dialogue belongs to
        their respective owners, and are not included under the MIT license of
        the project code. Dialogue is used under fair use provisions. No part of
        this project is for profit.
      </footer>
    </ThemeProvider>
  );
}
