import { createTheme } from '@mui/material';

export const theme = createTheme({
  cssVariables: true,
  typography: {
    fontFamily: ['Galmuri11', 'Galmuri14', '"Noto Sans"', 'sans-serif'].join(
      ',',
    ),
  },
  palette: {
    // purple
    primary: {
      main: '#5e5da4',
      light: '#b0bbf2',
      [100]: '#dbe1ff',
      dark: '#4d3c92',
    },
    // blue
    secondary: {
      main: '#4e7899',
      light: '#6ebbe3',
    },
    info: {
      main: '#4e7899',
    },
    // green
    success: {
      main: '#6aad97',
    },
    // yellow
    warning: {
      main: '#fded9d',
    },
    // dark blue
    background: {
      default: '#12234a',
      paper: '#0e1b31',
    },
    text: {
      primary: '#ffffff',
      disabled: '#6ebbe3',
    },
  },
  components: {
    MuiLink: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: theme.palette.primary.light,
          textDecorationColor: theme.palette.primary.light,
          '&:hover': {
            color: theme.palette.secondary.light,
            textDecorationColor: theme.palette.secondary.light,
          },
        }),
      },
    },
  },
});
