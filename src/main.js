// import { createElement, StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import App from './App.js';
// import './styles/index.css';

// createRoot(document.getElementById('root')).render(
//   createElement(StrictMode, null, createElement(App)),
// );

import { createElement, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";

import App from "./App.js";
import "./styles/index.css";

// Register PWA Service Worker
registerSW({
  immediate: true,

  onNeedRefresh() {
    console.log("New application version available!");
  },

  onOfflineReady() {
    console.log("Planora is ready to work offline!");
  },
});

createRoot(document.getElementById("root")).render(
  createElement(StrictMode, null, createElement(App)),
);
