# AGENTS.md

Gray's resume site: Next.js App Router, Mantine, next-intl. Live at https://my-resume-tau-amber.vercel.app; pushing to `master` deploys it. The readers are interviewers, so keep pages minimal.

## Checks

- `npm run test` runs prettier, eslint, stylelint, typecheck and the content check. `prebuild` runs it too, so a failure blocks the Vercel deploy.
- After changing a portfolio link, run `npm run check:links`. It needs the network, so it stays out of `test`.

## Content

- Text lives in `messages/{zh-TW,en,ja}.json`. `zh-TW` is the source; update all three together. `data/**/*.json` holds translation keys, plus proper nouns (project titles, tech tags) that stay untranslated.
- Confirm with the user before describing something as work experience or adding a number. Interviewers will ask about it.
- Career years come from `getCareerYears()`; write `{years}` in the copy. The home page regenerates daily to keep it current.
- `meta.title` is both the browser title and the home headline.
- `portfolio.json` renders in array order. An empty `link` hides the button.
- A new skill icon also needs an entry in `iconMap` in `SkillContent.tsx`; unknown icons fall back to a question mark.

## Architecture

- `page.tsx` is a Server Component that resolves translations and passes plain strings to a Client Component (see `app/[locale]/page.tsx` → `HomeContent.tsx`). Wrap page content in `AnimatedWrapper`.
- Every page calls `setRequestLocale(locale)` before reading translations. This keeps it prerendered, which is what makes `npm run build` catch SSR errors.
- Style with Mantine props and CSS Modules; use inline `style` for a one-off property.

**New page**: add it to `NavBtnGroup.tsx` (used by both the header and the mobile drawer) and to `pages` in `sitemap.ts`.

**New locale**: add it to `i18n/routing.ts`, create `messages/{locale}.json`, add its label to `navbar` in every locale file, and map it in `localeNameKey` in `NavBtnGroup.tsx`.

## Gotchas

- `sakana-widget` touches `window` on import. Load it through `next/dynamic` with `ssr: false`, as `MobileNavbar.tsx` does. It manages its own DOM outside React.
- `opengraph-image.tsx` must sit beside `app/[locale]/layout.tsx`; the layout's `openGraph` object overrides an image from a parent folder. Its default font has no CJK glyphs, so it uses the English copy.
- `public/images/portfolio/gustyLittleWorld.png` is the header logo.
- Held back on purpose: ESLint 9 (`eslint-config-mantine` and its peer plugins do not support 10) and TypeScript 5.9 (`typescript-eslint` does not support 7).
