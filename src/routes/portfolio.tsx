import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import {
  SELECTED_WORK,
  SHOWCASE_NAMES,
  WORK_CATEGORIES,
  type WorkCategory,
} from "../data/dreamContent";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Work — Dream Colour Printing" },
      {
        name: "description",
        content:
          "A restrained selection from Dream Colour Printing's public showcase: board books, boxsets, components and picture books.",
      },
      { property: "og:title", content: "Work — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Public showcase formats and selected production images from Dream Colour Printing.",
      },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const [active, setActive] = useState<WorkCategory>("All");
  const filtered =
    active === "All" ? SELECTED_WORK : SELECTED_WORK.filter((work) => work.category === active);

  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">Our work</p>
            <h1 className="display mt-6 text-[clamp(2.75rem,6.4vw,6.25rem)] leading-none">
              Public formats from the showcase.
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-4 md:col-start-9 md:self-end">
            Board books, boxsets, components and picture books. The private work stays private; the
            format range is visible here.
          </p>
        </div>
      </section>

      <section className="sticky top-[68px] z-30 border-y border-border/40 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-wrap gap-1 px-6 py-3 md:px-10">
          {WORK_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`mono px-4 py-2 text-[10px] uppercase transition-colors ${
                active === category
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 py-12 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-px bg-border/40 md:grid-cols-5">
            {filtered.map((work) => (
              <a
                key={work.title}
                href={work.source}
                target="_blank"
                rel="noreferrer"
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
                  <h2 className="mt-2 text-xl leading-tight">{work.title}</h2>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">Format index</p>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
              More public showcase names.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-px bg-border/40 sm:grid-cols-2">
              {SHOWCASE_NAMES.map((name) => (
                <p key={name} className="bg-card px-5 py-4 text-sm text-foreground/76">
                  {name}
                </p>
              ))}
            </div>
            <Link
              to="/contact"
              className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              Request a private deck
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
