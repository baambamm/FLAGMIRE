import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages project site: https://baambamm.github.io/FLAGMIRE/
  base: "/FLAGMIRE/",
  root: ".",
  publicDir: "public",
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
  },
});
