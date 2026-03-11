import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  base: "/Accounting-Dashboard-c/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },

  // server: {
  //   proxy: {
  //     "/api": {
  //       target: "https://mini-erp-system-eight.vercel.app",
  //       changeOrigin: true,
  //       secure: true,
  //     },
  //   },
  // },
});
