import 'whatwg-fetch';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/raleway/latin-300.css';
import '@fontsource/raleway/latin-400.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider } from '@mui/material';
import App from './App';
import { LoadingState } from './components/common';
import { theme } from './theme';
import './styles.css';

const Admin = React.lazy(() =>
  import('./admin/Admin').then((module) => ({ default: module.Admin })),
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <React.Suspense fallback={<LoadingState />}>
        {window.location.pathname.replace(/\/$/, '') === '/admin' ? <Admin /> : <App />}
      </React.Suspense>
    </ThemeProvider>
  </React.StrictMode>,
);
