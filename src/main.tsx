import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './styles/base.css';
import './styles/map.css';
import './styles/who.css';
import './styles/contact.css';
import './styles/work.css';
import './styles/framework.css';
import './styles/api.css';
import './styles/path.css';
import './styles/phone.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production page is pre-rendered; the dev server starts from an empty root.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
