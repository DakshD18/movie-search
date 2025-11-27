import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/movie-search/", // MUST match your repo name
  plugins: [react()],
});
