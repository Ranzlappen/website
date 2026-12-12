import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { useStore } from './store';
import { loadDict } from './i18n/translate';

document.documentElement.lang = useStore.getState().lang;

// basename derives from Vite's base so a move to a custom domain root
// (WVW_BASE=/) needs no code change.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

// Only the visitor's language is downloaded — wait for it so the first render
// isn't English. (A failed chunk load just falls back to English.)
void loadDict(useStore.getState().lang)
  .catch(() => {})
  .then(() =>
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <BrowserRouter basename={basename}>
          <App />
        </BrowserRouter>
      </StrictMode>,
    ),
  );
