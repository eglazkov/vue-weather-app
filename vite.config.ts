import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import svgLoader from "vite-svg-loader";
import vueDevTools from "vite-plugin-vue-devtools";

import path from "path";

export default defineConfig({
  plugins: [vue(), tailwindcss(), svgLoader(), vueDevTools()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "~": path.resolve(__dirname, "./src/assets"),
    },
  },
});
