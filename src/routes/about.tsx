import { createFileRoute, Link } from "@tanstack/react-router";

import { COMPANY_FACTS, CONTACT, PARTNER_LOGOS, PROCESS_IMAGES } from "../data/dreamContent";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Dream Colour Printing is a family-owned international printing solutions provider in Guangdong, established in 2000.",
      },
      { property: "og:title", content: "About — Dream Colour Printing" },
      {
        property: "og:description",
        content: "A specialist partner for children's books, board books and complex finishing.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">About</p>
            <h1 className="display mt-6 text-[clamp(3rem,8vw,8rem)] leading-none">
              Deep printing experience. Clear production focus.
            </h1>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="text-lg leading-relaxed text-foreground/72">
              Dream Colour Printing is an international printing solutions provider in Guangdong,
              China. It was established in 2000 as a family-owned business.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden">
            <img
              src={PROCESS_IMAGES.office}
              alt="Dream Colour office and factory space"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-xl">
              <p className="chapter-num">Focus</p>
              <h2 className="display mt-5 text-[clamp(2.25rem,5vw,4.75rem)] leading-none">
                Children's books, board books, novelty formats and paper packaging.
              </h2>
              <p className="mt-8 leading-relaxed text-foreground/70">
                The old factory strength is still the core: board books, book-plus products,
                touch-and-feel, pop-ups, wipe-clean, sound modules, limpbound, casebound, saddle
                stitch and Wire-O work.
              </p>
              <Link
                to="/capabilities"
                className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
              >
                View production scope
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-px bg-border/40 md:grid-cols-4">
            {COMPANY_FACTS.map((fact) => (
              <article key={fact.label} className="bg-background p-7">
                <p className="display text-4xl md:text-5xl">{fact.value}</p>
                <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                  {fact.label}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-foreground/65">{fact.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <p className="chapter-num">Partners</p>
            <h2 className="display mt-5 text-[clamp(2.25rem,5vw,4.75rem)] leading-none">
              Qualified for demanding clients.
            </h2>
          </div>
          <div className="grid gap-px bg-border/40 sm:grid-cols-3 md:col-span-7 md:col-start-6">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.name}
                className="flex min-h-28 items-center justify-center bg-background p-6"
              >
                <img
                  src={partner.image}
                  alt={partner.name}
                  loading="lazy"
                  className="max-h-12 max-w-36 object-contain grayscale invert opacity-70"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-12">
          <h2 className="display md:col-span-7 text-[clamp(2.25rem,5vw,4.75rem)] leading-none">
            For new briefs, use one line.
          </h2>
          <div className="md:col-span-4 md:col-start-9">
            <a href={`mailto:${CONTACT.mailto}`} className="ink-link text-2xl">
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.tel}`} className="mt-4 block text-lg text-foreground/70">
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
