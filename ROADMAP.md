# Sad Trombone — Landing Page Roadmap

Improvement roadmap split into **phases** and self-contained **epics**. Each epic
is written so an agent (or a person) can pick it up and execute it without
prior context.

**Status convention:** `[ ]` pending · `[~]` in progress · `[x]` done

**Progress:** Phase 0 ✅ (5/5) · Phase 1 ✅ (5/5) · Phase 2 ✅ (3/3) ·
Phase 3 ✅ (3/3) · Phase 4 ✅ (4/4) · Phase 5 ✅ (3/3) · Phase 6 ✅ (5/5) ·
Phase 7 ✅ (4/4) · Phase 8 ✅ (5/5) ·
Phase 9 ✅ (redesign)

**Global Definition of Done (applies to every epic):**

- `pnpm run build` finishes without errors.
- `pnpm run check` reports **0 errors, 0 warnings, 0 hints**.
- No built file references a missing asset.
- Content changes go through `src/utils/config.ts` (single source of truth).
- All comments, docs and copy are written in English.

---

## Executive diagnosis

> "Before" is the state found at baseline; "After" is the current state.

| Area                  | Before                                                                        | After                                                                | Impact    |
| --------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------- |
| OG/Twitter metadata   | no `site`, no canonical, no OG image                                          | ✅ full head + 1200×630 `og.png`                                     | 🔴 High   |
| JSON-LD               | none                                                                          | ✅ `SoftwareApplication` + breadcrumbs (honest, no invented ratings) | 🔴 High   |
| Favicon / icons       | `favicon.png` ~184 KB, no apple-touch-icon                                    | ✅ PNG 32px + 180px touch icon                                       | 🔴 High   |
| CI                    | pnpm 7 ignored the v9 lockfile, no verify job, PRs not validated              | ✅ pnpm 9.15.9, `verify` job on push + PR, `deploy` gated on it      | 🔴 High   |
| Sitemap / robots      | missing                                                                       | ✅ `@astrojs/sitemap` (noindex `/app` filtered) + `robots.txt`       | 🟠 Medium |
| Dead assets           | `dist` 5.9 MB (3.2 MB of unused `public/3D`)                                  | ✅ `dist` 1.5 MB                                                     | 🟠 Medium |
| Dead sections         | features / pricing / testimonials / FAQ / partners files kept around disabled | ✅ deleted                                                           | 🟠 Medium |
| Dependencies          | `zod`, `swiper`, `@heroicons/react` unused                                    | ✅ removed; `@astrojs/sitemap` added                                 | 🟠 Medium |
| Config / copy         | commented-out code, broken English, "Like This" leftovers                     | ✅ rewritten, English, honest claims                                 | 🔴 High   |
| Legal pages           | unstyled (`react-markdown` v9 `className` bug)                                | ✅ wrapped in `div.prose`                                            | 🔴 High   |
| Headings              | hero used `<h2>`, sections `<h3>`                                             | ✅ one `<h1>` per page, `<h2>` sections                              | 🔴 High   |
| Hero scroll           | `300vh` columns forced a huge empty scroll                                    | ✅ `min-h-[80vh]` (ported fix from rally-hud)                        | 🟠 Medium |
| A11y                  | missing `alt`, `aria-expanded`, `rel="noopener"`                              | ✅ covered (E5.1–E5.3)                                               | 🟠 Medium |
| Images below the fold | eager, no dimensions                                                          | ✅ `loading="lazy"` + `decoding="async"` + `width`/`height`          | 🟢 Low    |
| "5000+ users" claim   | invented number                                                               | ✅ "Join the fun — free on Google Play"                              | 🔴 High   |
| Duplicate screenshots | `screenshots/1-4.png` byte-identical                                          | ⬜ documented, open (see "Known issues")                             | 🟠 Medium |

---

# PHASE 0 — Foundations ✅ COMPLETED

No other phase should start before this one closes. Small, low-risk, high-
impact changes that unblock the rest.

## E0.1 · Dependency and metadata hygiene — ✅ [x]

**Problem**

- `package.json` was still named after the upstream template and carried unused
  dependencies (`zod`, `swiper`, `@heroicons/react`) plus dead scripts
  (`start`, `build:prod`) that didn't match the pnpm workflow.
- No `packageManager` field: local and CI pnpm versions could drift.

**Implemented**

- Renamed package to `sad-trombone-landing-page`, dropped dead scripts, added
  `packageManager: pnpm@9.15.9`.
- Removed `zod`, `swiper`, `@heroicons/react`; added `@astrojs/sitemap`.
- Prettier pass over the repo (`.prettierrc.mjs` updated).

**Acceptance criteria**

- [x] `pnpm install --frozen-lockfile` resolves; no unused deps in `package.json`.
- [x] `pnpm run check` and `pnpm run build` still pass.

## E0.2 · Sitemap pinned to a working version — ✅ [x]

**Problem**

- `@astrojs/sitemap@3.3+` uses the Astro 5 routing API and fails at build time
  on Astro 4 with `Cannot read properties of undefined`.

**Implemented**

- Pinned `"@astrojs/sitemap": "3.2.1"` (exact, no caret) with a comment in
  `astro.config.mjs` recording the reason and the revisit condition (Astro 5).
- Filter out the noindex redirect page: `filter: (page) => !page.endsWith("/app/")`.

**Acceptance criteria**

- [x] Build generates `sitemap-index.xml` without errors.
- [x] `/app/` does not appear in the sitemap.
- [x] Rationale documented next to the pin.

## E0.3 · Type-check baseline at zero — ✅ [x]

**Problem**

- `astro check` reported 99 hints coming from minified bundles inside `dist/`
  (the default `tsconfig.json` includes every folder).

**Implemented**

- `tsconfig.json` now `exclude`s `dist` and `node_modules`.

**Acceptance criteria**

- [x] `pnpm run check` → 0 errors / 0 warnings / 0 hints.

## E0.4 · `site` set in `astro.config.mjs` — ✅ [x]

**Problem**

- Without `site`, `Astro.url` resolves to `http://localhost:4321` and every
  absolute URL (canonical, OG, JSON-LD) was wrong.

**Implemented**

- `site: "https://sadtrombone.yapplic.com"` (matches `public/CNAME`).

**Acceptance criteria**

- [x] No generated tag contains `localhost`.

## E0.5 · English everywhere — ✅ [x]

**Problem**

- Mixed-language comments and docs.

**Implemented**

- All comments, README and this roadmap written in English.

**Acceptance criteria**

- [x] No Spanish left in code comments or docs.

---

# PHASE 1 — SEO ✅ COMPLETED

## E1.1 · Rewrite `Layout.astro` head — ✅ [x]

**Implemented**

- Explicit `interface Props` (extends `TemplateConfig` + `seo`, `noindex`,
  `breadcrumb`) instead of an unchecked cast.
- Canonical URL, `theme-color`, `robots` (honours `noindex`), Open Graph
  (`og:type`, `og:url`, `og:title`, `og:description`, `og:image` 1200×630),
  Twitter card tags.
- `<script>` that applies the stored theme wrapped in `try/catch` so a corrupt
  `localStorage` value can't break first paint.

**Acceptance criteria**

- [x] Canonical + OG + Twitter render on all five pages.
- [x] No `localhost` in any absolute URL.

## E1.2 · JSON-LD via `src/utils/seo.ts` — ✅ [x]

**Implemented**

- `buildJsonLd()` produces `SoftwareApplication` (real name, OS Android, real
  Play Store URL) plus an optional `BreadcrumbList`.
- **Deliberately honest:** no `aggregateRating`, no `softwareVersion`, no
  invented review counts — there is no verified data for them.

**Acceptance criteria**

- [x] Valid JSON-LD on every page.
- [x] No fabricated rating/version fields.

## E1.3 · Per-page SEO props — ✅ [x]

**Implemented**

- `index`, `app`, `privacy-policy`, `terms-and-conditions`, `cookies-policy`
  each pass explicit `seo` (title + description) and a `breadcrumb`; `app` also
  passes `noindex` (it is a redirect page).

**Acceptance criteria**

- [x] Every page has a unique title/description.
- [x] `/app` is `noindex` and excluded from the sitemap.

## E1.4 · Icons and social image — ✅ [x]

**Implemented**

- Generated with a Python/PIL script from `public/logo.png`:
  - `favicon.png` 32×32 (was ~184 KB),
  - `apple-touch-icon.png` 180×180,
  - `og.png` 1200×630 (dark `#111827` background, brand gold trombone, Rowdies).

**Acceptance criteria**

- [x] All three files exist in `public/` and are referenced with the right `rel`.
- [x] `og.png` is exactly 1200×630.

## E1.5 · `robots.txt` — ✅ [x]

**Implemented**

- `public/robots.txt` allowing all crawlers and pointing at the sitemap.

**Acceptance criteria**

- [x] `https://sadtrombone.yapplic.com/robots.txt` resolves after deploy.

---

# PHASE 2 — CI ✅ COMPLETED

## E2.1 · Fix pnpm/Node versions — ✅ [x]

**Problem**

- `pnpm/action-setup@v4` with `version: 7` against a `lockfileVersion: '9.0'`
  file: `--frozen-lockfile` hard-fails, and plain `pnpm install` (what CI did)
  silently resolves everything from scratch. Non-reproducible builds.
- `node-version: [latest]` → non-deterministic builds.

**Implemented**

- pnpm `9.15.9` (matches `packageManager`), Node `22` pinned, `cache: pnpm`.

## E2.2 · Split verify from deploy — ✅ [x]

**Implemented**

- `verify` job: install `--frozen-lockfile` + `pnpm run check`. Runs on push to
  `master` **and** on every PR.
- `deploy` job: `needs: verify`, `if: github.event_name == 'push'`.
- `concurrency: github-pages` with `cancel-in-progress: false`.
- Least-privilege permissions (`contents: read`, `pages: write`, `id-token: write`).

**Acceptance criteria**

- [x] A PR that fails `astro check` cannot deploy.
- [x] Workflow validated (2 jobs, `needs`/`if`, triggers, concurrency).

## E2.3 · English workflow — ✅ [x]

**Implemented**

- Workflow name/steps/comments rewritten in English.

---

# PHASE 3 — Content ✅ COMPLETED

## E3.1 · Rewrite `src/utils/config.ts` — ✅ [x]

**Problem**

- 237 lines removed worth of commented-out code, dead fields and template
  leftovers.

**Implemented**

- Single clean source of truth, every field commented, only rendered sections
  referenced. `configType.ts` trimmed to match.

**Acceptance criteria**

- [x] No commented-out blocks left.
- [x] Types and config agree (`pnpm run check` passes).

## E3.2 · Fix broken copy — ✅ [x]

**Implemented**

- Template phrases corrected; cookies policy "Like This" → "Sad Trombone";
  legal markdown headings normalized to `# ` so `react-markdown` renders them.

## E3.3 · Honest social proof — ✅ [x]

**Problem**

- "5000+ people already using the app" was an invented number.

**Implemented**

- Replaced with "Join the fun — free on Google Play".

**Acceptance criteria**

- [x] No unverifiable usage/review claims anywhere on the site.

---

# PHASE 4 — Dead code & assets ✅ COMPLETED

## E4.1 · Delete disabled sections — ✅ [x]

**Deleted:** `features`, `pricing`, `testimonials`, `faq`, `partners`,
`themeSelector`, `header/svg/wave.tsx`.
The optional `footer.socials` config branch was **kept** (it renders correctly
when populated; it is currently `{}`).

## E4.2 · Delete unused assets — ✅ [x]

**Deleted:** `public/3D/` (81 files, ~3.2 MB), 4 unused `public/stock/` images,
`misc/companies/*`, wreaths, misc 3D icons. `.DS_Store` untracked and ignored.

**Impact:** `dist` 5.9 MB → **1.5 MB**.

## E4.3 · Prune dependencies no longer imported — ✅ [x]

Covered in E0.1 (verified with a repo-wide import search before removal).

## E4.4 · Document what stays — ✅ [x]

**Implemented**

- Kept branches that are functional but empty (`footer.socials`) documented in
  config comments; everything unused deleted rather than disabled.

---

# PHASE 5 — Accessibility ✅ COMPLETED

## E5.1 · Images — ✅ [x]

Descriptive `alt` on content images; empty `alt` + `aria-hidden` on decorative
SVGs (waves, swirls, blobs).

## E5.2 · Mobile menu — ✅ [x]

`aria-label`, `aria-expanded`, `aria-controls="mobile-nav"` on the menu toggle;
nav labelled.

## E5.3 · Outbound links — ✅ [x]

`rel="noopener noreferrer"` on every `target="_blank"`; footer social links get
`aria-label`s.

---

# PHASE 6 — Performance & semantics ✅ COMPLETED

## E6.1 · Lazy-load below-the-fold images — ✅ [x]

`loading="lazy"`, `decoding="async"` and explicit `width`/`height` (no layout
shift) on screenshots and store badges below the fold.

## E6.2 · Fix `react-markdown` v9 styling — ✅ [x]

**Problem:** v9 no longer forwards `className`; legal pages rendered as raw
unstyled HTML. **Fix:** wrap output in `<div className="prose …">`.

## E6.3 · Hero scroll height — ✅ [x]

`min-h-[300vh]` → `min-h-[80vh]` on the right column and removal of
`md:h-[300vh]` from the left column (same fix previously applied in
rally-hud-landing-page).

## E6.4 · Heading hierarchy — ✅ [x]

Hero is the page `<h1>`; `HowItWorks` sections are `<h2>`.

## E6.5 · Prettier + final verification — ✅ [x]

`pnpm exec prettier --write` on changed files, then `pnpm run check`
(0/0/0) and `pnpm run build` (5 pages + sitemap) green.

---

# PHASE 7 — Store listing alignment ✅ COMPLETED (2026-12)

Goal: the landing page drives installs, so it mirrors the new Google Play /
App Store listing and links to both stores.

## E7.1 · Both stores — ✅ [x]

`appStoreLink` set (`https://apps.apple.com/app/id6742681740`); badges show in
the hero, banner and mobile menu; `/app` redirects iOS to the App Store.
JSON-LD `operatingSystem` is now `Android, iOS`.

## E7.2 · Listing copy in 4 languages — ✅ [x]

Home page in `en`, `es`, `ca`, `pt-BR` (`/`, `/es/`, `/ca/`, `/pt-br/`), copy
taken from each store listing. `src/utils/i18n.ts` + `src/pages/[lang]/`.
`<html lang>`, `og:locale` and `hreflang` alternates (+ `x-default`) per page.
Language switcher in the navbar.

## E7.3 · Real screenshots — ✅ [x]

Hero and banner use raw app screens cropped from the store screenshots
(`public/screens/`). "How it works" shows the localized store screenshots
(`public/captures/<lang>/`, 540×960 WebP). Closes K1.

## E7.4 · Hero phone visible — ✅ [x]

The hero phone column had `z-[-1]` on a flex item, which put it behind the
body background: the phone never showed. Now `relative z-0`.

---

# PHASE 8 — Conversion & legal review ✅ COMPLETED (2026-12)

## E8.1 · Install paths — ✅ [x]

- iOS Smart App Banner (`apple-itunes-app` meta).
- Google Play links carry `utm_source=website&utm_campaign=<lang>` in the
  Play `referrer`, so web installs show up in Play Console acquisition reports.
- Desktop navbar CTA scrolls to the store banner (`/app` sent desktop
  visitors back to `/`).

## E8.2 · Language detection — ✅ [x]

First visit to `/` opens `/es/`, `/ca/` or `/pt-br/` from the browser
language; a language picked in the menu is remembered (`localStorage.lang`)
and always wins. Crawlers keep the English page and the hreflang links.

## E8.3 · Honest hero — ✅ [x]

Stock-photo avatars removed (they implied real users); the line under the
badges states facts ("No sign-up · Works offline").

## E8.4 · Social card — ✅ [x]

`og.png` says "Free for Android & iPhone" instead of Google Play only.

## E8.5 · Legal pages rewritten — ✅ [x]

Privacy policy matches what the app really uses (AdMob + Google Analytics
for Firebase on Android and iOS, UMP consent, no ATT/IDFA), adds GDPR legal
basis, rights, transfers and the AEPD. Removed services the app does not use
(Crashlytics, OneSignal, RevenueCat) and false claims (accounts, marketing
emails, location sharing). Cookies policy now covers the website (no
cookies) and the app's identifiers. Terms cleaned up, Apple EULA added.

---

# PHASE 9 — Redesign ✅ COMPLETED (2026-12)

- Visual identity of the store screenshots (yellow → orange, dark brown, Inter
  Black, floating "wah"), instead of the template's blue daisyUI theme.
- Rebuilt in pure Astro: React, framer-motion, react-markdown, daisyUI and
  Sass removed. Pages ship only three tiny inline scripts (language
  redirect, language memory, play button).
- Home sections: hero with a "Play the sound" button (real sound from the
  app), use cases, how it works (localized store screenshots), the 10 sounds,
  features, FAQ, download band with a QR code to `/app`.
- SEO: keyword-led titles/H1 per language ("sad trombone sound"), more
  indexable copy, JSON-LD `MobileApplication` + `WebSite` + `FAQPage` +
  `Organization`, `og:locale:alternate`, one social card per language,
  sitemap with hreflang alternates, `/s/`, `/app` and `/404` kept out.
- New 404 page; `/app` is now a plain inline redirect (QR campaign `qr`).
- Legal pages rendered from Markdown files (`src/legal/`).

---

# Known issues (open)

## K1 · Duplicate screenshots — ✅ [x] (fixed in E7.3)

`public/screenshots/1.png` … `4.png` are **byte-identical** (same MD5). The hero
shows the same image four times.

- **Decision (2026-10):** left as-is for now — replacing them requires real app
  screenshots that aren't in the repo.
- **To fix:** export 4 distinct screens of the app (portrait, consistent
  bezel/background) and replace the files keeping the same names.

## K2 · `footer.socials` is empty — ⬜ [ ]

The optional config branch renders fine but there is nothing to show. Populate
`socials` in `config.ts` or delete the branch once confirmed it will never be
used.

## K3 · Astro 4 + pinned sitemap — ⬜ [ ]

`@astrojs/sitemap` is pinned to `3.2.1` (see E0.2). Unpin when upgrading to
Astro 5.

## K4 · GitHub Actions majors — ⬜ [ ]

`checkout@v6`, `setup-node@v6`, `configure-pages@v5`, `upload-pages-artifact@v4`
are valid; newer majors exist. Optional bump.
