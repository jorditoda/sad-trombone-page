/**
 * Home page translations.
 *
 * English lives in `config.ts`. Every other language only overrides the
 * strings below; links, assets and the (English-only) legal pages are shared.
 * Copy follows the Google Play / App Store listings of each language.
 */
import baseConfig from "./config";
import type { Locale, TemplateConfig, UiStrings } from "./configType";

export type LocaleInfo = {
  lang: Locale;
  /** Home page path. */
  path: string;
  /** Folder of the localized store screenshots in `public/captures/`. */
  captures: string;
  ogLocale: string;
  /** Short label used in the language switcher. */
  short: string;
  label: string;
};

export const locales: LocaleInfo[] = [
  {
    lang: "en",
    path: "/",
    captures: "en",
    ogLocale: "en_US",
    short: "EN",
    label: "English",
  },
  {
    lang: "es",
    path: "/es/",
    captures: "es",
    ogLocale: "es_ES",
    short: "ES",
    label: "Español",
  },
  {
    lang: "ca",
    path: "/ca/",
    captures: "ca",
    ogLocale: "ca_ES",
    short: "CA",
    label: "Català",
  },
  {
    lang: "pt-BR",
    path: "/pt-br/",
    captures: "pt",
    ogLocale: "pt_BR",
    short: "PT",
    label: "Português",
  },
];

type Translation = {
  seo: TemplateConfig["seo"];
  cta: string;
  ui: UiStrings;
  bannerTitle: string;
  bannerSubtitle: string;
  header: Pick<
    TemplateConfig["home"]["header"],
    "headline" | "subtitle" | "usersDescription" | "headlineMark"
  >;
  howItWorks: { title: string; subtitle: string; steps: [string, string][] };
};

const translations: Record<Exclude<Locale, "en">, Translation> = {
  es: {
    seo: {
      title: "Trombón triste: sonido fail — Gratis en Android y iPhone",
      description:
        "¡Wah wah wah! Un toque para cada fallo, chiste malo o silencio incómodo. El clásico sonido del trombón triste, gratis en Google Play y App Store.",
    },
    cta: "Descargar la app",
    ui: {
      googlePlayAlt: "Disponible en Google Play",
      appStoreAlt: "Descárgalo en el App Store",
      phoneAlt: "Trombón triste en un móvil",
      screenshotAlt: "Captura de la app Trombón triste",
      stepAlt: "Paso",
      termsAndConditions: "Términos y condiciones (EN)",
      privacyPolicy: "Privacidad (EN)",
      cookiesPolicy: "Cookies (EN)",
      contact: "Contacto",
      rights: "Todos los derechos reservados",
      languages: "Idioma",
    },
    bannerTitle: "Descarga la app gratis",
    bannerSubtitle:
      "Funciona sin conexión y se abre al instante. Para Android y iPhone.",
    header: {
      headline: "Un toque. Wah wah wah.",
      subtitle:
        "Para cada fallo, chiste malo o silencio incómodo. El sonido de fracaso de toda la vida, gratis para Android y iPhone.",
      usersDescription: "Sin registro · Funciona sin conexión",
      headlineMark: [2, 5],
    },
    howItWorks: {
      title: "Cómo funciona",
      subtitle:
        "10 sonidos graciosos, 10 gatos. Sin menús, sin registro, sin esperas.",
      steps: [
        [
          "Toca el gato",
          "Toca el gato y suena el trombón. 10 gatos y 10 sonidos graciosos: desliza para verlos todos.",
        ],
        [
          "Para cada fail",
          "El chiste de un amigo que no hace gracia, una partida perdida, la cena quemada o ese silencio incómodo en una videollamada.",
        ],
        [
          "Compártelo con tus amigos",
          "Comparte la app con tus amigos con un toque.",
        ],
      ],
    },
  },
  ca: {
    seo: {
      title: "Trombó trist: so de fracàs — Gratis a Android i iPhone",
      description:
        "Wah wah wah! Un toc per a cada pífia, acudit dolent o silenci incòmode. El so clàssic del trombó trist, gratis a Google Play i l'App Store.",
    },
    cta: "Descarrega l'app",
    ui: {
      googlePlayAlt: "Disponible a Google Play",
      appStoreAlt: "Descarrega-la a l'App Store",
      phoneAlt: "Trombó trist en un mòbil",
      screenshotAlt: "Captura de l'app Trombó trist",
      stepAlt: "Pas",
      termsAndConditions: "Termes i condicions (EN)",
      privacyPolicy: "Privadesa (EN)",
      cookiesPolicy: "Galetes (EN)",
      contact: "Contacte",
      rights: "Tots els drets reservats",
      languages: "Idioma",
    },
    bannerTitle: "Descarrega l'app gratis",
    bannerSubtitle:
      "Funciona sense connexió i s'obre a l'instant. Per a Android i iPhone.",
    header: {
      headline: "Un toc. Wah wah wah.",
      subtitle:
        "Per a cada pífia, acudit dolent o silenci incòmode. El so de fracàs de tota la vida, gratis per a Android i iPhone.",
      usersDescription: "Sense registre · Funciona sense connexió",
      headlineMark: [2, 5],
    },
    howItWorks: {
      title: "Com funciona",
      subtitle:
        "10 sons divertits, 10 gats. Sense menús, sense registre, sense esperes.",
      steps: [
        [
          "Toca el gat",
          "Toca el gat i sona el trombó. 10 gats i 10 sons divertits: llisca per veure'ls tots.",
        ],
        [
          "Per a cada pífia",
          "L'acudit d'un amic que no fa gràcia, una partida perduda, el sopar cremat o aquell silenci incòmode en una videotrucada.",
        ],
        ["Envia-ho als amics", "Comparteix l'app amb els amics amb un toc."],
      ],
    },
  },
  "pt-BR": {
    seo: {
      title: "Trombone triste: som de falha — Grátis no Android e iPhone",
      description:
        "Wah wah wah! Um toque para cada mancada, piada ruim ou silêncio constrangedor. O clássico som do trombone triste, grátis no Google Play e na App Store.",
    },
    cta: "Baixar o app",
    ui: {
      googlePlayAlt: "Disponível no Google Play",
      appStoreAlt: "Baixar na App Store",
      phoneAlt: "Trombone triste em um celular",
      screenshotAlt: "Captura do app Trombone triste",
      stepAlt: "Passo",
      termsAndConditions: "Termos e condições (EN)",
      privacyPolicy: "Privacidade (EN)",
      cookiesPolicy: "Cookies (EN)",
      contact: "Contato",
      rights: "Todos os direitos reservados",
      languages: "Idioma",
    },
    bannerTitle: "Baixe o app grátis",
    bannerSubtitle:
      "Funciona sem internet e abre na hora. Para Android e iPhone.",
    header: {
      headline: "Um toque. Wah wah wah.",
      subtitle:
        "Para cada mancada, piada ruim ou silêncio constrangedor. O som de fracasso clássico, grátis para Android e iPhone.",
      usersDescription: "Sem cadastro · Funciona sem internet",
      headlineMark: [2, 5],
    },
    howItWorks: {
      title: "Como funciona",
      subtitle:
        "10 sons engraçados, 10 gatos. Sem menus, sem cadastro, sem espera.",
      steps: [
        [
          "Toque no gato",
          "Toque no gato e o trombone toca. 10 gatos e 10 sons engraçados: deslize para ver todos.",
        ],
        [
          "Para cada mancada",
          "A piada do amigo que não teve graça, uma partida perdida, o jantar queimado ou aquele silêncio constrangedor na chamada de vídeo.",
        ],
        [
          "Mande para os amigos",
          "Compartilhe o app com os amigos com um toque.",
        ],
      ],
    },
  },
};

export function getLocale(lang: Locale): LocaleInfo {
  return locales.find((l) => l.lang === lang)!;
}

/** Full site config for `lang` (English base + overrides). */
export function getConfig(lang: Locale = "en"): TemplateConfig {
  const locale = getLocale(lang);
  const languageLinks = locales.map(({ short, path }) => ({
    title: short,
    href: path,
  }));
  // utm_* in the Play Store referrer show up in Play Console > Acquisition
  // reports, so installs coming from this website (and its language) can be
  // counted. The App Store needs a provider token for that, so it stays plain.
  const googlePlayLink = `${baseConfig.googlePlayLink}&referrer=${encodeURIComponent(
    `utm_source=website&utm_medium=landing&utm_campaign=${locale.lang}`,
  )}`;
  const steps = baseConfig.home.howItWorks!.steps.map((step) => ({
    ...step,
    image: step.image.replace("/captures/en/", `/captures/${locale.captures}/`),
  }));

  if (lang === "en") {
    return {
      ...baseConfig,
      googlePlayLink,
      topNavbar: { ...baseConfig.topNavbar, links: languageLinks },
    };
  }

  const t = translations[lang];
  return {
    ...baseConfig,
    lang,
    homePath: locale.path,
    googlePlayLink,
    seo: t.seo,
    ui: t.ui,
    topNavbar: { ...baseConfig.topNavbar, cta: t.cta, links: languageLinks },
    appBanner: {
      ...baseConfig.appBanner!,
      title: t.bannerTitle,
      subtitle: t.bannerSubtitle,
    },
    home: {
      seo: t.seo,
      header: { ...baseConfig.home.header, ...t.header },
      howItWorks: {
        ...baseConfig.home.howItWorks!,
        title: t.howItWorks.title,
        subtitle: t.howItWorks.subtitle,
        steps: steps.map((step, i) => ({
          ...step,
          title: t.howItWorks.steps[i]![0],
          subtitle: t.howItWorks.steps[i]![1],
        })),
      },
    },
  };
}
