# Routes

TanStack Start uses file-based routing. Every `.tsx` file in this directory is a
route. Do not create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx`; those are conventions from other frameworks.

## Current Site Map

| File                 | URL               | Purpose                                                     |
| -------------------- | ----------------- | ----------------------------------------------------------- |
| `index.tsx`          | `/`               | Homepage with book-scroll hero and concise company sections |
| `about.tsx`          | `/about`          | Company facts, factory scale and operating model            |
| `capabilities.tsx`   | `/capabilities`   | Product formats, capacity and NPD details                   |
| `portfolio.tsx`      | `/portfolio`      | Old-site showcase categories and migrated work imagery      |
| `people.tsx`         | `/people`         | Regional routing and public contact entry points            |
| `sustainability.tsx` | `/sustainability` | Certifications, materials and measured sustainability copy  |
| `future-markets.tsx` | `/future-markets` | PDF-backed smart ideas and future product formats           |
| `contact.tsx`        | `/contact`        | Brief form UI and public company contact details            |
| `sitemap[.]xml.ts`   | `/sitemap.xml`    | Static sitemap response                                     |
| `__root.tsx`         | App shell         | Metadata, fixed navigation, entry loader and `<Outlet />`   |

## Conventions

- Keep reusable company content in `src/data/dreamContent.ts`.
- Keep global navigation and footer changes in `src/components/SiteChrome.tsx`.
- Preserve the homepage book animation import in `index.tsx` unless the task is
  specifically about the hero.
- `routeTree.gen.ts` is auto-generated. Do not edit it by hand.
