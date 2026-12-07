import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './design/tokens.css';
import './design/global.css';
import './design/landing.css';
import './design/opportunities.css';
import './design/role-details.css';
import './design/application.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import './design/review.css';
