/**
 * Shape of the site configuration (single source of truth: `src/utils/config.ts`).
 *
 * Only the sections that are actually rendered by the landing page are declared
 * here. Template sections that were disabled (features, pricing, testimonials,
 * FAQ, partners) and their config were removed on purpose.
 */
/** Languages of the home page. Legal pages are English-only. */
export type Locale = "en" | "es" | "ca" | "pt-BR";

/** Small interface strings that are not part of a section. */
export type UiStrings = {
  googlePlayAlt: string;
  appStoreAlt: string;
  phoneAlt: string;
  screenshotAlt: string;
  stepAlt: string;
  termsAndConditions: string;
  privacyPolicy: string;
  cookiesPolicy: string;
  contact: string;
  rights: string;
  languages: string;
};

export type TemplateConfig = {
  /** Language of the page being rendered. */
  lang: Locale;
  /** Home page path of `lang` ("/", "/es/", ...). */
  homePath: string;
  ui: UiStrings;
  /** Brand name, shown next to the logo and in the JSON-LD. */
  name: string;
  seo: {
    title: string;
    description: string;
  };
  logo: string;
  /** 1200x630 social sharing image (Open Graph / Twitter). */
  ogImage: string;
  /** daisyUI theme name used for the light mode. */
  theme: string;
  /** Draws a subtle grid behind the main container. */
  backgroundGrid: boolean;
  /** Forces `theme` above the user preference. */
  forceTheme: boolean;
  /** Shows the dark/light toggle in the navbar. */
  showThemeSwitch: boolean;
  googlePlayLink?: string | undefined;
  appStoreLink?: string | undefined;
  termsAndConditions: {
    seo: {
      title: string;
      description: string;
    };
    content: string;
  };
  privacyPolicy: {
    seo: {
      title: string;
      description: string;
    };
    content: string;
  };
  cookiesPolicy: {
    seo: {
      title: string;
      description: string;
    };
    content: string;
  };
  footer: {
    links: {
      title: string;
      href: string;
    }[];
    legalLinks: {
      termsAndConditions: boolean;
      privacyPolicy: boolean;
      cookiesPolicy: boolean;
    };
    socials?:
      | {
          facebook?: string | undefined;
          instagram?: string | undefined;
          twitter?: string | undefined;
        }
      | undefined;
  };
  topNavbar: {
    cta?: string | undefined;
    /** Disables the shrink-on-scroll animation of the navbar. */
    disableWidthAnimation?: boolean | undefined;
    links: {
      title: string;
      href: string;
    }[];
  };
  appBanner?:
    | {
        id?: string | undefined;
        title: string;
        subtitle: string;
        screenshots: string[];
      }
    | undefined;
  home: {
    seo: {
      title: string;
      description: string;
    };
    header: {
      id?: string | undefined;
      headline: string;
      subtitle: string;
      /** [start, end] word indexes of the headline to highlight. */
      headlineMark?: number[] | undefined;
      screenshots: string[];
      usersDescription?: string | undefined;
    };
    howItWorks?:
      | {
          id?: string | undefined;
          title: string;
          subtitle?: string | undefined;
          steps: {
            image: string;
            title: string;
            subtitle: string;
          }[];
        }
      | undefined;
  };
};
