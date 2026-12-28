import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { prerender } from "./prerender.ts";

const fromRoot = (file: string) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd(), "SITE_").SITE_URL?.replace(/\/+$/, "");
  if (siteUrl && !siteUrl.startsWith("https://")) {
    throw new Error("SITE_URL precisa começar com https://");
  }

  // No GitHub Pages o site fica em uma subpasta: ela vem do próprio SITE_URL.
  const base = siteUrl ? `${new URL(siteUrl).pathname.replace(/\/$/, "")}/` : "/";

  return {
    base,
    appType: "mpa",
    plugins: [react(), tailwindcss(), prerender(siteUrl || undefined, base)],
    build: {
      // A CSP bloqueia data: URIs, então nada pode ser embutido no CSS.
      assetsInlineLimit: 0,
      rollupOptions: {
        input: [fromRoot("index.html"), fromRoot("privacidade/index.html"), fromRoot("404.html")],
      },
    },
  };
});
