# Sad Trombone — Landing Page

Landing page for **Sad Trombone**, an Android and iOS app that plays the classic
sad trombone _wah-wah-wah_ sound on demand. The home page is available in
English (`/`), Spanish (`/es/`), Catalan (`/ca/`) and Brazilian Portuguese
(`/pt-br/`); legal pages are English-only. Built with **Astro 4 + React +
Tailwind CSS + daisyUI** and deployed to GitHub Pages.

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

English copy, links and SEO metadata live in `src/utils/config.ts`.
Translations of the home page live in `src/utils/i18n.ts`, which builds the
config of each language with `getConfig(lang)`. The copy follows the Google
Play / App Store listing of each language.

## Structure

```text
src/
├── Layout.astro        # <head>: canonical, OG/Twitter, JSON-LD, icons
├── pages/              # index, [lang]/index (es, ca, pt-br), app (noindex redirect), 3 legal pages
├── modules/            # page-level React modules (home, policies)
├── components/         # shared React components (navbar, footer, ...)
└── utils/
    ├── config.ts       # English content (edit here)
    ├── i18n.ts         # es / ca / pt-BR translations + getConfig()
    ├── configType.ts   # config types
    └── seo.ts          # JSON-LD builder (SoftwareApplication + breadcrumbs)
public/
├── screens/            # raw app screens (hero + banner)
├── captures/<lang>/    # localized store screenshots (How it works)
├── app-ads.txt         # AdMob authorized sellers
├── og.png              # 1200×630 social card
├── favicon.png         # 32×32
├── apple-touch-icon.png# 180×180
└── robots.txt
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
