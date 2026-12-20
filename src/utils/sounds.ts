/**
 * Sounds that can be shared from the app as a link:
 * https://sadtrombone.yapplic.com/s/<slug>
 *
 * With the app installed, Android (App Links) and iOS (Universal Links) open
 * the app on that sound instead of this site; see
 * `public/.well-known/assetlinks.json` and `apple-app-site-association`.
 * Without it, `src/pages/s/[slug].astro` sends the person to the store.
 *
 * Must match `animalSlug()` in the app (lib/services/sound_link.dart, test
 * `sound_link_test.dart` lists the same slugs).
 */
export type SharedSound = {
  slug: string;
  /** Cat image, copied from the app's assets/anim/. */
  image: string;
  alt: string;
};

export const sharedSounds: SharedSound[] = [
  { slug: "trombone-cat", alt: "Cat with a trombone" },
  { slug: "trumpet-cat", alt: "Cat with a trumpet" },
  { slug: "horn-cat", alt: "Cat with a party horn" },
  { slug: "piano-cat", alt: "Cat with a piano" },
  { slug: "sad-cat", alt: "Sad cat" },
  { slug: "hit-cat", alt: "Cat getting hit" },
  { slug: "kiss-cat", alt: "Cat blowing a kiss" },
  { slug: "toy-cat", alt: "Cat with a toy" },
  { slug: "whistle-cat", alt: "Cat with a whistle" },
  { slug: "bell-cat", alt: "Cat with a bell" },
].map((s) => ({ ...s, image: `/s/${s.slug}.webp` }));

/**
 * Google Play link whose install referrer tells the app which sound to open
 * on its first launch. utm_* also show up in Play Console > Acquisition.
 */
export function soundGooglePlayLink(baseLink: string, slug: string): string {
  return `${baseLink}&referrer=${encodeURIComponent(
    `utm_source=app_share&utm_medium=sound_link&utm_content=${slug}`,
  )}`;
}
