import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { registerSW } from "virtual:pwa-register";

// Register service worker — auto-update in background
registerSW({
  onNeedRefresh() {},
  onOfflineReady() {
    console.log("Apnos siap digunakan offline");
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
