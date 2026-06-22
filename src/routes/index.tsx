import { createFileRoute, Link } from "@tanstack/react-router";

import { ScrollBookHero } from "../components/ScrollBookHero";
import { bookFlipFrameUrl } from "../lib/bookFlipFrames";
import {
  CAPACITY_ROWS,
  CERTIFICATIONS,
  COMPANY_FACTS,
  CONTACT,
  NPD_POINTS,
  PARTNER_LOGOS,
  PROCESS_IMAGES,
  SELECTED_WORK,
  SMART_IDEAS,
} from "../data/dreamContent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dream Colour Printing — Children's book manufacturing in Guangdong" },
      {
        name: "description",
        content:
          "Dream Colour Printing manufactures children's books, board books, novelty formats, packaging and complex finishing for international publishing partners.",
      },
      { property: "og:title", content: "Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Books engineered to unfold. Children's book printing, paper engineering and finishing in Guangdong.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: bookFlipFrameUrl(0) },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <ScrollBookHero />

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <p className="chapter-num md:col-span-2">Manifesto</p>
          <div className="md:col-span-8 md:col-start-4">
            <p className="display max-w-4xl text-[clamp(2rem,4.8vw,5.5rem)] leading-none text-foreground">
              Every success starts with a Dream.
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/70">
              We understand the importance of printing children's books in fostering imagination and
              creativity.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-px bg-border/40 md:grid-cols-4">
            {COMPANY_FACTS.map((fact, index) => (
              <article key={fact.label} className="bg-background p-7">
                <span
                  className="block h-1 w-10"
                  style={{
                    background: [
                      "var(--ink-cyan)",
                      "var(--ink-magenta)",
                      "var(--ink-yellow)",
                      "var(--ink-vermilion)",
                    ][index],
                  }}
                />
                <p className="display mt-8 text-4xl md:text-5xl">{fact.value}</p>
                <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                  {fact.label}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-foreground/65">{fact.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-36">
          <div className="md:col-span-4">
            <p className="chapter-num">Capabilities</p>
            <h2 className="display mt-5 max-w-md text-[clamp(2.4rem,5vw,5rem)] leading-none">
              First-tier products, built at scale.
            </h2>
            <p className="mt-7 max-w-sm text-foreground/70">
              Dummy making, board book production and complex finishing are the center of the
              factory.
            </p>
            <Link
              to="/capabilities"
              className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              View capabilities
            </Link>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-px bg-border/40 sm:grid-cols-2">
              {CAPACITY_ROWS.slice(0, 6).map((row) => (
                <div key={row.product} className="flex items-end justify-between gap-6 bg-card p-6">
                  <div>
                    <p className="text-sm text-foreground/80">{row.product}</p>
                    <p className="mono mt-2 text-[10px] uppercase text-muted-foreground">
                      {row.unit}
                    </p>
                  </div>
                  <p className="display text-4xl text-ink-yellow">{row.capacity}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {NPD_POINTS.map((point) => (
                <p
                  key={point}
                  className="border-l border-border/70 pl-4 text-sm text-foreground/70"
                >
                  {point}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="chapter-num">Selected work</p>
              <h2 className="display mt-5 text-[clamp(2.4rem,5vw,5rem)] leading-none">
                Real formats.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="mono hidden border-b border-foreground/40 pb-1 text-[10px] uppercase md:inline-flex"
            >
              All work
            </Link>
          </div>

          <div className="mt-14 grid gap-px bg-border/40 md:grid-cols-5">
            {SELECTED_WORK.map((work) => (
              <Link
                key={work.title}
                to="/portfolio"
                className="group block overflow-hidden bg-background"
              >
                <img
                  src={work.image}
                  alt={work.title}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="p-5">
                  <p className="mono text-[10px] uppercase text-muted-foreground">
                    {work.category}
                  </p>
                  <p className="mt-2 text-lg text-foreground">{work.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="px-6 py-24 md:px-10 md:py-32">
            <p className="chapter-num">Materials</p>
            <h2 className="display mt-5 max-w-lg text-[clamp(2.2rem,4.5vw,4.5rem)] leading-none">
              Practical alternatives, not decoration.
            </h2>
            <div className="mt-10 space-y-4">
              {SMART_IDEAS.slice(0, 4).map((idea) => (
                <p
                  key={idea}
                  className="max-w-xl border-l border-border/70 pl-4 text-sm leading-relaxed text-foreground/70"
                >
                  {idea}
                </p>
              ))}
            </div>
          </div>

          <div className="relative min-h-[520px] overflow-hidden border-t border-border/40 md:border-l md:border-t-0">
            <img
              src={PROCESS_IMAGES.finishing}
              alt="Surface finishing samples"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <p className="chapter-num">Certifications</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/80">
                {CERTIFICATIONS.slice(0, 7).join(" / ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className="chapter-num">Partners</p>
            <h2 className="display mt-5 text-[clamp(2.2rem,4.5vw,4.5rem)] leading-none">
              Built for demanding publishing teams.
            </h2>
          </div>
          <div className="grid gap-px bg-border/40 sm:grid-cols-3 md:col-span-6 md:col-start-7">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.name}
                className="flex min-h-28 items-center justify-center bg-card p-6"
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

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-7">
            <p className="chapter-num">Contact</p>
            <h2 className="display mt-5 text-[clamp(2.4rem,5vw,5rem)] leading-none">
              Send the brief. We will route it to the right team.
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <a href={`mailto:${CONTACT.mailto}`} className="ink-link text-2xl text-foreground">
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.tel}`} className="mt-4 block text-lg text-foreground/70">
              {CONTACT.phone}
            </a>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">{CONTACT.location}</p>
            <Link
              to="/contact"
              className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
