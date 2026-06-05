import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Lenis from "lenis";
import { ThemeProvider } from "./context/ThemeContext";

// Global Styles
import "./styles/global.css";
import "./styles/theme.css";

/* ================================
   Lenis Smooth Scroll
================================ */

const lenis = new Lenis({
  lerp: 0.08,
  smoothWheel: true,
  syncTouch: false,    // was: syncTouch (still valid)
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
  autoRaf: true,       // handles RAF loop automatically — remove manual raf() below
});

/* ================================
   React Root
================================ */

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

/* ================================
   Render App
================================ */

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);