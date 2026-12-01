import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@ds/components": fileURLToPath(new URL("./src/components/index.ts", import.meta.url)),
      "@ds/theme": fileURLToPath(new URL("./src/theme/index.ts", import.meta.url)),
    },
  },
});
