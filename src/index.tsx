import './index.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { App } from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Missing root element');
const app = <HelmetProvider><BrowserRouter><App /></BrowserRouter></HelmetProvider>;
// Some static hosts fall back to the home shell for unknown URLs.
const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
const path = window.location.pathname.replace(/\/$/, '') || '/';
if (root.hasChildNodes() && (!canonical || new URL(canonical.href).pathname === path)) {
  hydrateRoot(root, app);
}
else createRoot(root).render(app);
