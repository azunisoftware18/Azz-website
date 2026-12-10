import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import prerender from "@prerenderer/rollup-plugin";
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    prerender({
      routes: [
        "/",
        "/about",
        "/services",
        "/whatwedo",
        "/erp",
        "/fintech",
        "/lms",
        "/ticket",
        "/pricing",
        "/careers",
        "/blog",
        "/contact",
        "/privacy",
        "/terms",
        "/cookie-policy",
      ],
      renderer: "@prerenderer/renderer-puppeteer",
      rendererOptions: {
        renderAfterTime: 3000,
        maxConcurrentRoutes: 2,
        launchOptions: { args: ["--no-sandbox"] },
      },
    }),
  ],
  preview: {
    host: "0.0.0.0",
    allowedHosts: ["azzunique.com", "www.azzunique.com"],
  },
  launchOptions: {
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});
