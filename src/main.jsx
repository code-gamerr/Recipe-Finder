import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { HashRouter } from "react-router-dom";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import { ExpandedRecipesProvider } from "./context/ExpandedRecipesContext.jsx";

createRoot(document.getElementById("root")).render(
  <HashRouter>
    <FavoritesProvider>
      <ExpandedRecipesProvider>
        <App />
      </ExpandedRecipesProvider>
    </FavoritesProvider>
  </HashRouter>,
);
