import react from "@vitejs/plugin-react";
import { createServer, type Plugin, type ViteDevServer } from "vite";
import type { PageId } from "./src/render.tsx";

type Renderer = typeof import("./src/render.tsx");

const pageByFile: Record<string, PageId> = {
  "/index.html": "home",
  "/privacidade/index.html": "privacy",
  "/404.html": "notFound",
};

/** Entrega HTML pronto no build e no dev: o React só roda aqui, nunca no navegador. */
export function prerender(siteUrl: string | undefined, base: string): Plugin {
  let server: ViteDevServer | undefined;
  let isBuild = false;

  return {
    name: "prerender",
    configResolved(config) {
      isBuild = config.command === "build";
    },
    configureServer(devServer) {
      server = devServer;
    },
    async buildStart() {
      if (!isBuild) return;
      server = await createServer({
        configFile: false,
        base,
        appType: "custom",
        logLevel: "error",
        plugins: [react()],
        server: { middlewareMode: true, hmr: false, ws: false },
      });
    },
    async closeBundle() {
      if (isBuild) await server?.close();
    },
    transformIndexHtml: {
      order: "pre",
      async handler(html, { path }) {
        const page = pageByFile[path];
        if (!server || !page) throw new Error(`Página sem prerender: ${path}`);
        const { render } = (await server.ssrLoadModule("/src/render.tsx")) as Renderer;
        const { head, body } = render(page, siteUrl);
        return html.replace("<!--head-->", () => head).replace("<!--body-->", () => body);
      },
    },
    generateBundle() {
      const robots = siteUrl
        ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
        : "User-agent: *\nAllow: /\n";
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
      if (!siteUrl) return;
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`,
      });
    },
  };
}
