import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";
import "../styles.css";
import "./site.css";
import { Site } from "./Site";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HeroUIProvider locale="es-EC">
      <Site />
    </HeroUIProvider>
  </StrictMode>,
);
