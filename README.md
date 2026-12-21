# Sad Trombone — Landing Page

Landing page for **Sad Trombone**, an Android and iOS app that plays the classic
sad trombone _wah-wah-wah_ sound on demand. Built with **Astro 4 + Tailwind
CSS** (no client framework: the pages ship almost no JavaScript) and deployed
to GitHub Pages.

The home page is available in English (`/`), Spanish (`/es/`), Catalan
(`/ca/`) and Brazilian Portuguese (`/pt-br/`); legal pages are English-only.
`/s/<sound>/` are the pages behind the links shared from the app, and `/app`
sends phones to their store.

Live site: <https://sadtrombone.yapplic.com>

## Development

```bash
pnpm install --frozen-lockfile
pnpm run dev       # dev server on :4321
pnpm run check     # type-check (must be 0 errors, 0 warnings, 0 hints)
pnpm run build     # static build into dist/
pnpm run preview   # serve the build
```

Requires Node 22 and pnpm 9.15.9 (pinned via `packageManager`).

## Content

- `src/i18n/strings.ts`: every translated string (home page in 4 languages).
- `src/utils/site.ts`: store links, app ids and contact.
- `src/legal/*.md`: privacy policy, terms and cookies policy (English).
- `src/utils/sounds.ts`: sounds that can be shared from the app as a link.

## Structure

```text
src/
├── layouts/Base.astro  # <head>: canonical, hreflang, OG/Twitter, JSON-LD
├── layouts/Legal.astro # legal pages
├── components/         # Header, Footer, Home, Phone, StoreBadges
├── pages/              # index, [lang]/, s/[slug], app, 404, legal pages
├── i18n/strings.ts
├── legal/*.md
└── utils/              # site.ts, seo.ts (JSON-LD), sounds.ts
public/
├── og/<lang>.png       # 1200×630 social card per language
├── captures/<lang>/    # store screenshots per language
├── screens/            # raw app screens
├── audio/              # the sad trombone sound (from the app)
├── qr-app.svg          # QR code to /app
└── app-ads.txt         # AdMob authorized sellers
```

## SEO

- `astro.config.mjs` sets `site` (required for absolute URLs) and generates a
  sitemap with `@astrojs/sitemap`, filtering out the noindex `/app` redirect.
- Each page passes explicit `seo` props (title, description) plus an optional
  breadcrumb to `Layout.astro`, which renders canonical/OG/Twitter tags and
  JSON-LD.
- The sitemap integration is **pinned to `3.2.1`**: 3.3+ targets the Astro 5
  routing API and breaks the build on Astro 4. Revisit on the Astro 5 upgrade.

## Deployment

GitHub Actions (`.github/workflows/main.yml`):

1. **verify** — runs on every push to `master` and on every PR:
   `pnpm install --frozen-lockfile` + `pnpm run check`.
2. **deploy** — only on push, only if `verify` passed: builds and publishes
   `dist/` to GitHub Pages.

The custom domain comes from `public/CNAME` (`sadtrombone.yapplic.com`).

## Credits

Original template:
[Automatic App Landing Page Repository](https://github.com/sofiyevsr/mobile-app-landing-template).

## License

[MIT License](LICENSE)
