import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#d0ab94', contrastText: '#15100c' },
    secondary: { main: '#ba1657' },
    background: { default: '#050505', paper: '#131313' },
    text: { primary: '#f5f3ef', secondary: '#bdb8b3' },
    divider: '#3e332b',
  },
  typography: {
    fontFamily: 'Poppins, Arial, sans-serif',
    fontSize: 14,
    h1: { fontFamily: 'Raleway, Arial, sans-serif', fontWeight: 300 },
    h2: { fontFamily: 'Raleway, Arial, sans-serif', fontWeight: 300 },
    h3: { fontFamily: 'Raleway, Arial, sans-serif', fontWeight: 300 },
    button: { fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.04em' },
  },
  shape: { borderRadius: 2 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 44, paddingLeft: 22, paddingRight: 22 } },
    },
    MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
    MuiDialog: { defaultProps: { fullWidth: true, maxWidth: 'md' } },
  },
});
