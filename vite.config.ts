import vinext from "vinext";
import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

export default defineConfig({
  plugins: [vinext(), preact()],
});
