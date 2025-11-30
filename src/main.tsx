import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App.tsx';
import { ThemeProvider } from './context/ThemeContext';
import { initPreloading } from './utils/preload';

// Initialize preloading for critical resources
initPreloading();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
