/*import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '.././src/theme.jsx';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <ThemeProvider theme={theme}>
  <CssBaseline />
  <App />
</ThemeProvider>
  </StrictMode>,
)
*/
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// ✅ Redux setup
import { Provider } from 'react-redux';
import store from './redux/store'; // ✅ make sure folder name is redux, not resdux

// ✅ MUI setup (optional)
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <Provider store={store}> {/* 🟢 Redux Provider */}
    <ThemeProvider theme={theme}> {/* Optional */}
      <CssBaseline />
      <App />
    </ThemeProvider>
  </Provider>
);
