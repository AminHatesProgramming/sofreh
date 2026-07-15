import React from 'react';
import ReactDOM from 'react-dom/client';
import { migrateLegacyPersonalData } from '@sofreh/data';
import { fa } from '@sofreh/i18n';
import { registerSW } from 'virtual:pwa-register';
import { App } from './app/App';
import { db } from './db/database';
import './styles.css';

registerSW({ immediate: true });
document.title = fa.brand.personalTitle;
document.querySelector('meta[name="description"]')?.setAttribute('content', fa.brand.tagline);

async function start(): Promise<void> {
  await migrateLegacyPersonalData(db);
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

void start();
