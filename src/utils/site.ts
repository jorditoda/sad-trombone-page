/**
 * Facts about the app that do not depend on the language.
 * Translated copy lives in `src/i18n/strings.ts`.
 */
export const site = {
  name: "Sad Trombone",
  url: "https://sadtrombone.yapplic.com",
  publisher: "Yapplic",
  email: "info@yapplic.com",
  appStoreId: "6742681740",
  googlePlayId: "com.stormfkrs.sadtrombone",
  googlePlayLink:
    "https://play.google.com/store/apps/details?id=com.stormfkrs.sadtrombone",
  appStoreLink: "https://apps.apple.com/app/id6742681740",
  sound: "/audio/sad-trombone.mp3",
} as const;

/**
 * Google Play link tagged with the page language. utm_* in the Play Store
 * `referrer` show up in Play Console > Acquisition reports, so installs that
 * come from this website (and its language) can be counted. The App Store
 * needs a provider token for that, so its link stays plain.
 */
export function googlePlayLink(campaign: string): string {
  return `${site.googlePlayLink}&referrer=${encodeURIComponent(
    `utm_source=website&utm_medium=landing&utm_campaign=${campaign}`,
  )}`;
}
