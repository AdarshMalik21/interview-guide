import { defineConfig } from "electron-vite";
import react from "@vitejs/plugin-react";
export default defineConfig(async () => ({
  main: {},
  preload: {},
  renderer: {
    plugins: [react(), (await import("@tailwindcss/vite")).default()],
  },
}));
