# Routes

TanStack Start uses file-based routing. Every `.tsx` file in this directory is a
route. Do not create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx`; those are conventions from other frameworks.

## Current Site Map

| File                 | URL               | Purpose                                                                  |
| -------------------- | ----------------- | ------------------------------------------------------------------------ |
| `index.tsx`          | `/`               | Homepage with book-scroll hero, CMYK title sections and contact map      |
| `about.tsx`          | `/about`          | Journey page with company story, culture, sustainability and future copy |
| `capabilities.tsx`   | `/capabilities`   | Product formats, capacity and NPD details                                |
| `portfolio.tsx`      | `/portfolio`      | Showcase categories, work imagery and brief-ready format references      |
| `people.tsx`         | `/people`         | Leadership, culture and regional handoff information                     |
| `sustainability.tsx` | `/sustainability` | Legacy redirect to `/about#sustainability`                               |
| `future-markets.tsx` | `/future-markets` | Legacy redirect to `/about#future-markets`                               |
| `contact.tsx`        | `/contact`        | Brief draft UI with address only; no visible phone or email              |
| `sitemap[.]xml.ts`   | `/sitemap.xml`    | Sitemap response with absolute URLs                                      |
| `__root.tsx`         | App shell         | Metadata, fixed navigation, entry loader and `<Outlet />`                |

## Conventions

- Keep reusable company content in `src/data/dreamContent.ts`.
- Keep global navigation and footer changes in `src/components/SiteChrome.tsx`.
- Preserve the homepage book animation import in `index.tsx` unless the task is
  specifically about the hero.
- Keep CMYK title color as a permanent title treatment rather than a pointer
  reveal effect.
- Do not render public email or phone strings in route surfaces unless the brief
  explicitly asks to restore them.
- `routeTree.gen.ts` is auto-generated. Do not edit it by hand.
