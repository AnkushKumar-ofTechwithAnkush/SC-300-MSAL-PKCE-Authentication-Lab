
import React from "react";
import ReactDOM from "react-dom/client";
import { MsalProvider } from "@azure/msal-react";

import App from "./App.jsx";
import { msalInstance } from "./authConfig.js";
import "./index.css";

async function startApp() {
  // Initialize Microsoft Authentication Library
  await msalInstance.initialize();

  // Restore the previously signed-in account, if available
  const accounts = msalInstance.getAllAccounts();

  if (accounts.length > 0) {
    msalInstance.setActiveAccount(accounts[0]);
  }

  // Make MSAL available throughout the React application
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <MsalProvider instance={msalInstance}>
        <App />
      </MsalProvider>
    </React.StrictMode>
  );
}

startApp().catch(console.error);
