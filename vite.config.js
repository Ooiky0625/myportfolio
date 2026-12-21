import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { projects } from "./src/data/portfolio.js"

const SITE = "https://ooiky.vercel.app"

// Writes sitemap.xml and robots.txt into the build from the project list,
// so a new project (e.g. the FYP) is listed for search engines without editing anything else.
function seoFiles() {
  return {
    name: "seo-files",
    apply: "build",
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = ["/", ...projects.map((p) => `/project/${p.id}`)]
      const sitemap =
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
        `\n</urlset>\n`
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap })
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), seoFiles()],
  // three.js is one ~135 KB (gzip) chunk, loaded only for the 3D flow and the game
  build: { outDir: "build", chunkSizeWarningLimit: 600 },
})
