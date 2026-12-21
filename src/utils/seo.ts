/**
 * JSON-LD structured data.
 *
 * Only facts that are actually known about the app are declared: free on
 * Google Play and the App Store, Android and iOS, the real store links and
 * screenshots. `aggregateRating` and `softwareVersion` are intentionally left
 * out: there is no verified data for them, and inventing values is against
 * Google's structured data guidelines.
 */
import type { Lang, Strings } from "../i18n/strings";
import { site } from "./site";

interface HomeOptions {
  lang: Lang;
  t: Strings;
  /** Absolute URL of the page. */
  url: string;
  /** Absolute URLs. */
  image: string;
  screenshots: string[];
}

const publisher = {
  "@type": "Organization",
  "@id": `${site.url}/#publisher`,
  name: site.publisher,
  email: site.email,
  url: `${site.url}/`,
};

export function homeJsonLd({ lang, t, url, image, screenshots }: HomeOptions) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      publisher,
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: t.appName,
        inLanguage: lang,
        publisher: { "@id": publisher["@id"] },
      },
      {
        "@type": "MobileApplication",
        "@id": `${url}#app`,
        name: t.appName,
        alternateName: site.name,
        description: t.seo.description,
        inLanguage: lang,
        url,
        image,
        screenshot: screenshots,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "Android, iOS",
        downloadUrl: [site.googlePlayLink, site.appStoreLink],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
        },
        publisher: { "@id": publisher["@id"] },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang,
        mainEntity: t.faq.items.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}

export function legalJsonLd(url: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      publisher,
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: site.name,
            item: `${site.url}/`,
          },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
