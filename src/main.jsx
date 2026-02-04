import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AuthProvaider from "./context/AuthProvaider.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvaider>
    <StrictMode>
      <App />
    </StrictMode>
  </AuthProvaider>,
);
