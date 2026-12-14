import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import 'lenis/dist/lenis.css';
import AppErrorBoundary from './components/AppErrorBoundary.jsx';
import ScrollLayout from './components/ScrollLayout.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppErrorBoundary><ScrollLayout /></AppErrorBoundary>
    </BrowserRouter>
  </StrictMode>
);
