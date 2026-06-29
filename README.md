# Dream Colour Printing Website

TanStack Start site for Dream Colour Printing. The current build keeps the
first-visit ink loader and the homepage scroll-scrub book animation, then uses a
minimal editorial layout for company facts, capabilities, work, sustainability
and contact content. Non-excluded editorial pages also use a lightweight WebGL
fluid layer for white liquid motion and CMYK text reactions.

## Current Frontend Scope

- `/contact` is a frontend-only project brief draft flow. It validates the
  inquiry, shows a reusable summary, supports copy/edit/start-another actions
  and does not send email, write a database row or call a form service.
- `/portfolio` keeps migrated old-site imagery as source material, but public
  cards route to `/contact?format=...` instead of opening legacy HTTP pages.
- `/people` presents leadership, culture and regional handoff guidance without
  placeholder personal profiles, public private contacts or pending labels.
- `/sustainability` and `/future-markets` are legacy redirects into `/about`,
  not standalone public pages.

## Stack

- React 19
- TanStack Start / TanStack Router
- Vite
- Tailwind CSS v4
- Inter via `@fontsource/inter`

## Local Development

```powershell
npm install
npm run dev
```

The local development URL is usually:

```text
http://127.0.0.1:5173/
```

Useful query parameters:

- `?entryLoader=1` forces the first-visit loader for QA.
- `?entryLoader=0` allows the app to skip the loader after the session has
  already marked it as seen.
- `?fluidQA=1` triggers a development-only fluid test stroke on pages where the
  fluid layer is allowed.

## Verification

```powershell
npx tsc --noEmit --pretty false
npm run build
```

Targeted behavioral checks for the custom interaction surfaces:

```powershell
node src/lib/titleScale.test.js
node src/lib/contactSurface.test.js
node src/lib/fluidNoGoSurfaces.test.js
node src/lib/fluidExclusionZones.test.ts
```

Targeted lint for the currently maintained site files:

```powershell
npx eslint src/data/dreamContent.ts src/components/SiteChrome.tsx src/components/InkIntro.tsx src/components/ScrollBookHero.tsx src/components/FluidDistortionOverlay.tsx src/components/PartnerLogoCarousel.tsx src/components/SelectedWorkCarousel.tsx src/components/MapRevealWindow.tsx src/lib/seo.ts src/routes/__root.tsx src/routes/index.tsx src/routes/about.tsx src/routes/capabilities.tsx src/routes/portfolio.tsx src/routes/people.tsx src/routes/sustainability.tsx src/routes/future-markets.tsx src/routes/contact.tsx src/routes/sitemap[.]xml.ts
```

Full `npm run lint` currently reports existing CRLF/Prettier errors in many
untouched generated or UI scaffold files. Treat those as a separate formatting
cleanup unless the task is specifically to normalize the whole repository.

On this Windows workstation, the bundled Codex Node runtime has been more stable
for production builds than the system Node install:

```powershell
$env:PATH = "C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;$env:PATH"
npm run build
```

## Content Sources

Primary content is centralized in:

```text
src/data/dreamContent.ts
```

Use this file for public company facts, capacity rows, capability groups,
certifications, work categories, partner logos, product imagery and public
address/routing text. Avoid hard-coding duplicate business facts inside route
components.

Source priorities:

1. The 2026 PDF is the newer source for factory facts, staffing, capacity, NPD
   and equipment investment details.
2. The previous Dream Colour website is the source for public service
   descriptions, showcase categories, certifications, public address details,
   customer logos and product imagery.
3. If the two sources conflict, prefer the PDF for operational data and the old
   website for public-facing marketing assets.

Do not reintroduce unverified people, region-specific personal emails, visible
phone/email blocks or `.example` placeholder contact details.

## SEO Configuration

Canonical URLs, Open Graph URLs, JSON-LD URLs and sitemap `<loc>` values are
generated through `src/lib/seo.ts`.

Set the production origin with:

```text
VITE_SITE_URL=https://www.dreamcolourprint.com
```

When `VITE_SITE_URL` is missing, local sitemap requests use the current request
origin and page metadata falls back to `https://www.dreamcolourprint.com`.

## Assets

Static assets used by the current site:

```text
public/book-flip/       Homepage scroll-scrub JPEG sequence
public/entry-loader/    First-visit loading video
public/contact-map.png  Homepage contact reveal map image
public/old-site/        Migrated old-site public images and logos
src/assets/brand-logo.png
```

Homepage book frames are addressed as:

```text
/book-flip/frame-0001.jpg
...
/book-flip/frame-0145.jpg
```

The first-visit loader video is addressed as:

```text
/entry-loader/first-visit.mp4
```

Keep these paths stable unless the corresponding code in
`src/lib/bookFlipFrames.ts` or `src/lib/siteEntryLoader.ts` is updated at the
same time.

## Page Structure

The route files live in `src/routes/`. TanStack Start uses file-based routing;
see `src/routes/README.md` for route conventions.

Current public pages:

- `/`
- `/about`
- `/capabilities`
- `/portfolio`
- `/people`
- `/contact`

Legacy redirects kept for old links:

- `/sustainability` -> `/about#sustainability`
- `/future-markets` -> `/about#future-markets`

The global shell, SEO metadata, fixed navigation and entry loader mounting live
in `src/routes/__root.tsx`. The header and footer live in
`src/components/SiteChrome.tsx`.

## Interaction Notes

- The homepage hero is a full-screen scroll-scrub canvas backed by
  `/book-flip/frame-0001.jpg` through `/book-flip/frame-0145.jpg`.
- The first-visit ink loader is independent from the homepage book animation and
  should remain the first visual entrance when enabled.
- The fluid layer is mounted from `src/routes/__root.tsx` only after the loader
  completes. It is disabled on `/contact`, reduced-motion environments,
  coarse-pointer devices and Save-Data connections.
- Elements matching links, buttons, inputs, images, video and
  `[data-fluid-exclude]` are exclusion zones. The fixed header and homepage book
  hero must always stay excluded.
- Text color reactions are produced by the fluid text mask layer. Top navigation
  text should never be included in those reactions.
- Homepage partner logos and selected work cards are carousels using old-site
  assets. Keep partner cells white and logos in their original color.
- `MapRevealWindow` appears before the homepage contact section and uses
  `public/contact-map.png` as a half-height fixed-background reveal.
- The `/contact` route is a no-fluid page. It does not render the public email
  or phone number and keeps the form text large, white and readable.

## Design Notes

- Keep the navigation fixed at the top of the viewport.
- Keep typography clean and sans-serif; the site is standardized on Inter/system
  sans.
- Keep copy short, factual and source-backed.
- Preserve the existing ink loader and book scroll animation behavior unless a
  task explicitly asks to change them.
- Do not copy the old site's visual design; only migrate vetted content and
  public assets.
