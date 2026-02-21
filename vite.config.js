import react from "@vitejs/plugin-react";
import fs from "fs";
import { defineConfig } from "vite";

// vite.config.js
export default {
  server: {
    port: 53000,
    https: true,      // Active HTTPS ici, PAS en ligne de commande
    strictPort: true,
    host: true
  }
}