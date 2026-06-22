import { createFileRoute, Link } from "@tanstack/react-router";

import {
  CAPABILITY_GROUPS,
  CAPACITY_ROWS,
  INVESTMENT_LINES,
  NPD_POINTS,
  PROCESS_IMAGES,
} from "../data/dreamContent";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Capabilities — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Board books, novelty books, binding, printing, samples, finishing and packaging at Dream Colour Printing.",
      },
      { property: "og:title", content: "Capabilities — Dream Colour Printing" },
      {
        property: "og:description",
        content: "Production scope, monthly capacity, NPD speed and recent equipment investment.",
      },
      { property: "og:url", content: "/capabilities" },
    ],
    links: [{ rel: "canonical", href: "/capabilities" }],
  }),
  component: CapabilitiesPage,
});

function CapabilitiesPage() {
  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="chapter-num">Capabilities</p>
            <h1 className="display mt-6 text-[clamp(3rem,8vw,8rem)] leading-none">
              Printing, binding, finishing and paper engineering.
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-3 md:col-start-10 md:self-end">
            The factory is strongest where publishing, hand work and engineered formats meet.
          </p>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <p className="chapter-num">Monthly capacity</p>
          <div className="mt-10 grid gap-px bg-border/40 md:grid-cols-4">
            {CAPACITY_ROWS.map((row) => (
              <div key={row.product} className="bg-background p-6">
                <p className="display text-4xl text-ink-yellow">{row.capacity}</p>
                <p className="mt-5 text-lg text-foreground">{row.product}</p>
                <p className="mono mt-2 text-[10px] uppercase text-muted-foreground">{row.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-px bg-border/40 md:grid-cols-3">
            {CAPABILITY_GROUPS.map((item) => (
              <article key={item.title} className="group overflow-hidden bg-background">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="p-7">
                  <h2 className="display text-3xl">{item.title}</h2>
                  <p className="mt-5 text-sm leading-relaxed text-foreground/68">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden">
            <img
              src={PROCESS_IMAGES.printing}
              alt="Dream Colour printing equipment"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="px-6 py-24 md:px-10 md:py-32">
            <p className="chapter-num">NPD</p>
            <h2 className="display mt-5 text-[clamp(2.25rem,5vw,4.75rem)] leading-none">
              New product development, measured in days.
            </h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {NPD_POINTS.map((point) => (
                <p
                  key={point}
                  className="border-l border-border/70 pl-4 text-sm text-foreground/72"
                >
                  {point}
                </p>
              ))}
            </div>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
              The PDF describes the NPD model as speed, sourcing and suggestions: fast mock-ups,
              component alternatives and paper-engineering review before mass production.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">Investment</p>
            <h2 className="display mt-5 text-[clamp(2.25rem,5vw,4.75rem)] leading-none">
              Recent equipment, kept current.
            </h2>
          </div>
          <div className="space-y-5 md:col-span-7 md:col-start-6">
            {INVESTMENT_LINES.map((line) => (
              <p
                key={line}
                className="border-t border-border/50 pt-5 text-lg leading-relaxed text-foreground/78"
              >
                {line}
              </p>
            ))}
            <Link
              to="/contact"
              className="mono inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              Ask about current availability
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
