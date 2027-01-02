import { createTheme, type ThemeOptions } from '@mui/material';

export const themeOptions: ThemeOptions = {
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
      dark: '#12234a',
    },
    info: {
      main: '#4e7899',
      contrastText: '#473245',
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
      secondary: '#0e1b31',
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
};

export const theme = createTheme(themeOptions);
export const choiTheme = createTheme({
  ...themeOptions,
  palette: {
    // yellow
    primary: {
      main: '#fefbc1',
      light: '#ffffbe',
      [100]: '#dbe1ff',
      dark: '#f4e39c',
    },
    // dusty red
    secondary: {
      main: '#ca859a',
      light: '#ffebf1',
      dark: '#7c667c',
    },
    info: {
      main: '#ca859a',
    },
    // green
    success: {
      main: '#6aad97',
    },
    // yellow
    warning: {
      main: '#fded9d',
    },
    // yellow
    background: {
      default: '#fded9d',
      paper: '#ebc796',
    },
    text: {
      primary: '#594557',
      secondary: '#1a181a',
      disabled: '#322332',
    },
  },
});
