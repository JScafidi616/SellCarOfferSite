// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

import cloudflare from "@astrojs/cloudflare";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  adapter: cloudflare(),
  vite: {
    // Optional: optimize build
    plugins: [tailwindcss()],
  },
  experimental: {
    chromeDevtoolsWorkspace: true,
  },
  site: "https://vendocarro.jscafidi616.workers.dev",
});
