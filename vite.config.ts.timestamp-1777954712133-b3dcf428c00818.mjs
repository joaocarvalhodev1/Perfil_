// vite.config.ts
import { defineConfig } from "file:///C:/Users/jackw/OneDrive/%C3%81rea%20de%20Trabalho/perfil/node_modules/vite/dist/node/index.js";
import react from "file:///C:/Users/jackw/OneDrive/%C3%81rea%20de%20Trabalho/perfil/node_modules/@vitejs/plugin-react-swc/index.js";
import path from "path";
var __vite_injected_original_dirname = "C:\\Users\\jackw\\OneDrive\\\xC1rea de Trabalho\\perfil";
var vite_config_default = defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080
  },
  plugins: [react()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__vite_injected_original_dirname, "./src")
    }
  }
}));
export {
  vite_config_default as default
};