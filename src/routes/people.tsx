import { createFileRoute, Link } from "@tanstack/react-router";

import { CONTACT } from "../data/dreamContent";

export const Route = createFileRoute("/people")({
  head: () => ({
    meta: [
      { title: "People — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Contact Dream Colour Printing for regional sales and CSR routing through the public reception email and phone.",
      },
      { property: "og:title", content: "People — Dream Colour Printing" },
      {
        property: "og:description",
        content: "Regional routing without publishing unverified personal contacts.",
      },
      { property: "og:url", content: "/people" },
    ],
    links: [{ rel: "canonical", href: "/people" }],
  }),
  component: PeoplePage,
});

const REGIONS = [
  {
    name: "Americas",
    accent: "var(--ink-magenta)",
    note: "Sales and CSR routing for North and South America.",
  },
  {
    name: "Europe",
    accent: "var(--ink-cyan)",
    note: "Routing for UK and continental publishing teams.",
  },
  {
    name: "Australia & Pacific",
    accent: "var(--ink-yellow)",
    note: "Production and quote routing for Pacific partners.",
  },
  {
    name: "Asia",
    accent: "var(--ink-vermilion)",
    note: "China, Japan and regional production communication.",
  },
] as const;

function PeoplePage() {
  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">People</p>
            <h1 className="display mt-6 text-[clamp(2.75rem,6.4vw,6.25rem)] leading-none">
              Start with reception. We route the brief.
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-4 md:col-start-9 md:self-end">
            The old public site lists one phone number and one reception email. Until a verified
            regional list is supplied, the new site should not publish invented names or addresses.
          </p>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-px bg-border/40 md:grid-cols-4">
            {REGIONS.map((region) => (
              <article key={region.name} className="bg-background p-7">
                <span className="block h-1 w-10" style={{ background: region.accent }} />
                <h2 className="display mt-8 text-3xl leading-tight">{region.name}</h2>
                <p className="mt-6 text-sm leading-relaxed text-foreground/68">{region.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className="chapter-num">Public contact</p>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
              One inbox is more accurate than four fake ones.
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <a href={`mailto:${CONTACT.mailto}`} className="ink-link text-2xl text-foreground">
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.tel}`} className="mt-4 block text-lg text-foreground/72">
              {CONTACT.phone}
            </a>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
              Include your market, format, schedule and quantity range. The team can route the
              conversation after the first message.
            </p>
            <Link
              to="/contact"
              className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              Send project details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
