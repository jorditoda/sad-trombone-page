import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  // Required so Astro.url resolves to the real domain in the Open Graph /
  // Twitter tags and so the sitemap is generated. Must match the CNAME file.
  site: "https://sadtrombone.yapplic.com",
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler",
        },
      },
    },
  },
  // /app and the sound pages (/s/<slug>/) are redirect pages marked as
  // noindex: keep them out of the sitemap.
  // The sitemap integration is pinned to 3.2.1: 3.3+ uses the Astro 5 routing
  // API and fails at build time with Astro 4 ("Cannot read properties of
  // undefined"). Revisit when upgrading to Astro 5.
  integrations: [
    react(),
    tailwind(),
    sitemap({
      filter: (page) => !page.endsWith("/app/") && !page.includes("/s/"),
    }),
  ],
});
