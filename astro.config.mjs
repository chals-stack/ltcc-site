// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { writeFileSync, readFileSync, readdirSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const articlesSource = readFileSync(new URL("./src/data/articles.ts", import.meta.url), "utf8");
const articleDates = Object.fromEntries(
  [...articlesSource.matchAll(/slug: "([^"]+)"[\s\S]*?date: "([^"]+)"/g)].map((match) => [match[1], match[2]]),
);

/** @returns {import("astro").AstroIntegration} */
function sitemapXml() {
  return {
    name: "ltcc-sitemap-xml",
    hooks: {
      "astro:build:done": ({ pages, dir }) => {
        const urls = pages
          .map((page) => page.pathname)
          .filter((pathname) => pathname !== "404.html" && !pathname.endsWith("404/"))
          .map((pathname) => {
            const path = pathname === "" ? "/" : `/${pathname}`.replace(/\/+/g, "/");
            const normalized = path.endsWith("/") || path === "/" ? path : `${path}/`;
            const slug = normalized.split("/").filter(Boolean).at(-1) ?? "";
            const lastmod = articleDates[slug] ?? "2026-12-29";
            return `  <url><loc>https://ltcc-us.vercel.app${normalized === "/" ? "/" : normalized}</loc><lastmod>${lastmod}</lastmod></url>`;
          });
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
        writeFileSync(fileURLToPath(new URL("sitemap.xml", dir)), xml);
      },
    },
  };
}

/** Externalize build-time inline scripts and styles so the production CSP needs no unsafe-inline. */
/** @returns {import("astro").AstroIntegration} */
function externalizeInlineAssets() {
  return {
    name: "ltcc-externalize-inline-assets",
    hooks: {
      "astro:build:done": ({ dir }) => {
        const output = fileURLToPath(dir);
        const assets = join(output, "_astro");
        mkdirSync(assets, { recursive: true });

        /** @param {string} body @param {"js" | "css"} extension */
        const emit = (body, extension) => {
          const hash = createHash("sha256").update(body).digest("hex").slice(0, 20);
          const name = "inline." + hash + "." + extension;
          writeFileSync(join(assets, name), body);
          return "/_astro/" + name;
        };

        /** @param {string} folder */
        const visit = (folder) => {
          for (const entry of readdirSync(folder, { withFileTypes: true })) {
            const path = join(folder, entry.name);
            if (entry.isDirectory()) {
              visit(path);
            } else if (entry.isFile() && entry.name.endsWith(".html")) {
              const html = readFileSync(path, "utf8");
              const updated = html.replace(
                /<(script|style)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi,
                (whole, tag, attributes = "", body) => {
                  if (tag.toLowerCase() === "style") {
                    if (attributes.trim()) throw new Error("Unsupported inline style attributes: " + path);
                    return '<link rel="stylesheet" href="' + emit(body, "css") + '">';
                  }
                  const attrs = attributes.trim();
                  if (attrs === 'type="application/ld+json"' || /\bsrc\s*=/i.test(attrs)) return whole;
                  if (attrs !== "" && attrs !== 'type="module"') {
                    throw new Error("Unsupported inline script attributes in " + path + ": " + attrs);
                  }
                  if (/\bimport\s*\(|\bimport\s*["'{*]|\bfrom\s*["']/.test(body)) {
                    throw new Error("Inline script with module dependencies in " + path);
                  }
                  return "<script" + attributes + ' src="' + emit(body, "js") + '"></script>';
                },
              );
              writeFileSync(path, updated);
            }
          }
        };
        visit(output);
      },
    },
  };
}

export default defineConfig({
  site: "https://ltcc-us.vercel.app",
  trailingSlash: "always",
  integrations: [
    sitemap({
      serialize(item) {
        const slug = item.url.split("/").filter(Boolean).at(-1) ?? "";
        item.lastmod = articleDates[slug] ?? "2026-12-29";
        return item;
      },
    }),
    sitemapXml(),
    externalizeInlineAssets(),
  ],
  compressHTML: true,
});
