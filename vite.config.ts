import { defineConfig } from "vite";

// Builds the docs demo (demo/index.html). Served at the repo subpath on
// GitHub Pages, at the root locally.
export default defineConfig(({ command }) => ({
    root: "demo",
    base: command === "build" ? "/react-geolocated/" : "/",
    build: {
        outDir: "dist",
        emptyOutDir: true,
    },
}));
