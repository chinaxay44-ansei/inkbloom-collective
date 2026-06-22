# Routes

TanStack Start uses file-based routing. Every `.tsx` file in this directory is a
route. Do not create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx`; those are conventions from other frameworks.

## Current Site Map

| File                 | URL               | Purpose                                                                  |
| -------------------- | ----------------- | ------------------------------------------------------------------------ |
| `index.tsx`          | `/`               | Homepage with book-scroll hero, fluid-reactive sections and contact map  |
| `about.tsx`          | `/about`          | Company facts, factory scale, operating model and partner logo carousel  |
| `capabilities.tsx`   | `/capabilities`   | Product formats, capacity and NPD details                                |
| `portfolio.tsx`      | `/portfolio`      | Old-site showcase categories and migrated work imagery                   |
| `people.tsx`         | `/people`         | Regional routing and public contact entry points                         |
| `sustainability.tsx` | `/sustainability` | Certifications, materials and measured sustainability copy               |
| `future-markets.tsx` | `/future-markets` | PDF-backed smart ideas and future product formats                        |
| `contact.tsx`        | `/contact`        | No-fluid brief form UI with address only; no visible phone or email      |
| `sitemap[.]xml.ts`   | `/sitemap.xml`    | Static sitemap response                                                  |
| `__root.tsx`         | App shell         | Metadata, fixed navigation, entry loader, fluid overlay and `<Outlet />` |

## Conventions

- Keep reusable company content in `src/data/dreamContent.ts`.
- Keep global navigation and footer changes in `src/components/SiteChrome.tsx`.
- Preserve the homepage book animation import in `index.tsx` unless the task is
  specifically about the hero.
- Keep `ScrollBookHero` and the fixed header marked with `data-fluid-exclude`.
- Keep `/contact` out of the global `FluidDistortionOverlay` mount in
  `__root.tsx`.
- Do not render public email or phone strings in route surfaces unless the brief
  explicitly asks to restore them.
- `routeTree.gen.ts` is auto-generated. Do not edit it by hand.
