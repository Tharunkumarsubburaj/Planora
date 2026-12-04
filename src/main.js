import { createElement, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.js';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  createElement(StrictMode, null, createElement(App)),
);
