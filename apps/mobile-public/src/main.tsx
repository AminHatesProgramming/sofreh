import React from 'react';
import ReactDOM from 'react-dom/client';
import { faPublic as fa } from '@sofreh/i18n';
import { App } from './app/App';
import './styles.css';

document.title = fa.brand.publicTitle;
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
