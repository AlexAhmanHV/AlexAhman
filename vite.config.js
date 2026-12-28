import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { vitePrerenderPlugin } from "vite-prerender-plugin";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { ROUTES, SITE_URL } from "./src/routes.js";
import { DEV_CASES, HEMSIDOR_CASES, hemsidorCasePath } from "./src/paths.js";

// Case som finns i båda spåren har canonical mot utvecklarspåret. De
// förrenderas men lämnas ur sitemapen, som bara ska ange kanoniska adresser.
const NON_CANONICAL = new Set(HEMSIDOR_CASES.filter((slug) => DEV_CASES.includes(slug)).map(hemsidorCasePath));

// sitemap.xml skrivs vid varje bygge från samma adresslista som förrenderas,
// så att den aldrig hamnar ur fas med sajten. Omdirigeringar och adresser med annan canonical tas inte med.
function sitemapPlugin() {
  return {
    name: "sitemap",
    apply: "build",
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10);
      const urls = ROUTES.filter((path) => !NON_CANONICAL.has(path)).map(
        (path) => `  <url><loc>${SITE_URL}${path === "/" ? "/" : path}</loc><lastmod>${lastmod}</lastmod></url>`,
      ).join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

// Exempelsajterna i public/exempel är färdiga statiska sajter. Render öppnar
// mappens index.html själv, men det gör inte Vites utvecklingsserver.
function demoSitesPlugin() {
  return {
    name: "demo-sites",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [path, query] = req.url.split("?");
        if (path.startsWith("/exempel/")) {
          const index = `${path.replace(/\/$/, "")}/index.html`;
          if (existsSync(resolve(__dirname, `public${index}`))) {
            req.url = query ? `${index}?${query}` : index;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    vitePrerenderPlugin({
      renderTarget: "#root",
      prerenderScript: resolve(__dirname, "src/prerender.jsx"),
      additionalPrerenderRoutes: ROUTES,
    }),
    sitemapPlugin(),
    demoSitesPlugin(),
  ],
});
