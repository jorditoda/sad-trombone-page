import type { TemplateConfig } from "./configType";

/**
 * Single source of truth for every piece of content shown on the site.
 * Comments stay in English like the rest of the codebase.
 */
const templateConfig: TemplateConfig = {
  lang: "en",
  homePath: "/",
  name: "Sad Trombone",
  seo: {
    title: "Sad Trombone: Fail Sound — Free App for Android & iPhone",
    description:
      "Wah wah wah! One tap for every fail, bad joke or awkward silence. The classic sad trombone sound, free on Google Play and the App Store.",
  },
  logo: "/logo.png",
  ogImage: "/og.png",
  theme: "corporate",
  backgroundGrid: false,
  forceTheme: false,
  showThemeSwitch: true,
  googlePlayLink:
    "https://play.google.com/store/apps/details?id=com.stormfkrs.sadtrombone",
  appStoreLink: "https://apps.apple.com/app/id6742681740",
  // English strings. Translations live in `i18n.ts`.
  ui: {
    googlePlayAlt: "Get Sad Trombone on Google Play",
    appStoreAlt: "Download Sad Trombone on the App Store",
    phoneAlt: "Sad Trombone running on a phone",
    screenshotAlt: "Sad Trombone app screenshot",
    stepAlt: "Step",
    termsAndConditions: "Terms & conditions",
    privacyPolicy: "Privacy policy",
    cookiesPolicy: "Cookies policy",
    contact: "Contact",
    rights: "All rights reserved",
    languages: "Language",
  },
  footer: {
    legalLinks: {
      termsAndConditions: true,
      cookiesPolicy: true,
      privacyPolicy: true,
    },
    // Social profiles are optional: leave them empty to hide the icons row.
    socials: {},
    links: [],
  },
  topNavbar: {
    cta: "Get the app",
    disableWidthAnimation: false,
    // Language links, filled in by `i18n.ts`.
    links: [],
  },
  appBanner: {
    id: "app-banner",
    title: "Get Sad Trombone free",
    subtitle: "Works offline and starts instantly. For Android and iPhone.",
    // Raw app screens cropped from the store screenshots (the app UI is
    // English-only, so every language uses the same ones).
    screenshots: ["/screens/tap.webp", "/screens/share.webp"],
  },
  home: {
    seo: {
      title: "Sad Trombone: Fail Sound — Free App for Android & iPhone",
      description:
        "Wah wah wah! One tap for every fail, bad joke or awkward silence. The classic sad trombone sound, free on Google Play and the App Store.",
    },
    header: {
      headline: "One tap. Wah wah wah.",
      subtitle:
        "For every fail, bad joke or awkward silence. The classic fail sound, free for Android and iPhone.",
      // "tap" shows first; "share" slides in while scrolling.
      screenshots: ["/screens/tap.webp", "/screens/share.webp"],
      usersDescription: "No sign-up · Works offline",
      // Words 2 to 4 of the headline ("Wah wah wah.") get the highlight.
      headlineMark: [2, 5],
    },
    howItWorks: {
      id: "how-it-works",
      title: "How it works",
      subtitle: "10 funny sounds, 10 cats. No menus, no sign-up, no waiting.",
      // Localized store screenshots (same images as the store listings).
      steps: [
        {
          title: "Tap the cat",
          subtitle:
            "Tap the cat and the trombone plays. 10 cats, 10 funny sounds: swipe to see them all.",
          image: "/captures/en/1-boto.webp",
        },
        {
          title: "For every fail",
          subtitle:
            "A joke that falls flat, a lost game, a burnt dinner or an awkward silence in a video call.",
          image: "/captures/en/2-situacio.webp",
        },
        {
          title: "Send it to friends",
          subtitle: "Share the app with your friends in one tap.",
          image: "/captures/en/3-compartir.webp",
        },
      ],
    },
  },
  privacyPolicy: {
    seo: {
      title: "Privacy Policy — Sad Trombone",
      description:
        "How Sad Trombone collects, uses and protects your information.",
    },
    content: `# Privacy Policy

**Effective date:** 19 December 2026

Sad Trombone (the "App") is a free, ad-supported app for Android and iOS made by Jordi Toda, who publishes apps as Yapplic ("we", "us"). This policy explains what data the App and this website handle and why.

Contact: [info@yapplic.com](mailto:info@yapplic.com)

## In short

- The App has no accounts and no sign-up. We never ask for your name, email, contacts, photos, files, microphone or precise location.
- The App shows ads with **Google AdMob** and measures how it is used with **Google Analytics for Firebase**.
- In the European Economic Area, the UK and Switzerland, you decide whether these services may use your data before any ad is shown, and you can change your choice at any time with the **Privacy options** button in the App.
- We do not sell your data, and we do not keep it on servers of our own.

## Data the App collects

### Ads (Google AdMob)

To show ads and to count impressions and clicks, the Google Mobile Ads SDK collects:

- device and app information: device model, operating system and version, language, app version;
- your IP address, and an approximate location (country or city) derived from it;
- identifiers: on Android, the Android Advertising ID; on iOS, an app-specific identifier. The App does not ask for App Tracking Transparency permission, so it never reads your iOS Advertising Identifier (IDFA);
- ad interaction data, such as which ads were shown or tapped.

### Usage statistics (Google Analytics for Firebase)

To learn which sounds people use and to improve the App, Google Analytics for Firebase collects:

- an app instance identifier;
- usage events: app opened, sound played, cat selected, share opened and review request shown, plus session length;
- device information and an approximate location (country or city) derived from your IP address.

### Data that stays on your device

The App saves a sound counter and whether it has already asked you for a review. This never leaves your device and is deleted when you uninstall the App.

### Sharing

When you tap share, your device's own share menu opens. We do not see what you share or who you share it with.

## Why we use your data (legal basis)

- **Ads** pay for the free App. Where the law requires it (European Economic Area, UK and Switzerland), we only use your data for ads and statistics with your **consent**, collected through Google's consent form when you first open the App. Elsewhere, we rely on our **legitimate interest** in funding and improving the App.
- **Usage statistics** help us fix problems and decide what to improve, on the same basis.

## Your choices

- **Privacy options:** where consent applies, the App shows a Privacy options button that lets you change or withdraw your choice at any time.
- **Android:** Settings › Google › Ads lets you reset or delete your Advertising ID.
- **iOS:** Settings › Privacy & Security › Tracking and Apple Advertising.
- **Uninstalling** the App stops all data collection.

## Who receives the data

Google LLC and its affiliates (AdMob and Firebase) process this data for us and, for ads, also under their own policies. Data may be processed outside your country, including in the United States, under Google's safeguards (the EU-U.S. Data Privacy Framework and Standard Contractual Clauses). More information:

- [Google Privacy Policy](https://policies.google.com/privacy)
- [How Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites)
- [Privacy and security in Firebase](https://firebase.google.com/support/privacy)

## How long it is kept

We do not store your data ourselves. Google Analytics keeps usage data for the retention period set in our Analytics account (at most 14 months). AdMob data is kept as described in Google's policies.

## Your rights

If you are in the European Economic Area or the UK, you have the right to access, correct, delete, restrict or object to the use of your data, to data portability, and to withdraw your consent at any time. Write to [info@yapplic.com](mailto:info@yapplic.com). Because the App has no accounts, we may need the help of your device's settings or of the Privacy options button to find or remove data linked to it.

You can also complain to your data protection authority. In Spain, that is the [Agencia Española de Protección de Datos](https://www.aepd.es).

## Children

The App is not directed to children under 13, and we do not knowingly collect personal data from them. If you believe a child has provided personal data, contact us and we will help remove it.

## This website

This website (sadtrombone.yapplic.com) has no analytics, ads or tracking cookies. It only saves your light/dark theme and language choice in your browser. It is hosted on GitHub Pages, which may log IP addresses for security ([GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)).

## Changes

If this policy changes, we will publish the new version on this page and update the effective date above.
`,
  },
  cookiesPolicy: {
    seo: {
      title: "Cookies Policy — Sad Trombone",
      description: "How Sad Trombone uses cookies and similar technologies.",
    },
    content: `# Cookies Policy

**Effective date:** 19 December 2026

## This website

This website does not use cookies. It saves two small values in your browser's local storage, only to remember your choices:

- your light or dark theme;
- the language you picked in the menu.

They are never sent to us or to anyone else. You can delete them by clearing your browser's site data.

## The Sad Trombone app

The App does not use browser cookies, but Google AdMob and Google Analytics for Firebase use device identifiers that work in a similar way, to show and measure ads and to count how the App is used. In the European Economic Area, the UK and Switzerland, they are only used with your consent, which you can change at any time with the **Privacy options** button in the App.

The [Privacy Policy](/privacy-policy) explains what these services collect and how to control it.

## Contact

Jordi Toda (Yapplic) · [info@yapplic.com](mailto:info@yapplic.com)
`,
  },
  termsAndConditions: {
    seo: {
      title: "Terms and Conditions — Sad Trombone",
      description:
        "The terms and conditions that govern the use of Sad Trombone.",
    },
    content: `# Terms & Conditions

**Effective date:** 19 December 2026

These terms apply to the Sad Trombone app (the "App") for Android and iOS, made by Jordi Toda, who publishes apps as Yapplic ("we", "us"). By downloading or using the App you agree to them.

## Using the App

- The App is free and supported by ads. We may change the App, add or remove features or sounds, or stop offering it at any time. If we ever charge for something, we will say so clearly before you pay.
- You may use the App for personal, non-commercial fun. You may not copy, modify, resell or redistribute the App, its sounds or its images, or try to extract its source code.
- All rights in the App, its name and its content belong to us or to their licensors.
- If you downloaded the App from Apple's App Store, Apple's [Standard End User License Agreement](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) also applies.

## Ads and third-party services

The App uses Google AdMob to show ads and Google Analytics for Firebase to measure use. They have their own terms:

- [Google Terms of Service](https://policies.google.com/terms)
- [Google AdMob terms](https://support.google.com/admob/answer/48182)
- [Google Analytics for Firebase terms](https://firebase.google.com/terms/analytics)

How these services handle your data is explained in the [Privacy Policy](/privacy-policy).

## Your device and data costs

Ads need an internet connection, which may use mobile data. Any charges from your mobile operator, including roaming, are your responsibility. Keeping your device charged, updated and secure is also up to you; we cannot guarantee that the App works on modified (rooted or jailbroken) devices.

## Updates

We may release updates to fix problems or improve the App. Some versions of Android or iOS may stop being supported.

## Liability

The App is provided "as is". We do our best to keep it working, but we do not guarantee that it will always be available or free of errors. To the extent the law allows, we are not liable for indirect losses from using the App. Nothing in these terms limits your rights as a consumer under the law of your country.

## Law

These terms are governed by Spanish law, without prejudice to the mandatory consumer protection rules of your country of residence.

## Changes

If these terms change, we will publish the new version on this page and update the effective date above.

## Contact

[info@yapplic.com](mailto:info@yapplic.com)
`,
  },
};

export default templateConfig;
