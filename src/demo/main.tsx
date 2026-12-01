import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";
import "../styles.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HeroUIProvider locale="es-EC">
      <App />
    </HeroUIProvider>
  </StrictMode>,
);
