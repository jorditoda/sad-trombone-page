import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  // Required so Astro.url resolves to the real domain in the Open Graph /
  // Twitter tags and so the sitemap is generated. Must match the CNAME file.
  site: "https://sadtrombone.yapplic.com",
  // Pages are pure Astro: no client framework, almost no JavaScript.
  integrations: [
    tailwind({ applyBaseStyles: false }),
    // Pinned to 3.2.1: 3.3+ uses the Astro 5 routing API and fails at build
    // time with Astro 4. Revisit when upgrading to Astro 5.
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
