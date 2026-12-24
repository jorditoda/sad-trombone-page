/**
 * Every translated string of the site.
 *
 * The home page exists in four languages: English at `/`, Spanish at `/es/`,
 * Catalan at `/ca/` and Brazilian Portuguese at `/pt-br/`. Legal pages are
 * English-only. Copy follows the Google Play / App Store listing of each
 * language, and sound names match the app (lib/l10n/app_*.arb).
 */

export type Lang = "en" | "es" | "ca" | "pt-BR";

export type LocaleInfo = {
  lang: Lang;
  /** Home page path. */
  path: string;
  /** Folder of the localized store screenshots in `public/captures/`. */
  captures: string;
  ogLocale: string;
  /** Social card in `public/og/`. */
  ogImage: string;
  short: string;
  label: string;
};

export const locales: LocaleInfo[] = [
  {
    lang: "en",
    path: "/",
    captures: "en",
    ogLocale: "en_US",
    ogImage: "/og/en.png",
    short: "EN",
    label: "English",
  },
  {
    lang: "es",
    path: "/es/",
    captures: "es",
    ogLocale: "es_ES",
    ogImage: "/og/es.png",
    short: "ES",
    label: "Español",
  },
  {
    lang: "ca",
    path: "/ca/",
    captures: "ca",
    ogLocale: "ca_ES",
    ogImage: "/og/ca.png",
    short: "CA",
    label: "Català",
  },
  {
    lang: "pt-BR",
    path: "/pt-br/",
    captures: "pt",
    ogLocale: "pt_BR",
    ogImage: "/og/pt.png",
    short: "PT",
    label: "Português",
  },
];

export function getLocale(lang: Lang): LocaleInfo {
  return locales.find((l) => l.lang === lang)!;
}

type Item = [emoji: string, title: string, text: string];

export type Strings = {
  /** Name of the app in this language's store listing. */
  appName: string;
  seo: { title: string; description: string };
  ogAlt: string;
  nav: {
    sounds: string;
    faq: string;
    download: string;
    language: string;
    menu: string;
  };
  hero: {
    kicker: string;
    /** `*text*` is highlighted. */
    title: string;
    subtitle: string;
    play: string;
    playing: string;
    note: string;
  };
  uses: { title: string; items: Item[] };
  how: { title: string; subtitle: string; steps: [string, string][] };
  sounds: { title: string; subtitle: string; names: string[] };
  features: { title: string; items: Item[] };
  faq: { title: string; items: [string, string][] };
  cta: { title: string; subtitle: string; qr: string };
  badges: { googlePlay: string; appStore: string };
  footer: {
    tagline: string;
    terms: string;
    privacy: string;
    cookies: string;
    contact: string;
    rights: string;
    moreApps: string;
  };
  screenshotAlt: string;
  phoneAlt: string;
};

/** Emoji of each sound, in the order of `sounds.names`. */
export const soundEmojis = [
  "🎺",
  "🎹",
  "📯",
  "🥳",
  "😿",
  "🌀",
  "😘",
  "🧸",
  "😙",
  "🛎️",
];

const en: Strings = {
  appName: "Sad Trombone",
  seo: {
    title: "Sad Trombone: Fail Sound App — Free for Android & iPhone",
    description:
      "Play the sad trombone sound (wah wah wah) with one tap. The classic fail sound for bad jokes, lost games and awkward silences. Free on Google Play and the App Store.",
  },
  ogAlt: "Sad Trombone — the classic fail sound, free for Android and iPhone",
  nav: {
    sounds: "Sounds",
    faq: "FAQ",
    download: "Download",
    language: "Language",
    menu: "Menu",
  },
  hero: {
    kicker: "Free for Android & iPhone",
    title: "The *sad trombone* sound, one tap away",
    subtitle:
      "Wah wah wah! The classic fail sound for every bad joke, lost game or awkward silence. Tap the cat, hear the trombone, share the fail.",
    play: "Play the sound",
    playing: "Wah wah wah…",
    note: "No sign-up · Works offline · 10 sounds",
  },
  uses: {
    title: "Perfect for every fail",
    items: [
      [
        "🥁",
        "A joke that falls flat",
        "Your friend's pun deserves a soundtrack.",
      ],
      ["🎮", "Game over", "Lost the match? Make it official."],
      ["🔥", "Kitchen disasters", "Burnt dinner, missed bus, forgotten keys."],
      ["🤐", "Awkward silences", "That pause on a video call, filled."],
      ["😂", "Pranks and memes", "The perfect sound for reaction videos."],
    ],
  },
  how: {
    title: "How it works",
    subtitle: "No menus, no sign-up, no waiting.",
    steps: [
      ["Tap the cat", "The trombone plays instantly, even offline."],
      ["For every fail", "Burnt dinner? Bad joke? There's a sound for that."],
      ["Share it", "Send it to your friends in one tap."],
    ],
  },
  sounds: {
    title: "10 sounds for every fail",
    subtitle:
      "Swipe in the app to switch sounds. Each one comes with its own cat.",
    names: [
      "Sad trombone",
      "Sad piano",
      "Funny trumpet",
      "Party horn",
      "Crying animal",
      "Boing",
      "Kiss",
      "Squeaky toy",
      "Whistle",
      "Service bell",
    ],
  },
  features: {
    title: "Small app, big laughs",
    items: [
      ["📴", "Works offline", "No internet needed to play the sounds."],
      ["⚡", "Starts instantly", "Open, tap, wah wah wah."],
      ["🆓", "Free", "Free to download, supported by ads."],
      ["📱", "Android & iPhone", "On Google Play and the App Store."],
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      [
        "Is Sad Trombone free?",
        "Yes. It's free on Google Play and the App Store, and it's supported by ads.",
      ],
      [
        "Does it work without internet?",
        "Yes. The sounds are inside the app, so they play offline. Ads need a connection.",
      ],
      [
        "What is the sad trombone sound?",
        "It's the descending “wah wah wah” (also called “womp womp”) played on a trombone. Comedy, TV and cartoons have used it for decades to mark a fail, a bad joke or a disappointment.",
      ],
      [
        "Can I share the sound with friends?",
        "Yes. Tap the share button and send it through WhatsApp, Messages or any other app.",
      ],
      [
        "Do I need an account?",
        "No. There is no sign-up: open the app and tap the cat.",
      ],
    ],
  },
  cta: {
    title: "Ready for the next fail?",
    subtitle: "Get Sad Trombone free on your phone.",
    qr: "Scan to download it on your phone",
  },
  badges: {
    googlePlay: "Get Sad Trombone on Google Play",
    appStore: "Download Sad Trombone on the App Store",
  },
  footer: {
    tagline: "The classic fail sound, one tap away.",
    terms: "Terms & conditions",
    privacy: "Privacy policy",
    cookies: "Cookies policy",
    contact: "Contact",
    rights: "All rights reserved",
    moreApps: "More apps by Yapplic",
  },
  screenshotAlt: "Sad Trombone app screenshot",
  phoneAlt:
    "Sad Trombone open on a phone: a cat with a trombone and “Tap to play”",
};

const es: Strings = {
  appName: "Trombón triste",
  seo: {
    title: "Trombón triste: sonido fail gratis para Android y iPhone",
    description:
      "Reproduce el sonido del trombón triste (wah wah wah) con un toque. El clásico sonido de fracaso para chistes malos, partidas perdidas y silencios incómodos. Gratis en Google Play y App Store.",
  },
  ogAlt:
    "Trombón triste: el clásico sonido de fracaso, gratis para Android y iPhone",
  nav: {
    sounds: "Sonidos",
    faq: "Preguntas",
    download: "Descargar",
    language: "Idioma",
    menu: "Menú",
  },
  hero: {
    kicker: "Gratis para Android y iPhone",
    title: "El sonido del *trombón triste*, a un toque",
    subtitle:
      "¡Wah wah wah! El clásico sonido de fracaso para cada chiste malo, partida perdida o silencio incómodo. Toca el gato, suena el trombón y comparte el fail.",
    play: "Escuchar el sonido",
    playing: "Wah wah wah…",
    note: "Sin registro · Funciona sin conexión · 10 sonidos",
  },
  uses: {
    title: "Ideal para cada fail",
    items: [
      [
        "🥁",
        "Un chiste que no hace gracia",
        "El juego de palabras de tu amigo merece banda sonora.",
      ],
      ["🎮", "Game over", "¿Has perdido la partida? Hazlo oficial."],
      [
        "🔥",
        "Desastres en la cocina",
        "Cena quemada, bus perdido, llaves olvidadas.",
      ],
      ["🤐", "Silencios incómodos", "Esa pausa en la videollamada, resuelta."],
      ["😂", "Bromas y memes", "El sonido perfecto para vídeos de reacción."],
    ],
  },
  how: {
    title: "Cómo funciona",
    subtitle: "Sin menús, sin registro, sin esperas.",
    steps: [
      ["Toca el gato", "El trombón suena al instante, incluso sin conexión."],
      [
        "Para cada fail",
        "¿Cena quemada? ¿Chiste malo? Hay un sonido para eso.",
      ],
      ["Compártelo", "Envíalo a tus amigos con un toque."],
    ],
  },
  sounds: {
    title: "10 sonidos para cada fail",
    subtitle:
      "Desliza en la app para cambiar de sonido. Cada uno tiene su gato.",
    names: [
      "Trombón triste",
      "Piano triste",
      "Trompeta graciosa",
      "Corneta de fiesta",
      "Animal llorando",
      "Boing",
      "Beso",
      "Juguete chirriante",
      "Silbato",
      "Campana",
    ],
  },
  features: {
    title: "App pequeña, risas grandes",
    items: [
      [
        "📴",
        "Funciona sin conexión",
        "No necesitas internet para los sonidos.",
      ],
      ["⚡", "Se abre al instante", "Abre, toca y wah wah wah."],
      ["🆓", "Gratis", "Descarga gratuita, con anuncios."],
      ["📱", "Android y iPhone", "En Google Play y en el App Store."],
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      [
        "¿Trombón triste es gratis?",
        "Sí. Es gratis en Google Play y en el App Store, y se mantiene con anuncios.",
      ],
      [
        "¿Funciona sin internet?",
        "Sí. Los sonidos están dentro de la app y suenan sin conexión. Los anuncios sí necesitan conexión.",
      ],
      [
        "¿Qué es el sonido del trombón triste?",
        "Es el «wah wah wah» descendente (también llamado «womp womp») tocado con un trombón. La comedia, la tele y los dibujos animados lo usan desde hace décadas para marcar un fracaso, un chiste malo o una decepción.",
      ],
      [
        "¿Puedo compartir el sonido con mis amigos?",
        "Sí. Toca el botón de compartir y envíalo por WhatsApp, Mensajes o cualquier otra app.",
      ],
      [
        "¿Necesito una cuenta?",
        "No. No hay registro: abre la app y toca el gato.",
      ],
    ],
  },
  cta: {
    title: "¿Listo para el próximo fail?",
    subtitle: "Descarga Trombón triste gratis en tu móvil.",
    qr: "Escanea para descargarla en tu móvil",
  },
  badges: {
    googlePlay: "Disponible en Google Play",
    appStore: "Descárgalo en el App Store",
  },
  footer: {
    tagline: "El clásico sonido de fracaso, a un toque.",
    terms: "Términos y condiciones (EN)",
    privacy: "Privacidad (EN)",
    cookies: "Cookies (EN)",
    contact: "Contacto",
    rights: "Todos los derechos reservados",
    moreApps: "Más apps de Yapplic",
  },
  screenshotAlt: "Captura de la app Trombón triste",
  phoneAlt:
    "Trombón triste abierta en un móvil: un gato con un trombón y «Tap to play»",
};

const ca: Strings = {
  appName: "Trombó trist",
  seo: {
    title: "Trombó trist: so de fracàs gratis per a Android i iPhone",
    description:
      "Fes sonar el so del trombó trist (wah wah wah) amb un toc. El so de fracàs de tota la vida per a acudits dolents, partides perdudes i silencis incòmodes. Gratis a Google Play i l'App Store.",
  },
  ogAlt:
    "Trombó trist: el so de fracàs de sempre, gratis per a Android i iPhone",
  nav: {
    sounds: "Sons",
    faq: "Preguntes",
    download: "Descarrega",
    language: "Idioma",
    menu: "Menú",
  },
  hero: {
    kicker: "Gratis per a Android i iPhone",
    title: "El so del *trombó trist*, a un toc",
    subtitle:
      "Wah wah wah! El so de fracàs de sempre per a cada acudit dolent, partida perduda o silenci incòmode. Toca el gat, sona el trombó i comparteix la pífia.",
    play: "Escolta el so",
    playing: "Wah wah wah…",
    note: "Sense registre · Funciona sense connexió · 10 sons",
  },
  uses: {
    title: "Ideal per a cada pífia",
    items: [
      [
        "🥁",
        "Un acudit que no fa gràcia",
        "El joc de paraules del teu amic es mereix banda sonora.",
      ],
      ["🎮", "Game over", "Has perdut la partida? Fes-ho oficial."],
      [
        "🔥",
        "Desastres a la cuina",
        "Sopar cremat, bus perdut, claus oblidades.",
      ],
      ["🤐", "Silencis incòmodes", "Aquella pausa a la videotrucada, resolta."],
      ["😂", "Bromes i mems", "El so perfecte per a vídeos de reacció."],
    ],
  },
  how: {
    title: "Com funciona",
    subtitle: "Sense menús, sense registre, sense esperes.",
    steps: [
      ["Toca el gat", "El trombó sona a l'instant, fins i tot sense connexió."],
      [
        "Per a cada pífia",
        "Sopar cremat? Acudit dolent? Hi ha un so per a això.",
      ],
      ["Comparteix-lo", "Envia'l als amics amb un toc."],
    ],
  },
  sounds: {
    title: "10 sons per a cada pífia",
    subtitle: "Llisca a l'app per canviar de so. Cada so té el seu gat.",
    names: [
      "Trombó trist",
      "Piano trist",
      "Trompeta divertida",
      "Espantasogres",
      "Animal plorant",
      "Boing",
      "Petó",
      "Joguina que grinyola",
      "Xiulet",
      "Campaneta",
    ],
  },
  features: {
    title: "App petita, rialles grans",
    items: [
      [
        "📴",
        "Funciona sense connexió",
        "No cal internet per fer sonar els sons.",
      ],
      ["⚡", "S'obre a l'instant", "Obre, toca i wah wah wah."],
      ["🆓", "Gratis", "Descàrrega gratuïta, amb anuncis."],
      ["📱", "Android i iPhone", "A Google Play i a l'App Store."],
    ],
  },
  faq: {
    title: "Preguntes freqüents",
    items: [
      [
        "Trombó trist és gratis?",
        "Sí. És gratis a Google Play i a l'App Store, i es manté amb anuncis.",
      ],
      [
        "Funciona sense internet?",
        "Sí. Els sons són dins de l'app i sonen sense connexió. Els anuncis sí que necessiten connexió.",
      ],
      [
        "Què és el so del trombó trist?",
        "És el «wah wah wah» descendent (també dit «womp womp») tocat amb un trombó. La comèdia, la tele i els dibuixos animats el fan servir des de fa dècades per marcar un fracàs, un acudit dolent o una decepció.",
      ],
      [
        "Puc compartir el so amb els amics?",
        "Sí. Toca el botó de compartir i envia'l per WhatsApp, Missatges o qualsevol altra app.",
      ],
      [
        "Necessito un compte?",
        "No. No cal registrar-se: obre l'app i toca el gat.",
      ],
    ],
  },
  cta: {
    title: "A punt per a la pròxima pífia?",
    subtitle: "Descarrega Trombó trist gratis al mòbil.",
    qr: "Escaneja per descarregar-la al mòbil",
  },
  badges: {
    googlePlay: "Disponible a Google Play",
    appStore: "Descarrega-la a l'App Store",
  },
  footer: {
    tagline: "El so de fracàs de sempre, a un toc.",
    terms: "Termes i condicions (EN)",
    privacy: "Privadesa (EN)",
    cookies: "Galetes (EN)",
    contact: "Contacte",
    rights: "Tots els drets reservats",
    moreApps: "Més apps de Yapplic",
  },
  screenshotAlt: "Captura de l'app Trombó trist",
  phoneAlt:
    "Trombó trist oberta en un mòbil: un gat amb un trombó i «Tap to play»",
};

const pt: Strings = {
  appName: "Trombone triste",
  seo: {
    title: "Trombone triste: som de falha grátis para Android e iPhone",
    description:
      "Toque o som do trombone triste (wah wah wah) com um toque. O clássico som de fracasso para piadas ruins, partidas perdidas e silêncios constrangedores. Grátis no Google Play e na App Store.",
  },
  ogAlt:
    "Trombone triste: o clássico som de fracasso, grátis para Android e iPhone",
  nav: {
    sounds: "Sons",
    faq: "Perguntas",
    download: "Baixar",
    language: "Idioma",
    menu: "Menu",
  },
  hero: {
    kicker: "Grátis para Android e iPhone",
    title: "O som do *trombone triste*, a um toque",
    subtitle:
      "Wah wah wah! O clássico som de fracasso para cada piada ruim, partida perdida ou silêncio constrangedor. Toque no gato, ouça o trombone e compartilhe a mancada.",
    play: "Ouvir o som",
    playing: "Wah wah wah…",
    note: "Sem cadastro · Funciona sem internet · 10 sons",
  },
  uses: {
    title: "Perfeito para cada mancada",
    items: [
      [
        "🥁",
        "Uma piada sem graça",
        "O trocadilho do seu amigo merece trilha sonora.",
      ],
      ["🎮", "Game over", "Perdeu a partida? Deixe oficial."],
      [
        "🔥",
        "Desastres na cozinha",
        "Jantar queimado, ônibus perdido, chave esquecida.",
      ],
      [
        "🤐",
        "Silêncios constrangedores",
        "Aquela pausa na chamada de vídeo, resolvida.",
      ],
      ["😂", "Zoeira e memes", "O som perfeito para vídeos de reação."],
    ],
  },
  how: {
    title: "Como funciona",
    subtitle: "Sem menus, sem cadastro, sem espera.",
    steps: [
      ["Toque no gato", "O trombone toca na hora, até sem internet."],
      [
        "Para cada mancada",
        "Jantar queimado? Piada ruim? Tem um som pra isso.",
      ],
      ["Compartilhe", "Mande para os amigos com um toque."],
    ],
  },
  sounds: {
    title: "10 sons para cada mancada",
    subtitle: "Deslize no app para trocar de som. Cada som tem o seu gato.",
    names: [
      "Trombone triste",
      "Piano triste",
      "Trompete engraçado",
      "Língua de sogra",
      "Animal chorando",
      "Boing",
      "Beijo",
      "Brinquedo que apita",
      "Apito",
      "Campainha",
    ],
  },
  features: {
    title: "App pequeno, risadas enormes",
    items: [
      [
        "📴",
        "Funciona sem internet",
        "Não precisa de internet para tocar os sons.",
      ],
      ["⚡", "Abre na hora", "Abra, toque e wah wah wah."],
      ["🆓", "Grátis", "Download grátis, com anúncios."],
      ["📱", "Android e iPhone", "No Google Play e na App Store."],
    ],
  },
  faq: {
    title: "Perguntas frequentes",
    items: [
      [
        "O Trombone triste é grátis?",
        "Sim. É grátis no Google Play e na App Store, e se mantém com anúncios.",
      ],
      [
        "Funciona sem internet?",
        "Sim. Os sons estão dentro do app e tocam sem internet. Os anúncios precisam de conexão.",
      ],
      [
        "O que é o som do trombone triste?",
        "É o “wah wah wah” descendente (também chamado de “womp womp”) tocado num trombone. Comédia, TV e desenhos animados usam esse som há décadas para marcar um fracasso, uma piada ruim ou uma decepção.",
      ],
      [
        "Posso compartilhar o som com os amigos?",
        "Sim. Toque no botão de compartilhar e mande pelo WhatsApp, Mensagens ou qualquer outro app.",
      ],
      [
        "Preciso de uma conta?",
        "Não. Não tem cadastro: abra o app e toque no gato.",
      ],
    ],
  },
  cta: {
    title: "Pronto para a próxima mancada?",
    subtitle: "Baixe o Trombone triste grátis no seu celular.",
    qr: "Escaneie para baixar no celular",
  },
  badges: {
    googlePlay: "Disponível no Google Play",
    appStore: "Baixar na App Store",
  },
  footer: {
    tagline: "O clássico som de fracasso, a um toque.",
    terms: "Termos e condições (EN)",
    privacy: "Privacidade (EN)",
    cookies: "Cookies (EN)",
    contact: "Contato",
    rights: "Todos os direitos reservados",
    moreApps: "Mais apps da Yapplic",
  },
  screenshotAlt: "Captura do app Trombone triste",
  phoneAlt:
    "Trombone triste aberto num celular: um gato com um trombone e “Tap to play”",
};

export const strings: Record<Lang, Strings> = { en, es, ca, "pt-BR": pt };
