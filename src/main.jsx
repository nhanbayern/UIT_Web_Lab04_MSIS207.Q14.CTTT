import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider, AuthProvider } from "./contexts/AppContext";
import { router } from "./router";
import "./index.css";

/**
 * Main entry point for Lab 4 - React Intermediate
 * Implements all 7 sections from the lab guide
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
