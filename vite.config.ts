import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const hostBase = "/extensoes/goalfy";
  const base = mode === "production" ? hostBase : "/";
  return {
    plugins: [react()],
    base: base,
  };
});
