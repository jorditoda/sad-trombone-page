/**
 * JSON-LD structured data.
 *
 * Only facts that are actually known about the app are declared:
 *   · price 0 (free on Google Play and the App Store)
 *   · downloadUrl / installUrl taken from the config (the real store links)
 *
 * `aggregateRating` and `softwareVersion` are intentionally NOT included:
 * there is no verified data for them, and inventing values is against
 * Google's structured data guidelines.
 */
import type { TemplateConfig } from "./configType";

export const APP = {
  name: "Sad Trombone",
  price: "0",
  priceCurrency: "EUR",
  category: "EntertainmentApplication",
  operatingSystem: "Android, iOS",
  /** Publisher, from the "Yapplic" branding used in the legal pages. */
  publisher: "Yapplic",
} as const;

interface JsonLdOptions {
  config: TemplateConfig;
  /** Canonical, already absolute URL of the current page. */
  url: string;
  /** Adds a BreadcrumbList block on the legal pages. */
  breadcrumb?: { name: string }[];
}

export function buildJsonLd({ config, url, breadcrumb }: JsonLdOptions) {
  const image = new URL(config.ogImage, url).href;
  const base = url.replace(/\/[^/]*\/?$/, "/");

  const graph: Record<string, unknown>[] = [
    {
      "@type": "SoftwareApplication",
      "@id": `${base}#app`,
      name: APP.name,
      applicationCategory: APP.category,
      operatingSystem: APP.operatingSystem,
      description: config.seo.description,
      url: base,
      inLanguage: config.lang,
      image,
      downloadUrl: config.googlePlayLink,
      installUrl: config.appStoreLink,
      offers: {
        "@type": "Offer",
        price: APP.price,
        priceCurrency: APP.priceCurrency,
        availability: "https://schema.org/InStock",
      },
      author: {
        "@type": "Organization",
        name: APP.publisher,
        url: base,
      },
    },
  ];

  if (breadcrumb?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        ...breadcrumb.map((item, index) => ({
          "@type": "ListItem",
          position: index + 2,
          name: item.name,
          item: url,
        })),
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
