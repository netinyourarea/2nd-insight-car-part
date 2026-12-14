import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// GITHUB_PAGES=true builds a fully prerendered static site (no server) for GitHub Pages.
const staticSite = process.env.GITHUB_PAGES === "true";

export default defineConfig(({ command }) => ({
  resolve: { tsconfigPaths: true },
  plugins: [
    command === "build" && !staticSite ? cloudflare({ viteEnvironment: { name: "ssr" } }) : null,
    tanstackStart(
      staticSite
        ? { prerender: { enabled: true, crawlLinks: true } }
        : { server: { entry: "server" } },
    ),
    viteReact(),
    tailwindcss(),
  ],
}));
