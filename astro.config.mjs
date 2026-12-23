// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

import cloudflare from "@astrojs/cloudflare";

import tailwindcss from "@tailwindcss/vite";

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://vendocarro.jscafidi616.workers.dev";
const SITE_NAME = "VendoCarro";
const SITE_LANG = "es-CR";

// Keep lightweight SEO entries here (or sync them from a shared JSON/JS file)
// so astro:build:done stays fast and never hits TS/asset loader issues.
const CARS_SEO = [
  {
    slug: "kiario2013",
    title: "Venta Kia Rio Hatchback 2013",
    model: "Kia Rio Hatchback 2013",
    engine: "1,400 cc",
    transmission: "Manual de 6 velocidades",
    priceColones: 3_600_000,
    currency: "CRC",
    includes: ["Marchamo 2027 pago", "Traspaso incluido"],
    location: "San Isidro de El General, Pérez Zeledón, San José, Costa Rica",
    lastmod: "2026-12-22",
    priority: "1.0",
  },
];

/**
 * @returns {import('astro').AstroIntegration}
 */
function seoArtifacts() {
  return {
    name: "seo-artifacts",
    hooks: {
      "astro:build:done": ({ dir }) => {
        const outDir = fileURLToPath(dir);
        mkdirSync(outDir, { recursive: true });

        // 1. robots.txt
        const robots = [
          "User-agent: *",
          "Allow: /",
          "",
          `Sitemap: ${SITE_URL}/sitemap.xml`,
        ].join("\n");

        // 2. sitemap.xml (root + every car slug)
        const urls = [
          `  <url>\n    <loc>${SITE_URL}/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`,
          ...CARS_SEO.map(
            (car) =>
              `  <url>\n    <loc>${SITE_URL}/${car.slug}</loc>\n    <lastmod>${car.lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${car.priority}</priority>\n  </url>`,
          ),
        ].join("\n");

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

        // 3. llms.txt (catalog + per-car summary)
        const carLinks = CARS_SEO.map((car) => {
          const formattedPrice = `₡${car.priceColones.toLocaleString("es-CR")} ${car.currency}`;
          return `- [${car.model}](${SITE_URL}/${car.slug}): ${car.engine}, ${car.transmission}, ${formattedPrice}, ${car.includes.join(" y ")}, ${car.location}.`;
        }).join("\n");

        const llms = [
          `# ${SITE_NAME}`,
          "",
          `> Catálogo de vehículos en venta directa con documentación al día en Costa Rica.`,
          "",
          "## Vehículos disponibles",
          `- [Catálogo principal](${SITE_URL}/): Listado general y redirección a vehículos activos.`,
          carLinks,
        ].join("\n");

        // 4. site.webmanifest
        const manifest = JSON.stringify(
          {
            name: SITE_NAME,
            short_name: SITE_NAME,
            start_url: "/",
            display: "standalone",
            background_color: "#0a0a0c",
            theme_color: "#0a0a0c",
            lang: SITE_LANG,
          },
          null,
          2,
        );

        // 5. ard.json (Agentic Resource Discovery)
        const wellKnownDir = join(outDir, ".well-known");
        mkdirSync(wellKnownDir, { recursive: true });

        const ard = JSON.stringify(
          {
            specVersion: "1.0",
            name: SITE_NAME,
            url: SITE_URL,
            entries: [
              {
                identifier: "home",
                displayName: `${SITE_NAME} Catalog`,
                type: "website",
                url: `${SITE_URL}/`,
              },
              ...CARS_SEO.map((car) => ({
                identifier: car.slug,
                displayName: car.title,
                type: "listing",
                url: `${SITE_URL}/${car.slug}`,
              })),
            ],
          },
          null,
          2,
        );

        writeFileSync(join(outDir, "robots.txt"), robots, "utf8");
        writeFileSync(join(outDir, "sitemap.xml"), sitemap, "utf8");
        writeFileSync(join(outDir, "llms.txt"), llms, "utf8");
        writeFileSync(join(outDir, "site.webmanifest"), manifest, "utf8");
        writeFileSync(join(wellKnownDir, "ard.json"), ard, "utf8");
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  integrations: [react(), seoArtifacts()],
  adapter: cloudflare(),
  vite: {
    // Optional: optimize build
    plugins: [tailwindcss()],
  },
  experimental: {
    chromeDevtoolsWorkspace: true,
  },
  site: SITE_URL,
});
