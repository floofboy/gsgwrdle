import { createTheme } from '@mui/material';

export const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: {
      main: '#b0bbf2',
      light: '#dbe1ff',
    },
    secondary: {
      main: '#6ebbe3',
      light: '#d9f0ff',
    },
    text: {
      primary: '#ffffff',
    },
  },
});
