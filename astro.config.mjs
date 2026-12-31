import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Keep the spaces between inline elements, as Astro 4 did.
  compressHTML: true,
  // Required so Astro.url resolves to the real domain in the Open Graph /
  // Twitter tags and so the sitemap is generated. Must match the CNAME file.
  site: "https://sadtrombone.yapplic.com",
  // Pages are pure Astro: no client framework, almost no JavaScript.
  integrations: [
    // `i18n` adds hreflang alternates for the four home pages.
    sitemap({
      filter: (page) =>
        !page.endsWith("/app/") &&
        !page.includes("/s/") &&
        !page.includes("/404"),
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", es: "es", ca: "ca", "pt-br": "pt-BR" },
      },
    }),
  ],
});
